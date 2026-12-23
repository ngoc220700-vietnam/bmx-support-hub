// Trình đọc PDF tích hợp hỗ trợ Song ngữ (Bản gốc PDF | Bản dịch Tiếng Việt)
// Tính năng: Tiến trình tải PDF trực tiếp, Mở tab gốc/In (iOS/Desktop), Tự ghi nhớ trang đang đọc,
// Zoom, Chuyển trang, Tìm kiếm trực tiếp trong mọi file PDF (kể cả 136 PDF tích hợp), Dịch song ngữ & Cache offline

import { icon } from './icons.js';
import { showToast } from './toast.js';
import { STORES, getById, getPdfPagesByManual } from '../services/db.js';
import { loadPdfDocumentFromBlob, renderPageToCanvas, normalizeText, escapeHTML, formatFileSize } from '../services/pdf-service.js';
import {
  translateToVietnamese,
  getCachedPageTranslation,
  saveCachedPageTranslation,
  getAllCachedTranslationsForManual
} from '../services/translate-service.js';

let currentPdfDoc = null;
const LAST_PAGE_KEY = 'bmx_pdf_last_page_v1';

function buildSafePdfFilename(manual) {
  const raw = String(manual?.fileName || manual?.title || 'document').trim();
  const safe = raw.replace(/[\\/:*?"<>|]+/g, '_').replace(/\s+/g, ' ');
  return safe.toLowerCase().endsWith('.pdf') ? safe : `${safe}.pdf`;
}

function isIosTouchDevice() {
  const ua = navigator.userAgent || '';
  return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

// Hàm tải PDF dùng chung toàn ứng dụng (hỗ trợ cả Desktop, iPhone/iPad PWA Share/Save, IndexedDB Offline & fileUrl)
export async function downloadManualPdf(manual, existingBlob = null) {
  if (!manual) {
    showToast('Không tìm thấy thông tin tài liệu PDF.', 'error');
    return false;
  }
  const fileName = buildSafePdfFilename(manual);
  let blob = existingBlob || null;

  try {
    if (!blob && manual.id) {
      const blobRec = await getById(STORES.PDF_BLOBS, manual.id);
      if (blobRec?.blob) blob = blobRec.blob;
    }

    if (!blob && manual.fileUrl) {
      if ((manual.fileSize || 0) >= 2 * 1024 * 1024) {
        showToast(`Đang chuẩn bị tải "${manual.title}" (${formatFileSize(manual.fileSize)})...`, 'info', 2600);
      }
      const res = await fetch(manual.fileUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rawBlob = await res.blob();
      blob = rawBlob.type === 'application/pdf' ? rawBlob : new Blob([rawBlob], { type: 'application/pdf' });
    }

    if (!blob) {
      showToast('Không tìm thấy dữ liệu tệp PDF để tải về.', 'error');
      return false;
    }

    // Trên iPhone / iPad (đặc biệt chế độ PWA màn hình chính), Web Share API cho phép bấm 1 chạm "Lưu vào Tệp" hoặc gửi thẳng Zalo/Mail
    if (isIosTouchDevice() && typeof File !== 'undefined' && navigator.share && navigator.canShare) {
      try {
        const pdfFile = new File([blob], fileName, { type: 'application/pdf' });
        if (navigator.canShare({ files: [pdfFile] })) {
          await navigator.share({ files: [pdfFile], title: manual.title || fileName });
          return true;
        }
      } catch (shareErr) {
        if (shareErr?.name === 'AbortError') return false;
        // Fallback sang tải file trình duyệt tiêu chuẩn bên dưới
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast(`Đang tải về "${fileName}"`, 'success', 2200);
    return true;
  } catch (err) {
    // Fallback cuối dùng trực tiếp fileUrl
    if (manual.fileUrl) {
      const a = document.createElement('a');
      a.href = manual.fileUrl;
      a.download = fileName;
      a.target = '_blank';
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return true;
    }
    showToast(`Không tải được tệp PDF: ${err.message}`, 'error');
    return false;
  }
}

function getSavedLastPage(manualId) {
  try {
    const map = JSON.parse(localStorage.getItem(LAST_PAGE_KEY) || '{}');
    const p = Number(map[manualId]);
    return Number.isFinite(p) && p > 1 ? p : 1;
  } catch {
    return 1;
  }
}

function saveLastPage(manualId, pageNum) {
  try {
    const map = JSON.parse(localStorage.getItem(LAST_PAGE_KEY) || '{}');
    map[manualId] = pageNum;
    localStorage.setItem(LAST_PAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

async function extractReadablePageText(pdfDoc, pageNum) {
  const page = await pdfDoc.getPage(pageNum);
  const content = await page.getTextContent();
  const lines = [];
  let currentLine = '';
  let lastY = null;

  for (const item of content.items) {
    const str = item.str || '';
    const y = item.transform ? Math.round(item.transform[5]) : lastY;
    if (lastY !== null && y !== null && Math.abs(y - lastY) > 6) {
      if (currentLine.trim()) lines.push(currentLine.trim());
      currentLine = str;
    } else {
      currentLine += (currentLine && str && !currentLine.endsWith(' ') && !str.startsWith(' ') ? ' ' : '') + str;
    }
    if (y !== null) lastY = y;
  }
  if (currentLine.trim()) lines.push(currentLine.trim());
  return lines.join('\n').trim();
}

async function fetchPdfBlobWithProgress(url, fallbackTotalSize, signal, onProgress) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const headerTotal = Number(res.headers.get('content-length')) || fallbackTotalSize || 0;

  if (!res.body || !res.body.getReader) {
    const blob = await res.blob();
    onProgress(blob.size, blob.size);
    return blob;
  }

  const reader = res.body.getReader();
  const chunks = [];
  let loaded = 0;
  let lastReport = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.byteLength;
    const now = performance.now();
    if (now - lastReport > 90) {
      lastReport = now;
      onProgress(loaded, headerTotal);
    }
  }
  onProgress(loaded, headerTotal || loaded);
  return new Blob(chunks, { type: 'application/pdf' });
}

export async function openPdfViewer(manual, initialPage = 1, options = {}) {
  const existing = document.getElementById('pdf-viewer-overlay');
  if (existing) existing.remove();

  const requestedPage = Math.max(1, Number(initialPage) || 1);
  const savedPage = requestedPage === 1 && !options.forceStartPage ? getSavedLastPage(manual.id) : 1;
  const startPage = requestedPage > 1 ? requestedPage : savedPage;

  const overlay = document.createElement('div');
  overlay.id = 'pdf-viewer-overlay';
  overlay.className = 'pdf-viewer-overlay';
  overlay.innerHTML = `
    <div class="pdf-viewer-shell">
      <div class="pdf-toolbar">
        <div class="pdf-toolbar-left">
          <button type="button" class="btn btn-sm pdf-close-btn" id="pdf-close-btn" aria-label="Đóng trình đọc PDF">${icon('x', 18)} <span>Đóng</span></button>
          <div class="pdf-doc-title" title="${escapeHTML(manual.title)}">${escapeHTML(manual.title)}</div>
        </div>
        <div class="pdf-toolbar-center">
          <button class="btn-icon" id="pdf-prev-btn" title="Trang trước">${icon('chevronLeft', 18)}</button>
          <div class="pdf-page-jump">
            <span>Trang</span>
            <input type="number" id="pdf-page-input" min="1" value="${startPage}" />
            <span id="pdf-page-total">/ ${manual.pageCount || '?'}</span>
          </div>
          <button class="btn-icon" id="pdf-next-btn" title="Trang sau">${icon('chevronRight', 18)}</button>
          <div class="pdf-divider"></div>
          <button class="btn-icon" id="pdf-zoom-out" title="Thu nhỏ">${icon('zoomOut', 18)}</button>
          <span class="pdf-zoom-label" id="pdf-zoom-label">115%</span>
          <button class="btn-icon" id="pdf-zoom-in" title="Phóng to">${icon('zoomIn', 18)}</button>
        </div>
        <div class="pdf-toolbar-right">
          <div class="pdf-inline-search">
            ${icon('search', 15)}
            <input type="text" id="pdf-find-input" placeholder="Tìm trong file..." value="${escapeHTML(options.highlightQuery || '')}" />
            <button class="btn btn-sm btn-secondary" id="pdf-find-btn">Tìm</button>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="pdf-download-btn" title="Tải file PDF gốc về máy (hoặc Lưu vào Tệp / Chia sẻ trên iPhone/iPad)">
            ${icon('download', 14)} <span>Tải PDF</span>
          </button>
          <a class="btn btn-sm btn-secondary ${manual.fileUrl ? '' : 'hidden'}" id="pdf-native-open-btn" href="${escapeHTML(manual.fileUrl || '#')}" target="_blank" rel="noopener" title="Mở bằng trình đọc gốc (Safari/Chrome) để in, chia sẻ hoặc phóng to 2 ngón">
            ${icon('external', 14)} <span>Mở tab gốc</span>
          </a>
          <button class="btn btn-sm btn-translate-accent" id="pdf-translate-toggle-btn" title="Dịch tài liệu sang Tiếng Việt">
            ${icon('languages', 15)} <span>Dịch Tiếng Việt</span>
          </button>
          ${options.onCreateCaseFromPage ? `<button class="btn btn-sm btn-primary" id="pdf-create-ts-btn">${icon('wrench', 15)} <span>Gắn Troubleshooting</span></button>` : ''}
        </div>
      </div>

      <div class="pdf-body-wrap">
        <aside class="pdf-search-drawer hidden" id="pdf-search-drawer">
          <div class="pdf-drawer-header">
            <strong id="pdf-hits-title">Kết quả trong tài liệu</strong>
            <div style="display:flex; align-items:center; gap:6px;">
              <button class="btn btn-danger btn-sm hidden" id="pdf-find-stop-btn" style="padding:3px 8px; font-size:11.5px;">Dừng</button>
              <button class="btn-icon" id="pdf-close-drawer">${icon('x', 16)}</button>
            </div>
          </div>
          <div class="hidden" id="pdf-find-progress" style="padding:8px 12px; background:#0F172A; border-bottom:1px solid #334155; font-size:11.5px; color:#CBD5E1;">
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <span id="pdf-find-prog-text">Đang quét...</span>
              <span id="pdf-find-prog-pct">0%</span>
            </div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" id="pdf-find-prog-bar" style="width:0%;"></div></div>
          </div>
          <div class="pdf-hits-list" id="pdf-hits-list"></div>
        </aside>

        <div class="pdf-canvas-stage" id="pdf-canvas-stage">
          <div class="pdf-loading" id="pdf-loading">
            <div id="pdf-loading-text">Đang mở tài liệu PDF...</div>
            <div class="progress-bar-wrap hidden" id="pdf-dl-bar-wrap" style="width:260px; max-width:80vw; margin:10px auto 0;">
              <div class="progress-bar-fill" id="pdf-dl-bar" style="width:0%;"></div>
            </div>
          </div>
          <canvas id="pdf-render-canvas"></canvas>
        </div>

        <aside class="pdf-translate-pane hidden" id="pdf-translate-pane">
          <div class="pdf-translate-header">
            <div>
              <strong style="font-size:14px; display:flex; align-items:center; gap:6px;">${icon('languages', 16)} Bản dịch Tiếng Việt — Trang <span id="tr-page-num">${startPage}</span></strong>
              <div style="font-size:11.5px; color:#94A3B8;" id="tr-engine-label">Tự động lưu cache ngoại tuyến sau khi dịch</div>
            </div>
            <button class="btn-icon" id="tr-close-pane" title="Đóng khung dịch">${icon('x', 16)}</button>
          </div>

          <div class="pdf-translate-actions">
            <button class="btn btn-sm btn-primary" id="tr-page-btn">${icon('languages', 14)} Dịch trang này</button>
            <button class="btn btn-sm btn-secondary" id="tr-all-btn">${icon('book', 14)} Dịch toàn bộ file</button>
            <button class="btn btn-sm btn-danger hidden" id="tr-stop-btn">Dừng</button>
            <button class="btn-icon" id="tr-copy-btn" title="Sao chép bản dịch trang này">${icon('copy', 15)}</button>
            <button class="btn-icon" id="tr-download-btn" title="Tải toàn bộ các trang đã dịch (.txt)">${icon('download', 15)}</button>
          </div>

          <div class="hidden" id="tr-batch-progress" style="padding:8px 14px; background:#0F172A; border-bottom:1px solid #334155;">
            <div style="display:flex; justify-content:space-between; font-size:12px; color:#CBD5E1;">
              <span id="tr-batch-text">Đang dịch...</span>
              <span id="tr-batch-pct">0%</span>
            </div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" id="tr-batch-bar" style="width:0%;"></div></div>
          </div>

          <div class="pdf-translate-content" id="tr-content-box">
            <div class="tr-placeholder">Bấm <strong>"Dịch trang này"</strong> để xem bản dịch Tiếng Việt song song với trang PDF gốc.</div>
          </div>
        </aside>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  let pageNum = startPage;
  let scale = window.innerWidth < 768 ? 0.85 : 1.15;
  let rendering = false;
  let pendingPage = null;
  let indexedPages = [];
  let fullScanComplete = false;
  let findCancelled = false;
  let translatePaneOpen = false;
  let batchCancelled = false;
  let currentTranslatedText = '';
  let closed = false;
  let tempBlobUrl = '';
  const fetchAbort = new AbortController();

  const canvas = overlay.querySelector('#pdf-render-canvas');
  const loadingEl = overlay.querySelector('#pdf-loading');
  const loadingTextEl = overlay.querySelector('#pdf-loading-text');
  const dlBarWrap = overlay.querySelector('#pdf-dl-bar-wrap');
  const dlBar = overlay.querySelector('#pdf-dl-bar');
  const nativeOpenBtn = overlay.querySelector('#pdf-native-open-btn');
  const downloadBtn = overlay.querySelector('#pdf-download-btn');
  let loadedPdfBlob = null;

  downloadBtn?.addEventListener('click', async () => {
    if (downloadBtn.disabled) return;
    downloadBtn.disabled = true;
    try {
      await downloadManualPdf(manual, loadedPdfBlob);
    } finally {
      downloadBtn.disabled = false;
    }
  });
  const pageInput = overlay.querySelector('#pdf-page-input');
  const pageTotalEl = overlay.querySelector('#pdf-page-total');
  const zoomLabel = overlay.querySelector('#pdf-zoom-label');
  const drawer = overlay.querySelector('#pdf-search-drawer');
  const hitsList = overlay.querySelector('#pdf-hits-list');
  const hitsTitle = overlay.querySelector('#pdf-hits-title');
  const findStopBtn = overlay.querySelector('#pdf-find-stop-btn');
  const findProgBox = overlay.querySelector('#pdf-find-progress');
  const findProgText = overlay.querySelector('#pdf-find-prog-text');
  const findProgPct = overlay.querySelector('#pdf-find-prog-pct');
  const findProgBar = overlay.querySelector('#pdf-find-prog-bar');

  const trPane = overlay.querySelector('#pdf-translate-pane');
  const trPageNumEl = overlay.querySelector('#tr-page-num');
  const trEngineEl = overlay.querySelector('#tr-engine-label');
  const trContentBox = overlay.querySelector('#tr-content-box');
  const trPageBtn = overlay.querySelector('#tr-page-btn');
  const trAllBtn = overlay.querySelector('#tr-all-btn');
  const trStopBtn = overlay.querySelector('#tr-stop-btn');
  const trBatchBox = overlay.querySelector('#tr-batch-progress');
  const trBatchText = overlay.querySelector('#tr-batch-text');
  const trBatchPct = overlay.querySelector('#tr-batch-pct');
  const trBatchBar = overlay.querySelector('#tr-batch-bar');

  const cleanup = () => {
    closed = true;
    batchCancelled = true;
    findCancelled = true;
    fetchAbort.abort();
    if (tempBlobUrl) {
      URL.revokeObjectURL(tempBlobUrl);
      tempBlobUrl = '';
    }
    if (currentPdfDoc) {
      currentPdfDoc.destroy().catch(() => {});
      currentPdfDoc = null;
    }
    overlay.remove();
    document.body.style.overflow = '';
    document.removeEventListener('keydown', keyHandler);
  };

  const loadTranslationForCurrentPage = async (forceTranslate = false) => {
    if (!translatePaneOpen || !currentPdfDoc) return;
    trPageNumEl.textContent = pageNum;

    if (!forceTranslate) {
      const cached = await getCachedPageTranslation(manual.id, pageNum);
      if (cached && cached.text) {
        currentTranslatedText = cached.text;
        trEngineEl.textContent = `Đã lưu cache (${cached.engine || 'Tiếng Việt'})`;
        trContentBox.innerHTML = `<div class="tr-text-body">${escapeHTML(cached.text)}</div>`;
        return;
      }
      currentTranslatedText = '';
      trEngineEl.textContent = 'Trang này chưa được dịch';
      trContentBox.innerHTML = `<div class="tr-placeholder">Trang ${pageNum} chưa có bản dịch. Bấm <strong>"Dịch trang này"</strong> để dịch ngay.</div>`;
      return;
    }

    trPageBtn.disabled = true;
    trEngineEl.textContent = 'Đang trích xuất & dịch sang Tiếng Việt...';
    trContentBox.innerHTML = `<div class="tr-placeholder">⏳ Đang dịch nội dung trang ${pageNum} sang Tiếng Việt...</div>`;

    try {
      const rawText = await extractReadablePageText(currentPdfDoc, pageNum);
      if (!rawText) {
        trEngineEl.textContent = 'Không tìm thấy lớp chữ trên trang này';
        trContentBox.innerHTML = `<div class="tr-placeholder">⚠️ Trang ${pageNum} không có lớp văn bản (có thể là hình ảnh hoặc bản scan chưa OCR).</div>`;
        return;
      }

      const { translatedText, engine } = await translateToVietnamese(rawText);
      await saveCachedPageTranslation(manual.id, pageNum, translatedText, engine);
      currentTranslatedText = translatedText;
      trEngineEl.textContent = `Nguồn dịch: ${engine} • Đã lưu cache`;
      trContentBox.innerHTML = `<div class="tr-text-body">${escapeHTML(translatedText)}</div>`;
    } catch (err) {
      trEngineEl.textContent = 'Lỗi dịch thuật';
      trContentBox.innerHTML = `<div class="tr-placeholder" style="color:#FCA5A5;">⚠️ ${escapeHTML(err.message)}</div>`;
      showToast(err.message, 'error', 4500);
    } finally {
      trPageBtn.disabled = false;
    }
  };

  const renderPage = async (num) => {
    if (!currentPdfDoc || closed) return;
    if (rendering) {
      pendingPage = num;
      return;
    }
    rendering = true;
    pageNum = Math.max(1, Math.min(num, currentPdfDoc.numPages));
    pageInput.value = pageNum;
    zoomLabel.textContent = `${Math.round(scale * 100)}%`;
    loadingEl.classList.add('hidden');
    saveLastPage(manual.id, pageNum);

    try {
      await renderPageToCanvas(currentPdfDoc, pageNum, canvas, scale, 0);
      if (translatePaneOpen) {
        loadTranslationForCurrentPage(false);
      }
    } catch (err) {
      if (!closed) showToast(`Lỗi hiển thị trang ${pageNum}: ${err.message}`, 'error');
    } finally {
      rendering = false;
      if (pendingPage !== null) {
        const next = pendingPage;
        pendingPage = null;
        renderPage(next);
      }
    }
  };

  const keyHandler = (e) => {
    if (e.key === 'Escape') cleanup();
    if (document.activeElement?.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') renderPage(pageNum + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') renderPage(pageNum - 1);
  };
  document.addEventListener('keydown', keyHandler);

  overlay.querySelector('#pdf-close-btn').addEventListener('click', cleanup);
  overlay.querySelector('#pdf-prev-btn').addEventListener('click', () => renderPage(pageNum - 1));
  overlay.querySelector('#pdf-next-btn').addEventListener('click', () => renderPage(pageNum + 1));
  overlay.querySelector('#pdf-zoom-in').addEventListener('click', () => {
    scale = Math.min(3.0, +(scale + 0.2).toFixed(2));
    renderPage(pageNum);
  });
  overlay.querySelector('#pdf-zoom-out').addEventListener('click', () => {
    scale = Math.max(0.5, +(scale - 0.2).toFixed(2));
    renderPage(pageNum);
  });
  pageInput.addEventListener('change', () => renderPage(Number(pageInput.value) || 1));
  overlay.querySelector('#pdf-close-drawer').addEventListener('click', () => {
    findCancelled = true;
    drawer.classList.add('hidden');
  });
  findStopBtn.addEventListener('click', () => {
    findCancelled = true;
  });

  // Toggle translation split pane
  const openTranslatePaneAndRun = async (autoTranslateIfMissing = true) => {
    translatePaneOpen = true;
    trPane.classList.remove('hidden');
    const cached = await getCachedPageTranslation(manual.id, pageNum);
    if (cached && cached.text) {
      await loadTranslationForCurrentPage(false);
    } else if (autoTranslateIfMissing) {
      await loadTranslationForCurrentPage(true);
    } else {
      await loadTranslationForCurrentPage(false);
    }
  };

  overlay.querySelector('#pdf-translate-toggle-btn').addEventListener('click', () => {
    if (translatePaneOpen) {
      translatePaneOpen = false;
      trPane.classList.add('hidden');
    } else {
      openTranslatePaneAndRun(true);
    }
  });

  overlay.querySelector('#tr-close-pane').addEventListener('click', () => {
    translatePaneOpen = false;
    trPane.classList.add('hidden');
  });

  trPageBtn.addEventListener('click', () => loadTranslationForCurrentPage(true));

  // Translate all pages sequentially
  trAllBtn.addEventListener('click', async () => {
    if (!currentPdfDoc) return;
    const total = currentPdfDoc.numPages;
    if (total > 30 && !confirm(`Tài liệu có ${total} trang. Bạn có muốn dịch tuần tự toàn bộ các trang chưa dịch không? (Bạn có thể bấm "Dừng" bất cứ lúc nào)`)) {
      return;
    }

    batchCancelled = false;
    trAllBtn.disabled = true;
    trPageBtn.disabled = true;
    trStopBtn.classList.remove('hidden');
    trBatchBox.classList.remove('hidden');

    let translatedCount = 0;
    for (let p = 1; p <= total; p++) {
      if (batchCancelled) break;
      const pct = Math.round((p / total) * 100);
      trBatchText.textContent = `Đang xử lý trang ${p}/${total}...`;
      trBatchPct.textContent = `${pct}%`;
      trBatchBar.style.width = `${pct}%`;

      const existingCache = await getCachedPageTranslation(manual.id, p);
      if (existingCache && existingCache.text) {
        if (p === pageNum) {
          currentTranslatedText = existingCache.text;
          trContentBox.innerHTML = `<div class="tr-text-body">${escapeHTML(existingCache.text)}</div>`;
        }
        continue;
      }

      try {
        const raw = await extractReadablePageText(currentPdfDoc, p);
        if (raw) {
          const { translatedText, engine } = await translateToVietnamese(raw);
          await saveCachedPageTranslation(manual.id, p, translatedText, engine);
          translatedCount++;
          if (p === pageNum) {
            currentTranslatedText = translatedText;
            trEngineEl.textContent = `Nguồn dịch: ${engine} • Đã lưu cache`;
            trContentBox.innerHTML = `<div class="tr-text-body">${escapeHTML(translatedText)}</div>`;
          }
        }
      } catch (err) {
        showToast(`Tạm dừng ở trang ${p}: ${err.message}`, 'error');
        break;
      }
      await new Promise((r) => setTimeout(r, 180));
    }

    trAllBtn.disabled = false;
    trPageBtn.disabled = false;
    trStopBtn.classList.add('hidden');
    trBatchBox.classList.add('hidden');
    if (batchCancelled) {
      showToast(`Đã dừng dịch. Đã lưu ${translatedCount} trang mới dịch vào cache.`, 'info');
    } else {
      showToast(`Hoàn tất! Đã dịch và lưu offline toàn bộ tài liệu (${total} trang).`, 'success');
    }
  });

  trStopBtn.addEventListener('click', () => {
    batchCancelled = true;
  });

  overlay.querySelector('#tr-copy-btn').addEventListener('click', () => {
    if (!currentTranslatedText) {
      showToast('Chưa có bản dịch ở trang hiện tại để sao chép.', 'info');
      return;
    }
    navigator.clipboard?.writeText(currentTranslatedText);
    showToast(`Đã sao chép bản dịch trang ${pageNum}!`, 'success');
  });

  overlay.querySelector('#tr-download-btn').addEventListener('click', async () => {
    const all = await getAllCachedTranslationsForManual(manual.id);
    if (all.length === 0) {
      showToast('Chưa có trang nào được dịch để tải xuống.', 'info');
      return;
    }
    const body =
      `BẢN DỊCH TIẾNG VIỆT: ${manual.title}\n` +
      `Tổng số trang đã dịch: ${all.length} / ${manual.pageCount || currentPdfDoc?.numPages || '?'}\n` +
      `====================================================================\n\n` +
      all.map((t) => `--- TRANG ${t.page} (${t.engine || ''}) ---\n${t.text}\n`).join('\n');
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(manual.title || 'Tai_lieu').replace(/[^a-zA-Z0-9\u00C0-\u1EF9_-]/g, '_')}_VI.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Đã tải xuống bản dịch ${all.length} trang (.txt)!`, 'success');
  });

  if (options.onCreateCaseFromPage) {
    overlay.querySelector('#pdf-create-ts-btn').addEventListener('click', () => {
      const targetPage = pageNum;
      cleanup();
      options.onCreateCaseFromPage(manual, targetPage);
    });
  }

  const buildHitButton = (page, text, normQ) => {
    const idx = normalizeText(text).indexOf(normQ);
    const start = Math.max(0, idx - 50);
    const snippet = text.slice(start, start + 140);
    const btn = document.createElement('button');
    btn.className = 'pdf-hit-item';
    btn.dataset.page = String(page);
    btn.innerHTML = `<span class="badge badge-info">Trang ${page}</span><p>${escapeHTML(snippet)}...</p>`;
    btn.addEventListener('click', () => renderPage(page));
    return btn;
  };

  // Tìm kiếm trực tiếp trong mọi file PDF (ưu tiên chỉ mục sẵn; nếu là 136 PDF tích hợp sẽ tự quét trực tiếp từng trang!)
  const runFind = async () => {
    const q = overlay.querySelector('#pdf-find-input').value.trim();
    if (!q || !currentPdfDoc) return;
    const normQ = normalizeText(q);
    findCancelled = false;
    drawer.classList.remove('hidden');
    hitsList.innerHTML = '';

    if (indexedPages.length === 0) {
      const dbPages = await getPdfPagesByManual(manual.id);
      if (dbPages && dbPages.length > 0) {
        indexedPages = dbPages.sort((a, b) => a.page - b.page);
        fullScanComplete = true;
      }
    }

    // Nếu đã có đủ chỉ mục trong bộ nhớ / IndexedDB -> lọc tức thì
    if (fullScanComplete && indexedPages.length > 0) {
      const hits = indexedPages.filter((p) => p.text && normalizeText(p.text).includes(normQ));
      hitsTitle.textContent = `Tìm thấy ${hits.length} trang`;
      if (hits.length === 0) {
        hitsList.innerHTML = `<div class="empty-mini">Không tìm thấy "${escapeHTML(q)}" trong tài liệu này.</div>`;
        return;
      }
      hits.forEach((h) => hitsList.appendChild(buildHitButton(h.page, h.text, normQ)));
      return;
    }

    // Quét trực tiếp từng trang trên file PDF đang mở (hoạt động cho cả 136 PDF tích hợp sẵn!)
    const total = currentPdfDoc.numPages;
    const byPage = new Map(indexedPages.map((p) => [p.page, p.text]));
    let foundCount = 0;

    findStopBtn.classList.remove('hidden');
    findProgBox.classList.remove('hidden');
    hitsTitle.textContent = `Đang tìm... (0 trang khớp)`;

    for (let p = 1; p <= total; p++) {
      if (findCancelled || closed) break;
      let txt = byPage.get(p);
      if (txt === undefined) {
        try {
          txt = await extractReadablePageText(currentPdfDoc, p);
        } catch {
          txt = '';
        }
        byPage.set(p, txt);
        indexedPages.push({ page: p, text: txt });
      }
      if (txt && normalizeText(txt).includes(normQ)) {
        foundCount++;
        hitsTitle.textContent = `Tìm thấy ${foundCount} trang`;
        hitsList.appendChild(buildHitButton(p, txt, normQ));
      }
      if (p % 4 === 0 || p === total) {
        const pct = Math.round((p / total) * 100);
        findProgText.textContent = `Đang quét trang ${p}/${total}...`;
        findProgPct.textContent = `${pct}%`;
        findProgBar.style.width = `${pct}%`;
        await new Promise((r) => setTimeout(r, 0));
      }
    }

    if (!findCancelled && !closed) {
      indexedPages.sort((a, b) => a.page - b.page);
      fullScanComplete = true;
    }
    findStopBtn.classList.add('hidden');
    findProgBox.classList.add('hidden');
    hitsTitle.textContent = findCancelled ? `Đã dừng (${foundCount} trang khớp)` : `Tìm thấy ${foundCount} trang`;
    if (foundCount === 0) {
      hitsList.innerHTML = `<div class="empty-mini">Không tìm thấy "${escapeHTML(q)}" trong ${findCancelled ? 'các trang đã quét' : 'tài liệu này'}.</div>`;
    }
  };

  overlay.querySelector('#pdf-find-btn').addEventListener('click', runFind);
  overlay.querySelector('#pdf-find-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runFind();
  });

  // Cử chỉ cảm ứng cho iPhone / iPad: Vuốt trái/phải lật trang, Chạm đúp phóng to/thu nhỏ, Chụm 2 ngón (Pinch-to-Zoom)
  const stage = overlay.querySelector('.pdf-canvas-stage');
  if (stage) {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let lastTapTime = 0;
    let pinchStartDist = 0;
    let pinchBaseScale = scale;
    let pinchActive = false;
    let pinchPreviewRatio = 1;

    const getTouchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    stage.addEventListener(
      'touchstart',
      (e) => {
        if (!currentPdfDoc) return;
        if (e.touches.length === 2) {
          pinchActive = true;
          pinchStartDist = getTouchDist(e.touches[0], e.touches[1]) || 1;
          pinchBaseScale = scale;
          pinchPreviewRatio = 1;
        } else if (e.touches.length === 1) {
          pinchActive = false;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchStartTime = Date.now();
        }
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchmove',
      (e) => {
        if (pinchActive && e.touches.length === 2) {
          const dist = getTouchDist(e.touches[0], e.touches[1]);
          if (pinchStartDist > 0) {
            pinchPreviewRatio = Math.max(0.55, Math.min(2.2, dist / pinchStartDist));
            canvas.style.transformOrigin = 'top center';
            canvas.style.transform = `scale(${pinchPreviewRatio.toFixed(3)})`;
          }
        }
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchend',
      (e) => {
        if (!currentPdfDoc) return;
        if (pinchActive) {
          if (e.touches.length < 2) {
            pinchActive = false;
            canvas.style.transform = '';
            const nextScale = Math.max(0.65, Math.min(2.6, Math.round(pinchBaseScale * pinchPreviewRatio * 20) / 20));
            if (Math.abs(nextScale - scale) >= 0.05) {
              scale = nextScale;
              renderPage(pageNum);
            }
          }
          return;
        }
        if (e.changedTouches.length !== 1) return;
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const dx = endX - touchStartX;
        const dy = endY - touchStartY;
        const dt = Date.now() - touchStartTime;

        // Chạm đúp (Double-tap) để phóng to / thu về vừa khung
        if (Math.abs(dx) < 12 && Math.abs(dy) < 12 && dt < 260) {
          const now = Date.now();
          if (now - lastTapTime < 320) {
            lastTapTime = 0;
            scale = scale < 1.5 ? 1.75 : 1.15;
            renderPage(pageNum);
            return;
          }
          lastTapTime = now;
          return;
        }

        // Vuốt ngang nhanh để lật trang (chỉ khi không phóng to quá lớn để tránh xung đột cuộn ngang)
        if (scale <= 1.35 && dt < 550 && Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
          if (dx < 0 && pageNum < currentPdfDoc.numPages) {
            pageNum++;
            renderPage(pageNum);
          } else if (dx > 0 && pageNum > 1) {
            pageNum--;
            renderPage(pageNum);
          }
        }
      },
      { passive: true }
    );
  }

  // Tải tệp PDF (IndexedDB hoặc fetch có hiển thị % tiến trình)
  let pdfSourceBlob = null;
  try {
    const blobRec = await getById(STORES.PDF_BLOBS, manual.id);
    if (blobRec && blobRec.blob) {
      pdfSourceBlob = blobRec.blob;
      tempBlobUrl = URL.createObjectURL(pdfSourceBlob);
      nativeOpenBtn.href = tempBlobUrl;
      nativeOpenBtn.classList.remove('hidden');
    } else if (manual.fileUrl) {
      dlBarWrap.classList.remove('hidden');
      loadingTextEl.textContent = `Đang tải PDF${manual.fileSize ? ` (${formatFileSize(manual.fileSize)})` : ''}...`;
      pdfSourceBlob = await fetchPdfBlobWithProgress(
        manual.fileUrl,
        manual.fileSize || 0,
        fetchAbort.signal,
        (loaded, total) => {
          if (closed) return;
          if (total > 0) {
            const pct = Math.min(100, Math.round((loaded / total) * 100));
            loadingTextEl.textContent = `Đang tải PDF... ${formatFileSize(loaded)} / ${formatFileSize(total)} (${pct}%)`;
            dlBar.style.width = `${pct}%`;
          } else {
            loadingTextEl.textContent = `Đang tải PDF... ${formatFileSize(loaded)}`;
          }
        }
      );
      dlBarWrap.classList.add('hidden');
      loadingTextEl.textContent = 'Đang dựng trang PDF...';
    } else {
      throw new Error('Không tìm thấy tệp PDF cục bộ cho tài liệu này.');
    }

    if (closed) return;
    loadedPdfBlob = pdfSourceBlob;
    currentPdfDoc = await loadPdfDocumentFromBlob(pdfSourceBlob);
    pageTotalEl.textContent = `/ ${currentPdfDoc.numPages}`;
    pageInput.max = currentPdfDoc.numPages;
    await renderPage(pageNum);
    if (savedPage > 1 && requestedPage === 1) {
      showToast(`Tiếp tục đọc từ Trang ${pageNum} (đã tự động lưu)`, 'info', 2600);
    }
    if (options.highlightQuery) {
      runFind();
    }
    if (options.autoTranslate) {
      openTranslatePaneAndRun(true);
    }
  } catch (err) {
    if (closed || err?.name === 'AbortError') return;
    dlBarWrap.classList.add('hidden');
    loadingTextEl.textContent = `Không thể hiển thị PDF: ${err.message}`;
    showToast(`Không tải được tệp PDF (${err.message}).`, 'error');
  }
}
