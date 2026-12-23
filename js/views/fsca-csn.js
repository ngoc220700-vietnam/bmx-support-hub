// Phân hệ Quản lý & Theo dõi Thông báo An toàn FSCA / CSN / FCA / IFU Update (bioMérieux)
// Hỗ trợ: Lưu bảng REF# bị ảnh hưởng, Quy tắc bioART, Đính kèm nhiều file PDF gốc (tự động index tìm kiếm),
// và Theo dõi tiến độ gửi thư & thu Phiếu xác nhận (Phụ lục A) theo từng Bệnh viện/Khách hàng!

import {
  PRODUCTS,
  PRODUCT_MAP,
  getProductModels,
  getModelMeta,
  inferItemModelIds,
  itemMatchesModel
} from '../data/products.js';
import { NOTICE_TYPES } from '../data/seed-fsca.js';
import { icon } from '../components/icons.js';
import { openModal, showToast } from '../components/toast.js';
import { openPdfViewer, downloadManualPdf } from '../components/pdf-viewer.js';
import { openTranslateTextModal } from '../components/translate-modal.js';
import { scheduleAutoSync } from '../services/github-sync-service.js';
import {
  STORES,
  putItem,
  putMany,
  deleteItem,
  generateId
} from '../services/db.js';
import {
  extractPdfPages,
  escapeHTML,
  normalizeText,
  formatFileSize
} from '../services/pdf-service.js';
import { exportSafetyNoticeTrackingToXLSX } from '../services/excel-service.js';
import { getAffectedHospitalsForNotice, hospitalNamesMatch } from './installed-base.js';

const STATUS_META = {
  active: { label: 'Đang hiệu lực', badge: 'badge-info' },
  tracking: { label: 'Đang thu xác nhận', badge: 'badge-warning' },
  closed: { label: 'Đã đóng / Hoàn tất', badge: 'badge-success' }
};

function getDueStatus(dueDateStr, status) {
  if (!dueDateStr || status === 'closed') return null;
  const due = new Date(`${dueDateStr}T23:59:59`);
  if (isNaN(due.getTime())) return null;
  const diffDays = Math.ceil((due.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) {
    return { text: `Quá hạn ${Math.abs(diffDays)} ngày (${dueDateStr})`, cls: 'badge-critical' };
  }
  if (diffDays <= 45) {
    return { text: `Sắp đến hạn: còn ${diffDays} ngày (${dueDateStr})`, cls: 'badge-warning' };
  }
  return { text: `Hạn chót: ${dueDateStr} (còn ${diffDays} ngày)`, cls: 'badge-neutral' };
}

export function renderFscaCsn(container, app, options = {}) {
  let typeFilter = 'all';
  let productFilter = options.productId || app.filters.fscaProductId || 'all';
  let modelFilter = options.modelId || app.filters.fscaModelId || 'all';
  let statusFilter = 'all';
  let searchQuery = app.filters.fscaQuery || '';
  const expandedTrackingIds = new Set(['sn-fsca-000064']);

  const draw = () => {
    const notices = app.state.safetyNotices || [];
    const normQ = normalizeText(searchQuery.trim());
    const prodModels = productFilter !== 'all' ? getProductModels(productFilter) : [];
    if (modelFilter !== 'all' && !prodModels.some((m) => m.id === modelFilter)) {
      modelFilter = 'all';
      app.filters.fscaModelId = 'all';
    }

    const activeCount = notices.filter((n) => n.status !== 'closed').length;
    const fscaCount = notices.filter((n) => n.type === 'FSCA' && n.status !== 'closed').length;
    let totalTracked = 0;
    let totalAcked = 0;
    for (const n of notices) {
      for (const c of n.customerTracking || []) {
        totalTracked++;
        if (c.ackReceived) totalAcked++;
      }
    }

    const byProdNotices = notices.filter((n) => productFilter === 'all' || n.productId === productFilter || n.productId === 'all');

    const filtered = byProdNotices
      .filter((n) => {
        if (typeFilter !== 'all' && n.type !== typeFilter) return false;
        if (modelFilter !== 'all' && n.productId !== 'all' && !itemMatchesModel(n, modelFilter)) return false;
        if (statusFilter !== 'all' && n.status !== statusFilter) return false;
        if (!normQ) return true;
        const itemsText = (n.affectedItems || []).map((i) => `${i.ref} ${i.name} ${i.detail}`).join(' ');
        const custText = (n.customerTracking || []).map((c) => `${c.customer} ${c.cardsUsed} ${c.note}`).join(' ');
        const hay = normalizeText(
          `${n.type} ${n.refNumber} ${n.secondaryRef} ${n.title} ${n.summary} ${n.clinicalImpact} ${(n.requiredActions || []).join(' ')} ${n.bioartRule} ${itemsText} ${custText}`
        );
        return hay.includes(normQ);
      })
      .sort((a, b) => (b.issueDate || '').localeCompare(a.issueDate || '') || (b.updatedAt || '').localeCompare(a.updatedAt || ''));

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Thông báo An toàn FSCA &amp; CSN (bioMérieux)</h1>
          <p>Lưu trữ FSCA, CSN, FCA, cập nhật IFU, tra cứu nhanh theo mã thẻ REF#, quy tắc bioART và theo dõi thu hồi Phiếu xác nhận khách hàng.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" id="btn-new-fsca">${icon('plus', 16)} Thêm thông báo FSCA / CSN</button>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:18px;">
        <div class="card stat-card">
          <div class="stat-icon" style="background:var(--danger-bg); color:var(--danger);">${icon('alert', 20)}</div>
          <div>
            <div class="stat-value">${fscaCount}</div>
            <div class="stat-label">FSCA khẩn cấp đang mở</div>
          </div>
        </div>
        <div class="card stat-card">
          <div class="stat-icon" style="background:var(--info-bg); color:var(--info);">${icon('shield', 20)}</div>
          <div>
            <div class="stat-value">${activeCount}</div>
            <div class="stat-label">Tổng TB đang theo dõi</div>
          </div>
        </div>
        <div class="card stat-card">
          <div class="stat-icon" style="background:var(--success-bg); color:var(--success);">${icon('check', 20)}</div>
          <div>
            <div class="stat-value">${totalAcked}/${totalTracked}</div>
            <div class="stat-label">Phiếu xác nhận đã thu</div>
          </div>
        </div>
        <div class="card stat-card">
          <div class="stat-icon" style="background:var(--brand-soft); color:var(--brand-primary);">${icon('fileText', 20)}</div>
          <div>
            <div class="stat-value">${notices.length}</div>
            <div class="stat-label">Tổng hồ sơ FSCA / CSN</div>
          </div>
        </div>
      </div>

      <div class="chip-row" id="fsca-type-chips">
        <button class="chip ${typeFilter === 'all' ? 'active' : ''}" data-type="all">Tất cả (${notices.length})</button>
        ${NOTICE_TYPES.map((t) => {
          const cnt = notices.filter((n) => n.type === t.id).length;
          return `<button class="chip ${typeFilter === t.id ? 'active' : ''}" data-type="${t.id}">${escapeHTML(t.id)} (${cnt})</button>`;
        }).join('')}
      </div>

      <div class="filter-bar">
        <div class="search-box">
          ${icon('search', 16)}
          <input type="text" class="input" id="fsca-search-input" placeholder="Tìm theo mã FSCA/CSN (VD: FA-TWD-000064, CSN 2026), mã thẻ REF# (423934, AST-N415), kháng sinh (ipm05n)..." value="${escapeHTML(searchQuery)}" />
        </div>
        <select class="select" id="fsca-prod-filter" style="width:185px;">
          <option value="all">Tất cả 7 thiết bị</option>
          ${PRODUCTS.map((p) => `<option value="${p.id}" ${productFilter === p.id ? 'selected' : ''}>${escapeHTML(p.shortName)}</option>`).join('')}
        </select>
        <select class="select" id="fsca-status-filter" style="width:180px;">
          <option value="all">Mọi trạng thái</option>
          <option value="active" ${statusFilter === 'active' ? 'selected' : ''}>Đang hiệu lực</option>
          <option value="tracking" ${statusFilter === 'tracking' ? 'selected' : ''}>Đang thu xác nhận</option>
          <option value="closed" ${statusFilter === 'closed' ? 'selected' : ''}>Đã đóng / Hoàn tất</option>
        </select>
      </div>

      ${productFilter !== 'all' && prodModels.length > 1 ? `
        <div class="model-filter-bar" id="fsca-model-bar">
          <span class="model-filter-label">Model (${escapeHTML(PRODUCT_MAP[productFilter]?.shortName || productFilter)}):</span>
          <button type="button" class="model-pill ${modelFilter === 'all' ? 'active' : ''}" data-mid="all">Tất cả (${byProdNotices.length})</button>
          ${prodModels.map((mod) => {
            const cnt = byProdNotices.filter((n) => n.productId === 'all' || itemMatchesModel(n, mod.id)).length;
            return `<button type="button" class="model-pill ${modelFilter === mod.id ? 'active' : ''}" data-mid="${mod.id}">${escapeHTML(mod.shortName)} (${cnt})</button>`;
          }).join('')}
        </div>
      ` : ''}

      ${filtered.length === 0
        ? `<div class="card empty-state">
            ${icon('shield', 38)}
            <h3>Chưa tìm thấy thông báo FSCA / CSN nào phù hợp</h3>
            <p>Thử xóa bộ lọc hoặc bấm "Thêm thông báo FSCA / CSN" để lưu thư thông báo mới kèm file PDF.</p>
          </div>`
        : `<div class="ts-list">
            ${filtered.map((n) => renderNoticeCard(n, app.state.manuals, expandedTrackingIds.has(n.id), app.state.installedBase || [])).join('')}
          </div>`
      }
    `;

    // Filter events
    container.querySelectorAll('#fsca-type-chips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        typeFilter = btn.dataset.type;
        draw();
      });
    });

    const sInput = container.querySelector('#fsca-search-input');
    sInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      app.filters.fscaQuery = searchQuery;
      draw();
      const el = container.querySelector('#fsca-search-input');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });

    container.querySelector('#fsca-prod-filter').addEventListener('change', (e) => {
      productFilter = e.target.value;
      modelFilter = 'all';
      app.filters.fscaProductId = productFilter;
      app.filters.fscaModelId = 'all';
      draw();
    });

    container.querySelectorAll('#fsca-model-bar .model-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        modelFilter = btn.dataset.mid;
        app.filters.fscaModelId = modelFilter;
        draw();
      });
    });

    container.querySelector('#fsca-status-filter').addEventListener('change', (e) => {
      statusFilter = e.target.value;
      draw();
    });

    container.querySelector('#btn-new-fsca').addEventListener('click', () => {
      openSafetyNoticeModal(app, null, draw);
    });

    // Card actions
    container.querySelectorAll('.btn-edit-sn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const notice = app.state.safetyNotices.find((x) => x.id === btn.dataset.id);
        if (notice) openSafetyNoticeModal(app, notice, draw);
      });
    });

    container.querySelectorAll('.btn-del-sn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Xóa thông báo FSCA/CSN này khỏi hệ thống?')) return;
        await deleteItem(STORES.SAFETY_NOTICES, btn.dataset.id);
        await app.reloadState();
        showToast('Đã xóa thông báo FSCA/CSN.', 'info');
        draw();
      });
    });

    container.querySelectorAll('.btn-ai-sn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const notice = app.state.safetyNotices.find((x) => x.id === btn.dataset.id);
        if (!notice) return;
        app.navigate('ai', {
          scope: notice.productId === 'all' ? 'all' : notice.productId,
          prefillQuestion: `Tóm tắt điểm cần lưu ý nhất và cách giải thích cho khách hàng về ${notice.type} ${notice.refNumber} (${notice.title}).`
        });
      });
    });

    container.querySelectorAll('.btn-copy-sn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = app.state.safetyNotices.find((x) => x.id === btn.dataset.id);
        if (!n) return;
        const items = (n.affectedItems || []).map((i) => `- REF# ${i.ref} | ${i.name}: ${i.detail}`).join('\n');
        const actions = (n.requiredActions || []).map((a, idx) => `${idx + 1}. ${a}`).join('\n');
        const text =
          `[${n.type}] ${n.refNumber} (${n.secondaryRef || ''})\n` +
          `Tiêu đề: ${n.title}\n` +
          `Ngày ban hành: ${n.issueDate || 'N/A'}${n.dueDate ? ` | Hạn chót: ${n.dueDate}` : ''}\n\n` +
          `Sản phẩm / REF# bị ảnh hưởng:\n${items || 'N/A'}\n\n` +
          `Tóm tắt: ${n.summary}\n\n` +
          `Hành động cần thiết:\n${actions}\n` +
          (n.bioartRule ? `\nQuy tắc bioART:\n${n.bioartRule}` : '');
        navigator.clipboard?.writeText(text);
        showToast('Đã sao chép nội dung thông báo để gửi Zalo / Email!', 'success');
      });
    });

    container.querySelectorAll('.btn-copy-bioart').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = app.state.safetyNotices.find((x) => x.id === btn.dataset.id);
        if (n?.bioartRule) {
          navigator.clipboard?.writeText(n.bioartRule);
          showToast('Đã sao chép quy tắc bioART!', 'success');
        }
      });
    });

    // Attach PDF directly to an FSCA/CSN notice (and index it into Manual/PDF library too!)
    container.querySelectorAll('.sn-attach-pdf-input').forEach((inp) => {
      inp.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        const notice = app.state.safetyNotices.find((x) => x.id === inp.dataset.id);
        if (!notice || files.length === 0) return;

        showToast(`Đang nạp & lập chỉ mục ${files.length} file PDF...`, 'info');
        const nextAttachments = [...(notice.attachments || [])];

        for (const file of files) {
          try {
            const manId = generateId('man');
            const arrayBuffer = await file.arrayBuffer();
            let pageCount = 0;
            let pageRecords = [];
            try {
              const extracted = await extractPdfPages(arrayBuffer);
              pageCount = extracted.pageCount;
              pageRecords = extracted.pages.map((p) => ({
                id: `${manId}_p${p.page}`,
                manualId: manId,
                page: p.page,
                text: p.text
              }));
            } catch {
              // PDF scan ảnh không có text layer
            }

            const manualMeta = {
              id: manId,
              title: `[${notice.type} ${notice.refNumber}] ${file.name.replace(/\.pdf$/i, '')}`,
              productId: notice.productId === 'all' ? 'vitek2' : notice.productId,
              category: 'tech_bulletin',
              version: notice.refNumber,
              year: (notice.issueDate || '2026').slice(0, 4),
              notes: `Đính kèm cho ${notice.type} ${notice.refNumber}`,
              fileName: file.name,
              fileSize: file.size,
              pageCount,
              storagePath: `${manId}.pdf`,
              cloudSynced: false,
              uploadedAt: new Date().toISOString()
            };

            await putItem(STORES.PDF_BLOBS, { id: manId, blob: new Blob([arrayBuffer], { type: 'application/pdf' }) });
            await putItem(STORES.MANUALS, manualMeta);
            if (pageRecords.length > 0) await putMany(STORES.PDF_PAGES, pageRecords);

            nextAttachments.push({
              manualId: manId,
              name: file.name,
              size: file.size,
              pageCount
            });
          } catch (err) {
            showToast(`Lỗi đính kèm ${file.name}: ${err.message}`, 'error');
          }
        }

        await putItem(STORES.SAFETY_NOTICES, {
          ...notice,
          attachments: nextAttachments,
          updatedAt: new Date().toISOString()
        });
        await app.reloadState();
        showToast('Đã đính kèm PDF gốc & tự động lập chỉ mục tìm kiếm toàn văn!', 'success');
        draw();
      });
    });

    // Open attached PDF
    container.querySelectorAll('.btn-open-sn-pdf').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = app.state.manuals.find((x) => x.id === btn.dataset.manualId);
        if (!m) {
          showToast('Không tìm thấy tệp PDF đính kèm trong bộ nhớ cục bộ.', 'error');
          return;
        }
        openPdfViewer(m, 1);
      });
    });

    // Open attached PDF directly in Vietnamese translation mode
    container.querySelectorAll('.btn-translate-sn-pdf').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = app.state.manuals.find((x) => x.id === btn.dataset.manualId);
        if (!m) {
          showToast('Không tìm thấy tệp PDF đính kèm trong bộ nhớ cục bộ.', 'error');
          return;
        }
        openPdfViewer(m, 1, { autoTranslate: true });
      });
    });

    // Download attached PDF directly
    container.querySelectorAll('.btn-dl-sn-pdf').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const m = app.state.manuals.find((x) => x.id === btn.dataset.manualId);
        if (!m) {
          showToast('Không tìm thấy tệp PDF đính kèm trong thư viện.', 'error');
          return;
        }
        btn.disabled = true;
        try {
          await downloadManualPdf(m);
        } finally {
          btn.disabled = false;
        }
      });
    });

    // Translate notice card text to Vietnamese
    container.querySelectorAll('.btn-translate-sn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = app.state.safetyNotices.find((x) => x.id === btn.dataset.id);
        if (!n) return;
        const text = [
          `${n.type} ${n.refNumber}: ${n.title}`,
          n.summary ? `\nMô tả vấn đề:\n${n.summary}` : '',
          n.clinicalImpact ? `\nẢnh hưởng lâm sàng:\n${n.clinicalImpact}` : '',
          n.requiredActions?.length ? `\nHành động bắt buộc:\n${n.requiredActions.map((a, i) => `${i + 1}. ${a}`).join('\n')}` : '',
          n.bioartRule ? `\nQuy tắc bioART:\n${n.bioartRule}` : ''
        ].filter(Boolean).join('\n');
        openTranslateTextModal({ title: `${n.type} ${n.refNumber}`, sourceText: text });
      });
    });

    // Remove attachment link
    container.querySelectorAll('.btn-rm-sn-pdf').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const notice = app.state.safetyNotices.find((x) => x.id === btn.dataset.id);
        if (!notice) return;
        const nextAttachments = (notice.attachments || []).filter((a) => a.manualId !== btn.dataset.manualId);
        await putItem(STORES.SAFETY_NOTICES, { ...notice, attachments: nextAttachments, updatedAt: new Date().toISOString() });
        await app.reloadState();
        draw();
      });
    });

    // Toggle Customer Tracking panel
    container.querySelectorAll('.btn-toggle-tracking').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (expandedTrackingIds.has(id)) expandedTrackingIds.delete(id);
        else expandedTrackingIds.add(id);
        draw();
      });
    });

    // Add customer to tracking
    container.querySelectorAll('.btn-add-cust-track').forEach((btn) => {
      btn.addEventListener('click', () => {
        const notice = app.state.safetyNotices.find((x) => x.id === btn.dataset.id);
        if (notice) openCustomerTrackModal(app, notice, null, draw);
      });
    });

    // 1-click import affected hospitals from Installed Base into Customer Tracking
    container.querySelectorAll('.btn-import-ib-track').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const notice = app.state.safetyNotices.find((x) => x.id === btn.dataset.id);
        if (!notice) return;
        const affected = getAffectedHospitalsForNotice(notice, app.state.installedBase || []);
        const existing = notice.customerTracking || [];
        const toAdd = affected
          .filter((h) => !existing.some((c) => hospitalNamesMatch(c.customer, h.customer)))
          .map((h) => ({
            id: generateId('ct'),
            customer: h.customer,
            cardsUsed: h.machines
              .map((m) => `${m.moduleName}${m.softwareVersion ? ` (${m.softwareVersion})` : ''}${m.cardsUsed ? ` · ${m.cardsUsed}` : ''}`)
              .join('; '),
            notified: false,
            actionDone: false,
            ackReceived: false,
            ackDate: '',
            note: h.province ? `Tỉnh: ${h.province} (${h.machines.length} máy)` : `${h.machines.length} máy`
          }));
        if (toAdd.length === 0) {
          showToast('Tất cả bệnh viện phù hợp trong Installed Base đã có trong bảng theo dõi!', 'info');
          return;
        }
        expandedTrackingIds.add(notice.id);
        await putItem(STORES.SAFETY_NOTICES, {
          ...notice,
          customerTracking: [...existing, ...toAdd],
          userModified: true,
          updatedAt: new Date().toISOString()
        });
        await app.reloadState();
        draw();
        showToast(`Đã nạp ${toAdd.length} bệnh viện bị ảnh hưởng từ Installed Base!`, 'success');
        scheduleAutoSync(app, { reason: `Import ${toAdd.length} Installed Base hospitals -> ${notice.refNumber}` });
      });
    });

    // Export customer tracking to Excel
    container.querySelectorAll('.btn-export-sn-xlsx').forEach((btn) => {
      btn.addEventListener('click', () => {
        const notice = app.state.safetyNotices.find((x) => x.id === btn.dataset.id);
        if (!notice) return;
        try {
          exportSafetyNoticeTrackingToXLSX(notice, PRODUCT_MAP);
          showToast('Đã xuất danh sách theo dõi khách hàng ra file Excel!', 'success');
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });

    // Inline toggle customer checkboxes (notified / actionDone / ackReceived)
    container.querySelectorAll('.ct-toggle-cb').forEach((cb) => {
      cb.addEventListener('change', async () => {
        const notice = app.state.safetyNotices.find((x) => x.id === cb.dataset.noticeId);
        if (!notice) return;
        const field = cb.dataset.field;
        const nextList = (notice.customerTracking || []).map((c) => {
          if (c.id !== cb.dataset.custId) return c;
          const updated = { ...c, [field]: cb.checked };
          if (field === 'ackReceived' && cb.checked && !updated.ackDate) {
            updated.ackDate = new Date().toISOString().slice(0, 10);
          }
          return updated;
        });
        await putItem(STORES.SAFETY_NOTICES, { ...notice, customerTracking: nextList, userModified: true, updatedAt: new Date().toISOString() });
        await app.reloadState();
        draw();
        scheduleAutoSync(app, { reason: `Update FSCA tracking: ${notice.refNumber}` });
      });
    });

    // Delete tracked customer
    container.querySelectorAll('.btn-del-ct').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const notice = app.state.safetyNotices.find((x) => x.id === btn.dataset.noticeId);
        if (!notice) return;
        const nextList = (notice.customerTracking || []).filter((c) => c.id !== btn.dataset.custId);
        await putItem(STORES.SAFETY_NOTICES, { ...notice, customerTracking: nextList, userModified: true, updatedAt: new Date().toISOString() });
        await app.reloadState();
        draw();
        scheduleAutoSync(app, { reason: `Remove FSCA customer: ${notice.refNumber}` });
      });
    });
  };

  draw();

  if (options.openNewModal) {
    openSafetyNoticeModal(app, null, draw);
  }
}

function renderNoticeCard(n, manuals, isTrackingOpen, installedBase = []) {
  const typeMeta = NOTICE_TYPES.find((t) => t.id === n.type) || NOTICE_TYPES[0];
  const statusMeta = STATUS_META[n.status] || STATUS_META.active;
  const prod = n.productId === 'all'
    ? { shortName: 'Nhiều thiết bị', accent: '#0B3D91', bgTint: 'var(--brand-soft)' }
    : (PRODUCT_MAP[n.productId] || { shortName: n.productId, accent: '#0B3D91', bgTint: 'var(--brand-soft)' });

  const borderAccent = n.type === 'FSCA' ? '#DC2626' : n.type === 'FCA' ? '#D97706' : n.type === 'IFU' ? '#059669' : '#0284C7';
  const dueBadge = getDueStatus(n.dueDate, n.status);
  const custList = n.customerTracking || [];
  const ackDone = custList.filter((c) => c.ackReceived).length;
  const affectedHospitals = getAffectedHospitalsForNotice(n, installedBase);
  const totalAffectedMachines = affectedHospitals.reduce((s, h) => s + h.machines.length, 0);
  const missingIbCount = affectedHospitals.filter((h) => !custList.some((c) => hospitalNamesMatch(c.customer, h.customer))).length;

  const modelBadges = n.productId !== 'all'
    ? inferItemModelIds(n).map((mid) => getModelMeta(n.productId, mid)).filter(Boolean)
    : [];

  return `
    <article class="card ts-card" style="border-left:4px solid ${borderAccent};">
      <div class="ts-card-header">
        <div>
          <div class="ts-meta">
            <span class="badge ${typeMeta.badgeClass}" style="font-weight:750;">${escapeHTML(n.type)}</span>
            <span class="code-chip">${escapeHTML(n.refNumber)}</span>
            ${n.secondaryRef ? `<span class="badge badge-neutral mono">${escapeHTML(n.secondaryRef)}</span>` : ''}
            <span class="badge" style="background:${prod.bgTint}; color:${prod.accent};">${escapeHTML(prod.shortName)}</span>
            ${modelBadges.map((mod) => `<span class="badge badge-neutral" style="border-color:${mod.accent || 'var(--border-strong)'}50; color:${mod.accent || 'var(--text-secondary)'};">${escapeHTML(mod.shortName)}</span>`).join('')}
            <span class="badge ${statusMeta.badge}">${statusMeta.label}</span>
            ${n.issueDate ? `<span class="badge badge-neutral">Ban hành: ${escapeHTML(n.issueDate)}</span>` : ''}
            ${dueBadge ? `<span class="badge ${dueBadge.cls}">${escapeHTML(dueBadge.text)}</span>` : ''}
          </div>
          <h3 class="ts-title" style="margin-top:4px;">${escapeHTML(n.title)}</h3>
          ${n.milestones ? `<div style="font-size:12px; color:var(--text-muted); margin-top:4px;">📅 ${escapeHTML(n.milestones)}</div>` : ''}
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn btn-sm btn-secondary btn-translate-sn" data-id="${n.id}" title="Dịch nội dung thông báo sang Tiếng Việt">${icon('languages', 14)} Dịch VI</button>
          <button class="btn btn-sm btn-secondary btn-ai-sn" data-id="${n.id}" title="Hỏi Trợ lý AI">${icon('sparkles', 14)} AI</button>
          <button class="btn-icon btn-copy-sn" data-id="${n.id}" title="Sao chép tóm tắt gửi khách">${icon('copy', 15)}</button>
          <button class="btn-icon btn-edit-sn" data-id="${n.id}" title="Chỉnh sửa">${icon('edit', 15)}</button>
          <button class="btn-icon btn-del-sn" data-id="${n.id}" title="Xóa">${icon('trash', 15)}</button>
        </div>
      </div>

      ${(n.affectedItems && n.affectedItems.length > 0) ? `
        <div class="ts-section">
          <div class="ts-section-label">Danh mục Mã sản phẩm / Thẻ REF# bị ảnh hưởng (${n.affectedItems.length} mã)</div>
          <div class="table-wrap" style="margin-top:6px;">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:130px;">REF#</th>
                  <th>Tên sản phẩm / Thẻ</th>
                  <th>Chi tiết ảnh hưởng (Kháng sinh / IFU mới / Lot)</th>
                </tr>
              </thead>
              <tbody>
                ${n.affectedItems.map((it) => `
                  <tr>
                    <td class="mono"><strong>${escapeHTML(it.ref)}</strong></td>
                    <td><strong>${escapeHTML(it.name)}</strong></td>
                    <td class="mono" style="color:${n.type === 'FSCA' ? 'var(--danger)' : 'var(--brand-secondary)'}; font-weight:650;">${escapeHTML(it.detail)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <div class="grid-2 ts-section" style="gap:14px;">
        <div>
          <div class="ts-section-label">Mô tả vấn đề / Nội dung thông báo</div>
          <div style="font-size:13.5px; color:var(--text-primary); white-space:pre-line;">${escapeHTML(n.summary || '—')}</div>
        </div>
        <div>
          <div class="ts-section-label">Ảnh hưởng lâm sàng / Lưu ý rủi ro</div>
          <div style="font-size:13.5px; color:var(--text-secondary); white-space:pre-line;">${escapeHTML(n.clinicalImpact || '—')}</div>
        </div>
      </div>

      ${(n.requiredActions && n.requiredActions.length > 0) ? `
        <div class="ts-section">
          <div class="ts-section-label">Hành động bắt buộc &amp; Khuyến cáo triển khai</div>
          <ol style="margin:6px 0 0; padding-left:19px; display:flex; flex-direction:column; gap:5px; font-size:13.5px;">
            ${n.requiredActions.map((act) => `<li>${escapeHTML(act)}</li>`).join('')}
          </ol>
        </div>
      ` : ''}

      ${n.bioartRule ? `
        <div class="ts-section">
          <div style="padding:12px 14px; border-radius:10px; background:var(--warning-bg); border:1px solid rgba(217,119,6,0.3);">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
              <strong style="font-size:12.5px; color:var(--warning); text-transform:uppercase; letter-spacing:0.04em;">⚙️ Quy tắc bioART / Cấu hình khuyến cáo</strong>
              <button class="btn btn-sm btn-secondary btn-copy-bioart" data-id="${n.id}">${icon('copy', 13)} Sao chép rule</button>
            </div>
            <div style="font-size:13px; white-space:pre-line; color:var(--text-primary);">${escapeHTML(n.bioartRule)}</div>
          </div>
        </div>
      ` : ''}

      <!-- Đính kèm PDF gốc (Thư khách hàng VN, Field Action EN, Phụ lục A...) -->
      <div class="ts-section" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:7px;">
          <span style="font-size:12.5px; font-weight:700; color:var(--text-secondary);">${icon('fileText', 14)} File PDF gốc:</span>
          ${(n.attachments && n.attachments.length > 0)
            ? n.attachments.map((att) => `
                <span style="display:inline-flex; align-items:center; gap:5px; padding:4px 8px; border-radius:8px; background:var(--bg-surface-2); border:1px solid var(--border-strong); font-size:12px;">
                  <button class="btn-ghost btn-open-sn-pdf" data-manual-id="${att.manualId}" style="border:none; cursor:pointer; color:var(--brand-secondary); font-weight:650; padding:0;">
                    ${escapeHTML(att.name)} ${att.pageCount ? `(${att.pageCount}tr)` : ''}
                  </button>
                  <button class="badge badge-info btn-translate-sn-pdf" data-manual-id="${att.manualId}" title="Đọc song ngữ & Dịch PDF sang Tiếng Việt" style="border:none; cursor:pointer; font-size:11px; padding:2px 6px;">Dịch VI</button>
                  <button class="badge badge-success btn-dl-sn-pdf" data-manual-id="${att.manualId}" title="Tải file PDF về máy" style="border:none; cursor:pointer; font-size:11px; padding:2px 6px; display:inline-flex; align-items:center; gap:3px;">${icon('download', 11)} Tải</button>
                  <button class="btn-rm-sn-pdf" data-id="${n.id}" data-manual-id="${att.manualId}" title="Gỡ đính kèm" style="border:none; background:transparent; color:var(--text-muted); cursor:pointer; font-size:13px; line-height:1;">×</button>
                </span>
              `).join('')
            : '<span class="form-hint">Chưa đính kèm PDF (có thể đính kèm bản tiếng Việt + bản Field Action tiếng Anh)</span>'
          }
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
            ${icon('upload', 14)} Đính kèm PDF gốc
            <input type="file" accept="application/pdf,.pdf" multiple class="hidden sn-attach-pdf-input" data-id="${n.id}" />
          </label>
          ${n.resourceUrl ? `<a href="${escapeHTML(n.resourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${icon('external', 14)} Resource Center</a>` : ''}
        </div>
      </div>

      <!-- Bảng theo dõi khách hàng & Thu Phiếu xác nhận (Phụ lục A) -->
      <div class="ts-section">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
          <button class="btn btn-ghost btn-sm btn-toggle-tracking" data-id="${n.id}" style="padding-left:0; font-weight:700;">
            ${icon('clipboard', 15)} Theo dõi khách hàng &amp; Phiếu xác nhận (Phụ lục A):
            <span class="badge ${custList.length > 0 && ackDone === custList.length ? 'badge-success' : 'badge-warning'}" style="margin-left:6px;">
              ${ackDone} / ${custList.length} đã xác nhận
            </span>
            <span style="font-size:11.5px; color:var(--text-muted); margin-left:4px;">${isTrackingOpen ? '▲ Thu gọn' : '▼ Mở rộng'}</span>
          </button>
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            ${affectedHospitals.length > 0
              ? `<span class="badge badge-info" title="Tự động đối chiếu từ danh sách Installed Base">${icon('building', 12)} ${affectedHospitals.length} BV (${totalAffectedMachines} máy) phù hợp</span>`
              : `<span class="badge badge-neutral" title="Không có máy nào trong Installed Base thuộc Model này">0 BV đang phụ trách</span>`}
            ${missingIbCount > 0 ? `<button class="btn btn-secondary btn-sm btn-import-ib-track" data-id="${n.id}" style="color:var(--brand-primary); border-color:var(--brand-primary);" title="Nạp tự động các bệnh viện có dòng máy này từ Installed Base">${icon('building', 14)} + Nạp ${missingIbCount} BV từ Install Base</button>` : ''}
            <button class="btn btn-secondary btn-sm btn-export-sn-xlsx" data-id="${n.id}">${icon('download', 14)} Xuất Excel</button>
            <button class="btn btn-primary btn-sm btn-add-cust-track" data-id="${n.id}">${icon('plus', 14)} Thêm khách hàng</button>
          </div>
        </div>

        ${isTrackingOpen ? `
          <div class="table-wrap" style="margin-top:10px;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Bệnh viện / Phòng xét nghiệm</th>
                  <th>Thẻ / Lot ảnh hưởng</th>
                  <th style="text-align:center;">Đã gửi thư</th>
                  <th style="text-align:center;">Đã cài bioART / Xử lý</th>
                  <th style="text-align:center;">Đã thu Phụ lục A</th>
                  <th>Ngày XN &amp; Ghi chú</th>
                  <th style="width:44px;"></th>
                </tr>
              </thead>
              <tbody>
                ${custList.length === 0
                  ? `<tr><td colspan="7" style="text-align:center; padding:18px; color:var(--text-muted);">Chưa thêm khách hàng nào cần theo dõi cho thông báo này. Bấm "+ Thêm khách hàng" để quản lý tiến độ gửi thư &amp; thu Phụ lục A.</td></tr>`
                  : custList.map((c) => `
                    <tr>
                      <td><strong>${escapeHTML(c.customer)}</strong></td>
                      <td class="mono">${escapeHTML(c.cardsUsed || '—')}</td>
                      <td style="text-align:center;"><input type="checkbox" class="ct-toggle-cb" data-notice-id="${n.id}" data-cust-id="${c.id}" data-field="notified" ${c.notified ? 'checked' : ''} style="width:16px;height:16px;accent-color:#0284C7;cursor:pointer;" /></td>
                      <td style="text-align:center;"><input type="checkbox" class="ct-toggle-cb" data-notice-id="${n.id}" data-cust-id="${c.id}" data-field="actionDone" ${c.actionDone ? 'checked' : ''} style="width:16px;height:16px;accent-color:#D97706;cursor:pointer;" /></td>
                      <td style="text-align:center;"><input type="checkbox" class="ct-toggle-cb" data-notice-id="${n.id}" data-cust-id="${c.id}" data-field="ackReceived" ${c.ackReceived ? 'checked' : ''} style="width:16px;height:16px;accent-color:#059669;cursor:pointer;" /></td>
                      <td style="font-size:12.5px; color:var(--text-secondary);">
                        ${c.ackDate ? `<span class="badge badge-success mono" style="margin-right:4px;">${escapeHTML(c.ackDate)}</span>` : ''}
                        ${escapeHTML(c.note || '')}
                      </td>
                      <td>
                        <button class="btn-icon btn-del-ct" data-notice-id="${n.id}" data-cust-id="${c.id}" title="Xóa dòng">${icon('trash', 13)}</button>
                      </td>
                    </tr>
                  `).join('')
                }
              </tbody>
            </table>
          </div>
        ` : ''}
      </div>
    </article>
  `;
}

function openSafetyNoticeModal(app, existing, onSaved) {
  const isEdit = Boolean(existing);
  const itemsText = (existing?.affectedItems || [])
    .map((i) => `${i.ref} | ${i.name} | ${i.detail}`)
    .join('\n');

  const bodyHTML = `
    <form id="sn-form" class="form-grid">
      <div class="form-group">
        <label>Loại thông báo *</label>
        <select class="select" name="type">
          ${NOTICE_TYPES.map((t) => `<option value="${t.id}" ${existing?.type === t.id ? 'selected' : ''}>${escapeHTML(t.label)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Thiết bị bioMérieux *</label>
        <select class="select" name="productId">
          ${PRODUCTS.map((p) => `<option value="${p.id}" ${existing?.productId === p.id ? 'selected' : ''}>${escapeHTML(p.name)}</option>`).join('')}
          <option value="all" ${existing?.productId === 'all' ? 'selected' : ''}>Áp dụng nhiều thiết bị</option>
        </select>
      </div>
      <div class="form-group">
        <label>Mã tham chiếu chính (FSCA / CSN #) *</label>
        <input class="input mono" name="refNumber" required placeholder="VD: FA-TWD-000064 hoặc CSN 2026-1398-0" value="${escapeHTML(existing?.refNumber || '')}" />
      </div>
      <div class="form-group">
        <label>Mã CRM / Ref phụ / Revision</label>
        <input class="input mono" name="secondaryRef" placeholder="VD: CRM FA-043535 | Ref. BMX.2.030824" value="${escapeHTML(existing?.secondaryRef || '')}" />
      </div>
      <div class="form-group full">
        <label>Tiêu đề thông báo *</label>
        <input class="input" name="title" required placeholder="VD: Kết quả kháng giả trên thẻ AST GN VITEK 2..." value="${escapeHTML(existing?.title || '')}" />
      </div>
      <div class="form-group">
        <label>Ngày ban hành (Issue Date)</label>
        <input type="date" class="input" name="issueDate" value="${escapeHTML(existing?.issueDate || new Date().toISOString().slice(0, 10))}" />
      </div>
      <div class="form-group">
        <label>Hạn chót hoàn thành (Due Date - nếu có)</label>
        <input type="date" class="input" name="dueDate" value="${escapeHTML(existing?.dueDate || '')}" />
      </div>
      <div class="form-group">
        <label>Trạng thái theo dõi</label>
        <select class="select" name="status">
          <option value="active" ${(!existing || existing.status === 'active') ? 'selected' : ''}>Đang hiệu lực</option>
          <option value="tracking" ${existing?.status === 'tracking' ? 'selected' : ''}>Đang thu phiếu xác nhận</option>
          <option value="closed" ${existing?.status === 'closed' ? 'selected' : ''}>Đã đóng / Hoàn tất</option>
        </select>
      </div>
      <div class="form-group">
        <label>Mốc thời gian quan trọng (Milestones)</label>
        <input class="input" name="milestones" placeholder="VD: Hạn gửi KH: 05-02 | Delta 6T: 05-07..." value="${escapeHTML(existing?.milestones || '')}" />
      </div>
      <div class="form-group full">
        <label>Bảng sản phẩm / Mã REF# bị ảnh hưởng (Mỗi dòng theo dạng: REF# | Tên sản phẩm | Chi tiết / Kháng sinh / IFU mới)</label>
        <textarea class="textarea mono" name="affectedItems" style="min-height:95px;" placeholder="423934 | VITEK 2 AST-N415 | ipm05n&#10;424501 | VITEK 2 AST-N439 | cza02n/ipr01n/mev01n">${escapeHTML(itemsText)}</textarea>
      </div>
      <div class="form-group full">
        <label>Tóm tắt vấn đề / Nội dung thông báo</label>
        <textarea class="textarea" name="summary">${escapeHTML(existing?.summary || '')}</textarea>
      </div>
      <div class="form-group full">
        <label>Ảnh hưởng lâm sàng / Đánh giá rủi ro (Hazard Assessment)</label>
        <textarea class="textarea" name="clinicalImpact">${escapeHTML(existing?.clinicalImpact || '')}</textarea>
      </div>
      <div class="form-group full">
        <label>Các hành động bắt buộc (Mỗi dòng là 1 hành động)</label>
        <textarea class="textarea" name="requiredActions" style="min-height:90px;">${escapeHTML((existing?.requiredActions || []).join('\n'))}</textarea>
      </div>
      <div class="form-group full">
        <label>Quy tắc bioART / Hướng dẫn cấu hình kèm theo (nếu có)</label>
        <textarea class="textarea" name="bioartRule" placeholder="VD: Nếu (If)... Thì (Then)...">${escapeHTML(existing?.bioartRule || '')}</textarea>
      </div>
      <div class="form-group full">
        <label>Liên kết Resource Center / Tài liệu gốc (URL)</label>
        <input class="input" name="resourceUrl" placeholder="https://resourcecenter.biomerieux.com/" value="${escapeHTML(existing?.resourceUrl || 'https://resourcecenter.biomerieux.com/')}" />
      </div>
      <div class="form-group full modal-footer" style="margin-top:4px;">
        <button type="button" class="btn btn-secondary" id="sn-cancel">Hủy</button>
        <button type="submit" class="btn btn-primary">${icon('check', 16)} ${isEdit ? 'Lưu thay đổi' : 'Lưu thông báo FSCA / CSN'}</button>
      </div>
    </form>
  `;

  openModal({
    title: isEdit ? `Chỉnh sửa ${existing.type} ${existing.refNumber}` : 'Thêm Thông báo An toàn FSCA / CSN mới',
    size: 'lg',
    bodyHTML,
    onMount: (root, close) => {
      root.querySelector('#sn-cancel').addEventListener('click', close);
      root.querySelector('#sn-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);

        const affectedItems = String(fd.get('affectedItems') || '')
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => {
            const parts = line.split('|').map((p) => p.trim());
            return {
              ref: parts[0] || '',
              name: parts[1] || '',
              detail: parts.slice(2).join(' | ') || ''
            };
          });

        const requiredActions = String(fd.get('requiredActions') || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);

        const typeVal = String(fd.get('type') || 'FSCA');
        const rec = {
          id: existing?.id || generateId('sn'),
          type: typeVal,
          refNumber: String(fd.get('refNumber') || '').trim(),
          secondaryRef: String(fd.get('secondaryRef') || '').trim(),
          productId: String(fd.get('productId') || 'vitek2'),
          title: String(fd.get('title') || '').trim(),
          issueDate: String(fd.get('issueDate') || ''),
          dueDate: String(fd.get('dueDate') || ''),
          milestones: String(fd.get('milestones') || '').trim(),
          status: String(fd.get('status') || 'active'),
          severity: typeVal === 'FSCA' ? 'critical' : typeVal === 'FCA' ? 'warning' : 'info',
          summary: String(fd.get('summary') || '').trim(),
          clinicalImpact: String(fd.get('clinicalImpact') || '').trim(),
          requiredActions,
          bioartRule: String(fd.get('bioartRule') || '').trim(),
          affectedItems,
          attachments: existing?.attachments || [],
          customerTracking: existing?.customerTracking || [],
          resourceUrl: String(fd.get('resourceUrl') || '').trim(),
          isCustomNotice: existing ? Boolean(existing.isCustomNotice) : true,
          userModified: true,
          updatedAt: new Date().toISOString()
        };

        await putItem(STORES.SAFETY_NOTICES, rec);
        await app.reloadState();
        close();
        showToast(`Đã lưu thông báo ${rec.type} ${rec.refNumber}!`, 'success');
        onSaved();
        scheduleAutoSync(app, { reason: `${isEdit ? 'Update' : 'Add'} FSCA/CSN: ${rec.refNumber}` });
      });
    }
  });
}

function openCustomerTrackModal(app, notice, existingCust, onSaved) {
  const ibHospitals = Array.from(new Set((app.state.installedBase || []).map((x) => x.customer).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'vi'));
  const bodyHTML = `
    <form id="ct-form" class="form-grid">
      <div class="form-group full">
        <label>Tên Bệnh viện / Phòng xét nghiệm *</label>
        <input class="input" name="customer" list="ct-ib-hospitals" required placeholder="VD: Bệnh viện Đà Nẵng" value="${escapeHTML(existingCust?.customer || '')}" />
        <datalist id="ct-ib-hospitals">${ibHospitals.map((h) => `<option value="${escapeHTML(h)}"></option>`).join('')}</datalist>
      </div>
      <div class="form-group full">
        <label>Mã thẻ / Lot / Số Serial bị ảnh hưởng</label>
        <input class="input mono" name="cardsUsed" placeholder="VD: AST-N415 (423934), AST-N439 (424501)" value="${escapeHTML(existingCust?.cardsUsed || '')}" />
      </div>
      <div class="form-group full" style="flex-direction:row; gap:18px; flex-wrap:wrap;">
        <label style="display:flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="notified" ${existingCust?.notified ? 'checked' : ''} /> Đã gửi thư thông báo</label>
        <label style="display:flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="actionDone" ${existingCust?.actionDone ? 'checked' : ''} /> Đã cài bioART / Hành động</label>
        <label style="display:flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="ackReceived" ${existingCust?.ackReceived ? 'checked' : ''} /> Đã thu Phụ lục A</label>
      </div>
      <div class="form-group">
        <label>Ngày nhận Phiếu xác nhận</label>
        <input type="date" class="input" name="ackDate" value="${escapeHTML(existingCust?.ackDate || '')}" />
      </div>
      <div class="form-group">
        <label>Ghi chú triển khai</label>
        <input class="input" name="note" placeholder="VD: Đã gửi bản scan về CSKH..." value="${escapeHTML(existingCust?.note || '')}" />
      </div>
      <div class="form-group full modal-footer" style="margin-top:4px;">
        <button type="button" class="btn btn-secondary" id="ct-cancel">Hủy</button>
        <button type="submit" class="btn btn-primary">${icon('check', 15)} Lưu khách hàng</button>
      </div>
    </form>
  `;

  openModal({
    title: `Thêm khách hàng theo dõi — ${notice.refNumber}`,
    size: 'md',
    bodyHTML,
    onMount: (root, close) => {
      root.querySelector('#ct-cancel').addEventListener('click', close);
      root.querySelector('#ct-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = {
          id: existingCust?.id || generateId('ct'),
          customer: String(fd.get('customer') || '').trim(),
          cardsUsed: String(fd.get('cardsUsed') || '').trim(),
          notified: fd.get('notified') === 'on',
          actionDone: fd.get('actionDone') === 'on',
          ackReceived: fd.get('ackReceived') === 'on',
          ackDate: String(fd.get('ackDate') || ''),
          note: String(fd.get('note') || '').trim()
        };
        const nextList = [...(notice.customerTracking || []), item];
        await putItem(STORES.SAFETY_NOTICES, {
          ...notice,
          customerTracking: nextList,
          userModified: true,
          updatedAt: new Date().toISOString()
        });
        await app.reloadState();
        close();
        showToast(`Đã thêm "${item.customer}" vào danh sách theo dõi!`, 'success');
        onSaved();
        scheduleAutoSync(app, { reason: `Add FSCA customer (${item.customer}) -> ${notice.refNumber}` });
      });
    }
  });
}
