// Kho Mã lỗi & Quy trình Troubleshooting cho 7 hệ thống bioMérieux
// Thiết kế Master-Detail trực quan: Bấm chọn từng Mã lỗi bên trái => Xem ngay Mô tả lỗi, Nguyên nhân & Cách xử lý từng bước bên phải!

import {
  PRODUCTS,
  PRODUCT_MAP,
  getProductModels,
  getModelMeta,
  inferItemModelIds,
  itemMatchesModel
} from '../data/products.js';
import { icon } from '../components/icons.js';
import { openModal, showToast } from '../components/toast.js';
import { openPdfViewer, downloadManualPdf } from '../components/pdf-viewer.js';
import { openTranslateTextModal } from '../components/translate-modal.js';
import { STORES, putItem, deleteItem, generateId } from '../services/db.js';
import { escapeHTML, normalizeText } from '../services/pdf-service.js';
import {
  scheduleAutoSync,
  recordDeletedTsId,
  unrecordDeletedTsId
} from '../services/github-sync-service.js';

async function compressImageToDataUrl(file, maxWidth = 1024) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function numericCodeSortKey(code = '') {
  const m = String(code).match(/\d+/);
  return m ? parseInt(m[0], 10) : 999999;
}

export function renderTroubleshooting(container, app, options = {}) {
  let activeProduct = options.productId || app.filters.productId || 'all';
  let modelFilter = options.modelId || app.filters.modelId || 'all';
  let searchQuery = app.filters.tsQuery || '';
  let severityFilter = 'all';
  let groupFilter = 'all'; // 'all' | 'instrument' | 'operator'
  let selectedId = options.selectedId || null;

  const draw = () => {
    const allItems = app.state.troubleshooting || [];
    const normQ = normalizeText(searchQuery.trim());

    const selectedProd = activeProduct !== 'all' ? PRODUCT_MAP[activeProduct] : null;
    const prodModels = selectedProd ? getProductModels(selectedProd.id) : [];
    const selectableModels = prodModels.filter((m) => !m.isShared);
    if (modelFilter !== 'all' && !prodModels.some((m) => m.id === modelFilter)) {
      modelFilter = 'all';
      app.filters.modelId = 'all';
    }

    // Tự động làm sáng nút thiết bị / model đang chọn trên Sidebar bên trái
    app.syncSidebarActiveState?.();

    const byProductAll = allItems.filter((item) => activeProduct === 'all' || item.productId === activeProduct);
    const byProduct = byProductAll.filter((item) => itemMatchesModel(item, modelFilter));
    const hasGroups = byProduct.some((x) => x.errorGroup === 'instrument' || x.errorGroup === 'operator' || x.errorGroup === 'software');
    const instrumentCnt = byProduct.filter((x) => x.errorGroup === 'instrument').length;
    const operatorCnt = byProduct.filter((x) => x.errorGroup === 'operator').length;
    const softwareCnt = byProduct.filter((x) => x.errorGroup === 'software').length;

    const filtered = byProduct
      .filter((item) => {
        if (hasGroups && groupFilter !== 'all' && item.errorGroup !== groupFilter) return false;
        if (severityFilter !== 'all' && item.severity !== severityFilter) return false;
        if (!normQ) return true;
        const haystack = normalizeText(
          `${item.code} ${item.title} ${item.viTitle || ''} ${item.enTitle || ''} ${item.subsystem} ${item.symptoms} ${item.causes} ${(item.steps || []).join(' ')} ${(item.tags || []).join(' ')} ${item.manualRef}`
        );
        return haystack.includes(normQ);
      })
      .sort((a, b) => {
        // Ưu tiên khớp chính xác số mã lỗi (hoặc tag số mã trong dải) lên đầu khi đang tìm kiếm
        if (normQ) {
          const aExact = normalizeText(a.code || '') === normQ || (a.tags || []).some((t) => normalizeText(t) === normQ) ? 0 : 1;
          const bExact = normalizeText(b.code || '') === normQ || (b.tags || []).some((t) => normalizeText(t) === normQ) ? 0 : 1;
          if (aExact !== bExact) return aExact - bExact;
        }
        const prodDiff = (a.productId || '').localeCompare(b.productId || '');
        if (prodDiff !== 0) return prodDiff;
        const numDiff = numericCodeSortKey(a.code) - numericCodeSortKey(b.code);
        if (numDiff !== 0) return numDiff;
        return (a.code || '').localeCompare(b.code || '');
      });

    if (filtered.length > 0 && !filtered.some((x) => x.id === selectedId)) {
      selectedId = filtered[0].id;
    } else if (filtered.length === 0) {
      selectedId = null;
    }

    const activeItem = filtered.find((x) => x.id === selectedId) || null;
    const activeModelMeta = selectedProd && modelFilter !== 'all' ? getModelMeta(selectedProd.id, modelFilter) : null;
    const prodManuals = selectedProd
      ? (app.state.manuals || []).filter((m) => {
          const prodMatch = m.productId === selectedProd.id || (Array.isArray(m.alsoForProducts) && m.alsoForProducts.includes(selectedProd.id));
          if (!prodMatch) return false;
          if (modelFilter !== 'all') return itemMatchesModel(m, modelFilter);
          return true;
        })
      : [];
    const grpLabelInst =
      activeProduct === 'bactalert3d'
        ? 'Lỗi Thiết bị & Trạng thái (1 – 820)'
        : activeProduct === 'vitek2'
        ? (modelFilter === 'v2-compact-pro'
            ? 'Phần cứng, Bo mạch & Cơ khí (1–5011)'
            : 'Lỗi Thiết bị & Phần cứng (Compact / PRO)')
        : activeProduct === 'virtuo'
        ? 'Lỗi Thiết bị & Robot'
        : activeProduct === 'filmarray'
        ? 'Chẩn đoán (1012–7003) & Phần cứng Module'
        : activeProduct === 'vidas'
        ? 'Phần cứng, NSH & Phân khoang (C001–C050)'
        : activeProduct === 'vitekms'
        ? 'Chân không, Laser, HV & Phần cứng'
        : activeProduct === 'maestria'
        ? 'Kết nối Thiết bị, LIS & Tháp đèn'
        : 'Lỗi Thiết bị & Phần cứng';
    const grpLabelOp =
      activeProduct === 'bactalert3d'
        ? 'Lỗi Thao tác Vận hành (901 – 967)'
        : activeProduct === 'vitek2'
        ? 'Lỗi Thẻ, Cassette & Can thiệp (Card / Intervention)'
        : activeProduct === 'virtuo'
        ? 'Lỗi Chai & Nạp/Xuất'
        : activeProduct === 'filmarray'
        ? 'Túi hóa chất, Chứng nội & Khử nhiễm'
        : activeProduct === 'vidas'
        ? 'Hút mẫu, Hiệu chuẩn & QC (C009–C201)'
        : activeProduct === 'vitekms'
        ? 'Phổ khối, Hiệu chuẩn & Định danh'
        : activeProduct === 'maestria'
        ? 'Cấy máu, ID/AST, MDRO & CLARION'
        : 'Lỗi Vận hành / Thẻ / Can thiệp';
    const grpLabelSw =
      activeProduct === 'virtuo'
        ? 'Phần mềm & Kết nối LIS/MYLA/MAESTRIA'
        : activeProduct === 'filmarray'
        ? 'Phần mềm, Lưu trữ, Máy in & Mạng'
        : activeProduct === 'vidas'
        ? 'Phần mềm, LIS/BCI & Gateway (C104–C304)'
        : activeProduct === 'vitekms'
        ? 'Supervision (AS001–AS304) & Phần mềm'
        : activeProduct === 'maestria'
        ? 'Nâng cấp, ActiveMQ, Notification & Bảo mật'
        : activeProduct === 'vitek2'
        ? 'Firmware, EVOTerm, IOLAN LIS & RSBR'
        : 'Lỗi Phần mềm & Kết nối';

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Kho Mã lỗi &amp; Hướng dẫn Troubleshooting</h1>
          <p>Chọn thiết bị và bấm vào từng mã lỗi cụ thể để xem ngay <strong>Mô tả lỗi → Nguyên nhân → Cách xử lý từng bước</strong>.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" id="btn-new-ts">${icon('plus', 16)} Thêm mã lỗi mới</button>
        </div>
      </div>

      <div class="chip-row" id="ts-product-chips">
        <button class="chip ${activeProduct === 'all' ? 'active' : ''}" data-pid="all" data-mid="all">Tất cả (${allItems.length})</button>
        ${PRODUCTS.map((p) => {
          const pItems = allItems.filter((x) => x.productId === p.id);
          const pModels = (p.models || []).filter((m) => !m.isShared);
          // Nếu hệ thống có >= 2 Model mang 2 bộ mã lỗi độc lập (như VITEK 2 Compact vs VITEK COMPACT PRO) -> tách hẳn thành chip riêng ngay trên thanh chọn!
          const distinctModelCounts = pModels.map((m) => ({
            model: m,
            cnt: pItems.filter((item) => itemMatchesModel(item, m.id)).length
          }));
          const hasSplitCodeSets =
            distinctModelCounts.filter((x) => x.cnt > 0).length >= 2 &&
            distinctModelCounts.every((x) => x.cnt < pItems.length);
          if (hasSplitCodeSets) {
            return distinctModelCounts
              .map(({ model, cnt }) => {
                const isActive = activeProduct === p.id && modelFilter === model.id;
                return `<button class="chip ${isActive ? 'active' : ''}" data-pid="${p.id}" data-mid="${model.id}">${escapeHTML(model.shortName)} (${cnt})</button>`;
              })
              .join('');
          }
          return `<button class="chip ${activeProduct === p.id ? 'active' : ''}" data-pid="${p.id}" data-mid="all">${escapeHTML(p.shortName)} (${pItems.length})</button>`;
        }).join('')}
      </div>

      ${selectedProd && selectableModels.length > 1 ? `
        <div class="model-filter-bar" id="ts-model-bar">
          <span class="model-filter-label">Chọn Model (${escapeHTML(selectedProd.shortName)}):</span>
          ${selectableModels.map((mod) => {
            const cnt = byProductAll.filter((item) => itemMatchesModel(item, mod.id)).length;
            return `<button type="button" class="model-pill ${modelFilter === mod.id ? 'active' : ''}" data-mid="${mod.id}">${escapeHTML(mod.shortName)} (${cnt})</button>`;
          }).join('')}
          <button type="button" class="model-pill ${modelFilter === 'all' ? 'active' : ''}" data-mid="all">Gộp tất cả (${byProductAll.length})</button>
        </div>
      ` : ''}

      ${selectedProd ? `
        <div class="card" style="margin-bottom:14px; border-left:4px solid ${activeModelMeta?.accent || selectedProd.accent}; background:var(--bg-surface); padding:14px 16px;">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:6px;">
            <div>
              <strong style="font-size:15.5px;">${escapeHTML(activeModelMeta ? activeModelMeta.name : selectedProd.name)}</strong>
              <span class="badge badge-neutral" style="margin-left:8px;">${escapeHTML(selectedProd.category)}</span>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-sm btn-secondary" id="prod-open-manuals">${icon('book', 14)} Manual (${escapeHTML(activeModelMeta ? activeModelMeta.shortName : selectedProd.shortName)})</button>
              ${selectedProd.hasReagents ? `<button class="btn btn-sm btn-secondary" id="prod-open-ifu" style="color:#7C3AED; border-color:rgba(124,58,237,0.35);">${icon('microscope', 14)} IFU Hóa chất (${escapeHTML(selectedProd.reagentLabel)})</button>` : ''}
              <button class="btn btn-sm btn-secondary" id="prod-ask-ai">${icon('sparkles', 14)} Hỏi AI</button>
            </div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:4px 12px;">
            ${selectedProd.quickChecks.map((q) => `<div style="font-size:12.3px; color:var(--text-secondary);">• ${escapeHTML(q)}</div>`).join('')}
          </div>
        </div>
      ` : ''}

      ${hasGroups ? `
        <div class="tabs" id="ts-group-tabs" style="margin-bottom:14px;">
          <button class="tab-btn ${groupFilter === 'all' ? 'active' : ''}" data-grp="all">Tất cả mã lỗi (${byProduct.length})</button>
          <button class="tab-btn ${groupFilter === 'instrument' ? 'active' : ''}" data-grp="instrument">${icon('alert', 15)} ${grpLabelInst} (${instrumentCnt})</button>
          <button class="tab-btn ${groupFilter === 'operator' ? 'active' : ''}" data-grp="operator">${icon('wrench', 15)} ${grpLabelOp} (${operatorCnt})</button>
          ${softwareCnt > 0 ? `<button class="tab-btn ${groupFilter === 'software' ? 'active' : ''}" data-grp="software">${icon('settings', 15)} ${grpLabelSw} (${softwareCnt})</button>` : ''}
        </div>
      ` : ''}

      <div class="filter-bar">
        <div class="search-box">
          ${icon('search', 16)}
          <input type="text" class="input" id="ts-search-input" placeholder="Gõ số mã lỗi (VD: 41, 43, 110, 165, 242, 60, 963) hoặc từ khóa (robot jam, blood level, vacuum, sealer, maestria)..." value="${escapeHTML(searchQuery)}" />
        </div>
        <select class="select" id="ts-severity-select" style="width:185px;">
          <option value="all" ${severityFilter === 'all' ? 'selected' : ''}>Mọi mức độ (${filtered.length})</option>
          <option value="critical" ${severityFilter === 'critical' ? 'selected' : ''}>Nghiêm trọng (Critical)</option>
          <option value="warning" ${severityFilter === 'warning' ? 'selected' : ''}>Cảnh báo (Warning)</option>
          <option value="info" ${severityFilter === 'info' ? 'selected' : ''}>Trạng thái / Hướng dẫn</option>
        </select>
      </div>

      ${filtered.length === 0
        ? `<div class="card empty-state" style="text-align:left; padding:22px;">
            <div style="text-align:center; margin-bottom:${prodManuals.length ? '18px' : '0'};">
              ${icon('wrench', 34)}
              <h3>Chưa có bảng mã lỗi riêng cho ${activeModelMeta ? escapeHTML(activeModelMeta.name) : selectedProd ? escapeHTML(selectedProd.name) : 'mục này'}</h3>
              <p>${prodManuals.length
                ? `Hệ thống đã có sẵn <strong>${prodManuals.length} tài liệu Manual / Service Manual / CSN PDF</strong> riêng của <strong>${escapeHTML(activeModelMeta ? activeModelMeta.name : selectedProd.shortName)}</strong> bên dưới — bạn có thể bấm mở đọc trực tiếp ngay hoặc chuyển sang mục <strong>Manual &amp; IFU</strong>.`
                : 'Thử đổi từ khóa tìm kiếm, chọn model/thiết bị khác hoặc bấm "Thêm mã lỗi mới" để lưu hướng dẫn xử lý.'}</p>
              ${prodManuals.length ? `<button class="btn btn-primary btn-sm" id="empty-open-all-manuals" style="margin-top:8px;">${icon('book', 14)} Mở Thư viện Manual &amp; IFU (${prodManuals.length} tài liệu)</button>` : ''}
            </div>
            ${prodManuals.length ? `
              <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(260px, 1fr)); gap:10px; border-top:1px solid var(--border-subtle); padding-top:16px;">
                ${prodManuals.map((m) => `
                  <div class="card card-interactive empty-manual-card" data-manual-id="${m.id}" style="padding:12px; text-align:left; display:flex; flex-direction:column; gap:5px; cursor:pointer;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <span class="badge ${m.category === 'service_manual' ? 'badge-critical' : m.category === 'reagent_ifu' ? 'badge-warning' : 'badge-info'}">${escapeHTML(m.category === 'service_manual' ? 'Service Manual' : m.category === 'user_manual' ? 'User Manual' : m.category === 'reagent_ifu' ? 'IFU Hóa chất' : 'Quick Guide')}</span>
                      <div style="display:flex; align-items:center; gap:4px;">
                        <span class="mono" style="font-size:11px; color:var(--text-muted);">${escapeHTML(m.version || '')}</span>
                        <button type="button" class="btn-icon btn-empty-dl-pdf" data-manual-id="${m.id}" title="Tải PDF về máy" style="width:26px; height:26px;">${icon('download', 13)}</button>
                      </div>
                    </div>
                    <strong style="font-size:13px; line-height:1.35;">${escapeHTML(m.title)}</strong>
                    <span style="font-size:11.5px; color:var(--text-secondary);">${escapeHTML(m.notes || '')}</span>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>`
        : `<div class="ts-master-detail">
            <aside class="ts-code-list card" id="ts-code-list">
              <div class="ts-list-header">
                <span>Danh sách mã lỗi (${filtered.length})</span>
                <span class="form-hint">Bấm để xem xử lý</span>
              </div>
              <div class="ts-list-scroll">
                ${filtered.map((item) => renderCodeRow(item, item.id === selectedId, modelFilter === 'all')).join('')}
              </div>
            </aside>

            <section class="ts-detail-panel" id="ts-detail-panel">
              ${activeItem ? renderCaseDetail(activeItem, app.state.manuals) : ''}
            </section>
          </div>`
      }
    `;

    // Product / split-model chips
    container.querySelectorAll('#ts-product-chips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeProduct = btn.dataset.pid;
        modelFilter = btn.dataset.mid || 'all';
        app.filters.productId = activeProduct;
        app.filters.modelId = modelFilter;
        groupFilter = 'all';
        selectedId = null;
        draw();
      });
    });

    // Model filter pills
    container.querySelectorAll('#ts-model-bar .model-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        modelFilter = btn.dataset.mid;
        app.filters.modelId = modelFilter;
        groupFilter = 'all';
        selectedId = null;
        draw();
      });
    });

    // Error group tabs
    container.querySelectorAll('#ts-group-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        groupFilter = btn.dataset.grp;
        selectedId = null;
        draw();
      });
    });

    const searchInput = container.querySelector('#ts-search-input');
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      app.filters.tsQuery = searchQuery;
      draw();
      const el = container.querySelector('#ts-search-input');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });

    container.querySelector('#ts-severity-select').addEventListener('change', (e) => {
      severityFilter = e.target.value;
      draw();
    });

    container.querySelector('#btn-new-ts').addEventListener('click', () => {
      openTroubleshootingForm(
        app,
        null,
        {
          defaultProductId: activeProduct !== 'all' ? activeProduct : 'bactalert3d',
          defaultModelId: modelFilter !== 'all' ? modelFilter : ''
        },
        draw
      );
    });

    if (selectedProd) {
      container.querySelector('#prod-open-manuals').addEventListener('click', () => {
        app.filters.manualProductId = selectedProd.id;
        app.filters.manualModelId = modelFilter;
        app.filters.manualCategory = 'all';
        app.navigate('manuals', { productId: selectedProd.id, modelId: modelFilter, category: 'all' });
      });
      const ifuBtn = container.querySelector('#prod-open-ifu');
      if (ifuBtn) {
        ifuBtn.addEventListener('click', () => {
          app.filters.manualProductId = selectedProd.id;
          app.filters.manualModelId = 'all';
          app.filters.manualCategory = 'reagent_ifu';
          app.navigate('manuals', { productId: selectedProd.id, modelId: 'all', category: 'reagent_ifu' });
        });
      }
      container.querySelector('#prod-ask-ai').addEventListener('click', () => {
        app.navigate('ai', { scope: selectedProd.id });
      });
    }

    container.querySelector('#empty-open-all-manuals')?.addEventListener('click', () => {
      if (!selectedProd) return;
      app.filters.manualProductId = selectedProd.id;
      app.filters.manualModelId = modelFilter;
      app.filters.manualCategory = 'all';
      app.navigate('manuals', { productId: selectedProd.id, modelId: modelFilter, category: 'all' });
    });

    container.querySelectorAll('.empty-manual-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-empty-dl-pdf')) return;
        const manual = app.state.manuals.find((m) => m.id === card.dataset.manualId);
        if (manual) openPdfViewer(manual, 1);
      });
    });

    container.querySelectorAll('.btn-empty-dl-pdf').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const manual = app.state.manuals.find((m) => m.id === btn.dataset.manualId);
        if (!manual || btn.disabled) return;
        btn.disabled = true;
        try {
          await downloadManualPdf(manual);
        } finally {
          btn.disabled = false;
        }
      });
    });

    // Bind clicking any Error Code row -> immediately update Right Detail Panel without rebuilding list scroll!
    const detailPanel = container.querySelector('#ts-detail-panel');
    const bindDetailEvents = () => {
      if (!detailPanel) return;

      detailPanel.querySelectorAll('.step-check-input').forEach((cb) => {
        cb.addEventListener('change', () => {
          cb.closest('li').classList.toggle('checked', cb.checked);
        });
      });

      const backBtn = detailPanel.querySelector('#ts-mobile-back-list');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          container.querySelector('#ts-code-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }

      detailPanel.querySelectorAll('.btn-open-manual-link').forEach((btn) => {
        btn.addEventListener('click', () => {
          const manual = app.state.manuals.find((m) => m.id === btn.dataset.manualId);
          const page = Number(btn.dataset.page) || 1;
          if (!manual) {
            showToast('Tài liệu Manual liên kết không còn trong thư viện.', 'error');
            return;
          }
          openPdfViewer(manual, page, {
            onCreateCaseFromPage: (m, pg) => openTroubleshootingForm(app, null, { defaultProductId: m.productId, manualId: m.id, manualPage: pg, manualRef: `${m.title} - Trang ${pg}` }, draw)
          });
        });

        // Tự động gắn nút tải nhanh PDF ngay cạnh mỗi nút mở tài liệu tham chiếu
        const manualId = btn.dataset.manualId;
        if (manualId && !btn.dataset.dlAttached) {
          btn.dataset.dlAttached = '1';
          const wrap = document.createElement('span');
          wrap.style.cssText = 'display:inline-flex; align-items:center; gap:3px; max-width:100%;';
          btn.parentNode.insertBefore(wrap, btn);
          wrap.appendChild(btn);

          const dlBtn = document.createElement('button');
          dlBtn.type = 'button';
          dlBtn.className = 'btn btn-sm btn-secondary btn-dl-manual-inline';
          dlBtn.dataset.manualId = manualId;
          dlBtn.title = 'Tải file PDF này về máy';
          dlBtn.style.cssText = 'padding:5px 7px;';
          dlBtn.innerHTML = icon('download', 13);
          dlBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const manual = app.state.manuals.find((m) => m.id === manualId);
            if (!manual || dlBtn.disabled) return;
            dlBtn.disabled = true;
            try {
              await downloadManualPdf(manual);
            } finally {
              dlBtn.disabled = false;
            }
          });
          wrap.appendChild(dlBtn);
        }
      });

      detailPanel.querySelectorAll('.btn-edit-ts').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = app.state.troubleshooting.find((t) => t.id === btn.dataset.id);
          if (item) openTroubleshootingForm(app, item, {}, draw);
        });
      });

      detailPanel.querySelectorAll('.btn-del-ts').forEach((btn) => {
        btn.addEventListener('click', async () => {
          if (!confirm('Bạn có chắc muốn xóa mục Troubleshooting này?')) return;
          const delId = btn.dataset.id;
          await deleteItem(STORES.TROUBLESHOOTING, delId);
          recordDeletedTsId(delId);
          await app.reloadState();
          selectedId = null;
          showToast('Đã xóa mục Troubleshooting.', 'info');
          draw();
          scheduleAutoSync(app, { reason: `Delete Troubleshooting ${delId}` });
        });
      });

      detailPanel.querySelectorAll('.btn-log-from-ts').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = app.state.troubleshooting.find((t) => t.id === btn.dataset.id);
          if (!item) return;
          const firstModel = inferItemModelIds(item).find((mid) => {
            const m = getModelMeta(item.productId, mid);
            return m && !m.isShared;
          }) || '';
          const summary = item.code ? `[Mã lỗi ${item.code}] ${item.viTitle || item.title}` : (item.viTitle || item.title);
          const firstSteps = Array.isArray(item.steps) && item.steps.length > 0
            ? `Các bước kiểm tra/xử lý tham khảo:\n${item.steps.slice(0, 3).map((s, i) => `${i + 1}. ${s}`).join('\n')}`
            : '';
          app.navigate('logs', {
            openNewModal: true,
            prefill: {
              productId: item.productId,
              modelId: firstModel,
              jobType: 'Troubleshooting',
              summary,
              details: firstSteps
            }
          });
        });
      });

      detailPanel.querySelectorAll('.btn-translate-ts').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = app.state.troubleshooting.find((t) => t.id === btn.dataset.id);
          if (!item) return;
          const text = [
            `${item.code ? `[Code ${item.code}] ` : ''}${item.title}`,
            item.symptoms ? `\nMô tả lỗi:\n${item.symptoms}` : '',
            item.causes ? `\nNguyên nhân:\n${item.causes}` : '',
            item.steps?.length ? `\nCách xử lý:\n${item.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}` : ''
          ].filter(Boolean).join('\n');
          openTranslateTextModal({ title: `Mã lỗi ${item.code || item.title}`, sourceText: text });
        });
      });

      detailPanel.querySelectorAll('.btn-ai-ts').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = app.state.troubleshooting.find((t) => t.id === btn.dataset.id);
          if (!item) return;
          const prod = PRODUCT_MAP[item.productId]?.shortName || item.productId;
          app.navigate('ai', {
            scope: item.productId,
            prefillQuestion: `Phân tích sâu và gợi ý thêm cách kiểm tra thực tế cho mã lỗi ${item.code || ''} "${item.title}" trên thiết bị ${prod}.`
          });
        });
      });

      detailPanel.querySelectorAll('.btn-copy-ts').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = app.state.troubleshooting.find((t) => t.id === btn.dataset.id);
          if (!item) return;
          const prod = PRODUCT_MAP[item.productId]?.name || item.productId;
          const text = `[${prod}] Mã lỗi ${item.code || ''} — ${item.viTitle || item.title}\n${item.enTitle ? `(${item.enTitle})\n` : ''}\nMô tả lỗi:\n${item.symptoms}\n\nNguyên nhân có thể:\n${item.causes}\n\nCách xử lý từng bước:\n${(item.steps || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
          navigator.clipboard?.writeText(text);
          showToast('Đã sao chép hướng dẫn xử lý mã lỗi!', 'success');
        });
      });

      detailPanel.querySelectorAll('.thumb-img').forEach((img) => {
        img.addEventListener('click', () => {
          openModal({
            title: 'Hình ảnh đính kèm',
            size: 'lg',
            bodyHTML: `<div style="text-align:center;"><img src="${img.src}" style="max-width:100%; max-height:74vh; border-radius:10px;" /></div>`
          });
        });
      });
    };

    bindDetailEvents();

    container.querySelectorAll('.ts-code-row').forEach((row) => {
      row.addEventListener('click', () => {
        selectedId = row.dataset.id;
        container.querySelectorAll('.ts-code-row').forEach((r) => r.classList.toggle('active', r.dataset.id === selectedId));
        const picked = filtered.find((x) => x.id === selectedId);
        if (picked && detailPanel) {
          detailPanel.innerHTML = renderCaseDetail(picked, app.state.manuals);
          bindDetailEvents();
          if (window.innerWidth <= 960) {
            detailPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });
  };

  draw();

  if (options.openNewModal) {
    openTroubleshootingForm(app, null, {
      defaultProductId: options.defaultProductId || (activeProduct !== 'all' ? activeProduct : 'bactalert3d'),
      manualId: options.manualId || '',
      manualPage: options.manualPage || 0,
      manualRef: options.manualRef || ''
    }, draw);
  }
}

function renderCodeRow(item, isActive, showModelTag = false) {
  const sevCls = item.severity === 'critical' ? 'sev-critical' : item.severity === 'warning' ? 'sev-warning' : 'sev-info';
  const mainTitle = item.viTitle || item.title;
  const subTitle = item.enTitle || item.subsystem || '';
  const modelMeta = showModelTag
    ? inferItemModelIds(item)
        .map((mid) => getModelMeta(item.productId, mid))
        .find((m) => m && !m.isShared)
    : null;

  return `
    <button type="button" class="ts-code-row ${isActive ? 'active' : ''}" data-id="${item.id}">
      <span class="ts-code-pill ${sevCls}">${escapeHTML(item.code || 'NOTE')}</span>
      <div class="ts-code-row-text">
        <div class="ts-code-row-title">${escapeHTML(mainTitle)}</div>
        <div class="ts-code-row-sub">
          ${modelMeta ? `<span style="display:inline-block; margin-right:5px; padding:0 5px; border-radius:4px; font-weight:700; font-size:9.5px; background:${modelMeta.accent || '#0284C7'}18; color:${modelMeta.accent || '#0284C7'}; border:1px solid ${modelMeta.accent || '#0284C7'}38;">${escapeHTML(modelMeta.shortName)}</span>` : ''}${escapeHTML(subTitle)}
        </div>
      </div>
      <span class="ts-code-chevron">${icon('chevronRight', 15)}</span>
    </button>
  `;
}

function renderCaseDetail(item, manuals) {
  const prod = PRODUCT_MAP[item.productId] || { shortName: item.productId, accent: '#0B3D91', bgTint: 'var(--brand-soft)' };
  const sevMap = {
    critical: '<span class="badge badge-critical">Nghiêm trọng (Critical)</span>',
    warning: '<span class="badge badge-warning">Cảnh báo (Warning)</span>',
    info: '<span class="badge badge-info">Trạng thái / Hướng dẫn</span>'
  };
  const groupBadge =
    item.errorGroup === 'instrument'
      ? item.productId === 'virtuo'
        ? '<span class="badge badge-neutral">Lỗi Thiết bị &amp; Robot (Table 20)</span>'
        : item.productId === 'filmarray'
        ? '<span class="badge badge-neutral">Chẩn đoán &amp; Phần cứng Module</span>'
        : item.productId === 'vidas'
        ? '<span class="badge badge-neutral">VIDAS® KUBE™ Phần cứng / NSH / Phân khoang</span>'
        : item.productId === 'vitekms'
        ? '<span class="badge badge-neutral">VITEK® MS Chân không / Laser / HV / Phần cứng</span>'
        : item.productId === 'maestria'
        ? '<span class="badge badge-neutral">MAESTRIA™ Kết nối Thiết bị / LIS / BCI</span>'
        : '<span class="badge badge-neutral">Lỗi Thiết bị (Instrument Fault)</span>'
      : item.errorGroup === 'operator'
      ? item.productId === 'virtuo'
        ? '<span class="badge badge-neutral">Lỗi Chai &amp; Nạp/Xuất (Table 19)</span>'
        : item.productId === 'filmarray'
        ? '<span class="badge badge-neutral">Túi hóa chất / Chứng nội / Khử nhiễm</span>'
        : item.productId === 'vidas'
        ? '<span class="badge badge-neutral">VIDAS® KUBE™ Hút mẫu / Hiệu chuẩn / QC</span>'
        : item.productId === 'vitekms'
        ? '<span class="badge badge-neutral">VITEK® MS Phổ khối / Hiệu chuẩn / Định danh</span>'
        : item.productId === 'maestria'
        ? '<span class="badge badge-neutral">MAESTRIA™ Cấy máu / ID-AST / MDRO / CLARION</span>'
        : '<span class="badge badge-neutral">Lỗi Vận hành (Operator Error)</span>'
      : item.errorGroup === 'software'
      ? item.productId === 'filmarray'
        ? '<span class="badge badge-neutral">Phần mềm / Máy in / Mạng</span>'
        : item.productId === 'vidas'
        ? '<span class="badge badge-neutral">VIDAS® KUBE™ Phần mềm / LIS / Gateway</span>'
        : item.productId === 'vitekms'
        ? '<span class="badge badge-neutral">VITEK® MS Supervision / Phần mềm / LIS</span>'
        : item.productId === 'maestria'
        ? '<span class="badge badge-neutral">MAESTRIA™ Nâng cấp / ActiveMQ / Bảo mật</span>'
        : '<span class="badge badge-neutral">Phần mềm &amp; Kết nối (Table 21)</span>'
      : '';

  const linkedManual = item.manualId ? manuals.find((m) => m.id === item.manualId) : null;
  const btaUm = item.productId === 'bactalert3d' ? manuals.find((m) => m.id === 'lib-bta-um-b50') : null;
  const btaSm = item.productId === 'bactalert3d' ? manuals.find((m) => m.id === 'lib-bta-sm-60') : null;
  const btaPm = item.productId === 'bactalert3d' ? manuals.find((m) => m.id === 'lib-gcs-bta3d-pm-514692') : null;
  const btaPulley = item.productId === 'bactalert3d' ? manuals.find((m) => m.id === 'lib-gcs-bta-dn24-005') : null;
  const itemModelIds = inferItemModelIds(item);
  const isV2ProItem = item.productId === 'vitek2' && itemModelIds.includes('v2-compact-pro') && !itemModelIds.includes('v2-compact');
  const isV2CompactItem = item.productId === 'vitek2' && !isV2ProItem;
  const v2cSm2026 = isV2CompactItem && item.manualId !== 'lib-gcs-v2c-sm-049293' ? manuals.find((m) => m.id === 'lib-gcs-v2c-sm-049293') : null;
  const v2ProSm = isV2ProItem && item.manualId !== 'lib-gcs-v2pro-sm-062903' ? manuals.find((m) => m.id === 'lib-gcs-v2pro-sm-062903') : null;
  const v2Sm = isV2CompactItem && item.manualId !== 'lib-v2-sm' ? manuals.find((m) => m.id === 'lib-v2-sm') : null;
  const v2Sw = item.productId === 'vitek2' && item.manualId !== 'lib-v2-um-sw10' ? manuals.find((m) => m.id === 'lib-v2-um-sw10') : null;
  const virSm = item.productId === 'virtuo' ? manuals.find((m) => m.id === 'lib-vir-sm-31') : null;
  const virBci = item.productId === 'virtuo' && item.errorGroup === 'software' ? manuals.find((m) => m.id === 'lib-vir-sm-bci') : null;
  const virCsnDup = item.productId === 'virtuo' && ['12', '19', '78', '99'].includes(String(item.code)) ? manuals.find((m) => m.id === 'lib-vir-csn-dup') : null;
  const virCsnTs = item.productId === 'virtuo' ? manuals.find((m) => m.id === 'lib-vir-csn-tsform') : null;
  const isFa20Item = item.productId === 'filmarray' && itemModelIds.includes('fa-20') && !itemModelIds.includes('fa-torch');
  const faEn = item.productId === 'filmarray' && !isFa20Item ? manuals.find((m) => m.id === 'lib-fa-sm-en') : null;
  const faTorchFsm = item.productId === 'filmarray' && !isFa20Item ? manuals.find((m) => m.id === 'lib-gcs-fa-torch-sm') : null;
  const faTorchBarcode = item.productId === 'filmarray' && !isFa20Item ? manuals.find((m) => m.id === 'lib-gcs-fa-torch-barcode') : null;
  const fa20En = isFa20Item && item.manualId !== 'lib-fa20-um-en' ? manuals.find((m) => m.id === 'lib-fa20-um-en') : null;
  const fa055852 = item.productId === 'filmarray' && item.manualId !== 'lib-gcs-fa-err-055852' ? manuals.find((m) => m.id === 'lib-gcs-fa-err-055852') : null;
  const faTs238 = item.productId === 'filmarray' && item.manualId !== 'lib-gcs-fa-ts-238' ? manuals.find((m) => m.id === 'lib-gcs-fa-ts-238') : null;
  const fa20Lis = isFa20Item && item.manualId !== 'lib-gcs-fa-lis-chk' ? manuals.find((m) => m.id === 'lib-gcs-fa-lis-chk') : null;
  const fa20Vilink = isFa20Item && item.manualId !== 'lib-gcs-fa-vilink' ? manuals.find((m) => m.id === 'lib-gcs-fa-vilink') : null;
  const vkUmVi = item.productId === 'vidas' && item.manualId !== 'lib-vk-um-vi' ? manuals.find((m) => m.id === 'lib-vk-um-vi') : null;
  const vkSmInst = item.productId === 'vidas' && item.manualId !== 'lib-vk-sm-inst' ? manuals.find((m) => m.id === 'lib-vk-sm-inst') : null;
  const vkSmSw = item.productId === 'vidas' && item.manualId !== 'lib-vk-sm-sw' && (item.errorGroup === 'software' || ['C100', 'C101', 'C102', 'C105', 'C106', 'C107', 'C108', 'C109', 'C110', 'C111', 'C116', 'C200', 'C201'].includes(String(item.code))) ? manuals.find((m) => m.id === 'lib-vk-sm-sw') : null;
  const vkOptic = item.productId === 'vidas' && ['C008', 'C012', 'C100'].includes(String(item.code)) ? manuals.find((m) => m.id === 'lib-vk-optic-clean') : null;
  const vkLis = item.productId === 'vidas' && ['C302', 'C303', 'C304'].includes(String(item.code)) ? manuals.find((m) => m.id === 'lib-vk-lis') : null;
  const vkPm = item.productId === 'vidas' && ['C050', 'MAINT-SEAL'].includes(String(item.code)) ? manuals.find((m) => m.id === 'lib-vk-pm') : null;
  const vmsSm = item.productId === 'vitekms' && item.manualId !== 'lib-vms-sm-33' ? manuals.find((m) => m.id === 'lib-vms-sm-33') : null;
  const vmsKb = item.productId === 'vitekms' && ['ID-NOID-BACT', 'ID-NOID-EXT', 'ID-UNCLAIMED'].includes(String(item.code)) ? manuals.find((m) => m.id === 'lib-vms-kb-33') : null;
  const vmsPm = item.productId === 'vitekms' && ['PM-DUE', 'FT-LOW', 'HV-BURNT'].includes(String(item.code)) ? manuals.find((m) => m.id === 'lib-vms-pm') : null;
  const vmsIfuChca = item.productId === 'vitekms' && ['CAL-BAD', 'CTRL-NEGID', 'SPEC-NOISY', 'SPEC-BAD'].includes(String(item.code)) ? manuals.find((m) => m.id === 'lib-vms-ifu-chca') : null;
  const vmsIfuFa = item.productId === 'vitekms' && ['ID-NOID-BACT', 'SPEC-FEW'].includes(String(item.code)) ? manuals.find((m) => m.id === 'lib-vms-ifu-fa') : null;
  const vmsIfuMyco = item.productId === 'vitekms' && item.code === 'ID-NOID-EXT' ? manuals.find((m) => m.id === 'lib-vms-ifu-myco') : null;
  const vmsIfuMould = item.productId === 'vitekms' && item.code === 'ID-NOID-EXT' ? manuals.find((m) => m.id === 'lib-vms-ifu-mould') : null;
  const maeConn = item.productId === 'maestria' && item.manualId !== 'lib-mae-sm-conn' && item.connPage > 0 ? manuals.find((m) => m.id === 'lib-mae-sm-conn') : null;
  const maeInst = item.productId === 'maestria' && item.manualId !== 'lib-mae-sm-inst' && item.instPage > 0 ? manuals.find((m) => m.id === 'lib-mae-sm-inst') : null;
  const maeUm = item.productId === 'maestria' && item.manualId !== 'lib-mae-um' ? manuals.find((m) => m.id === 'lib-mae-um') : null;
  const maeVault = item.productId === 'maestria' ? manuals.find((m) => m.id === 'lib-gcs-mae-vault-csn') : null;
  const maeLisRev11 = item.productId === 'maestria' ? manuals.find((m) => m.id === 'lib-gcs-mae-lis-rev11') : null;

  const itemModelBadges = inferItemModelIds(item)
    .map((mid) => getModelMeta(item.productId, mid))
    .filter((m) => m && !m.isShared);

  return `
    <article class="card ts-detail-card">
      <div class="ts-mobile-back-wrap">
        <button type="button" class="btn btn-ghost btn-sm" id="ts-mobile-back-list">↑ Quay lại danh sách mã lỗi</button>
      </div>

      <div class="ts-card-header" style="padding-bottom:14px; border-bottom:1px solid var(--border-subtle);">
        <div style="flex:1; min-width:220px;">
          <div class="ts-meta">
            <span class="badge" style="background:${prod.bgTint || 'var(--brand-soft)'}; color:${prod.accent};">${escapeHTML(prod.shortName)}</span>
            ${itemModelBadges.map((mod) => `<span class="badge badge-neutral" style="border-color:${mod.accent || 'var(--border-strong)'}50; color:${mod.accent || 'var(--text-secondary)'};">${escapeHTML(mod.shortName)}</span>`).join('')}
            ${item.code ? `<span class="ts-detail-code-badge">Mã lỗi ${escapeHTML(item.code)}</span>` : ''}
            ${sevMap[item.severity] || sevMap.warning}
            ${groupBadge}
            ${item.subsystem ? `<span class="badge badge-neutral">${escapeHTML(item.subsystem)}</span>` : ''}
          </div>
          <h2 style="margin:8px 0 2px; font-size:19px; line-height:1.35;">${escapeHTML(item.viTitle || item.title)}</h2>
          ${item.enTitle ? `<div class="mono" style="font-size:12.5px; color:var(--text-muted);">${escapeHTML(item.enTitle)}</div>` : ''}
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary btn-log-from-ts" data-id="${item.id}" title="Tạo nhanh ca Service Log từ mã lỗi này">${icon('clipboard', 14)} + Service Log</button>
          <button class="btn btn-sm btn-secondary btn-translate-ts" data-id="${item.id}" title="Dịch nội dung sang Tiếng Việt">${icon('languages', 14)} Dịch VI</button>
          <button class="btn btn-sm btn-secondary btn-ai-ts" data-id="${item.id}" title="Hỏi Trợ lý AI">${icon('sparkles', 14)} AI</button>
          <button class="btn-icon btn-copy-ts" data-id="${item.id}" title="Sao chép hướng dẫn">${icon('copy', 15)}</button>
          <button class="btn-icon btn-edit-ts" data-id="${item.id}" title="Chỉnh sửa">${icon('edit', 15)}</button>
          <button class="btn-icon btn-del-ts" data-id="${item.id}" title="Xóa">${icon('trash', 15)}</button>
        </div>
      </div>

      <!-- 1. MÔ TẢ LỖI -->
      <div class="ts-detail-block ts-block-desc">
        <div class="ts-detail-block-title">${icon('alert', 15)} 1. Mô tả lỗi &amp; Hiện tượng</div>
        <div style="font-size:14px; line-height:1.65; white-space:pre-line;">${escapeHTML(item.symptoms || '—')}</div>
      </div>

      <!-- 2. NGUYÊN NHÂN -->
      <div class="ts-detail-block ts-block-cause">
        <div class="ts-detail-block-title">${icon('search', 15)} 2. Nguyên nhân có thể</div>
        <div style="font-size:13.8px; line-height:1.65; white-space:pre-line; color:var(--text-secondary);">${escapeHTML(item.causes || '—')}</div>
      </div>

      <!-- 3. CÁCH XỬ LÝ TỪNG BƯỚC -->
      <div class="ts-detail-block ts-block-fix">
        <div class="ts-detail-block-title">${icon('check', 15)} 3. Cách xử lý từng bước (Tích chọn khi thao tác)</div>
        ${(item.steps && item.steps.length > 0) ? `
          <ul class="step-checklist" style="margin-top:8px;">
            ${item.steps.map((st, idx) => `
              <li>
                <input type="checkbox" class="step-check-input" id="st-${item.id}-${idx}" />
                <label for="st-${item.id}-${idx}" style="cursor:pointer; flex:1;">
                  <span><strong>Bước ${idx + 1}:</strong> ${escapeHTML(st)}</span>
                </label>
              </li>
            `).join('')}
          </ul>
        ` : '<div class="form-hint">Chưa có hướng dẫn các bước xử lý.</div>'}
      </div>

      ${(item.images && item.images.length > 0) ? `
        <div class="ts-section">
          <div class="ts-section-label">Hình ảnh hiện trường / minh họa</div>
          <div class="thumb-row">
            ${item.images.map((src) => `<img class="thumb-img" src="${src}" alt="Ảnh lỗi" />`).join('')}
          </div>
        </div>
      ` : ''}

      <!-- 4. TÀI LIỆU GỐC THAM CHIẾU -->
      <div class="ts-section" style="display:flex; flex-direction:column; gap:10px;">
        <div style="font-size:12.5px; color:var(--text-secondary); display:flex; align-items:center; gap:7px;">
          ${icon('book', 14)}
          <span>Nguồn tham chiếu: <strong>${escapeHTML(item.manualRef || 'Chưa gắn tài liệu')}</strong></span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${linkedManual ? `
            <button class="btn btn-sm btn-primary btn-open-manual-link" data-manual-id="${linkedManual.id}" data-page="${item.manualPage || 1}">
              ${icon('book', 14)} Mở ${escapeHTML(linkedManual.title)} (Trang ${item.manualPage || 1})
            </button>
          ` : ''}
          ${btaUm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${btaUm.id}" data-page="1">
              ${icon('fileText', 14)} Mở User Manual B.50
            </button>
          ` : ''}
          ${btaSm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${btaSm.id}" data-page="1">
              ${icon('wrench', 14)} Mở Service Manual 3D 60
            </button>
          ` : ''}
          ${btaPm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${btaPm.id}" data-page="1">
              ${icon('wrench', 14)} Mở BTA 3D PM (514692-6EN1)
            </button>
          ` : ''}
          ${btaPulley ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${btaPulley.id}" data-page="1">
              ${icon('fileText', 14)} Mở DN24-005 Pulley
            </button>
          ` : ''}
          ${v2cSm2026 ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${v2cSm2026.id}" data-page="1">
              ${icon('wrench', 14)} Mở VITEK 2 Compact SM (049293-03)
            </button>
          ` : ''}
          ${v2ProSm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${v2ProSm.id}" data-page="1">
              ${icon('wrench', 14)} Mở VITEK COMPACT PRO SM (062903-03)
            </button>
          ` : ''}
          ${v2Sm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${v2Sm.id}" data-page="1">
              ${icon('wrench', 14)} Mở VITEK 2 Service Doc
            </button>
          ` : ''}
          ${v2Sw ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${v2Sw.id}" data-page="1">
              ${icon('fileText', 14)} Mở Software UM 10.0
            </button>
          ` : ''}
          ${virSm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${virSm.id}" data-page="802">
              ${icon('wrench', 14)} Mở VIRTUO Service Manual (Trang 802)
            </button>
          ` : ''}
          ${virBci ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${virBci.id}" data-page="1">
              ${icon('fileText', 14)} Mở BCI Connect Manual
            </button>
          ` : ''}
          ${virCsnDup ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${virCsnDup.id}" data-page="1" style="color:#B45309; border-color:rgba(217,119,6,0.4);">
              ${icon('alert', 14)} Mở CSN 4777-1 (Duplicate ID)
            </button>
          ` : ''}
          ${virCsnTs ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${virCsnTs.id}" data-page="1">
              ${icon('fileText', 14)} Mở CSN Troubleshooting Forms
            </button>
          ` : ''}
          ${faEn ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${faEn.id}" data-page="${item.enManualPage || 73}">
              ${icon('fileText', 14)} Mở FilmArray Torch Manual EN (Trang ${item.enManualPage || 73})
            </button>
          ` : ''}
          ${faTorchFsm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${faTorchFsm.id}" data-page="1">
              ${icon('wrench', 14)} Mở Torch Field SM (069765 R05 A)
            </button>
          ` : ''}
          ${faTorchBarcode ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${faTorchBarcode.id}" data-page="1">
              ${icon('fileText', 14)} Mở CRM 2025-1050-1 Torch Barcode
            </button>
          ` : ''}
          ${fa20En ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${fa20En.id}" data-page="${item.enManualPage || 79}">
              ${icon('book', 14)} Mở FilmArray 2.0 UM EN (Trang ${item.enManualPage || 79})
            </button>
          ` : ''}
          ${fa055852 ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${fa055852.id}" data-page="1">
              ${icon('fileText', 14)} Mở Master Error Codes (055852 Rev 06.A)
            </button>
          ` : ''}
          ${faTs238 ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${faTs238.id}" data-page="1">
              ${icon('alert', 14)} Mở CSN 2023-238-1 Failure Handling
            </button>
          ` : ''}
          ${fa20Lis ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${fa20Lis.id}" data-page="1">
              ${icon('fileText', 14)} Mở LIS Checklist (FLM2-PRT-0251)
            </button>
          ` : ''}
          ${fa20Vilink ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${fa20Vilink.id}" data-page="1">
              ${icon('settings', 14)} Mở VILINK V5 Config (CSN 2024-739-2)
            </button>
          ` : ''}
          ${vkUmVi ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vkUmVi.id}" data-page="${item.umViPage || 135}">
              ${icon('book', 14)} Mở VIDAS KUBE UM Tiếng Việt (Trang ${item.umViPage || 135})
            </button>
          ` : ''}
          ${vkSmInst ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vkSmInst.id}" data-page="${item.smInstPage || 268}">
              ${icon('wrench', 14)} Mở Instrument Service Manual (Trang ${item.smInstPage || 268})
            </button>
          ` : ''}
          ${vkSmSw ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vkSmSw.id}" data-page="${item.smSwPage || 205}">
              ${icon('settings', 14)} Mở Software Service Manual (Trang ${item.smSwPage || 205})
            </button>
          ` : ''}
          ${vkOptic ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vkOptic.id}" data-page="1">
              ${icon('fileText', 14)} Mở VIDAS OPTIC CLEAN (424393)
            </button>
          ` : ''}
          ${vkLis ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vkLis.id}" data-page="1">
              ${icon('fileText', 14)} Mở BCI LIS VIDAS KUBE (063182-06)
            </button>
          ` : ''}
          ${vkPm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vkPm.id}" data-page="1">
              ${icon('wrench', 14)} Mở PM Procedure (062663-08)
            </button>
          ` : ''}
          ${vmsSm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vmsSm.id}" data-page="${item.smPage || 204}">
              ${icon('wrench', 14)} Mở VITEK MS V3.3 Service Manual (Trang ${item.smPage || 204})
            </button>
          ` : ''}
          ${vmsKb ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vmsKb.id}" data-page="1">
              ${icon('book', 14)} Mở Knowledge Base V3.3
            </button>
          ` : ''}
          ${vmsPm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vmsPm.id}" data-page="1">
              ${icon('wrench', 14)} Mở PM Procedure (060554-03)
            </button>
          ` : ''}
          ${vmsIfuChca ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vmsIfuChca.id}" data-page="1" style="color:#7C3AED; border-color:rgba(124,58,237,0.35);">
              ${icon('microscope', 14)} Mở IFU CHCA (411071)
            </button>
          ` : ''}
          ${vmsIfuFa ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vmsIfuFa.id}" data-page="1" style="color:#7C3AED; border-color:rgba(124,58,237,0.35);">
              ${icon('microscope', 14)} Mở IFU Formic Acid (411072)
            </button>
          ` : ''}
          ${vmsIfuMyco ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vmsIfuMyco.id}" data-page="1" style="color:#7C3AED; border-color:rgba(124,58,237,0.35);">
              ${icon('microscope', 14)} Mở IFU Myco/Nocardia (415659)
            </button>
          ` : ''}
          ${vmsIfuMould ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${vmsIfuMould.id}" data-page="1" style="color:#7C3AED; border-color:rgba(124,58,237,0.35);">
              ${icon('microscope', 14)} Mở IFU Mould Kit (415680)
            </button>
          ` : ''}
          ${maeConn ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${maeConn.id}" data-page="${item.connPage}">
              ${icon('wrench', 14)} Mở Connectivity 5.1.7 (Trang ${item.connPage})
            </button>
          ` : ''}
          ${maeInst ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${maeInst.id}" data-page="${item.instPage}">
              ${icon('settings', 14)} Mở Install &amp; Update 5.1.7 (Trang ${item.instPage})
            </button>
          ` : ''}
          ${maeUm ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${maeUm.id}" data-page="185">
              ${icon('book', 14)} Mở MAESTRIA User Manual (Trang 185)
            </button>
          ` : ''}
          ${maeVault ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${maeVault.id}" data-page="1">
              ${icon('wrench', 14)} Mở Vault Repair Tool (CSN 2026-1405-0)
            </button>
          ` : ''}
          ${maeLisRev11 ? `
            <button class="btn btn-sm btn-secondary btn-open-manual-link" data-manual-id="${maeLisRev11.id}" data-page="1">
              ${icon('fileText', 14)} Mở LIS Connectivity Rev 11
            </button>
          ` : ''}
        </div>
      </div>
    </article>
  `;
}

export function openTroubleshootingForm(app, existing = null, prefill = {}, onSaved = () => {}) {
  const isEdit = Boolean(existing);
  const currentImages = existing?.images ? [...existing.images] : [];
  const initProduct = existing?.productId || prefill.defaultProductId || 'bactalert3d';
  const initModelId = existing?.modelId || (Array.isArray(existing?.modelIds) ? existing.modelIds[0] : '') || prefill.defaultModelId || '';
  const manuals = app.state.manuals || [];

  const bodyHTML = `
    <form id="ts-form" class="form-grid">
      <div class="form-group">
        <label>Thiết bị bioMérieux *</label>
        <select class="select" name="productId" id="ts-f-product" required>
          ${PRODUCTS.map((p) => `<option value="${p.id}" ${p.id === initProduct ? 'selected' : ''}>${escapeHTML(p.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group" id="ts-f-model-wrap">
        <label>Model máy cụ thể</label>
        <select class="select" name="modelId" id="ts-f-model"></select>
      </div>
      <div class="form-group">
        <label>Mã lỗi (Error Code)</label>
        <input class="input mono" name="code" placeholder="VD: 60, 51-57, 963, VAC-104..." value="${escapeHTML(existing?.code || '')}" />
      </div>
      <div class="form-group full">
        <label>Tiêu đề sự cố (Tiếng Việt) *</label>
        <input class="input" name="viTitle" required placeholder="Mô tả ngắn gọn lỗi gặp phải..." value="${escapeHTML(existing?.viTitle || existing?.title || '')}" />
      </div>
      <div class="form-group full">
        <label>Tên lỗi gốc tiếng Anh trên màn hình máy (tùy chọn)</label>
        <input class="input mono" name="enTitle" placeholder="VD: CELL FAILED QC" value="${escapeHTML(existing?.enTitle || '')}" />
      </div>
      <div class="form-group">
        <label>Nhóm mã lỗi</label>
        <select class="select" name="errorGroup">
          <option value="instrument" ${(!existing || existing.errorGroup === 'instrument') ? 'selected' : ''}>Lỗi Thiết bị / Trạng thái (Instrument Fault)</option>
          <option value="operator" ${existing?.errorGroup === 'operator' ? 'selected' : ''}>Lỗi Thao tác Vận hành / Chai / Thẻ (Operator)</option>
          <option value="software" ${existing?.errorGroup === 'software' ? 'selected' : ''}>Lỗi Phần mềm &amp; Kết nối (Software / LIS / MYLA / MAESTRIA)</option>
          <option value="general" ${existing?.errorGroup === 'general' ? 'selected' : ''}>Chung / Khác</option>
        </select>
      </div>
      <div class="form-group">
        <label>Phân hệ (Subsystem)</label>
        <input class="input" name="subsystem" list="ts-subsystem-list" placeholder="Chọn hoặc tự nhập phân hệ..." value="${escapeHTML(existing?.subsystem || '')}" />
        <datalist id="ts-subsystem-list"></datalist>
      </div>
      <div class="form-group">
        <label>Mức độ nghiêm trọng</label>
        <select class="select" name="severity">
          <option value="critical" ${existing?.severity === 'critical' ? 'selected' : ''}>Nghiêm trọng (Critical / Dừng máy)</option>
          <option value="warning" ${(!existing || existing.severity === 'warning') ? 'selected' : ''}>Cảnh báo (Warning)</option>
          <option value="info" ${existing?.severity === 'info' ? 'selected' : ''}>Trạng thái / Hướng dẫn (Info)</option>
        </select>
      </div>
      <div class="form-group">
        <label>Số trang trong Manual PDF</label>
        <input type="number" min="0" class="input" name="manualPage" placeholder="VD: 142" value="${existing?.manualPage || prefill.manualPage || ''}" />
      </div>
      <div class="form-group full">
        <label>Mô tả lỗi / Hiện tượng</label>
        <textarea class="textarea" name="symptoms" placeholder="Máy hiển thị thông báo gì, xảy ra ở bước nào...">${escapeHTML(existing?.symptoms || '')}</textarea>
      </div>
      <div class="form-group full">
        <label>Nguyên nhân có thể</label>
        <textarea class="textarea" name="causes" placeholder="Liệt kê các nguyên nhân gốc...">${escapeHTML(existing?.causes || '')}</textarea>
      </div>
      <div class="form-group full">
        <label>Các bước khắc phục (Mỗi dòng là 1 bước checklist)</label>
        <textarea class="textarea" name="steps" style="min-height:110px;" placeholder="Bước 1...&#10;Bước 2...&#10;Bước 3...">${escapeHTML((existing?.steps || []).join('\n'))}</textarea>
      </div>
      <div class="form-group full">
        <label>Liên kết tới Manual PDF đã tải lên</label>
        <select class="select" name="manualId">
          <option value="">-- Không liên kết file PDF --</option>
          ${manuals.map((m) => `<option value="${m.id}" ${(existing?.manualId || prefill.manualId) === m.id ? 'selected' : ''}>${escapeHTML(m.title)} (${PRODUCT_MAP[m.productId]?.shortName || m.productId})</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Ghi chú tên tài liệu tham chiếu</label>
        <input class="input" name="manualRef" placeholder="VD: Service Manual Chapter 6" value="${escapeHTML(existing?.manualRef || prefill.manualRef || '')}" />
      </div>
      <div class="form-group">
        <label>Từ khóa / Tags (cách nhau dấu phẩy)</label>
        <input class="input" name="tags" placeholder="cell, qc, calibration" value="${escapeHTML((existing?.tags || []).join(', '))}" />
      </div>
      <div class="form-group full">
        <label>Đính kèm hình ảnh thực tế (chụp ảnh lỗi / bo mạch / linh kiện)</label>
        <input type="file" accept="image/*" multiple id="ts-img-input" class="input" />
        <div class="thumb-row" id="ts-img-preview"></div>
      </div>
      <div class="form-group full modal-footer" style="margin-top:4px;">
        <button type="button" class="btn btn-secondary" id="ts-cancel-btn">Hủy</button>
        <button type="submit" class="btn btn-primary">${icon('check', 16)} ${isEdit ? 'Lưu thay đổi' : 'Lưu mã lỗi'}</button>
      </div>
    </form>
  `;

  openModal({
    title: isEdit ? `Chỉnh sửa mã lỗi ${existing.code || ''}` : 'Thêm mã lỗi Troubleshooting mới',
    size: 'lg',
    bodyHTML,
    onMount: (root, close) => {
      const prodSel = root.querySelector('#ts-f-product');
      const modelWrap = root.querySelector('#ts-f-model-wrap');
      const modelSel = root.querySelector('#ts-f-model');
      const datalist = root.querySelector('#ts-subsystem-list');
      const updateSubsystemsAndModels = (preferredModelId = '') => {
        const p = PRODUCT_MAP[prodSel.value];
        datalist.innerHTML = (p?.subsystems || []).map((s) => `<option value="${escapeHTML(s)}"></option>`).join('');
        const models = getProductModels(prodSel.value).filter((m) => !m.isShared);
        if (models.length > 1) {
          modelWrap.style.display = '';
          modelSel.innerHTML =
            `<option value="">-- Tự nhận diện / Dùng chung --</option>` +
            models.map((m) => `<option value="${m.id}" ${m.id === preferredModelId ? 'selected' : ''}>${escapeHTML(m.name)}</option>`).join('');
        } else {
          modelWrap.style.display = 'none';
          modelSel.innerHTML = `<option value=""></option>`;
        }
      };
      updateSubsystemsAndModels(initModelId);
      prodSel.addEventListener('change', () => updateSubsystemsAndModels(''));

      const previewEl = root.querySelector('#ts-img-preview');
      const renderThumbs = () => {
        previewEl.innerHTML = currentImages
          .map(
            (src, idx) => `
            <div style="position:relative;">
              <img src="${src}" class="thumb-img" />
              <button type="button" data-rm-img="${idx}" style="position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:50%;border:none;background:#DC2626;color:#fff;cursor:pointer;font-size:11px;">×</button>
            </div>
          `
          )
          .join('');
        previewEl.querySelectorAll('[data-rm-img]').forEach((b) => {
          b.addEventListener('click', () => {
            currentImages.splice(Number(b.dataset.rmImg), 1);
            renderThumbs();
          });
        });
      };
      renderThumbs();

      root.querySelector('#ts-img-input').addEventListener('change', async (e) => {
        for (const f of Array.from(e.target.files || [])) {
          try {
            const url = await compressImageToDataUrl(f);
            currentImages.push(url);
          } catch {
            showToast(`Không thể đọc ảnh ${f.name}`, 'error');
          }
        }
        renderThumbs();
      });

      root.querySelector('#ts-cancel-btn').addEventListener('click', close);

      root.querySelector('#ts-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const stepsRaw = String(fd.get('steps') || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);
        const tagsRaw = String(fd.get('tags') || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        const viTitle = String(fd.get('viTitle') || '').trim();
        const enTitle = String(fd.get('enTitle') || '').trim();

        const selectedModelId = String(fd.get('modelId') || '').trim();
        const record = {
          id: existing?.id || generateId('ts'),
          productId: String(fd.get('productId')),
          ...(selectedModelId ? { modelId: selectedModelId } : {}),
          code: String(fd.get('code') || '').trim(),
          viTitle,
          enTitle,
          title: enTitle ? `${viTitle} (${enTitle})` : viTitle,
          errorGroup: String(fd.get('errorGroup') || 'instrument'),
          subsystem: String(fd.get('subsystem') || '').trim(),
          severity: String(fd.get('severity') || 'warning'),
          symptoms: String(fd.get('symptoms') || '').trim(),
          causes: String(fd.get('causes') || '').trim(),
          steps: stepsRaw,
          manualId: String(fd.get('manualId') || ''),
          manualPage: Number(fd.get('manualPage')) || 0,
          manualRef: String(fd.get('manualRef') || '').trim(),
          tags: tagsRaw,
          images: currentImages,
          userModified: true,
          updatedAt: new Date().toISOString()
        };

        await putItem(STORES.TROUBLESHOOTING, record);
        unrecordDeletedTsId(record.id);
        await app.reloadState();
        close();
        showToast(isEdit ? 'Đã cập nhật mã lỗi Troubleshooting!' : 'Đã thêm mã lỗi Troubleshooting mới!', 'success');
        onSaved();
        scheduleAutoSync(app, { reason: `${isEdit ? 'Update' : 'Add'} Troubleshooting: ${record.code || record.viTitle}` });
      });
    }
  });
}
