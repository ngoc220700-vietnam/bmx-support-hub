// Trang Tổng quan (Dashboard) — Phiên bản Gọn cân bằng, trực quan cho hiện trường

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
  const { troubleshooting, safetyNotices = [], manuals, serviceLogs, installedBase = [], contacts = [], breakpoints } = app.state;
  const uniqueHospitalsCount = new Set(installedBase.map((x) => x.customer).filter(Boolean)).size;
  const activeNotices = safetyNotices
    .filter((n) => n.status !== 'closed')
    .sort((a, b) => {
      const pA = a.type === 'FSCA' ? 0 : a.severity === 'critical' ? 1 : 2;
      const pB = b.type === 'FSCA' ? 0 : b.severity === 'critical' ? 1 : 2;
      if (pA !== pB) return pA - pB;
      return (b.issueDate || '').localeCompare(a.issueDate || '');
    });

  const recentLogs = serviceLogs
    .slice()
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || ''))
    .slice(0, 3);

  container.innerHTML = `
    <div class="dash-top-bar">
      <div>
        <h1 class="dash-title">bMX Support Hub</h1>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" id="dash-new-log">${icon('plus', 15)} Ghi Service Log</button>
      </div>
    </div>

    ${activeNotices.length > 0 ? `
      <div class="dash-fsca-strip card-interactive" data-nav="fsca">
        <div class="dash-fsca-strip-left">
          <span class="badge badge-critical" style="flex-shrink:0;">${icon('alert', 12)} ${activeNotices.length} FSCA/CSN</span>
          <span class="dash-fsca-strip-text">
            <strong>${escapeHTML(formatNoticeChip(activeNotices[0]))}</strong> — ${escapeHTML(activeNotices[0]?.title || '')}
          </span>
        </div>
        <span class="dash-fsca-strip-arrow">Theo dõi →</span>
      </div>
    ` : ''}

    <!-- Hàng lối tắt gọn 1 dòng -->
    <div class="dash-shortcuts-grid">
      <button type="button" class="card card-interactive dash-shortcut-tile" data-nav="customers">
        <span class="dash-shortcut-icon" style="background:rgba(11,61,145,0.1); color:#0B3D91;">${icon('building', 18)}</span>
        <span class="dash-shortcut-meta">
          <strong>Khách hàng &amp; Máy</strong>
          <span>${uniqueHospitalsCount} BV · ${installedBase.length} máy${contacts.length > 0 ? ` · ${contacts.length} LH` : ''}</span>
        </span>
      </button>

      <button type="button" class="card card-interactive dash-shortcut-tile" data-nav="manuals">
        <span class="dash-shortcut-icon" style="background:rgba(2,132,199,0.12); color:#0284C7;">${icon('book', 18)}</span>
        <span class="dash-shortcut-meta">
          <strong>Manual &amp; IFU</strong>
          <span>${manuals.length} tài liệu PDF</span>
        </span>
      </button>

      <button type="button" class="card card-interactive dash-shortcut-tile" data-nav="clsi">
        <span class="dash-shortcut-icon" style="background:rgba(5,150,105,0.12); color:#059669;">${icon('microscope', 18)}</span>
        <span class="dash-shortcut-meta">
          <strong>CLSI &amp; EUCAST</strong>
          <span>${breakpoints.length} ngưỡng AST</span>
        </span>
      </button>

      <a href="${escapeHTML(getGcsPwGenUrl())}" target="_blank" rel="noopener noreferrer" id="dash-gcs-pwgen-card" class="card card-interactive dash-shortcut-tile" style="text-decoration:none; color:inherit;">
        <span class="dash-shortcut-icon" style="background:rgba(217,119,6,0.14); color:#D97706;">${icon('key', 18)}</span>
        <span class="dash-shortcut-meta">
          <strong>GCS Password ↗</strong>
          <span>Lấy pass máy</span>
        </span>
      </a>

      <button type="button" class="card card-interactive dash-shortcut-tile" data-nav="ai">
        <span class="dash-shortcut-icon" style="background:rgba(124,58,237,0.12); color:#7C3AED;">${icon('sparkles', 18)}</span>
        <span class="dash-shortcut-meta">
          <strong>Trợ lý AI RAG</strong>
          <span>Hỏi đáp tài liệu</span>
        </span>
      </button>
    </div>

    <!-- 7 Hệ thống bioMérieux tối giản -->
    <div class="dash-section-head">
      <h2>Hệ thống bioMérieux</h2>
      <button type="button" class="btn btn-ghost btn-sm" data-nav="troubleshooting">Tất cả mã lỗi (${troubleshooting.length}) →</button>
    </div>

    <div class="dash-systems-grid">
      ${PRODUCTS.map((p) => {
        const matchProd = (m) => m.productId === p.id || (Array.isArray(m.alsoForProducts) && m.alsoForProducts.includes(p.id));
        const mAll = manuals.filter(matchProd);
        const tsAll = troubleshooting.filter((t) => t.productId === p.id);
        const ibCount = installedBase.filter((m) => m.productId === p.id).length;
        const subModels = (p.models || []).filter((m) => !m.isShared);
        return `
          <div class="card dash-sys-card card-interactive" data-product-id="${p.id}" style="--prod-accent:${p.accent};">
            <div class="dash-sys-head">
              <div class="dash-sys-name-wrap">
                <span class="dash-sys-dot" style="background:${p.accent};"></span>
                <strong class="dash-sys-name">${escapeHTML(p.name)}</strong>
              </div>
              ${ibCount > 0
                ? `<span class="badge badge-info" style="font-size:11px; flex-shrink:0;">${ibCount} máy</span>`
                : `<span class="dash-sys-cat">${escapeHTML(p.category)}</span>`}
            </div>

            ${subModels.length > 1 ? `
              <div class="dash-sys-models">
                ${subModels.map((m) => {
                  const mTsCnt = tsAll.filter((t) => itemMatchesModel(t, m.id)).length;
                  const targetView = mTsCnt > 0 ? 'troubleshooting' : 'manuals';
                  return `<button type="button" class="dash-model-pill btn-dash-model" data-pid="${p.id}" data-mid="${m.id}" data-target="${targetView}" title="Mở nhanh ${escapeHTML(m.name)}">${escapeHTML(m.shortName)}</button>`;
                }).join('')}
              </div>
            ` : ''}

            <div class="dash-sys-foot">
              <span class="dash-sys-stats">${tsAll.length} mã lỗi · ${mAll.length} PDF</span>
              <button type="button" class="dash-sys-pdf-link btn-prod-manuals" data-pid="${p.id}" title="Mở thư viện Manual & IFU của ${escapeHTML(p.shortName)}">PDF →</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <!-- Ca xử lý gần đây (3 dòng siêu gọn) -->
    <div class="card dash-recent-card">
      <div class="dash-recent-head">
        <h3>Ca xử lý gần đây (${serviceLogs.length})</h3>
        <button type="button" class="btn btn-ghost btn-sm" data-nav="logs">Xem tất cả →</button>
      </div>
      ${recentLogs.length === 0
        ? `<div style="font-size:13px; color:var(--text-muted); padding:6px 0;">Chưa có nhật ký ca xử lý nào.</div>`
        : `<div class="dash-recent-list">
            ${recentLogs.map((log) => {
              const prod = PRODUCT_MAP[log.productId];
              const dotColor = log.status === 'resolved' ? '#059669' : log.status === 'waiting_parts' ? '#D97706' : '#0284C7';
              return `
                <button type="button" class="dash-recent-row" data-nav="logs">
                  <span class="dash-recent-dot" style="background:${dotColor};" title="${log.status === 'resolved' ? 'Đã hoàn thành' : log.status === 'waiting_parts' ? 'Chờ linh kiện' : 'Đang xử lý'}"></span>
                  <span class="dash-recent-date mono">${escapeHTML(log.date || '')}</span>
                  <strong class="dash-recent-cust">${escapeHTML(log.customer || '')}</strong>
                  <span class="dash-recent-sum">${escapeHTML(log.summary || '')}</span>
                  <span class="badge badge-neutral" style="font-size:11px; flex-shrink:0;">${escapeHTML(prod?.shortName || log.productId)}</span>
                </button>
              `;
            }).join('')}
          </div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => app.navigate(el.dataset.nav));
  });

  container.querySelector('#dash-new-log')?.addEventListener('click', () => {
    app.navigate('logs', { openNewModal: true });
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

  container.querySelectorAll('[data-product-id]').forEach((card) => {
    card.addEventListener('click', () => {
      app.filters.productId = card.dataset.productId;
      app.filters.modelId = 'all';
      app.navigate('troubleshooting', { productId: card.dataset.productId, modelId: 'all' });
    });
  });
}
