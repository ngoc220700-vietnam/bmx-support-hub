// Hồ sơ Bệnh viện, Danh bạ Khách hàng & Danh sách Máy lắp đặt (Installed Base — Khu vực Miền Trung & Tây Nguyên)

import { PRODUCTS, PRODUCT_MAP, inferItemModelIds } from '../data/products.js';
import { STORES, putItem, deleteItem, generateId } from '../services/db.js';
import { escapeHTML, normalizeText } from '../services/pdf-service.js';
import { exportInstalledBaseToXLSX, exportContactsToXLSX } from '../services/excel-service.js';
import {
  scheduleAutoSync,
  recordDeletedIbId,
  unrecordDeletedIbId,
  recordDeletedContactId,
  unrecordDeletedContactId
} from '../services/github-sync-service.js';
import { icon } from '../components/icons.js';
import { openModal, showToast } from '../components/toast.js';
import { getGcsPwGenUrl, notifyGcsPasswordCopy } from '../services/gcs-links.js';

const OTHER_PRODUCT = {
  id: 'other',
  shortName: 'Stainer / Khác',
  name: 'Thiết bị nhuộm (Stainer) / Khác',
  accent: '#64748B',
  models: []
};

const ROLE_PRESETS = [
  'Trưởng khoa Vi sinh',
  'Phó khoa Vi sinh',
  'KTV Trưởng',
  'KTV phụ trách VITEK 2',
  'KTV phụ trách Cấy máu (BTA 3D)',
  'KTV phụ trách BIOFIRE FilmArray',
  'KTV phụ trách VIDAS',
  'Kỹ sư IT / LIS',
  'Phòng Vật tư - TBYT',
  'Phụ trách Kho hóa chất / Mua sắm'
];

export function getProductInfo(productId) {
  return PRODUCT_MAP[productId] || OTHER_PRODUCT;
}

export function normalizeHospitalKey(name) {
  return normalizeText(String(name || ''))
    .replace(/\bbv\b/g, 'benh vien')
    .replace(/\bdk\b/g, 'da khoa')
    .replace(/\btw\b/g, 'trung uong')
    .replace(/\bdh\b/g, 'dai hoc')
    .replace(/\bkhuvuc\b/g, 'khu vuc')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function hospitalNamesMatch(a, b) {
  const na = normalizeHospitalKey(a);
  const nb = normalizeHospitalKey(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  if (na.length >= 8 && nb.includes(na)) return true;
  if (nb.length >= 8 && na.includes(nb)) return true;
  const stop = new Set(['benh', 'vien', 'da', 'khoa', 'khu', 'vuc', 'tinh', 'trung', 'tam', 'phong', 'kham', 'truong']);
  const tokA = na.split(' ').filter((w) => w.length >= 2 && !stop.has(w));
  const tokB = nb.split(' ').filter((w) => w.length >= 2 && !stop.has(w));
  if (tokA.length < 2 || tokB.length < 2) return false;
  const setB = new Set(tokB);
  const shared = tokA.filter((w) => setB.has(w));
  return shared.length >= Math.min(tokA.length, tokB.length) && shared.length >= 2;
}

export function machineMatchesNotice(machine, notice) {
  if (!machine || !notice) return false;
  if (notice.productId === 'all') return machine.productId !== 'other';
  if (machine.productId !== notice.productId) return false;
  if (!machine.modelId) return true;
  const noticeModelIds = inferItemModelIds(notice);
  if (noticeModelIds.length === 0) return true;
  if (noticeModelIds.includes(machine.modelId)) return true;
  if (noticeModelIds.some((id) => String(id).endsWith('-shared'))) return true;
  return false;
}

export function getAffectedHospitalsForNotice(notice, installedBase = []) {
  const matched = (installedBase || []).filter((m) => machineMatchesNotice(m, notice));
  const byHospital = new Map();
  for (const m of matched) {
    const key = m.customer;
    if (!byHospital.has(key)) {
      byHospital.set(key, {
        customer: m.customer,
        province: m.province || '',
        machines: []
      });
    }
    byHospital.get(key).machines.push(m);
  }
  return Array.from(byHospital.values()).sort((a, b) => a.customer.localeCompare(b.customer, 'vi'));
}

function isOlderSoftware(sw) {
  const s = String(sw || '').toUpperCase();
  return s.includes('V9.04') || s.includes('B.40');
}

function cleanPhoneForTel(phone) {
  return String(phone || '').replace(/[^\d+]/g, '');
}

function cleanPhoneForZalo(phone) {
  let digits = String(phone || '').replace(/[^\d]/g, '');
  if (digits.startsWith('84') && digits.length >= 10) {
    digits = '0' + digits.slice(2);
  }
  return digits;
}

function renderContactRowHTML(c, compact = false) {
  const tel = cleanPhoneForTel(c.phone);
  const zalo = cleanPhoneForZalo(c.phone);
  return `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding:${compact ? '8px 10px' : '12px 14px'}; border-radius:10px; background:var(--bg-surface-2); border:1px solid var(--border); border-left:3px solid #0284C7;">
      <div style="min-width:200px; flex:1;">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <strong style="font-size:${compact ? '13.2px' : '14.5px'}; color:var(--text-primary);">${escapeHTML(c.name)}</strong>
          ${c.role ? `<span class="badge badge-info" style="font-size:11px;">${escapeHTML(c.role)}</span>` : ''}
          ${!compact && c.customer ? `<span class="badge badge-neutral" style="font-size:11px;">${escapeHTML(c.customer)}</span>` : ''}
          ${!compact && c.province ? `<span class="badge badge-neutral" style="font-size:10.5px;">${escapeHTML(c.province)}</span>` : ''}
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:4px; font-size:12.2px; color:var(--text-secondary);">
          ${c.phone ? `<span class="mono" style="font-weight:700; color:var(--text-primary);">📞 ${escapeHTML(c.phone)}</span>` : '<span style="color:var(--text-muted);">Chưa có SĐT</span>'}
          ${c.department ? `<span>• ${escapeHTML(c.department)}</span>` : ''}
          ${c.systems ? `<span>• Máy: <strong>${escapeHTML(c.systems)}</strong></span>` : ''}
          ${c.email ? `<span>• <a href="mailto:${escapeHTML(c.email)}" style="color:var(--brand-secondary);">${escapeHTML(c.email)}</a></span>` : ''}
          ${c.notes ? `<span>• ${escapeHTML(c.notes)}</span>` : ''}
        </div>
      </div>
      <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
        ${tel ? `<a href="tel:${escapeHTML(tel)}" class="btn btn-sm btn-primary" style="text-decoration:none; padding:4px 9px; font-size:12px;" title="Gọi trực tiếp">${icon('phone', 13)} Gọi</a>` : ''}
        ${zalo ? `<a href="https://zalo.me/${escapeHTML(zalo)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary" style="text-decoration:none; padding:4px 9px; font-size:12px; color:#0068FF; border-color:rgba(0,104,255,0.35);" title="Mở chat Zalo">Zalo</a>` : ''}
        ${c.phone ? `<button type="button" class="btn-icon btn-ct-copy" data-phone="${escapeHTML(c.phone)}" title="Sao chép SĐT">${icon('copy', 14)}</button>` : ''}
        <button type="button" class="btn-icon btn-ct-edit" data-id="${c.id}" title="Sửa liên hệ">${icon('edit', 14)}</button>
        <button type="button" class="btn-icon btn-ct-del" data-id="${c.id}" title="Xóa liên hệ" style="color:var(--danger);">${icon('trash', 14)}</button>
      </div>
    </div>
  `;
}

export function renderInstalledBase(container, app, options = {}) {
  let query = options.query || '';
  let filterProvince = options.province || 'all';
  let filterProduct = options.productId || 'all';
  let filterSw = options.softwareVersion || 'all';
  let filterHospital = options.hospital || 'all';
  let viewMode = options.viewMode || 'hospital'; // 'hospital' | 'contacts' | 'table'

  const render = () => {
    const items = app.state.installedBase || [];
    const contacts = app.state.contacts || [];
    const logs = app.state.serviceLogs || [];
    const activeNotices = (app.state.safetyNotices || []).filter((n) => n.status !== 'closed');

    const provinces = Array.from(
      new Set([...items.map((x) => x.province), ...contacts.map((c) => c.province)].filter(Boolean))
    ).sort((a, b) => a.localeCompare(b, 'vi'));
    const allHospitalNames = Array.from(
      new Set([...items.map((x) => x.customer), ...contacts.map((c) => c.customer)].filter(Boolean))
    ).sort((a, b) => a.localeCompare(b, 'vi'));
    const swVersions = Array.from(new Set(items.map((x) => x.softwareVersion).filter(Boolean))).sort((a, b) => a.localeCompare(b));
    const uniqueHospitalsCount = new Set(items.map((x) => x.customer).filter(Boolean)).size;

    // Đếm máy theo sản phẩm
    const prodCounts = new Map();
    for (const it of items) {
      prodCounts.set(it.productId, (prodCounts.get(it.productId) || 0) + 1);
    }
    const v904Count = items.filter((x) => String(x.softwareVersion || '').toUpperCase().includes('V9.04')).length;
    const b40Count = items.filter((x) => String(x.softwareVersion || '').toUpperCase().includes('B.40')).length;

    const normQ = normalizeText(query);

    // Lọc danh bạ
    const filteredContacts = contacts
      .filter((c) => {
        if (filterProvince !== 'all' && c.province !== filterProvince) return false;
        if (filterHospital !== 'all' && !hospitalNamesMatch(c.customer, filterHospital)) return false;
        if (normQ) {
          const hay = normalizeText(
            `${c.name} ${c.role} ${c.department} ${c.phone} ${c.email} ${c.customer} ${c.province} ${c.systems} ${c.notes}`
          );
          if (!hay.includes(normQ)) return false;
        }
        return true;
      })
      .sort(
        (a, b) =>
          (a.customer || '').localeCompare(b.customer || '', 'vi') ||
          (a.name || '').localeCompare(b.name || '', 'vi')
      );

    // Lọc máy (đồng thời khớp nếu user tìm tên/SĐT người liên hệ thuộc bệnh viện đó)
    const filtered = items.filter((it) => {
      if (filterProvince !== 'all' && it.province !== filterProvince) return false;
      if (filterProduct !== 'all' && it.productId !== filterProduct) return false;
      if (filterSw !== 'all' && it.softwareVersion !== filterSw) return false;
      if (normQ) {
        const prod = getProductInfo(it.productId);
        const mod = (prod.models || []).find((m) => m.id === it.modelId);
        const hay = normalizeText(
          `${it.customer} ${it.province} ${prod.name} ${prod.shortName} ${mod?.name || ''} ${it.moduleName} ${it.softwareVersion} ${it.serialNumber} ${it.cardsUsed} ${it.notes} ${it.owner}`
        );
        const matchesMachine = hay.includes(normQ);
        const matchesHospContact = contacts.some(
          (c) =>
            hospitalNamesMatch(c.customer, it.customer) &&
            normalizeText(`${c.name} ${c.role} ${c.phone} ${c.email} ${c.department} ${c.notes}`).includes(normQ)
        );
        if (!matchesMachine && !matchesHospContact) return false;
      }
      return true;
    });

    // Gom theo bệnh viện
    const hospMap = new Map();
    for (const it of filtered) {
      const k = it.customer || 'Chưa rõ tên bệnh viện';
      if (!hospMap.has(k)) {
        hospMap.set(k, {
          customer: k,
          province: it.province || '',
          machines: []
        });
      }
      hospMap.get(k).machines.push(it);
    }
    const hospitalGroups = Array.from(hospMap.values()).sort(
      (a, b) => b.machines.length - a.machines.length || a.customer.localeCompare(b.customer, 'vi')
    );

    const productChips = [...PRODUCTS, OTHER_PRODUCT].filter((p) => (prodCounts.get(p.id) || 0) > 0);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Hồ sơ Bệnh viện, Danh bạ &amp; Máy lắp đặt</h1>
          <p>Quản lý Installed Base, danh bạ đầu mối Khoa Vi sinh (Gọi / Zalo 1 chạm, mã hóa E2EE khi đồng bộ) — liên kết FSCA/CSN &amp; Service Log.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" id="ib-export-btn">${icon('download', 16)} ${viewMode === 'contacts' ? 'Xuất Excel Danh bạ' : 'Xuất Excel Máy'}</button>
          <button class="btn btn-secondary" id="ib-add-contact-btn" style="color:#0284C7; border-color:rgba(2,132,199,0.4);">${icon('users', 16)} Thêm liên hệ</button>
          <button class="btn btn-primary" id="ib-add-btn">${icon('plus', 16)} Thêm máy mới</button>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:14px;">
        <div class="card stat-card card-interactive" id="ib-stat-hosp" title="Xem danh sách gom theo Bệnh viện">
          <div class="stat-icon" style="background:rgba(11,61,145,0.1); color:#0B3D91;">${icon('building', 21)}</div>
          <div>
            <div class="stat-value">${uniqueHospitalsCount}</div>
            <div class="stat-label">Bệnh viện / Đơn vị (${provinces.length} tỉnh)</div>
          </div>
        </div>
        <div class="card stat-card card-interactive" id="ib-stat-machines" title="Xem toàn bộ 41 máy dạng bảng">
          <div class="stat-icon" style="background:rgba(2,132,199,0.12); color:#0284C7;">${icon('cpu', 21)}</div>
          <div>
            <div class="stat-value">${items.length}</div>
            <div class="stat-label">Tổng số máy lắp đặt</div>
          </div>
        </div>
        <div class="card stat-card card-interactive" id="ib-stat-contacts" title="Mở Danh bạ khách hàng">
          <div class="stat-icon" style="background:rgba(5,150,105,0.12); color:#059669;">${icon('users', 21)}</div>
          <div>
            <div class="stat-value">${contacts.length}</div>
            <div class="stat-label">Danh bạ khách hàng (E2EE)</div>
          </div>
        </div>
        <div class="card stat-card card-interactive" id="ib-quick-v904" title="Lọc nhanh các máy VITEK 2 đang chạy V9.04.4 (bấm lại để xem tất cả)">
          <div class="stat-icon" style="background:rgba(217,119,6,0.12); color:#D97706;">${icon('alert', 21)}</div>
          <div>
            <div class="stat-value">${v904Count + b40Count}</div>
            <div class="stat-label">SW cũ (${v904Count} V9.04 · ${b40Count} B.40)</div>
          </div>
        </div>
      </div>

      ${viewMode !== 'contacts' ? `
        <div style="display:flex; gap:7px; flex-wrap:wrap; margin-bottom:12px;">
          <button class="chip ${filterProduct === 'all' ? 'active' : ''}" data-ib-prod="all">Tất cả (${items.length})</button>
          ${productChips.map((p) => `
            <button class="chip ${filterProduct === p.id ? 'active' : ''}" data-ib-prod="${p.id}" style="${filterProduct === p.id ? `background:${p.accent}; border-color:${p.accent}; color:#fff;` : ''}">
              ${escapeHTML(p.shortName)} (${prodCounts.get(p.id) || 0})
            </button>
          `).join('')}
        </div>
      ` : ''}

      <div class="toolbar">
        <div class="search-box" style="flex:1; min-width:210px;">
          ${icon('search', 16)}
          <input type="text" class="input" id="ib-search" placeholder="${viewMode === 'contacts' ? 'Tìm tên KTV/BS, chức vụ, SĐT, bệnh viện...' : 'Tìm bệnh viện, tên/SĐT liên hệ, module, SW, S/N...'}" value="${escapeHTML(query)}" />
        </div>
        <select class="select" id="ib-filter-prov" style="width:auto; min-width:148px;">
          <option value="all">Tất cả tỉnh (${provinces.length})</option>
          ${provinces.map((pr) => `<option value="${escapeHTML(pr)}" ${filterProvince === pr ? 'selected' : ''}>${escapeHTML(pr)}</option>`).join('')}
        </select>
        ${viewMode === 'contacts' ? `
          <select class="select" id="ib-filter-hosp" style="width:auto; min-width:180px;">
            <option value="all">Tất cả bệnh viện (${allHospitalNames.length})</option>
            ${allHospitalNames.map((h) => `<option value="${escapeHTML(h)}" ${filterHospital === h ? 'selected' : ''}>${escapeHTML(h)}</option>`).join('')}
          </select>
        ` : `
          <select class="select" id="ib-filter-sw" style="width:auto; min-width:165px;">
            <option value="all">Tất cả bản SW (${swVersions.length})</option>
            ${swVersions.map((sw) => `<option value="${escapeHTML(sw)}" ${filterSw === sw ? 'selected' : ''}>${escapeHTML(sw)}</option>`).join('')}
          </select>
        `}
        <div style="display:flex; gap:4px; flex-wrap:wrap;">
          <button class="btn btn-sm ${viewMode === 'hospital' ? 'btn-primary' : 'btn-secondary'}" id="ib-view-hosp" title="Gom nhóm theo Bệnh viện">Theo BV (${hospitalGroups.length})</button>
          <button class="btn btn-sm ${viewMode === 'contacts' ? 'btn-primary' : 'btn-secondary'}" id="ib-view-contacts" title="Xem Danh bạ đầu mối khách hàng">${icon('users', 13)} Danh bạ (${contacts.length})</button>
          <button class="btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}" id="ib-view-table" title="Xem dạng bảng máy chi tiết">Bảng (${filtered.length})</button>
        </div>
      </div>

      ${viewMode === 'contacts' ? `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; padding:9px 12px; margin-bottom:12px; border-radius:10px; background:rgba(5,150,105,0.08); border:1px solid rgba(5,150,105,0.22); font-size:12.4px; color:var(--text-secondary);">
          <span>🔒 <strong>Bảo mật Danh bạ (E2EE):</strong> Toàn bộ họ tên &amp; SĐT khách hàng được mã hóa đầu cuối <code>AES-256-GCM</code> trước khi đồng bộ lên GitHub — chỉ các thiết bị đã ghép nối của bạn (iPhone, iPad, Edge) mới giải mã được.</span>
        </div>

        ${filteredContacts.length === 0 ? `
          <div class="card empty-state" style="padding:28px 18px;">
            ${icon('users', 40)}
            <h3>${contacts.length === 0 ? 'Chưa có danh bạ khách hàng nào' : 'Không tìm thấy liên hệ khớp bộ lọc'}</h3>
            <p>${contacts.length === 0 ? 'Bấm "Thêm liên hệ" hoặc chọn nhanh một bệnh viện bên dưới để lưu Trưởng khoa, KTV, IT/LIS (có sẵn nút Gọi & Zalo 1 chạm).' : 'Thử đổi từ khóa hoặc xóa bộ lọc tỉnh / bệnh viện.'}</p>
            <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:8px;">
              <button class="btn btn-primary" id="ib-empty-add-ct">${icon('plus', 15)} Thêm liên hệ mới</button>
              ${contacts.length > 0 ? `<button class="btn btn-secondary" id="ib-reset-filters">Xóa bộ lọc</button>` : ''}
            </div>
            ${contacts.length === 0 ? `
              <div style="margin-top:18px; width:100%; max-width:760px; text-align:left;">
                <div style="font-size:12px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:8px;">Chọn nhanh bệnh viện để thêm danh bạ:</div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  ${allHospitalNames.slice(0, 12).map((h) => {
                    const prov = items.find((x) => x.customer === h)?.province || '';
                    return `<button type="button" class="chip btn-quick-add-ct" data-hosp="${escapeHTML(h)}" data-prov="${escapeHTML(prov)}">+ ${escapeHTML(h)}</button>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        ` : `
          <div style="display:flex; flex-direction:column; gap:9px;">
            ${filteredContacts.map((c) => renderContactRowHTML(c, false)).join('')}
          </div>
        `}
      ` : filtered.length === 0 ? `
        <div class="empty-state">
          ${icon('building', 42)}
          <h3>Không tìm thấy máy hoặc bệnh viện phù hợp</h3>
          <p>Thử xóa bộ lọc hoặc bấm "Thêm máy mới" để bổ sung thiết bị vào Installed Base.</p>
          <button class="btn btn-secondary" id="ib-reset-filters">Xóa bộ lọc</button>
        </div>
      ` : viewMode === 'hospital' ? `
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${hospitalGroups.map((g) => {
            const hospLogs = logs.filter((l) => hospitalNamesMatch(l.customer, g.customer));
            const hospContacts = contacts.filter((c) => hospitalNamesMatch(c.customer, g.customer));
            const matchingNotices = activeNotices.filter((n) => g.machines.some((m) => machineMatchesNotice(m, n)));
            return `
              <div class="card" style="padding:16px 18px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:12px; padding-bottom:10px; border-bottom:1px solid var(--border);">
                  <div>
                    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                      <h3 style="margin:0; font-size:15.5px; font-weight:750; color:var(--text-primary);">${escapeHTML(g.customer)}</h3>
                      ${g.province ? `<span class="badge badge-info">${escapeHTML(g.province)}</span>` : ''}
                      <span class="badge badge-neutral">${g.machines.length} máy</span>
                      ${hospContacts.length > 0 ? `<span class="badge badge-success">${icon('users', 11)} ${hospContacts.length} liên hệ</span>` : ''}
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">
                      ${hospLogs.length > 0 ? `
                        <button type="button" class="badge badge-success btn-hosp-logs" data-hosp="${escapeHTML(g.customer)}" style="cursor:pointer; border:none;">
                          ${icon('clipboard', 12)} ${hospLogs.length} ca Service Log
                        </button>
                      ` : `<span style="font-size:12px; color:var(--text-muted);">Chưa có Service Log</span>`}
                      ${matchingNotices.length > 0 ? `
                        <button type="button" class="badge badge-warning btn-hosp-fsca" data-hosp="${escapeHTML(g.customer)}" style="cursor:pointer; border:none;">
                          ${icon('alert', 12)} ${matchingNotices.length} FSCA/CSN liên quan
                        </button>
                      ` : ''}
                    </div>
                  </div>
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button class="btn btn-sm btn-secondary btn-add-contact-hosp" data-hosp="${escapeHTML(g.customer)}" data-prov="${escapeHTML(g.province)}" style="color:#0284C7; border-color:rgba(2,132,199,0.35);">
                      ${icon('phone', 13)} + Liên hệ
                    </button>
                    <button class="btn btn-sm btn-secondary btn-add-machine-hosp" data-hosp="${escapeHTML(g.customer)}" data-prov="${escapeHTML(g.province)}">
                      ${icon('plus', 14)} + Máy
                    </button>
                  </div>
                </div>

                ${hospContacts.length > 0 ? `
                  <div style="margin-bottom:12px;">
                    <div style="font-size:11.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:6px;">Danh bạ đầu mối (${hospContacts.length})</div>
                    <div style="display:flex; flex-direction:column; gap:6px;">
                      ${hospContacts.map((c) => renderContactRowHTML(c, true)).join('')}
                    </div>
                  </div>
                ` : ''}

                <div style="display:flex; flex-direction:column; gap:8px;">
                  ${g.machines.map((m) => {
                    const prod = getProductInfo(m.productId);
                    const mod = (prod.models || []).find((md) => md.id === m.modelId);
                    const oldSw = isOlderSoftware(m.softwareVersion);
                    return `
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding:10px 12px; border-radius:10px; background:var(--bg-subtle); border:1px solid var(--border); border-left:3.5px solid ${prod.accent};">
                        <div style="min-width:220px; flex:1;">
                          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                            <span class="badge" style="background:${prod.accent}18; color:${prod.accent}; font-weight:700;">${escapeHTML(prod.shortName)}</span>
                            ${mod ? `<span class="badge badge-neutral" style="font-size:11px;">${escapeHTML(mod.shortName)}</span>` : ''}
                            <strong style="font-size:13.5px; color:var(--text-primary);">${escapeHTML(m.moduleName || prod.name)}</strong>
                          </div>
                          <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:5px; font-size:12.3px; color:var(--text-secondary);">
                            <span>SW: <strong style="color:${oldSw ? '#D97706' : 'var(--text-primary)'};">${escapeHTML(m.softwareVersion || '—')}</strong>${oldSw ? ' <span class="badge badge-warning" style="font-size:10px; padding:1px 5px;">Bản cũ</span>' : ''}</span>
                            <span>S/N: <strong>${m.serialNumber ? escapeHTML(m.serialNumber) : '<span style="color:var(--text-muted); font-weight:400;">Chưa nhập</span>'}</strong></span>
                            ${m.cardsUsed ? `<span>Thẻ/Panel: <strong>${escapeHTML(m.cardsUsed)}</strong></span>` : ''}
                            ${m.notes ? `<span>• ${escapeHTML(m.notes)}</span>` : ''}
                          </div>
                        </div>
                        <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                          <button class="btn btn-sm btn-primary btn-ib-log" data-id="${m.id}" title="Tạo Service Log điền sẵn thông tin máy này">${icon('clipboard', 13)} + Log</button>
                          ${m.productId !== 'other' ? `<button class="btn btn-sm btn-secondary btn-ib-ts" data-id="${m.id}" title="Mở bảng mã lỗi Troubleshooting cho dòng máy này">${icon('wrench', 13)} Mã lỗi</button>` : ''}
                          <a href="${escapeHTML(getGcsPwGenUrl())}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary btn-ib-pwgen" data-id="${m.id}" title="${m.serialNumber ? `Sao chép S/N (${escapeHTML(m.serialNumber)}) & mở GCS Password Generator` : 'Mở GCS Password Generator'}" style="text-decoration:none; color:#B45309; border-color:rgba(217,119,6,0.4);">${icon('key', 13)} Pass</a>
                          <button class="btn-icon btn-ib-edit" data-id="${m.id}" title="Cập nhật S/N, SW Version, ghi chú">${icon('edit', 15)}</button>
                          <button class="btn-icon btn-ib-del" data-id="${m.id}" title="Xóa máy khỏi danh sách" style="color:var(--danger);">${icon('trash', 15)}</button>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="card" style="padding:0; overflow:hidden;">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:42px;">#</th>
                  <th>Bệnh viện / Đơn vị</th>
                  <th>Tỉnh</th>
                  <th>Hệ thống / Module</th>
                  <th>Phiên bản SW</th>
                  <th>Số S/N</th>
                  <th style="width:155px;">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map((m, idx) => {
                  const prod = getProductInfo(m.productId);
                  const oldSw = isOlderSoftware(m.softwareVersion);
                  return `
                    <tr>
                      <td style="color:var(--text-muted);">${idx + 1}</td>
                      <td>
                        <div style="font-weight:650; color:var(--text-primary);">${escapeHTML(m.customer)}</div>
                        ${m.notes ? `<div style="font-size:11.5px; color:var(--text-muted);">${escapeHTML(m.notes)}</div>` : ''}
                      </td>
                      <td><span class="badge badge-info">${escapeHTML(m.province || '—')}</span></td>
                      <td>
                        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                          <span class="badge" style="background:${prod.accent}18; color:${prod.accent}; font-weight:700;">${escapeHTML(prod.shortName)}</span>
                          <span style="font-weight:600; font-size:12.8px;">${escapeHTML(m.moduleName)}</span>
                        </div>
                      </td>
                      <td>
                        <span style="font-weight:600; color:${oldSw ? '#D97706' : 'var(--text-primary)'};">${escapeHTML(m.softwareVersion || '—')}</span>
                      </td>
                      <td>${m.serialNumber ? `<code>${escapeHTML(m.serialNumber)}</code>` : '<span style="color:var(--text-muted);">—</span>'}</td>
                      <td>
                        <div style="display:flex; gap:4px; align-items:center;">
                          <button class="btn btn-sm btn-primary btn-ib-log" data-id="${m.id}" style="padding:3px 7px; font-size:11.5px;">+ Log</button>
                          <a href="${escapeHTML(getGcsPwGenUrl())}" target="_blank" rel="noopener noreferrer" class="btn-icon btn-ib-pwgen" data-id="${m.id}" title="${m.serialNumber ? `Sao chép S/N (${escapeHTML(m.serialNumber)}) & mở GCS Password Generator` : 'Mở GCS Password Generator'}" style="color:#B45309;">${icon('key', 14)}</a>
                          <button class="btn-icon btn-ib-edit" data-id="${m.id}" title="Sửa">${icon('edit', 14)}</button>
                          <button class="btn-icon btn-ib-del" data-id="${m.id}" title="Xóa" style="color:var(--danger);">${icon('trash', 14)}</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `}
    `;

    // Bind events
    container.querySelector('#ib-search')?.addEventListener('input', (e) => {
      query = e.target.value;
      render();
      const inp = container.querySelector('#ib-search');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(query.length, query.length);
      }
    });
    container.querySelector('#ib-filter-prov')?.addEventListener('change', (e) => {
      filterProvince = e.target.value;
      render();
    });
    container.querySelector('#ib-filter-sw')?.addEventListener('change', (e) => {
      filterSw = e.target.value;
      render();
    });
    container.querySelector('#ib-filter-hosp')?.addEventListener('change', (e) => {
      filterHospital = e.target.value;
      render();
    });
    container.querySelectorAll('[data-ib-prod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterProduct = btn.dataset.ibProd;
        render();
      });
    });

    container.querySelector('#ib-stat-hosp')?.addEventListener('click', () => {
      viewMode = 'hospital';
      render();
    });
    container.querySelector('#ib-stat-machines')?.addEventListener('click', () => {
      viewMode = 'table';
      render();
    });
    container.querySelector('#ib-stat-contacts')?.addEventListener('click', () => {
      viewMode = 'contacts';
      render();
    });
    container.querySelector('#ib-quick-v904')?.addEventListener('click', () => {
      viewMode = 'hospital';
      if (filterSw === 'VTK2 V9.04.4') {
        filterProduct = 'bactalert3d';
        filterSw = 'BTA 3D B.40';
      } else if (filterSw === 'BTA 3D B.40') {
        filterProduct = 'all';
        filterSw = 'all';
      } else {
        filterProduct = 'vitek2';
        filterSw = 'VTK2 V9.04.4';
      }
      render();
    });

    container.querySelector('#ib-view-hosp')?.addEventListener('click', () => {
      viewMode = 'hospital';
      render();
    });
    container.querySelector('#ib-view-contacts')?.addEventListener('click', () => {
      viewMode = 'contacts';
      render();
    });
    container.querySelector('#ib-view-table')?.addEventListener('click', () => {
      viewMode = 'table';
      render();
    });
    container.querySelector('#ib-reset-filters')?.addEventListener('click', () => {
      query = '';
      filterProvince = 'all';
      filterProduct = 'all';
      filterSw = 'all';
      filterHospital = 'all';
      render();
    });

    container.querySelector('#ib-add-btn')?.addEventListener('click', () => openMachineModal(app, null, render));
    container.querySelector('#ib-add-contact-btn')?.addEventListener('click', () => openContactModal(app, null, render));
    container.querySelector('#ib-empty-add-ct')?.addEventListener('click', () => openContactModal(app, null, render));

    container.querySelector('#ib-export-btn')?.addEventListener('click', () => {
      try {
        if (viewMode === 'contacts') {
          exportContactsToXLSX(filteredContacts);
          showToast(`Đã xuất ${filteredContacts.length} liên hệ danh bạ ra file Excel (.xlsx)!`, 'success');
        } else {
          exportInstalledBaseToXLSX(filtered, PRODUCT_MAP);
          showToast(`Đã xuất ${filtered.length} máy ra file Excel (.xlsx)!`, 'success');
        }
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    container.querySelectorAll('.btn-add-machine-hosp').forEach((btn) => {
      btn.addEventListener('click', () => {
        openMachineModal(app, { customer: btn.dataset.hosp, province: btn.dataset.prov }, render, true);
      });
    });

    container.querySelectorAll('.btn-add-contact-hosp, .btn-quick-add-ct').forEach((btn) => {
      btn.addEventListener('click', () => {
        openContactModal(app, { customer: btn.dataset.hosp, province: btn.dataset.prov }, render, true);
      });
    });

    // Contact actions (Copy phone, Edit, Delete)
    container.querySelectorAll('.btn-ct-copy').forEach((btn) => {
      btn.addEventListener('click', () => {
        const phone = btn.dataset.phone || '';
        if (phone) {
          navigator.clipboard?.writeText(phone);
          showToast(`Đã sao chép SĐT: ${phone}`, 'success', 2000);
        }
      });
    });

    container.querySelectorAll('.btn-ct-edit').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = contacts.find((x) => x.id === btn.dataset.id);
        if (c) openContactModal(app, c, render, false);
      });
    });

    container.querySelectorAll('.btn-ct-del').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const c = contacts.find((x) => x.id === btn.dataset.id);
        if (!c) return;
        if (!confirm(`Xóa liên hệ "${c.name}" (${c.customer}) khỏi danh bạ?`)) return;
        await deleteItem(STORES.CONTACTS, c.id);
        recordDeletedContactId(c.id);
        await app.reloadState();
        render();
        showToast('Đã xóa liên hệ khỏi danh bạ.', 'info');
        scheduleAutoSync(app, {
          reason: `Delete customer contact (${c.customer})`,
          onDone: (res) => {
            if (res?.ok && !res.skippedNoChange) {
              showToast('Đã đồng bộ xóa danh bạ (mã hóa E2EE) lên GitHub!', 'success', 2600);
            }
          }
        });
      });
    });

    container.querySelectorAll('.btn-hosp-logs').forEach((btn) => {
      btn.addEventListener('click', () => {
        app.navigate('logs', { query: btn.dataset.hosp });
      });
    });

    container.querySelectorAll('.btn-hosp-fsca').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hospName = btn.dataset.hosp;
        const hospMachines = items.filter((m) => m.customer === hospName);
        const related = activeNotices.filter((n) => hospMachines.some((m) => machineMatchesNotice(m, n)));
        openModal({
          title: `FSCA / CSN liên quan — ${hospName}`,
          size: 'md',
          bodyHTML: `
            <div style="font-size:12.8px; color:var(--text-secondary); margin-bottom:10px;">
              Các thông báo an toàn đang mở khớp với hệ thống máy đang lắp đặt tại <strong>${escapeHTML(hospName)}</strong>:
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${related.map((n) => {
                const prod = getProductInfo(n.productId);
                return `
                  <div class="card" style="padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
                    <div style="flex:1; min-width:200px;">
                      <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
                        <span class="badge ${n.type === 'FSCA' ? 'badge-critical' : 'badge-info'}">${escapeHTML(n.refNumber)}</span>
                        <span class="badge" style="background:${prod.accent}18; color:${prod.accent};">${escapeHTML(prod.shortName)}</span>
                      </div>
                      <div style="font-weight:650; font-size:13.2px; margin-top:4px;">${escapeHTML(n.title)}</div>
                    </div>
                    <button class="btn btn-sm btn-secondary btn-open-fsca-ref" data-ref="${escapeHTML(n.refNumber)}">Mở theo dõi →</button>
                  </div>
                `;
              }).join('')}
            </div>
          `,
          onMount: (root, close) => {
            root.querySelectorAll('.btn-open-fsca-ref').forEach((b) => {
              b.addEventListener('click', () => {
                app.filters.fscaProductId = 'all';
                app.filters.fscaModelId = 'all';
                app.filters.fscaQuery = b.dataset.ref;
                close();
                app.navigate('fsca');
              });
            });
          }
        });
      });
    });

    container.querySelectorAll('.btn-ib-log').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = items.find((x) => x.id === btn.dataset.id);
        if (!m) return;
        app.navigate('logs', {
          openNewModal: true,
          prefill: {
            customer: m.customer,
            productId: m.productId === 'other' ? 'vitek2' : m.productId,
            modelId: m.modelId || '',
            serialNumber: m.serialNumber || '',
            summary: m.productId === 'other' ? `[${m.moduleName}] ` : ''
          }
        });
      });
    });

    container.querySelectorAll('.btn-ib-ts').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = items.find((x) => x.id === btn.dataset.id);
        if (!m) return;
        app.filters.productId = m.productId;
        app.filters.modelId = m.modelId || 'all';
        app.navigate('troubleshooting', { productId: m.productId, modelId: m.modelId || 'all' });
      });
    });

    container.querySelectorAll('.btn-ib-pwgen').forEach((link) => {
      link.addEventListener('click', () => {
        const m = items.find((x) => x.id === link.dataset.id);
        if (!m) return;
        notifyGcsPasswordCopy({ serialNumber: m.serialNumber, moduleName: m.moduleName, customer: m.customer });
      });
    });

    container.querySelectorAll('.btn-ib-edit').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = items.find((x) => x.id === btn.dataset.id);
        if (m) openMachineModal(app, m, render, false);
      });
    });

    container.querySelectorAll('.btn-ib-del').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const m = items.find((x) => x.id === btn.dataset.id);
        if (!m) return;
        if (!confirm(`Xóa máy "${m.moduleName}" tại "${m.customer}" khỏi danh sách Installed Base?`)) return;
        await deleteItem(STORES.INSTALLED_BASE, m.id);
        recordDeletedIbId(m.id);
        await app.reloadState();
        render();
        showToast('Đã xóa máy khỏi danh sách Installed Base.', 'info');
        scheduleAutoSync(app, {
          reason: `Delete Installed Base machine ${m.moduleName} (${m.customer})`,
          onDone: (res) => {
            if (res?.ok && !res.skippedNoChange) {
              showToast('Đã đồng bộ danh sách Installed Base lên GitHub!', 'success', 2600);
            }
          }
        });
      });
    });
  };

  render();
}

function openContactModal(app, existing = null, onSaved = null, isPresetNew = false) {
  const isEdit = Boolean(existing && existing.id && !isPresetNew);
  const allItems = app.state.installedBase || [];
  const allContacts = app.state.contacts || [];
  const hospitals = Array.from(
    new Set([...allItems.map((x) => x.customer), ...allContacts.map((c) => c.customer)].filter(Boolean))
  ).sort((a, b) => a.localeCompare(b, 'vi'));
  const provinces = Array.from(
    new Set([...allItems.map((x) => x.province), ...allContacts.map((c) => c.province)].filter(Boolean))
  ).sort((a, b) => a.localeCompare(b, 'vi'));

  const hospToProvince = new Map();
  const hospToSystems = new Map();
  for (const m of allItems) {
    if (m.customer && m.province && !hospToProvince.has(m.customer)) {
      hospToProvince.set(m.customer, m.province);
    }
    if (m.customer) {
      const set = hospToSystems.get(m.customer) || new Set();
      set.add(getProductInfo(m.productId).shortName);
      hospToSystems.set(m.customer, set);
    }
  }

  const initCustomer = existing?.customer || '';
  const initProvince = existing?.province || hospToProvince.get(initCustomer) || '';
  const initSystems =
    existing?.systems !== undefined
      ? existing.systems
      : initCustomer && hospToSystems.has(initCustomer)
      ? Array.from(hospToSystems.get(initCustomer)).join(', ')
      : '';

  openModal({
    title: isEdit ? 'Cập nhật liên hệ khách hàng' : 'Thêm liên hệ vào Danh bạ khách hàng',
    size: 'md',
    bodyHTML: `
      <form id="ct-modal-form" style="display:flex; flex-direction:column; gap:12px;">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Bệnh viện / Đơn vị *</label>
            <input type="text" class="input" id="ct-customer" list="ct-hosp-list" required value="${escapeHTML(initCustomer)}" placeholder="Chọn hoặc nhập tên bệnh viện..." />
            <datalist id="ct-hosp-list">${hospitals.map((h) => `<option value="${escapeHTML(h)}"></option>`).join('')}</datalist>
          </div>
          <div class="form-group">
            <label class="form-label">Tỉnh / Thành phố</label>
            <input type="text" class="input" id="ct-province" list="ct-prov-list" value="${escapeHTML(initProvince)}" placeholder="Tự điền theo bệnh viện..." />
            <datalist id="ct-prov-list">${provinces.map((p) => `<option value="${escapeHTML(p)}"></option>`).join('')}</datalist>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Họ và tên đầu mối *</label>
            <input type="text" class="input" id="ct-name" required value="${escapeHTML(existing?.name || '')}" placeholder="VD: BS. Nguyễn Văn A / KTV Trần Thị B" />
          </div>
          <div class="form-group">
            <label class="form-label">Chức vụ / Vai trò</label>
            <input type="text" class="input" id="ct-role" list="ct-role-list" value="${escapeHTML(existing?.role || '')}" placeholder="VD: Trưởng khoa Vi sinh, KTV Trưởng..." />
            <datalist id="ct-role-list">${ROLE_PRESETS.map((r) => `<option value="${escapeHTML(r)}"></option>`).join('')}</datalist>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Số điện thoại (Gọi &amp; Zalo) *</label>
            <input type="tel" class="input mono" id="ct-phone" required value="${escapeHTML(existing?.phone || '')}" placeholder="VD: 0905 123 456" />
          </div>
          <div class="form-group">
            <label class="form-label">Khoa / Phòng</label>
            <input type="text" class="input" id="ct-dept" value="${escapeHTML(existing?.department || 'Khoa Vi sinh')}" placeholder="VD: Khoa Vi sinh, Phòng Vật tư..." />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Phụ trách hệ thống</label>
            <input type="text" class="input" id="ct-systems" value="${escapeHTML(initSystems)}" placeholder="VD: VITEK 2, BACT/ALERT 3D, FilmArray..." />
          </div>
          <div class="form-group">
            <label class="form-label">Email (nếu có)</label>
            <input type="email" class="input" id="ct-email" value="${escapeHTML(existing?.email || '')}" placeholder="name@hospital.vn" />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Ghi chú (Tên Zalo, giờ tiện liên hệ, LIS...)</label>
          <input type="text" class="input" id="ct-notes" value="${escapeHTML(existing?.notes || '')}" placeholder="VD: Zalo tên Minh Vi Sinh, hay trực sáng T2-T6..." />
        </div>

        <div style="font-size:11.8px; color:var(--text-muted); background:var(--bg-subtle); padding:8px 10px; border-radius:8px;">
          🔒 Dữ liệu danh bạ được tự động <strong>mã hóa AES-256-GCM</strong> trước khi đồng bộ sang iPhone / iPad / Edge của bạn.
        </div>

        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:2px;">
          <button type="button" class="btn btn-secondary" id="ct-cancel">Hủy</button>
          <button type="submit" class="btn btn-primary">${icon('check', 15)} ${isEdit ? 'Lưu thay đổi' : 'Lưu liên hệ'}</button>
        </div>
      </form>
    `,
    onMount: (root, close) => {
      const custInp = root.querySelector('#ct-customer');
      const provInp = root.querySelector('#ct-province');
      const sysInp = root.querySelector('#ct-systems');

      // Khi chọn bệnh viện từ danh sách -> tự điền Tỉnh & gợi ý hệ thống máy đang lắp
      const autoFillFromHospital = () => {
        const val = custInp.value.trim();
        if (hospToProvince.has(val) && !provInp.value.trim()) {
          provInp.value = hospToProvince.get(val);
        }
        if (hospToSystems.has(val) && !sysInp.value.trim()) {
          sysInp.value = Array.from(hospToSystems.get(val)).join(', ');
        }
      };
      custInp.addEventListener('change', autoFillFromHospital);
      custInp.addEventListener('blur', autoFillFromHospital);

      root.querySelector('#ct-cancel').addEventListener('click', close);
      root.querySelector('#ct-modal-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const record = {
          id: isEdit ? existing.id : generateId('ct'),
          customer: custInp.value.trim(),
          province: provInp.value.trim(),
          name: root.querySelector('#ct-name').value.trim(),
          role: root.querySelector('#ct-role').value.trim(),
          phone: root.querySelector('#ct-phone').value.trim(),
          department: root.querySelector('#ct-dept').value.trim(),
          systems: sysInp.value.trim(),
          email: root.querySelector('#ct-email').value.trim(),
          notes: root.querySelector('#ct-notes').value.trim(),
          updatedAt: new Date().toISOString()
        };
        await putItem(STORES.CONTACTS, record);
        unrecordDeletedContactId(record.id);
        await app.reloadState();
        close();
        if (onSaved) onSaved();
        showToast(isEdit ? 'Đã cập nhật liên hệ khách hàng!' : `Đã thêm "${record.name}" vào danh bạ!`, 'success');
        scheduleAutoSync(app, {
          reason: `${isEdit ? 'Update' : 'Add'} encrypted customer contact (${record.customer})`,
          onDone: (res) => {
            if (res?.ok && !res.skippedNoChange) {
              showToast('Đã đồng bộ Danh bạ (mã hóa E2EE) lên mọi thiết bị!', 'success', 2800);
            }
          }
        });
      });
    }
  });
}

function openMachineModal(app, existing = null, onSaved = null, isPresetNew = false) {
  const isEdit = Boolean(existing && existing.id && !isPresetNew);
  const allItems = app.state.installedBase || [];
  const hospitals = Array.from(new Set(allItems.map((x) => x.customer).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'vi'));
  const provinces = Array.from(new Set(allItems.map((x) => x.province).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'vi'));

  const initialPid = existing?.productId || 'vitek2';
  const initialMid = existing?.modelId || '';

  const buildModelOptions = (pid, selectedMid) => {
    const prod = PRODUCT_MAP[pid];
    const models = (prod?.models || []).filter((m) => !m.isShared);
    if (models.length === 0) return '<option value="">— Không chia Model —</option>';
    return `<option value="">— Chọn Model —</option>` + models.map((m) => `<option value="${m.id}" ${selectedMid === m.id ? 'selected' : ''}>${escapeHTML(m.name)}</option>`).join('');
  };

  openModal({
    title: isEdit ? 'Cập nhật thông tin máy lắp đặt' : 'Thêm máy mới vào Installed Base',
    size: 'md',
    bodyHTML: `
      <form id="ib-form" style="display:flex; flex-direction:column; gap:12px;">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Bệnh viện / Đơn vị *</label>
            <input type="text" class="input" id="ib-customer" list="ib-hosp-list" required value="${escapeHTML(existing?.customer || '')}" placeholder="VD: Bệnh viện Đà Nẵng" />
            <datalist id="ib-hosp-list">${hospitals.map((h) => `<option value="${escapeHTML(h)}"></option>`).join('')}</datalist>
          </div>
          <div class="form-group">
            <label class="form-label">Tỉnh / Thành phố</label>
            <input type="text" class="input" id="ib-province" list="ib-prov-list" value="${escapeHTML(existing?.province || '')}" placeholder="VD: Đà Nẵng, Huế, Đắk Lắk..." />
            <datalist id="ib-prov-list">${provinces.map((p) => `<option value="${escapeHTML(p)}"></option>`).join('')}</datalist>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Hệ thống sản phẩm *</label>
            <select class="select" id="ib-product">
              ${PRODUCTS.map((p) => `<option value="${p.id}" ${initialPid === p.id ? 'selected' : ''}>${escapeHTML(p.name)}</option>`).join('')}
              <option value="other" ${initialPid === 'other' ? 'selected' : ''}>Thiết bị nhuộm (Stainer) / Khác</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Model chi tiết</label>
            <select class="select" id="ib-model">${buildModelOptions(initialPid, initialMid)}</select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Tên Module *</label>
            <input type="text" class="input" id="ib-module" required value="${escapeHTML(existing?.moduleName || '')}" placeholder="VD: SYS-VITEK 2C 0060, SYS-BacT/ALERT 3D 0120" />
          </div>
          <div class="form-group">
            <label class="form-label">Phiên bản phần mềm (SW Version)</label>
            <input type="text" class="input" id="ib-sw" value="${escapeHTML(existing?.softwareVersion || '')}" placeholder="VD: VTK2 V10.00.0, BTA 3D B.50" />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Số Serial (S/N)</label>
            <input type="text" class="input" id="ib-sn" value="${escapeHTML(existing?.serialNumber || '')}" placeholder="Nhập S/N khi đi onsite..." />
          </div>
          <div class="form-group">
            <label class="form-label">Thẻ AST / Panel thường dùng</label>
            <input type="text" class="input" id="ib-cards" value="${escapeHTML(existing?.cardsUsed || '')}" placeholder="VD: AST-N443, AST-P668, BCID2, RP2.1..." />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">APP phụ trách</label>
            <input type="text" class="input" id="ib-owner" value="${escapeHTML(existing?.owner || 'Bảo Ngọc')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Ghi chú (LIS, vị trí máy...)</label>
            <input type="text" class="input" id="ib-notes" value="${escapeHTML(existing?.notes || '')}" placeholder="VD: Máy #1, kết nối LIS FPT..." />
          </div>
        </div>

        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:4px;">
          <button type="button" class="btn btn-secondary" id="ib-cancel">Hủy</button>
          <button type="submit" class="btn btn-primary">${icon('check', 15)} ${isEdit ? 'Lưu thay đổi' : 'Thêm máy'}</button>
        </div>
      </form>
    `,
    onMount: (root, close) => {
      const prodSel = root.querySelector('#ib-product');
      const modSel = root.querySelector('#ib-model');
      prodSel.addEventListener('change', () => {
        modSel.innerHTML = buildModelOptions(prodSel.value, '');
      });
      root.querySelector('#ib-cancel').addEventListener('click', close);
      root.querySelector('#ib-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const record = {
          id: isEdit ? existing.id : generateId('ib'),
          customer: root.querySelector('#ib-customer').value.trim(),
          province: root.querySelector('#ib-province').value.trim(),
          productId: prodSel.value,
          modelId: modSel.value || '',
          moduleName: root.querySelector('#ib-module').value.trim(),
          softwareVersion: root.querySelector('#ib-sw').value.trim(),
          serialNumber: root.querySelector('#ib-sn').value.trim(),
          cardsUsed: root.querySelector('#ib-cards').value.trim(),
          owner: root.querySelector('#ib-owner').value.trim() || 'Bảo Ngọc',
          notes: root.querySelector('#ib-notes').value.trim(),
          updatedAt: new Date().toISOString()
        };
        await putItem(STORES.INSTALLED_BASE, record);
        unrecordDeletedIbId(record.id);
        await app.reloadState();
        close();
        if (onSaved) onSaved();
        showToast(isEdit ? 'Đã cập nhật thông tin máy lắp đặt!' : 'Đã thêm máy mới vào Installed Base!', 'success');
        scheduleAutoSync(app, {
          reason: `${isEdit ? 'Update' : 'Add'} Installed Base ${record.moduleName} (${record.customer})`,
          onDone: (res) => {
            if (res?.ok && !res.skippedNoChange) {
              showToast('Đã tự động đồng bộ Installed Base lên GitHub!', 'success', 2600);
            }
          }
        });
      });
    }
  });
}
