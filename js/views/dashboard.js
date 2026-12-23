// Trang Tổng quan (Dashboard) - Trung tâm điều phối 7 hệ thống bioMérieux

import { PRODUCTS, PRODUCT_MAP, itemMatchesModel } from '../data/products.js';
import { icon } from '../components/icons.js';
import { escapeHTML } from '../services/pdf-service.js';
import { getGcsPwGenUrl } from '../services/gcs-links.js';

function formatNoticeChip(n) {
  const type = String(n.type || '').trim();
  const ref = String(n.refNumber || '').trim();
  if (!type) return ref;
  if (ref.toUpperCase().startsWith(type.toUpperCase())) return ref;
  return `${type} ${ref}`;
}

export function renderDashboard(container, app) {
  const { troubleshooting, safetyNotices = [], manuals, serviceLogs, installedBase = [], contacts = [], breakpoints, pdfPages } = app.state;
  const openLogs = serviceLogs.filter((l) => l.status !== 'resolved');
  const uniqueHospitalsCount = new Set(installedBase.map((x) => x.customer).filter(Boolean)).size;
  const activeNotices = safetyNotices
    .filter((n) => n.status !== 'closed')
    .sort((a, b) => {
      const pA = a.type === 'FSCA' ? 0 : a.severity === 'critical' ? 1 : 2;
      const pB = b.type === 'FSCA' ? 0 : b.severity === 'critical' ? 1 : 2;
      if (pA !== pB) return pA - pB;
      return (b.issueDate || '').localeCompare(a.issueDate || '');
    });
  const totalIfuCount = manuals.filter((m) => m.category === 'reagent_ifu').length;
  const totalDocCount = manuals.length - totalIfuCount;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Trung tâm Hỗ trợ Kỹ thuật & Lâm sàng bioMérieux</h1>
        <p>Tra cứu nhanh Troubleshooting, FSCA/CSN, User/Service Manual PDF, Service Log và tiêu chuẩn CLSI / EUCAST trên mọi thiết bị.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-secondary" id="dash-add-fsca">${icon('alert', 16)} Thêm FSCA / CSN</button>
        <button class="btn btn-secondary" id="dash-upload-manual">${icon('upload', 16)} Nạp Manual PDF</button>
        <button class="btn btn-primary" id="dash-add-ts">${icon('plus', 16)} Thêm mã lỗi mới</button>
      </div>
    </div>

    ${activeNotices.length > 0 ? `
      <div class="card card-interactive" data-nav="fsca" style="margin-bottom:18px; border-left:4px solid #DC2626; background:linear-gradient(135deg, rgba(220,38,38,0.05), rgba(2,132,199,0.04)); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
        <div style="display:flex; align-items:flex-start; gap:12px; flex:1; min-width:260px;">
          <div class="stat-icon" style="background:var(--danger-bg); color:var(--danger); width:40px; height:40px;">${icon('alert', 20)}</div>
          <div>
            <div style="font-weight:750; font-size:14.5px; color:var(--text-primary);">
              Đang có ${activeNotices.length} thông báo an toàn FSCA / CSN cần theo dõi
            </div>
            <div style="font-size:12.8px; color:var(--text-secondary); margin-top:2px;">
              ${activeNotices.slice(0, 2).map((n) => `<span class="badge ${n.type === 'FSCA' ? 'badge-critical' : n.severity === 'critical' ? 'badge-critical' : 'badge-info'}" style="margin-right:4px;">${escapeHTML(formatNoticeChip(n))}</span>`).join('')}
              <span>${escapeHTML(activeNotices[0]?.title || '')}</span>
            </div>
          </div>
        </div>
        <span class="btn btn-sm btn-secondary">Mở bảng theo dõi FSCA / CSN →</span>
      </div>
    ` : ''}

    <div class="grid-4" style="margin-bottom: 22px;">
      <div class="card stat-card card-interactive" data-nav="troubleshooting">
        <div class="stat-icon" style="background: rgba(11,61,145,0.1); color: #0B3D91;">${icon('wrench', 22)}</div>
        <div>
          <div class="stat-value">${troubleshooting.length}</div>
          <div class="stat-label">Quy trình Troubleshooting</div>
        </div>
      </div>
      <div class="card stat-card card-interactive" data-nav="manuals">
        <div class="stat-icon" style="background: rgba(2,132,199,0.12); color: #0284C7;">${icon('book', 22)}</div>
        <div>
          <div class="stat-value">${manuals.length}</div>
          <div class="stat-label">${totalDocCount} Manual &amp; ${totalIfuCount} IFU${pdfPages.length > 0 ? ` (${pdfPages.length} trang index)` : ''}</div>
        </div>
      </div>
      <div class="card stat-card card-interactive" data-nav="logs">
        <div class="stat-icon" style="background: rgba(217,119,6,0.12); color: #D97706;">${icon('clipboard', 22)}</div>
        <div>
          <div class="stat-value">${serviceLogs.length}</div>
          <div class="stat-label">Service Log (${openLogs.length} đang mở)</div>
        </div>
      </div>
      <div class="card stat-card card-interactive" data-nav="clsi">
        <div class="stat-icon" style="background: rgba(5,150,105,0.12); color: #059669;">${icon('microscope', 22)}</div>
        <div>
          <div class="stat-value">${breakpoints.length}</div>
          <div class="stat-label">Ngưỡng CLSI & EUCAST</div>
        </div>
      </div>
    </div>

    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
      <h2 style="margin:0; font-size:17px; font-weight:750;">Danh mục 7 Hệ thống bioMérieux phụ trách</h2>
      <span class="form-hint">Chọn một thiết bị để xem Troubleshooting & tài liệu liên quan</span>
    </div>

    <div class="products-grid" style="margin-bottom: 24px;">
      ${PRODUCTS.map((p) => {
        const matchProd = (m) => m.productId === p.id || (Array.isArray(m.alsoForProducts) && m.alsoForProducts.includes(p.id));
        const mAll = manuals.filter(matchProd);
        const ifuCount = mAll.filter((m) => m.category === 'reagent_ifu').length;
        const docCount = mAll.length - ifuCount;
        const snCount = safetyNotices.filter((s) => s.productId === p.id && s.status !== 'closed').length;
        const ibCount = installedBase.filter((m) => m.productId === p.id).length;
        return `
          <div class="card product-card card-interactive" data-product-id="${p.id}" style="--prod-accent:${p.accent}; --prod-tint:${p.bgTint};">
            <div class="product-card-top">
              <div class="product-name">${escapeHTML(p.name)}</div>
              <span class="product-cat">${escapeHTML(p.category)}</span>
            </div>
            <p class="product-desc">${escapeHTML(p.description)}</p>
            ${(p.models || []).filter((m) => !m.isShared).length > 1 ? `
              <div class="dash-model-pills">
                ${p.models.filter((m) => !m.isShared).map((m) => {
                  const mDocCnt = mAll.filter((doc) => itemMatchesModel(doc, m.id)).length;
                  const mTsCnt = troubleshooting.filter((t) => t.productId === p.id && itemMatchesModel(t, m.id)).length;
                  const label = mTsCnt > 0 ? `${m.shortName} (${mTsCnt} lỗi · ${mDocCnt} PDF)` : `${m.shortName} (${mDocCnt} PDF)`;
                  const targetView = mTsCnt > 0 ? 'troubleshooting' : 'manuals';
                  return `<button type="button" class="dash-model-pill btn-dash-model" data-pid="${p.id}" data-mid="${m.id}" data-target="${targetView}" title="${mTsCnt > 0 ? `Mở bảng mã lỗi riêng của ${escapeHTML(m.name)}` : `Mở tài liệu riêng cho ${escapeHTML(m.name)}`}">${escapeHTML(label)}</button>`;
                }).join('')}
              </div>
            ` : ''}
            ${p.hasReagents ? `
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn btn-sm btn-secondary btn-prod-manuals" data-pid="${p.id}" style="font-size:11.5px; padding:4px 9px;">${icon('book', 13)} Manual (${docCount})</button>
                <button class="btn btn-sm btn-secondary btn-prod-ifu" data-pid="${p.id}" style="font-size:11.5px; padding:4px 9px; color:#7C3AED; border-color:rgba(124,58,237,0.3);">${icon('microscope', 13)} IFU Hóa chất (${ifuCount})</button>
              </div>
            ` : `
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn btn-sm btn-secondary btn-prod-manuals" data-pid="${p.id}" style="font-size:11.5px; padding:4px 9px;">${icon('book', 13)} Manual &amp; Docs (${docCount})</button>
              </div>
            `}
            <div class="product-metrics">
              <span><strong>${docCount}</strong> manual</span>
              ${p.hasReagents ? `<span><strong style="color:#7C3AED;">${ifuCount}</strong> IFU</span>` : '<span>Phần mềm</span>'}
              <span><strong style="${snCount > 0 ? 'color:var(--danger);' : ''}">${snCount}</strong> FSCA/CSN</span>
              ${ibCount > 0 ? `<span><strong style="color:#0284C7;">${ibCount}</strong> máy lắp</span>` : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="grid-2">
      <div class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <h3 style="margin:0; font-size:15.5px;">Ca xử lý gần đây (Service Logs)</h3>
          <button class="btn btn-ghost btn-sm" data-nav="logs">Xem tất cả</button>
        </div>
        ${serviceLogs.length === 0
          ? '<div class="empty-state"><p>Chưa có nhật ký ca xử lý nào.</p></div>'
          : `<div style="display:flex; flex-direction:column; gap:10px;">
              ${serviceLogs
                .slice()
                .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
                .slice(0, 4)
                .map((log) => {
                  const prod = PRODUCT_MAP[log.productId];
                  const statusBadge =
                    log.status === 'resolved'
                      ? '<span class="badge badge-success">Hoàn thành</span>'
                      : log.status === 'waiting_parts'
                      ? '<span class="badge badge-warning">Chờ linh kiện</span>'
                      : '<span class="badge badge-info">Đang xử lý</span>';
                  return `
                    <div style="padding:10px 12px; border-radius:10px; background:var(--bg-surface-2); border:1px solid var(--border-subtle);">
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
                        <strong style="font-size:13.5px;">${escapeHTML(log.customer)}</strong>
                        ${statusBadge}
                      </div>
                      <div style="font-size:12.5px; color:var(--text-secondary); margin-bottom:4px;">${escapeHTML(log.summary)}</div>
                      <div style="font-size:11.5px; color:var(--text-muted); display:flex; gap:10px;">
                        <span>${escapeHTML(log.date)}</span>
                        <span>• ${escapeHTML(prod?.shortName || log.productId)}</span>
                        ${log.serialNumber ? `<span class="mono">S/N: ${escapeHTML(log.serialNumber)}</span>` : ''}
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>`
        }
      </div>

      <div class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <h3 style="margin:0; font-size:15.5px;">Truy cập nhanh chuyên môn</h3>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div class="card card-interactive" data-nav="customers" style="padding:13px 15px; display:flex; align-items:center; gap:12px; background:var(--bg-surface-2);">
            <div class="stat-icon" style="background:rgba(11,61,145,0.12); color:#0B3D91; width:38px; height:38px;">${icon('building', 20)}</div>
            <div>
              <strong style="display:block; font-size:14px;">Hồ sơ Bệnh viện, Danh bạ &amp; Máy lắp đặt (${uniqueHospitalsCount} BV · ${installedBase.length} máy${contacts.length > 0 ? ` · ${contacts.length} liên hệ` : ''})</strong>
              <span style="font-size:12.5px; color:var(--text-secondary);">Tra cứu cấu hình máy, SW, S/N và danh bạ Khoa Vi sinh (Gọi / Zalo 1 chạm) — liên kết FSCA/CSN &amp; Service Log.</span>
            </div>
          </div>
          <a href="${escapeHTML(getGcsPwGenUrl())}" target="_blank" rel="noopener noreferrer" id="dash-gcs-pwgen-card" class="card card-interactive" style="padding:13px 15px; display:flex; align-items:center; gap:12px; background:var(--bg-surface-2); text-decoration:none; color:inherit;">
            <div class="stat-icon" style="background:rgba(217,119,6,0.14); color:#D97706; width:38px; height:38px;">${icon('key', 20)}</div>
            <div style="flex:1;">
              <strong style="display:flex; align-items:center; gap:6px; font-size:14px;">GCS Password Generator (bioMérieux) <span style="opacity:0.65;">${icon('external', 13)}</span></strong>
              <span style="font-size:12.5px; color:var(--text-secondary);">Mở nhanh công cụ tạo mật khẩu kỹ thuật theo từng hệ thống máy trên GCS Portal.</span>
            </div>
          </a>
          <div class="card card-interactive" data-nav="clsi" style="padding:13px 15px; display:flex; align-items:center; gap:12px; background:var(--bg-surface-2);">
            <div class="stat-icon" style="background:rgba(5,150,105,0.14); color:#059669; width:38px; height:38px;">${icon('microscope', 20)}</div>
            <div>
              <strong style="display:block; font-size:14px;">Tra cứu nhanh CLSI M100 & EUCAST</strong>
              <span style="font-size:12.5px; color:var(--text-secondary);">So sánh MIC / Disk, công cụ kiểm tra S/I/R tức thì, Intrinsic Resistance & Import Excel.</span>
            </div>
          </div>
          <div class="card card-interactive" data-nav="ai" style="padding:13px 15px; display:flex; align-items:center; gap:12px; background:var(--bg-surface-2);">
            <div class="stat-icon" style="background:rgba(124,58,237,0.14); color:#7C3AED; width:38px; height:38px;">${icon('sparkles', 20)}</div>
            <div>
              <strong style="display:block; font-size:14px;">Trợ lý AI Hỏi-Đáp tài liệu Manual</strong>
              <span style="font-size:12.5px; color:var(--text-secondary);">Hỏi bất kỳ lỗi máy nào để AI tra cứu trực tiếp trong các trang User/Service Manual PDF đã nạp.</span>
            </div>
          </div>
          <div class="card card-interactive" data-nav="settings" style="padding:13px 15px; display:flex; align-items:center; gap:12px; background:var(--bg-surface-2);">
            <div class="stat-icon" style="background:rgba(2,132,199,0.14); color:#0284C7; width:38px; height:38px;">${icon('cloud', 20)}</div>
            <div>
              <strong style="display:block; font-size:14px;">Đồng bộ Cloud (Supabase) & Di động PWA</strong>
              <span style="font-size:12.5px; color:var(--text-secondary);">Kết nối Supabase để đồng bộ Manual PDF và dữ liệu giữa Laptop, iPad và Điện thoại khi đi hiện trường.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => app.navigate(el.dataset.nav));
  });

  container.querySelectorAll('.btn-dash-model').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const pid = btn.dataset.pid;
      const mid = btn.dataset.mid;
      if (btn.dataset.target === 'troubleshooting') {
        app.filters.productId = pid;
        app.filters.modelId = mid;
        app.navigate('troubleshooting', { productId: pid, modelId: mid });
      } else {
        app.filters.manualProductId = pid;
        app.filters.manualModelId = mid;
        app.filters.manualCategory = 'all';
        app.navigate('manuals', { productId: pid, modelId: mid, category: 'all' });
      }
    });
  });

  container.querySelectorAll('.btn-prod-manuals').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      app.filters.manualProductId = btn.dataset.pid;
      app.filters.manualModelId = 'all';
      app.filters.manualCategory = 'all';
      app.navigate('manuals', { productId: btn.dataset.pid, modelId: 'all', category: 'all' });
    });
  });

  container.querySelectorAll('.btn-prod-ifu').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      app.filters.manualProductId = btn.dataset.pid;
      app.filters.manualModelId = 'all';
      app.filters.manualCategory = 'reagent_ifu';
      app.navigate('manuals', { productId: btn.dataset.pid, modelId: 'all', category: 'reagent_ifu' });
    });
  });

  container.querySelectorAll('[data-product-id]').forEach((card) => {
    card.addEventListener('click', () => {
      app.filters.productId = card.dataset.productId;
      app.filters.modelId = 'all';
      app.navigate('troubleshooting', { productId: card.dataset.productId, modelId: 'all' });
    });
  });

  container.querySelector('#dash-add-ts').addEventListener('click', () => {
    app.navigate('troubleshooting', { openNewModal: true });
  });

  container.querySelector('#dash-add-fsca').addEventListener('click', () => {
    app.navigate('fsca', { openNewModal: true });
  });

  container.querySelector('#dash-upload-manual').addEventListener('click', () => {
    app.navigate('manuals', { openUploadFocus: true });
  });
}
