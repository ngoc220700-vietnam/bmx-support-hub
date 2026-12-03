// Trình đọc PDF tích hợp hỗ trợ Song ngữ (Bản gốc PDF | Bản dịch Tiếng Việt)
// Tính năng: Zoom, Chuyển trang, Tìm kiếm trong file, Dịch trang hiện tại, Dịch toàn bộ tài liệu (lưu cache offline), Tải bản dịch .txt

import { icon } from './icons.js';
import { showToast } from './toast.js';
import { STORES, getById, getPdfPagesByManual } from '../services/db.js';
import { loadPdfDocumentFromBlob, renderPageToCanvas, normalizeText, escapeHTML } from '../services/pdf-service.js';
import {
  translateToVietnamese,
  getCachedPageTranslation,
  saveCachedPageTranslation,
  getAllCachedTranslationsForManual
} from '../services/translate-service.js';

let currentPdfDoc = null;

async function extractReadablePageText(pdfDoc, pageNum) {
  const page = await pdfDoc.getPage(pageNum);
  const content = await page.getTextContent();
  let lines = [];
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

export async function openPdfViewer(manual, initialPage = 1, options = {}) {
  const existing = document.getElementById('pdf-viewer-overlay');
  if (existing) existing.remove();

  let pdfSourceBlob = null;
  const blobRec = await getById(STORES.PDF_BLOBS, manual.id);
  if (blobRec && blobRec.blob) {
    pdfSourceBlob = blobRec.blob;
  } else if (manual.fileUrl) {
    try {
      const res = await fetch(manual.fileUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      pdfSourceBlob = await res.blob();
    } catch (fetchErr) {
      showToast(`Không tải được tệp PDF từ thư viện (${fetchErr.message}).`, 'error');
      return;
    }
  } else {
    showToast('Không tìm thấy tệp PDF cục bộ cho tài liệu này. Hãy tải lên lại hoặc đồng bộ từ Cloud.', 'error');
    return;
  }

  const overlay = document.createElement('div');
  overlay.id = 'pdf-viewer-overlay';
  overlay.className = 'pdf-viewer-overlay';
  overlay.innerHTML = `
    <div class="pdf-viewer-shell">
      <div class="pdf-toolbar">
        <div class="pdf-toolbar-left">
          <button class="btn btn-ghost btn-sm" id="pdf-close-btn" style="color:#F8FAFC;">${icon('x', 18)} <span>Đóng</span></button>
          <div class="pdf-doc-title" title="${escapeHTML(manual.title)}">${escapeHTML(manual.title)}</div>
        </div>
        <div class="pdf-toolbar-center">
          <button class="btn-icon" id="pdf-prev-btn" title="Trang trước">${icon('chevronLeft', 18)}</button>
          <div class="pdf-page-jump">
            <span>Trang</span>
            <input type="number" id="pdf-page-input" min="1" value="${initialPage}" />
            <span id="pdf-page-total">/ ${manual.pageCount || '?'}</span>
          </div>
          <button class="btn-icon" id="pdf-next-btn" title="Trang sau">${icon('chevronRight', 18)}</button>
          <div class="pdf-divider"></div>
          <button class="btn-icon" id="pdf-zoom-out" title="Thu nhỏ">${icon('zoomOut', 18)}</button>
          <span class="pdf-zoom-label" id="pdf-zoom-label">120%</span>
          <button class="btn-icon" id="pdf-zoom-in" title="Phóng to">${icon('zoomIn', 18)}</button>
        </div>
        <div class="pdf-toolbar-right">
          <div class="pdf-inline-search">
            ${icon('search', 15)}
            <input type="text" id="pdf-find-input" placeholder="Tìm trong file..." value="${escapeHTML(options.highlightQuery || '')}" />
            <button class="btn btn-sm btn-secondary" id="pdf-find-btn">Tìm</button>
          </div>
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
            <button class="btn-icon" id="pdf-close-drawer">${icon('x', 16)}</button>
          </div>
          <div class="pdf-hits-list" id="pdf-hits-list"></div>
        </aside>

        <div class="pdf-canvas-stage" id="pdf-canvas-stage">
          <div class="pdf-loading" id="pdf-loading">Đang mở tài liệu PDF...</div>
          <canvas id="pdf-render-canvas"></canvas>
        </div>

        <aside class="pdf-translate-pane hidden" id="pdf-translate-pane">
          <div class="pdf-translate-header">
            <div>
              <strong style="font-size:14px; display:flex; align-items:center; gap:6px;">${icon('languages', 16)} Bản dịch Tiếng Việt — Trang <span id="tr-page-num">${initialPage}</span></strong>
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

  let pageNum = Math.max(1, Number(initialPage) || 1);
  let scale = window.innerWidth < 768 ? 0.85 : 1.15;
  let rendering = false;
  let pendingPage = null;
  let indexedPages = [];
  let translatePaneOpen = false;
  let batchCancelled = false;
  let currentTranslatedText = '';

  const canvas = overlay.querySelector('#pdf-render-canvas');
  const loadingEl = overlay.querySelector('#pdf-loading');
  const pageInput = overlay.querySelector('#pdf-page-input');
  const pageTotalEl = overlay.querySelector('#pdf-page-total');
  const zoomLabel = overlay.querySelector('#pdf-zoom-label');
  const drawer = overlay.querySelector('#pdf-search-drawer');
  const hitsList = overlay.querySelector('#pdf-hits-list');
  const hitsTitle = overlay.querySelector('#pdf-hits-title');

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
    batchCancelled = true;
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
    if (!currentPdfDoc) return;
    if (rendering) {
      pendingPage = num;
      return;
    }
    rendering = true;
    pageNum = Math.max(1, Math.min(num, currentPdfDoc.numPages));
    pageInput.value = pageNum;
    zoomLabel.textContent = `${Math.round(scale * 100)}%`;
    loadingEl.classList.add('hidden');

    try {
      await renderPageToCanvas(currentPdfDoc, pageNum, canvas, scale, 0);
      if (translatePaneOpen) {
        loadTranslationForCurrentPage(false);
      }
    } catch (err) {
      showToast(`Lỗi hiển thị trang ${pageNum}: ${err.message}`, 'error');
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
  overlay.querySelector('#pdf-close-drawer').addEventListener('click', () => drawer.classList.add('hidden'));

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
    try {
      for (let p = 1; p <= total; p++) {
        if (batchCancelled) break;
        const pct = Math.round(((p - 1) / total) * 100);
        trBatchText.textContent = `Đang dịch trang ${p}/${total}...`;
        trBatchPct.textContent = `${pct}%`;
        trBatchBar.style.width = `${pct}%`;

        const cached = await getCachedPageTranslation(manual.id, p);
        if (!cached || !cached.text) {
          const raw = await extractReadablePageText(currentPdfDoc, p);
          if (raw) {
            const { translatedText, engine } = await translateToVietnamese(raw);
            await saveCachedPageTranslation(manual.id, p, translatedText, engine);
            translatedCount++;
          }
        }
        if (p === pageNum) {
          await loadTranslationForCurrentPage(false);
        }
      }
      trBatchBar.style.width = '100%';
      trBatchPct.textContent = '100%';
      trBatchText.textContent = batchCancelled
        ? `Đã dừng (đã dịch thêm ${translatedCount} trang).`
        : `Hoàn tất dịch toàn bộ tài liệu (${total} trang)!`;
      showToast(
        batchCancelled ? 'Đã tạm dừng dịch toàn bộ tài liệu.' : `Đã dịch xong và lưu cache toàn bộ ${total} trang!`,
        'success'
      );
      await loadTranslationForCurrentPage(false);
    } catch (err) {
      showToast(`Dừng dịch do lỗi: ${err.message}`, 'error', 5000);
    } finally {
      trAllBtn.disabled = false;
      trPageBtn.disabled = false;
      trStopBtn.classList.add('hidden');
    }
  });

  trStopBtn.addEventListener('click', () => {
    batchCancelled = true;
  });

  overlay.querySelector('#tr-copy-btn').addEventListener('click', () => {
    if (!currentTranslatedText) {
      showToast('Chưa có bản dịch ở trang này để sao chép.', 'info');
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

  const runFind = async () => {
    const q = overlay.querySelector('#pdf-find-input').value.trim();
    if (!q) return;
    if (indexedPages.length === 0) {
      indexedPages = await getPdfPagesByManual(manual.id);
    }
    const normQ = normalizeText(q);
    const hits = indexedPages
      .filter((p) => p.text && normalizeText(p.text).includes(normQ))
      .sort((a, b) => a.page - b.page);

    drawer.classList.remove('hidden');
    hitsTitle.textContent = `Tìm thấy ${hits.length} trang`;
    if (hits.length === 0) {
      hitsList.innerHTML = `<div class="empty-mini">Không tìm thấy "${escapeHTML(q)}" trong chỉ mục văn bản của file này.</div>`;
      return;
    }
    hitsList.innerHTML = hits
      .map((h) => {
        const idx = normalizeText(h.text).indexOf(normQ);
        const start = Math.max(0, idx - 50);
        const snippet = h.text.slice(start, start + 140);
        return `
          <button class="pdf-hit-item" data-page="${h.page}">
            <span class="badge badge-info">Trang ${h.page}</span>
            <p>${escapeHTML(snippet)}...</p>
          </button>
        `;
      })
      .join('');
    hitsList.querySelectorAll('.pdf-hit-item').forEach((btn) => {
      btn.addEventListener('click', () => renderPage(Number(btn.dataset.page)));
    });
  };

  overlay.querySelector('#pdf-find-btn').addEventListener('click', runFind);
  overlay.querySelector('#pdf-find-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runFind();
  });

  try {
    currentPdfDoc = await loadPdfDocumentFromBlob(pdfSourceBlob);
    pageTotalEl.textContent = `/ ${currentPdfDoc.numPages}`;
    pageInput.max = currentPdfDoc.numPages;
    await renderPage(pageNum);
    if (options.highlightQuery) {
      runFind();
    }
    if (options.autoTranslate) {
      openTranslatePaneAndRun(true);
    }
  } catch (err) {
    loadingEl.textContent = `Không thể hiển thị PDF: ${err.message}`;
  }
}
