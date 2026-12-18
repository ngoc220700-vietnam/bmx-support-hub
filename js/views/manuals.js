// Thư viện User Manual & Service Manual PDF (Tải lên, Trích xuất chỉ mục từng trang, Tìm kiếm toàn văn & Đọc trực tiếp)

import {
  PRODUCTS,
  PRODUCT_MAP,
  MANUAL_CATEGORIES,
  getProductModels,
  getModelMeta,
  inferItemModelIds,
  itemMatchesModel
} from '../data/products.js';
import { icon } from '../components/icons.js';
import { openModal, showToast } from '../components/toast.js';
import { openPdfViewer } from '../components/pdf-viewer.js';
import { openTroubleshootingForm } from './troubleshooting.js';
import {
  STORES,
  putItem,
  putMany,
  getById,
  getAllKeys,
  deleteItem,
  deletePdfPagesByManual,
  generateId
} from '../services/db.js';
import {
  extractPdfPages,
  searchIndexedPdfPages,
  highlightTermsHTML,
  escapeHTML,
  formatFileSize,
  normalizeText
} from '../services/pdf-service.js';

function manualMatchesProduct(m, productFilter) {
  if (productFilter === 'all') return true;
  if (m.productId === productFilter) return true;
  if (Array.isArray(m.alsoForProducts) && m.alsoForProducts.includes(productFilter)) return true;
  return false;
}

export function renderManuals(container, app, options = {}) {
  let productFilter = options.productId || app.filters.manualProductId || 'all';
  let modelFilter = options.modelId || app.filters.manualModelId || 'all';
  let categoryFilter = options.category || app.filters.manualCategory || 'all';
  let fullTextQuery = '';
  let offlineIds = new Set();

  const refreshOfflineIds = async () => {
    try {
      const keys = await getAllKeys(STORES.PDF_BLOBS);
      offlineIds = new Set(keys.map(String));
    } catch {
      offlineIds = new Set();
    }
  };

  const draw = () => {
    const manuals = app.state.manuals || [];
    const pdfPages = app.state.pdfPages || [];
    const normQ = normalizeText(fullTextQuery.trim());

    const selectedProdObj = productFilter !== 'all' && productFilter !== 'clsi_eucast' ? PRODUCT_MAP[productFilter] : null;
    const prodModels = selectedProdObj ? getProductModels(selectedProdObj.id) : [];
    if (modelFilter !== 'all' && !prodModels.some((m) => m.id === modelFilter)) {
      modelFilter = 'all';
      app.filters.manualModelId = 'all';
    }

    const byProduct = manuals.filter((m) => manualMatchesProduct(m, productFilter));
    const byProductAndModel = byProduct.filter((m) => itemMatchesModel(m, modelFilter));

    const filteredManuals = byProductAndModel
      .filter((m) => {
        if (categoryFilter === 'clsi_eucast_docs') {
          if (m.category !== 'clsi_doc' && m.category !== 'eucast_doc') return false;
        } else if (categoryFilter !== 'all' && m.category !== categoryFilter) {
          return false;
        }
        if (!normQ) return true;
        return normalizeText(`${m.title} ${m.version || ''} ${m.notes || ''} ${m.fileName || ''} ${m.year || ''}`).includes(normQ);
      })
      .sort((a, b) => (a.category === 'reagent_ifu' ? 0 : 1) - (b.category === 'reagent_ifu' ? 0 : 1) || (a.title || '').localeCompare(b.title || ''));

    const searchHits = fullTextQuery.trim().length >= 2
      ? searchIndexedPdfPages(fullTextQuery, manuals, pdfPages, {
          productId: productFilter,
          category: categoryFilter === 'clsi_eucast_docs' ? 'all' : categoryFilter,
          limit: 50
        })
      : [];

    const showReagentTab = !selectedProdObj || selectedProdObj.hasReagents !== false;

    const countCat = (catId) => {
      if (catId === 'all') return byProductAndModel.length;
      if (catId === 'clsi_eucast_docs') return byProductAndModel.filter((m) => m.category === 'clsi_doc' || m.category === 'eucast_doc').length;
      return byProductAndModel.filter((m) => m.category === catId).length;
    };

    const renderManualListHTML = () => {
      if (filteredManuals.length === 0) {
        return `<div class="card empty-state">
          ${icon('book', 38)}
          <h3>Chưa có tài liệu PDF nào trong mục này</h3>
          <p>Hãy tải lên <strong>User Manual</strong>, <strong>Service Manual</strong> hoặc tài liệu <strong>CLSI/EUCAST PDF</strong> của bạn.<br/>
          File sẽ được lưu bảo mật trên trình duyệt (IndexedDB) và đồng bộ lên Cloud Supabase nếu bạn bật đồng bộ.</p>
          <button class="btn btn-primary" id="btn-empty-upload" style="margin-top:10px;">${icon('upload', 16)} Thêm tài liệu PDF đầu tiên</button>
        </div>`;
      }
      // Khi chọn một thiết bị có nhiều Model (VD: VITEK 2 Compact & VITEK COMPACT PRO) và đang xem "Tất cả", tự động chia tách rõ thành từng mục theo Model!
      if (selectedProdObj && prodModels.length > 1 && modelFilter === 'all') {
        const sections = prodModels
          .map((mod) => ({
            mod,
            docs: filteredManuals.filter((doc) => itemMatchesModel(doc, mod.id))
          }))
          .filter((sec) => sec.docs.length > 0);
        if (sections.length > 0) {
          return sections
            .map((sec) => `
              <section class="model-section">
                <div class="model-section-header" style="--model-accent:${sec.mod.accent || selectedProdObj.accent};">
                  <div>
                    <div class="model-section-title">
                      <span>${escapeHTML(sec.mod.name)}</span>
                      <span class="badge badge-neutral">${sec.docs.length} tài liệu</span>
                    </div>
                    ${sec.mod.desc ? `<div class="model-section-desc">${escapeHTML(sec.mod.desc)}</div>` : ''}
                  </div>
                  <button type="button" class="btn btn-sm btn-ghost btn-focus-model" data-mid="${sec.mod.id}">Chỉ xem mục này →</button>
                </div>
                <div class="grid-3">
                  ${sec.docs.map((m) => renderManualCard(m, offlineIds.has(m.id))).join('')}
                </div>
              </section>
            `)
            .join('');
        }
      }
      return `<div class="grid-3">${filteredManuals.map((m) => renderManualCard(m, offlineIds.has(m.id))).join('')}</div>`;
    };

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Thư viện Manual &amp; IFU Hóa chất (PDF)</h1>
          <p>Quản lý User Manual, Service Manual, <strong>IFU Hóa chất (Reagent)</strong> cho các máy có dùng hóa chất và tài liệu CLSI/EUCAST — đọc trực tiếp &amp; dịch song ngữ Tiếng Việt.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" id="btn-upload-manual">${icon('upload', 16)} Tải lên tài liệu PDF</button>
        </div>
      </div>

      ${selectedProdObj && prodModels.length > 1 ? `
        <div class="model-filter-bar" id="manual-model-bar">
          <span class="model-filter-label">Chọn Model (${escapeHTML(selectedProdObj.shortName)}):</span>
          <button type="button" class="model-pill ${modelFilter === 'all' ? 'active' : ''}" data-mid="all">Tất cả theo mục (${byProduct.length})</button>
          ${prodModels.map((mod) => {
            const cnt = byProduct.filter((doc) => itemMatchesModel(doc, mod.id)).length;
            return `<button type="button" class="model-pill ${modelFilter === mod.id ? 'active' : ''}" data-mid="${mod.id}">${escapeHTML(mod.shortName)} (${cnt})</button>`;
          }).join('')}
        </div>
      ` : ''}

      <div class="tabs" id="manual-cat-tabs">
        <button class="tab-btn ${categoryFilter === 'all' ? 'active' : ''}" data-cat="all">Tất cả (${countCat('all')})</button>
        <button class="tab-btn ${categoryFilter === 'user_manual' ? 'active' : ''}" data-cat="user_manual">User Manual (${countCat('user_manual')})</button>
        <button class="tab-btn ${categoryFilter === 'service_manual' ? 'active' : ''}" data-cat="service_manual">Service Manual (${countCat('service_manual')})</button>
        ${showReagentTab ? `<button class="tab-btn ${categoryFilter === 'reagent_ifu' ? 'active' : ''}" data-cat="reagent_ifu" style="${categoryFilter === 'reagent_ifu' ? '' : 'color:#7C3AED;'}">${icon('microscope', 15)} IFU Hóa chất (${countCat('reagent_ifu')})</button>` : ''}
        <button class="tab-btn ${categoryFilter === 'quick_guide' ? 'active' : ''}" data-cat="quick_guide">Quick Guide (${countCat('quick_guide')})</button>
        <button class="tab-btn ${categoryFilter === 'tech_bulletin' ? 'active' : ''}" data-cat="tech_bulletin">Bulletin / CSN (${countCat('tech_bulletin')})</button>
        <button class="tab-btn ${categoryFilter === 'clsi_eucast_docs' ? 'active' : ''}" data-cat="clsi_eucast_docs">CLSI / EUCAST (${countCat('clsi_eucast_docs')})</button>
      </div>

      ${selectedProdObj && selectedProdObj.hasReagents && categoryFilter === 'reagent_ifu' ? `
        <div class="card" style="margin-bottom:16px; border-left:4px solid #7C3AED; background:rgba(124,58,237,0.05); padding:12px 16px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
          <div>
            <strong style="color:#7C3AED;">Mục IFU Hóa chất (Reagent) — ${escapeHTML(selectedProdObj.name)}</strong>
            <div style="font-size:12.5px; color:var(--text-secondary);">Nhóm hóa chất / vật tư: <strong>${escapeHTML(selectedProdObj.reagentLabel)}</strong></div>
          </div>
          <button class="btn btn-sm btn-primary" id="btn-upload-reagent-ifu">${icon('upload', 14)} Thêm IFU Hóa chất cho ${escapeHTML(selectedProdObj.shortName)}</button>
        </div>
      ` : ''}

      <div class="card" style="margin-bottom:18px; background:linear-gradient(135deg, rgba(11,61,145,0.05), rgba(2,132,199,0.06)); border-color:rgba(2,132,199,0.25);">
        <div style="font-size:13px; font-weight:700; margin-bottom:8px; display:flex; align-items:center; gap:7px;">
          ${icon('search', 16)} Tìm kiếm tài liệu theo tên / mã thẻ / phiên bản &amp; tìm toàn văn PDF (${pdfPages.length} trang đã lập chỉ mục)
        </div>
        <div class="filter-bar" style="margin-bottom:0;">
          <div class="search-box">
            ${icon('search', 16)}
            <input type="text" class="input" id="manual-fulltext-input" placeholder="Tìm nhanh (VD: AST-N415, FA Plus, BCID2, Service Manual, M100, 10.0, Error Code)..." value="${escapeHTML(fullTextQuery)}" />
          </div>
          <select class="select" id="manual-prod-filter" style="width:210px;">
            <option value="all">Tất cả 7 thiết bị &amp; CLSI</option>
            ${PRODUCTS.map((p) => `<option value="${p.id}" ${productFilter === p.id ? 'selected' : ''}>${escapeHTML(p.shortName)}${p.hasReagents ? '' : ' (Phần mềm)'}</option>`).join('')}
            <option value="clsi_eucast" ${productFilter === 'clsi_eucast' ? 'selected' : ''}>CLSI / EUCAST</option>
          </select>
        </div>
      </div>

      ${fullTextQuery.trim().length >= 2 ? `
        <div class="card" style="margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <h3 style="margin:0; font-size:15.5px;">Kết quả tìm trong nội dung PDF (${searchHits.length} trang khớp)</h3>
            <button class="btn btn-ghost btn-sm" id="btn-clear-ft">Xóa tìm kiếm</button>
          </div>
          ${searchHits.length === 0
            ? `<div class="empty-state" style="padding:24px;"><p>Không tìm thấy cụm từ "${escapeHTML(fullTextQuery)}" trong các tài liệu PDF đã nạp.</p></div>`
            : `<div style="display:flex; flex-direction:column; gap:10px;">
                ${searchHits.map((hit) => {
                  const prodName = hit.productId === 'clsi_eucast' ? 'CLSI / EUCAST' : (PRODUCT_MAP[hit.productId]?.shortName || hit.productId);
                  return `
                    <div class="card-interactive" data-open-hit="${hit.manualId}" data-hit-page="${hit.page}" style="padding:12px 14px; border:1px solid var(--border-subtle); border-radius:10px; background:var(--bg-surface-2);">
                      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:5px;">
                        <span class="badge badge-info">Trang ${hit.page}</span>
                        <span class="badge badge-neutral">${escapeHTML(prodName)}</span>
                        <strong style="font-size:14px;">${escapeHTML(hit.manualTitle)}</strong>
                      </div>
                      <div style="font-size:13px; color:var(--text-secondary);">${highlightTermsHTML(hit.snippet, fullTextQuery)}</div>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </div>
      ` : ''}

      ${renderManualListHTML()}
    `;

    // Events
    const openUpload = (defaultCat = 'service_manual') =>
      openManualUploadModal(app, productFilter !== 'all' ? productFilter : 'vitek2', draw, defaultCat);
    container.querySelector('#btn-upload-manual').addEventListener('click', () =>
      openUpload(categoryFilter === 'reagent_ifu' ? 'reagent_ifu' : 'service_manual')
    );
    const uploadIfuBtn = container.querySelector('#btn-upload-reagent-ifu');
    if (uploadIfuBtn) uploadIfuBtn.addEventListener('click', () => openUpload('reagent_ifu'));
    const emptyBtn = container.querySelector('#btn-empty-upload');
    if (emptyBtn) emptyBtn.addEventListener('click', () => openUpload(categoryFilter === 'reagent_ifu' ? 'reagent_ifu' : 'service_manual'));

    container.querySelectorAll('#manual-model-bar .model-pill, .btn-focus-model').forEach((btn) => {
      btn.addEventListener('click', () => {
        modelFilter = btn.dataset.mid;
        app.filters.manualModelId = modelFilter;
        draw();
      });
    });

    container.querySelectorAll('#manual-cat-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        categoryFilter = btn.dataset.cat;
        app.filters.manualCategory = categoryFilter;
        draw();
      });
    });

    const ftInput = container.querySelector('#manual-fulltext-input');
    ftInput.addEventListener('input', (e) => {
      fullTextQuery = e.target.value;
      draw();
      const el = container.querySelector('#manual-fulltext-input');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });

    const clearFt = container.querySelector('#btn-clear-ft');
    if (clearFt) {
      clearFt.addEventListener('click', () => {
        fullTextQuery = '';
        draw();
      });
    }

    container.querySelector('#manual-prod-filter').addEventListener('change', (e) => {
      productFilter = e.target.value;
      modelFilter = 'all';
      app.filters.manualProductId = productFilter;
      app.filters.manualModelId = 'all';
      // Nếu chọn máy không dùng reagent (như MAESTRIA) mà đang ở tab reagent_ifu thì chuyển về all
      if (PRODUCT_MAP[productFilter]?.hasReagents === false && categoryFilter === 'reagent_ifu') {
        categoryFilter = 'all';
        app.filters.manualCategory = 'all';
      }
      draw();
    });

    // Click full-text hit -> open PDF right at that page!
    container.querySelectorAll('[data-open-hit]').forEach((el) => {
      el.addEventListener('click', () => {
        const manual = app.state.manuals.find((m) => m.id === el.dataset.openHit);
        if (!manual) return;
        openPdfViewer(manual, Number(el.dataset.hitPage) || 1, {
          highlightQuery: fullTextQuery,
          onCreateCaseFromPage: (m, pg) => openTroubleshootingForm(app, null, {
            defaultProductId: m.productId === 'clsi_eucast' ? 'vitek2' : m.productId,
            manualId: m.id,
            manualPage: pg,
            manualRef: `${m.title} - Trang ${pg}`
          })
        });
      });
    });

    // Open PDF card
    container.querySelectorAll('.btn-read-manual').forEach((btn) => {
      btn.addEventListener('click', () => {
        const manual = app.state.manuals.find((m) => m.id === btn.dataset.id);
        if (!manual) return;
        openPdfViewer(manual, 1, {
          onCreateCaseFromPage: (m, pg) => openTroubleshootingForm(app, null, {
            defaultProductId: m.productId === 'clsi_eucast' ? 'vitek2' : m.productId,
            manualId: m.id,
            manualPage: pg,
            manualRef: `${m.title} - Trang ${pg}`
          })
        });
      });
    });

    // Open PDF card directly in Bilingual Vietnamese Translate mode
    container.querySelectorAll('.btn-translate-manual').forEach((btn) => {
      btn.addEventListener('click', () => {
        const manual = app.state.manuals.find((m) => m.id === btn.dataset.id);
        if (!manual) return;
        openPdfViewer(manual, 1, {
          autoTranslate: true,
          onCreateCaseFromPage: (m, pg) => openTroubleshootingForm(app, null, {
            defaultProductId: m.productId === 'clsi_eucast' ? 'vitek2' : m.productId,
            manualId: m.id,
            manualPage: pg,
            manualRef: `${m.title} - Trang ${pg}`
          })
        });
      });
    });

    // Lưu Offline 1 chạm vào IndexedDB (mở tức thì kể cả khi mất sóng 4G trong khoa Vi sinh)
    container.querySelectorAll('.btn-offline-manual').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        const manual = app.state.manuals.find((m) => m.id === id);
        if (!manual) return;
        if (offlineIds.has(id) && manual.bundled) {
          if (!confirm(`Gỡ bản lưu Offline của "${manual.title}" để giải phóng bộ nhớ máy?`)) return;
          await deleteItem(STORES.PDF_BLOBS, id);
          offlineIds.delete(id);
          showToast('Đã gỡ bản lưu Offline.', 'info');
          draw();
          return;
        }
        if (!manual.fileUrl) {
          showToast('Tài liệu này đã nằm sẵn cục bộ trong máy.', 'info');
          return;
        }
        btn.disabled = true;
        btn.textContent = 'Đang lưu...';
        try {
          const res = await fetch(manual.fileUrl);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const total = Number(res.headers.get('content-length')) || manual.fileSize || 0;
          let blob;
          if (res.body && res.body.getReader) {
            const reader = res.body.getReader();
            const chunks = [];
            let loaded = 0;
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              chunks.push(value);
              loaded += value.byteLength;
              if (total > 0) {
                btn.textContent = `${Math.min(100, Math.round((loaded / total) * 100))}%`;
              }
            }
            blob = new Blob(chunks, { type: 'application/pdf' });
          } else {
            blob = await res.blob();
          }
          await putItem(STORES.PDF_BLOBS, { id: manual.id, blob });
          offlineIds.add(id);
          showToast(`Đã lưu Offline "${manual.title}" (${formatFileSize(blob.size)}) — mở tức thì không cần mạng!`, 'success', 4000);
          draw();
        } catch (err) {
          showToast(`Không lưu được Offline: ${err.message}`, 'error');
          btn.disabled = false;
          btn.innerHTML = `${icon('cloud', 14)} Offline`;
        }
      });
    });

    // Download PDF (hỗ trợ cả file trong IndexedDB lẫn file tích hợp từ thư viện BMX)
    container.querySelectorAll('.btn-dl-manual').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const manual = app.state.manuals.find((m) => m.id === btn.dataset.id);
        if (!manual) return;
        const blobRec = await getById(STORES.PDF_BLOBS, btn.dataset.id);
        if (blobRec?.blob) {
          const url = URL.createObjectURL(blobRec.blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = manual.fileName || `${manual.title}.pdf`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          return;
        }
        if (manual.fileUrl) {
          const a = document.createElement('a');
          a.href = manual.fileUrl;
          a.download = manual.fileName || `${manual.title}.pdf`;
          a.click();
          return;
        }
        showToast('Không tìm thấy dữ liệu tệp PDF.', 'error');
      });
    });

    // Delete Manual
    container.querySelectorAll('.btn-del-manual').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Xóa tài liệu PDF này và toàn bộ chỉ mục tìm kiếm của nó?')) return;
        const id = btn.dataset.id;
        await deleteItem(STORES.MANUALS, id);
        await deleteItem(STORES.PDF_BLOBS, id);
        await deletePdfPagesByManual(id);
        await app.reloadState();
        showToast('Đã xóa tài liệu PDF.', 'info');
        draw();
      });
    });
  };

  refreshOfflineIds().then(draw);

  if (options.openUploadFocus) {
    openManualUploadModal(app, productFilter !== 'all' ? productFilter : 'vitek2', draw);
  }
}

function renderManualCard(m, isSavedOffline = false) {
  const prod = m.productId === 'clsi_eucast'
    ? { shortName: 'CLSI / EUCAST', accent: '#4F46E5', bgTint: 'rgba(79,70,229,0.12)' }
    : (PRODUCT_MAP[m.productId] || { shortName: m.productId, accent: '#0B3D91', bgTint: 'var(--brand-soft)' });
  const cat = MANUAL_CATEGORIES.find((c) => c.id === m.category) || { label: m.category, color: '#475569' };
  const modelBadges = inferItemModelIds(m)
    .map((mid) => getModelMeta(m.productId, mid))
    .filter(Boolean);

  return `
    <div class="card" style="display:flex; flex-direction:column; gap:10px;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:5px;">
          <span class="badge" style="background:${prod.bgTint}; color:${prod.accent};">${escapeHTML(prod.shortName)}</span>
          ${modelBadges.map((mod) => `<span class="badge badge-neutral" style="font-size:10.5px; border-color:${mod.accent || 'var(--border-strong)'}40; color:${mod.accent || 'var(--text-secondary)'};">${escapeHTML(mod.shortName)}</span>`).join('')}
        </div>
        <span class="badge" style="background:rgba(15,23,42,0.06); color:${cat.color};">${escapeHTML(cat.label)}</span>
      </div>
      <div style="flex:1;">
        <h3 style="margin:0 0 4px; font-size:15px; line-height:1.35;">${escapeHTML(m.title)}</h3>
        <div style="font-size:12px; color:var(--text-muted); display:flex; flex-wrap:wrap; gap:8px;">
          ${m.version ? `<span>Phiên bản: <strong>${escapeHTML(m.version)}</strong></span>` : ''}
          ${m.year ? `<span>Năm: <strong>${escapeHTML(m.year)}</strong></span>` : ''}
        </div>
        ${m.notes ? `<p style="font-size:12.5px; color:var(--text-secondary); margin:6px 0 0;">${escapeHTML(m.notes)}</p>` : ''}
      </div>
      <div style="font-size:12px; color:var(--text-muted); padding-top:8px; border-top:1px solid var(--border-subtle); display:flex; justify-content:space-between;">
        <span>${m.pageCount ? `${m.pageCount} trang • ` : ''}${formatFileSize(m.fileSize)}</span>
        <span>${isSavedOffline ? '✅ Đã lưu Offline' : m.cloudSynced ? '☁️ Cloud' : m.bundled ? '📂 Thư viện BMX' : '💾 Cục bộ'}</span>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm btn-read-manual" data-id="${m.id}" style="flex:1;">${icon('book', 14)} Đọc PDF</button>
        <button class="btn btn-secondary btn-sm btn-translate-manual" data-id="${m.id}" title="Mở chế độ song ngữ & Dịch sang Tiếng Việt">${icon('languages', 14)} Dịch VI</button>
        ${m.bundled ? `<button class="btn btn-sm ${isSavedOffline ? 'btn-ghost' : 'btn-secondary'} btn-offline-manual" data-id="${m.id}" title="${isSavedOffline ? 'Đã lưu sẵn trong máy (bấm để gỡ bản Offline)' : 'Tải sẵn PDF vào máy để mở không cần mạng 4G'}" style="${isSavedOffline ? 'color:#059669; border-color:rgba(5,150,105,0.35);' : ''}">${isSavedOffline ? '✓ Offline' : 'Lưu Offline'}</button>` : ''}
        <button class="btn-icon btn-dl-manual" data-id="${m.id}" title="Tải về máy">${icon('download', 15)}</button>
        <button class="btn-icon btn-del-manual" data-id="${m.id}" title="Xóa">${icon('trash', 15)}</button>
      </div>
    </div>
  `;
}

export function openManualUploadModal(app, defaultProduct = 'vitek2', onUploaded = () => {}, defaultCategory = 'service_manual') {
  let selectedFile = null;

  const bodyHTML = `
    <form id="manual-upload-form" class="form-grid">
      <div class="form-group full">
        <div class="dropzone" id="pdf-dropzone">
          ${icon('upload', 28)}
          <div style="font-weight:700; margin-top:8px;" id="dz-label">Kéo thả file PDF vào đây hoặc bấm để chọn file</div>
          <div class="form-hint" style="margin-top:4px;">Hỗ trợ User Manual, Service Manual, CLSI M100, EUCAST PDF — tự động trích xuất văn bản tìm kiếm từng trang</div>
          <input type="file" accept="application/pdf,.pdf" id="pdf-file-input" class="hidden" />
        </div>
      </div>

      <div class="form-group full">
        <label>Tên hiển thị tài liệu *</label>
        <input class="input" name="title" id="mu-title" required placeholder="VD: VITEK 2 Compact Service Manual Rev 4" />
      </div>
      <div class="form-group">
        <label>Thiết bị / Phạm vi *</label>
        <select class="select" name="productId" id="mu-product">
          ${PRODUCTS.map((p) => `<option value="${p.id}" ${p.id === defaultProduct ? 'selected' : ''}>${escapeHTML(p.name)}</option>`).join('')}
          <option value="clsi_eucast" ${defaultProduct === 'clsi_eucast' ? 'selected' : ''}>CLSI / EUCAST (Tiêu chuẩn vi sinh)</option>
        </select>
      </div>
      <div class="form-group" id="mu-model-wrap">
        <label>Model thiết bị (nếu có)</label>
        <select class="select" name="modelId" id="mu-model"></select>
      </div>
      <div class="form-group">
        <label>Phân loại tài liệu *</label>
        <select class="select" name="category" id="mu-category">
          ${MANUAL_CATEGORIES.map((c) => `<option value="${c.id}" ${c.id === defaultCategory ? 'selected' : ''}>${escapeHTML(c.label)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Phiên bản (Version / Rev)</label>
        <input class="input" name="version" placeholder="VD: v9.02, Rev D, M100 Ed36..." />
      </div>
      <div class="form-group">
        <label>Năm phát hành</label>
        <input class="input" name="year" placeholder="VD: 2026" value="2026" />
      </div>
      <div class="form-group full">
        <label>Ghi chú thêm</label>
        <input class="input" name="notes" placeholder="VD: Bản có sơ đồ mạch khí nén và bảng mã lỗi đầy đủ" />
      </div>

      <div class="form-group full hidden" id="mu-progress-box">
        <div style="display:flex; justify-content:space-between; font-size:12.5px; font-weight:600;">
          <span id="mu-progress-text">Đang phân tích và lập chỉ mục văn bản PDF...</span>
          <span id="mu-progress-pct">0%</span>
        </div>
        <div class="progress-bar-wrap"><div class="progress-bar-fill" id="mu-progress-bar" style="width:0%;"></div></div>
      </div>

      <div class="form-group full modal-footer" style="margin-top:4px;">
        <button type="button" class="btn btn-secondary" id="mu-cancel-btn">Hủy</button>
        <button type="submit" class="btn btn-primary" id="mu-submit-btn">${icon('upload', 16)} Lưu & Lập chỉ mục PDF</button>
      </div>
    </form>
  `;

  openModal({
    title: 'Nạp tài liệu Manual PDF mới',
    size: 'md',
    bodyHTML,
    onMount: (root, close) => {
      const dropzone = root.querySelector('#pdf-dropzone');
      const fileInput = root.querySelector('#pdf-file-input');
      const dzLabel = root.querySelector('#dz-label');
      const titleInput = root.querySelector('#mu-title');
      const prodSel = root.querySelector('#mu-product');
      const modelWrap = root.querySelector('#mu-model-wrap');
      const modelSel = root.querySelector('#mu-model');

      const syncModelOptions = () => {
        const models = getProductModels(prodSel.value);
        if (!models.length) {
          modelWrap.classList.add('hidden');
          modelSel.innerHTML = '<option value="">—</option>';
          return;
        }
        modelWrap.classList.remove('hidden');
        modelSel.innerHTML = `<option value="">Tự động nhận diện theo tên</option>` +
          models.map((m) => `<option value="${m.id}">${escapeHTML(m.name)}</option>`).join('');
      };
      syncModelOptions();
      prodSel.addEventListener('change', syncModelOptions);

      const handleFile = (file) => {
        if (!file) return;
        if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
          showToast('Vui lòng chọn tệp định dạng PDF (.pdf).', 'error');
          return;
        }
        selectedFile = file;
        dzLabel.textContent = `Đã chọn: ${file.name} (${formatFileSize(file.size)})`;
        if (!titleInput.value.trim()) {
          titleInput.value = file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ');
        }
      };

      dropzone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => handleFile(e.target.files?.[0]));
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('drag-over');
      });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('drag-over');
        handleFile(e.dataTransfer.files?.[0]);
      });

      root.querySelector('#mu-cancel-btn').addEventListener('click', close);

      root.querySelector('#manual-upload-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!selectedFile) {
          showToast('Vui lòng chọn file PDF trước khi lưu.', 'error');
          return;
        }

        const submitBtn = root.querySelector('#mu-submit-btn');
        const progressBox = root.querySelector('#mu-progress-box');
        const progressText = root.querySelector('#mu-progress-text');
        const progressPct = root.querySelector('#mu-progress-pct');
        const progressBar = root.querySelector('#mu-progress-bar');

        submitBtn.disabled = true;
        progressBox.classList.remove('hidden');

        try {
          const fd = new FormData(e.target);
          const id = generateId('man');
          const arrayBuffer = await selectedFile.arrayBuffer();

          let pageCount = 0;
          let pageRecords = [];

          try {
            const extracted = await extractPdfPages(arrayBuffer, (done, total) => {
              const pct = Math.round((done / total) * 100);
              progressText.textContent = `Đang trích xuất văn bản trang ${done}/${total}...`;
              progressPct.textContent = `${pct}%`;
              progressBar.style.width = `${pct}%`;
            });
            pageCount = extracted.pageCount;
            pageRecords = extracted.pages.map((p) => ({
              id: `${id}_p${p.page}`,
              manualId: id,
              page: p.page,
              text: p.text
            }));
          } catch (pdfErr) {
            console.warn('PDF text extraction warning:', pdfErr);
            showToast('Lưu PDF thành công (không trích xuất được lớp văn bản — có thể là file scan ảnh).', 'info');
          }

          progressText.textContent = 'Đang lưu tệp PDF vào bộ nhớ cục bộ...';
          const meta = {
            id,
            title: String(fd.get('title') || selectedFile.name).trim(),
            productId: String(fd.get('productId')),
            modelId: String(fd.get('modelId') || '').trim() || undefined,
            category: String(fd.get('category')),
            version: String(fd.get('version') || '').trim(),
            year: String(fd.get('year') || '').trim(),
            notes: String(fd.get('notes') || '').trim(),
            fileName: selectedFile.name,
            fileSize: selectedFile.size,
            pageCount,
            storagePath: `${id}.pdf`,
            cloudSynced: false,
            uploadedAt: new Date().toISOString()
          };

          const pdfBlob = new Blob([arrayBuffer], { type: 'application/pdf' });
          await putItem(STORES.PDF_BLOBS, { id, blob: pdfBlob });
          await putItem(STORES.MANUALS, meta);
          if (pageRecords.length > 0) {
            await putMany(STORES.PDF_PAGES, pageRecords);
          }

          await app.reloadState();
          close();
          showToast(`Đã nạp "${meta.title}" (${pageCount} trang đã sẵn sàng tìm kiếm)!`, 'success');
          onUploaded();
        } catch (err) {
          submitBtn.disabled = false;
          showToast(`Lỗi khi lưu tài liệu PDF: ${err.message}`, 'error');
        }
      });
    }
  });
}
