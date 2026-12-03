// Dịch vụ xử lý PDF cục bộ bằng PDF.js:
// - Trích xuất văn bản từng trang để lập chỉ mục tìm kiếm toàn văn & AI RAG
// - Tìm kiếm từ khóa xuyên suốt nhiều Manual PDF với đoạn trích nổi bật
// - Kết xuất trang PDF sắc nét lên Canvas (hỗ trợ tốt trên cả iPad/iOS Safari)

let workerInitialized = false;

export function ensurePdfWorker() {
  if (workerInitialized) return;
  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = './assets/vendor/pdf.worker.min.js';
    workerInitialized = true;
  }
}

export async function extractPdfPages(arrayBuffer, onProgress = null) {
  ensurePdfWorker();
  if (!window.pdfjsLib) {
    throw new Error('Không tải được thư viện PDF.js. Vui lòng kiểm tra file assets/vendor/pdf.min.js');
  }

  // Copy buffer để PDF.js worker không làm detach buffer gốc khi lưu vào IndexedDB
  const bufferCopy = arrayBuffer.slice(0);
  const loadingTask = window.pdfjsLib.getDocument({ data: bufferCopy });
  const pdf = await loadingTask.promise;
  const pageCount = pdf.numPages;
  const pages = [];

  for (let p = 1; p <= pageCount; p++) {
    try {
      const page = await pdf.getPage(p);
      const textContent = await page.getTextContent();
      const text = textContent.items
        .map((item) => item.str)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      pages.push({ page: p, text });
    } catch (err) {
      pages.push({ page: p, text: '' });
    }

    if (onProgress && (p % 3 === 0 || p === pageCount)) {
      onProgress(p, pageCount);
      await new Promise((r) => setTimeout(r, 0));
    }
  }

  await pdf.destroy();
  return { pageCount, pages };
}

export async function loadPdfDocumentFromBlob(blobOrBuffer) {
  ensurePdfWorker();
  if (!window.pdfjsLib) {
    throw new Error('Thư viện PDF.js chưa sẵn sàng.');
  }
  const arrayBuffer = blobOrBuffer instanceof ArrayBuffer
    ? blobOrBuffer.slice(0)
    : await blobOrBuffer.arrayBuffer();
  return window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
}

export async function renderPageToCanvas(pdfDoc, pageNum, canvas, scale = 1.25, rotation = 0) {
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale, rotation });
  const outputScale = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(viewport.width * outputScale);
  canvas.height = Math.floor(viewport.height * outputScale);
  canvas.style.width = `${Math.floor(viewport.width)}px`;
  canvas.style.height = `${Math.floor(viewport.height)}px`;

  const ctx = canvas.getContext('2d');
  const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null;

  const renderTask = page.render({
    canvasContext: ctx,
    transform,
    viewport
  });
  await renderTask.promise;
  return { width: viewport.width, height: viewport.height };
}

export function normalizeText(str = '') {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export function searchIndexedPdfPages(query, manuals, allPages, options = {}) {
  const cleanQuery = (query || '').trim();
  if (!cleanQuery) return [];

  const normQuery = normalizeText(cleanQuery);
  const terms = normQuery.split(/\s+/).filter((t) => t.length >= 2);
  if (terms.length === 0) return [];

  const manualMap = Object.fromEntries(manuals.map((m) => [m.id, m]));
  const results = [];

  for (const p of allPages) {
    const manual = manualMap[p.manualId];
    if (!manual) continue;
    if (options.productId && options.productId !== 'all' && manual.productId !== options.productId) continue;
    if (options.category && options.category !== 'all' && manual.category !== options.category) continue;
    if (!p.text) continue;

    const normText = normalizeText(p.text);
    let score = 0;

    // Ưu tiên khớp chính xác cả cụm từ
    const exactIdx = normText.indexOf(normQuery);
    if (exactIdx !== -1) {
      score += 15;
    }

    let matchedTerms = 0;
    let firstMatchIdx = exactIdx !== -1 ? exactIdx : -1;

    for (const term of terms) {
      const idx = normText.indexOf(term);
      if (idx !== -1) {
        matchedTerms++;
        score += 3;
        if (firstMatchIdx === -1) firstMatchIdx = idx;
      }
    }

    if (matchedTerms === 0) continue;
    // Yêu cầu khớp tối thiểu 60% số từ khóa nếu truy vấn nhiều từ
    if (terms.length >= 2 && matchedTerms < Math.ceil(terms.length * 0.6)) continue;

    const snippetStart = Math.max(0, firstMatchIdx - 95);
    const snippetEnd = Math.min(p.text.length, firstMatchIdx + 190);
    let snippet = p.text.slice(snippetStart, snippetEnd);
    if (snippetStart > 0) snippet = '...' + snippet;
    if (snippetEnd < p.text.length) snippet = snippet + '...';

    results.push({
      manualId: manual.id,
      manualTitle: manual.title,
      productId: manual.productId,
      category: manual.category,
      page: p.page,
      score,
      snippet
    });
  }

  results.sort((a, b) => b.score - a.score || a.page - b.page);
  return results.slice(0, options.limit || 60);
}

export function highlightTermsHTML(text, query) {
  const escaped = escapeHTML(text);
  const terms = (query || '')
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (terms.length === 0) return escaped;
  const regex = new RegExp(`(${terms.join('|')})`, 'gi');
  return escaped.replace(regex, '<mark class="search-hl">$1</mark>');
}

export function escapeHTML(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatFileSize(bytes = 0) {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let idx = 0;
  let size = bytes;
  while (size >= 1024 && idx < units.length - 1) {
    size /= 1024;
    idx++;
  }
  return `${size.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}
