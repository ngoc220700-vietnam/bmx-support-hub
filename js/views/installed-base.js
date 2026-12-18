// Hồ sơ Bệnh viện & Danh sách Máy lắp đặt (Installed Base — Khu vực Miền Trung & Tây Nguyên)

import { PRODUCTS, PRODUCT_MAP, inferItemModelIds } from '../data/products.js';
import { STORES, putItem, deleteItem, generateId } from '../services/db.js';
import { escapeHTML, normalizeText } from '../services/pdf-service.js';
import { exportInstalledBaseToXLSX } from '../services/excel-service.js';
import { scheduleAutoSync, recordDeletedIbId, unrecordDeletedIbId } from '../services/github-sync-service.js';
import { icon } from '../components/icons.js';
import { openModal, showToast } from '../components/toast.js';

const OTHER_PRODUCT = {
  id: 'other',
  shortName: 'Stainer / Khác',
  name: 'Thiết bị nhuộm (Stainer) / Khác',
  accent: '#64748B',
  models: []
};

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
  // Khớp theo từ khóa đặc trưng (bỏ các từ chung như "benh", "vien", "da", "khoa", "khu", "vuc", "tinh", "trung", "tam")
  const stop = new Set(['benh', 'vien', 'da', 'khoa', 'khu', 'vuc', 'tinh', 'trung', 'tam', 'phong', 'kham', 'truong']);
  const tokA = na.split(' ').filter((w) => w.length >= 2 && !stop.has(w));
  const tokB = nb.split(' ').filter((w) => w.length >= 2 && !stop.has(w));
  if (tokA.length < 2 || tokB.length < 2) return false;
  const setB = new Set(tokB);
  const shared = tokA.filter((w) => setB.has(w));
  return shared.length >= Math.min(tokA.length, tokB.length) && shared.length >= 2;
}

// Kiểm tra một máy Installed Base có thuộc phạm vi một thông báo FSCA/CSN hay không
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

// Trả về danh sách bệnh viện bị ảnh hưởng cho một thông báo FSCA/CSN từ Installed Base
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

export function renderInstalledBase(container, app, options = {}) {
  let query = options.query || '';
  let filterProvince = options.province || 'all';
  let filterProduct = options.productId || 'all';
  let filterSw = options.softwareVersion || 'all';
  let viewMode = 'hospital'; // 'hospital' | 'table'

  const render = () => {
    const items = app.state.installedBase || [];
    const logs = app.state.serviceLogs || [];
    const activeNotices = (app.state.safetyNotices || []).filter((n) => n.status !== 'closed');

    const provinces = Array.from(new Set(items.map((x) => x.province).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'vi'));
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
        if (!hay.includes(normQ)) return false;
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
          <h1>Hồ sơ Bệnh viện &amp; Máy lắp đặt (Installed Base)</h1>
          <p>Quản lý toàn bộ hệ thống máy đang phụ trách — tự động đối chiếu FSCA/CSN bị ảnh hưởng và điền nhanh Service Log 1 chạm.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" id="ib-export-btn">${icon('download', 16)} Xuất Excel</button>
          <button class="btn btn-primary" id="ib-add-btn">${icon('plus', 16)} Thêm máy mới</button>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:14px;">
        <div class="card stat-card">
          <div class="stat-icon" style="background:rgba(11,61,145,0.1); color:#0B3D91;">${icon('building', 21)}</div>
          <div>
            <div class="stat-value">${uniqueHospitalsCount}</div>
            <div class="stat-label">Bệnh viện / Đơn vị (${provinces.length} tỉnh)</div>
          </div>
        </div>
        <div class="card stat-card">
          <div class="stat-icon" style="background:rgba(2,132,199,0.12); color:#0284C7;">${icon('cpu', 21)}</div>
          <div>
            <div class="stat-value">${items.length}</div>
            <div class="stat-label">Tổng số máy lắp đặt</div>
          </div>
        </div>
        <div class="card stat-card card-interactive" id="ib-quick-v904" title="Lọc nhanh các máy VITEK 2 đang chạy V9.04.4">
          <div class="stat-icon" style="background:rgba(217,119,6,0.12); color:#D97706;">${icon('alert', 21)}</div>
          <div>
            <div class="stat-value">${v904Count}</div>
            <div class="stat-label">VITEK 2 đang ở V9.04.4</div>
          </div>
        </div>
        <div class="card stat-card card-interactive" id="ib-quick-b40" title="Lọc nhanh các máy BACT/ALERT 3D đang chạy B.40">
          <div class="stat-icon" style="background:rgba(124,58,237,0.12); color:#7C3AED;">${icon('shield', 21)}</div>
          <div>
            <div class="stat-value">${b40Count}</div>
            <div class="stat-label">BTA 3D đang ở B.40</div>
          </div>
        </div>
      </div>

      <div style="display:flex; gap:7px; flex-wrap:wrap; margin-bottom:12px;">
        <button class="chip ${filterProduct === 'all' ? 'active' : ''}" data-ib-prod="all">Tất cả (${items.length})</button>
        ${productChips.map((p) => `
          <button class="chip ${filterProduct === p.id ? 'active' : ''}" data-ib-prod="${p.id}" style="${filterProduct === p.id ? `background:${p.accent}; border-color:${p.accent}; color:#fff;` : ''}">
            ${escapeHTML(p.shortName)} (${prodCounts.get(p.id) || 0})
          </button>
        `).join('')}
      </div>

      <div class="toolbar">
        <div class="search-box" style="flex:1; min-width:220px;">
          ${icon('search', 16)}
          <input type="text" class="input" id="ib-search" placeholder="Tìm bệnh viện, tỉnh, module, phiên bản SW, số S/N..." value="${escapeHTML(query)}" />
        </div>
        <select class="select" id="ib-filter-prov" style="width:auto; min-width:155px;">
          <option value="all">Tất cả tỉnh (${provinces.length})</option>
          ${provinces.map((pr) => `<option value="${escapeHTML(pr)}" ${filterProvince === pr ? 'selected' : ''}>${escapeHTML(pr)}</option>`).join('')}
        </select>
        <select class="select" id="ib-filter-sw" style="width:auto; min-width:170px;">
          <option value="all">Tất cả bản SW (${swVersions.length})</option>
          ${swVersions.map((sw) => `<option value="${escapeHTML(sw)}" ${filterSw === sw ? 'selected' : ''}>${escapeHTML(sw)}</option>`).join('')}
        </select>
        <div style="display:flex; gap:4px;">
          <button class="btn btn-sm ${viewMode === 'hospital' ? 'btn-primary' : 'btn-secondary'}" id="ib-view-hosp" title="Gom nhóm theo Bệnh viện">Theo BV (${hospitalGroups.length})</button>
          <button class="btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}" id="ib-view-table" title="Xem dạng bảng chi tiết">Bảng (${filtered.length})</button>
        </div>
      </div>

      ${filtered.length === 0 ? `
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
            const matchingNotices = activeNotices.filter((n) => g.machines.some((m) => machineMatchesNotice(m, n)));
            return `
              <div class="card" style="padding:16px 18px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:12px; padding-bottom:10px; border-bottom:1px solid var(--border);">
                  <div>
                    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                      <h3 style="margin:0; font-size:15.5px; font-weight:750; color:var(--text-primary);">${escapeHTML(g.customer)}</h3>
                      ${g.province ? `<span class="badge badge-info">${escapeHTML(g.province)}</span>` : ''}
                      <span class="badge badge-neutral">${g.machines.length} máy</span>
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
                  <button class="btn btn-sm btn-secondary btn-add-machine-hosp" data-hosp="${escapeHTML(g.customer)}" data-prov="${escapeHTML(g.province)}">
                    ${icon('plus', 14)} Thêm máy tại BV này
                  </button>
                </div>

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
    container.querySelectorAll('[data-ib-prod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterProduct = btn.dataset.ibProd;
        render();
      });
    });
    container.querySelector('#ib-quick-v904')?.addEventListener('click', () => {
      filterProduct = 'vitek2';
      filterSw = filterSw === 'VTK2 V9.04.4' ? 'all' : 'VTK2 V9.04.4';
      render();
    });
    container.querySelector('#ib-quick-b40')?.addEventListener('click', () => {
      filterProduct = 'bactalert3d';
      filterSw = filterSw === 'BTA 3D B.40' ? 'all' : 'BTA 3D B.40';
      render();
    });
    container.querySelector('#ib-view-hosp')?.addEventListener('click', () => {
      viewMode = 'hospital';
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
      render();
    });
    container.querySelector('#ib-add-btn')?.addEventListener('click', () => openMachineModal(app, null, render));
    container.querySelector('#ib-export-btn')?.addEventListener('click', () => {
      try {
        exportInstalledBaseToXLSX(filtered, PRODUCT_MAP);
        showToast(`Đã xuất ${filtered.length} máy ra file Excel (.xlsx)!`, 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    container.querySelectorAll('.btn-add-machine-hosp').forEach((btn) => {
      btn.addEventListener('click', () => {
        openMachineModal(app, { customer: btn.dataset.hosp, province: btn.dataset.prov }, render, true);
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
