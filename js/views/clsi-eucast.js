// Phân hệ Tra cứu nhanh CLSI M100 & EUCAST:
// Tab 1: Bảng Breakpoint + So sánh CLSI vs EUCAST + Công cụ diễn giải MIC/Disk tức thì + Import Excel/CSV
// Tab 2: Intrinsic Resistance & Quy tắc chuyên gia (đối chiếu VITEK 2 AES)
// Tab 3: Thư viện PDF CLSI & EUCAST theo năm (đọc trực tiếp & tìm kiếm toàn văn)
// Tab 4: Liên kết nhanh đến tài liệu chính thức

import { OFFICIAL_CLSI_EUCAST_LINKS } from '../data/seed-clsi-eucast.js';
import { icon } from '../components/icons.js';
import { openModal, showToast } from '../components/toast.js';
import { openPdfViewer, downloadManualPdf } from '../components/pdf-viewer.js';
import { openManualUploadModal } from './manuals.js';
import { STORES, putItem, putMany, deleteItem, generateId } from '../services/db.js';
import {
  parseBreakpointsFile,
  downloadBreakpointTemplateXLSX,
  exportBreakpointsToXLSX
} from '../services/excel-service.js';
import { escapeHTML, normalizeText, formatFileSize } from '../services/pdf-service.js';

// Hàm phân tích chuỗi ngưỡng đơn giản (<= 2, > 8, >= 23, 20-22, <= 8/4) để chấm S / I / R nhanh
function parseLeadingNumber(expr = '') {
  const m = String(expr).replace(/,/g, '.').match(/-?\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}

function evaluateValueAgainstRule(value, sExpr, iExpr, rExpr, isMic = true) {
  if (isNaN(value)) return null;
  const sNum = parseLeadingNumber(sExpr);
  const rNum = parseLeadingNumber(rExpr);

  if (isMic) {
    // MIC: nhỏ hơn là Nhạy (S), lớn hơn là Kháng (R)
    if (sNum !== null) {
      const strictS = String(sExpr).includes('<') && !String(sExpr).includes('=');
      if (strictS ? value < sNum : value <= sNum) return 'S';
    }
    if (rNum !== null) {
      const strictR = String(rExpr).includes('>') && !String(rExpr).includes('=');
      if (strictR ? value > rNum : value >= rNum) return 'R';
    }
    if (iExpr && iExpr !== '-') {
      return String(iExpr).toUpperCase().includes('SDD') ? 'SDD' : 'I';
    }
    return null;
  } else {
    // Disk Diffusion (mm): lớn hơn là Nhạy (S), nhỏ hơn là Kháng (R)
    if (sNum !== null) {
      const strictS = String(sExpr).includes('>') && !String(sExpr).includes('=');
      if (strictS ? value > sNum : value >= sNum) return 'S';
    }
    if (rNum !== null) {
      const strictR = String(rExpr).includes('<') && !String(rExpr).includes('=');
      if (strictR ? value < rNum : value <= rNum) return 'R';
    }
    if (iExpr && iExpr !== '-') {
      return String(iExpr).toUpperCase().includes('SDD') ? 'SDD' : 'I';
    }
    return null;
  }
}

export function renderClsiEucast(container, app) {
  let activeTab = 'breakpoints';
  let stdFilter = 'all';
  let orgFilter = 'all';
  let bpSearch = '';
  let irSearch = '';

  // Trạng thái công cụ đối chiếu nhanh MIC / Disk
  let checkOrganism = 'Enterobacterales';
  let checkAntibiotic = 'Meropenem';
  let checkMethod = 'mic';
  let checkValue = '';
  let visibleLimit = 100;

  const draw = () => {
    const bps = app.state.breakpoints || [];
    const irRules = app.state.intrinsicRules || [];
    const clsiPdfs = (app.state.manuals || []).filter(
      (m) => m.productId === 'clsi_eucast' || m.category === 'clsi_doc' || m.category === 'eucast_doc'
    );

    const uniqueOrganisms = [...new Set(bps.map((b) => b.organism))].sort();
    if (uniqueOrganisms.length > 0 && !uniqueOrganisms.includes(checkOrganism)) {
      checkOrganism = uniqueOrganisms[0];
    } else if (uniqueOrganisms.length === 0) {
      checkOrganism = '';
    }
    const antibioticsForOrg = [...new Set(bps.filter((b) => b.organism === checkOrganism).map((b) => b.antibiotic))].sort();
    if (antibioticsForOrg.length > 0 && !antibioticsForOrg.includes(checkAntibiotic)) {
      checkAntibiotic = antibioticsForOrg[0];
    } else if (antibioticsForOrg.length === 0) {
      checkAntibiotic = '';
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Tra cứu tiêu chuẩn CLSI & EUCAST</h1>
          <p>Bảng Breakpoint (MIC / Disk), công cụ diễn giải S/I/SDD/R tức thì, Intrinsic Resistance (VITEK 2 AES) & thư viện PDF theo năm.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary btn-sm" id="clsi-import-xlsx">${icon('upload', 15)} Import Excel / CSV</button>
          <button class="btn btn-primary btn-sm" id="clsi-add-bp">${icon('plus', 15)} Thêm ngưỡng mới</button>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${activeTab === 'breakpoints' ? 'active' : ''}" data-tab="breakpoints">${icon('microscope', 16)} Bảng Breakpoints (${bps.length})</button>
        <button class="tab-btn ${activeTab === 'intrinsic' ? 'active' : ''}" data-tab="intrinsic">${icon('shield', 16)} Intrinsic Resistance / AES (${irRules.length})</button>
        <button class="tab-btn ${activeTab === 'pdfs' ? 'active' : ''}" data-tab="pdfs">${icon('book', 16)} Tài liệu PDF (${clsiPdfs.length})</button>
        <button class="tab-btn ${activeTab === 'links' ? 'active' : ''}" data-tab="links">${icon('external', 16)} Nguồn chính thức</button>
      </div>

      <div id="clsi-tab-body"></div>
    `;

    container.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        draw();
      });
    });

    container.querySelector('#clsi-import-xlsx').addEventListener('click', () => openImportBreakpointsModal(app, draw));
    container.querySelector('#clsi-add-bp').addEventListener('click', () => openBreakpointForm(app, null, draw));

    const body = container.querySelector('#clsi-tab-body');

    if (activeTab === 'breakpoints') {
      renderBreakpointsTab(body, {
        bps,
        uniqueOrganisms,
        antibioticsForOrg,
        stdFilter,
        orgFilter,
        bpSearch,
        checkOrganism,
        checkAntibiotic,
        checkMethod,
        checkValue,
        visibleLimit,
        onLoadMore: () => { visibleLimit += 150; draw(); },
        onFilterChange: (next) => {
          if (next.stdFilter !== undefined) { stdFilter = next.stdFilter; visibleLimit = 100; }
          if (next.orgFilter !== undefined) { orgFilter = next.orgFilter; visibleLimit = 100; }
          if (next.bpSearch !== undefined) { bpSearch = next.bpSearch; visibleLimit = 100; }
          if (next.checkOrganism !== undefined) checkOrganism = next.checkOrganism;
          if (next.checkAntibiotic !== undefined) checkAntibiotic = next.checkAntibiotic;
          if (next.checkMethod !== undefined) checkMethod = next.checkMethod;
          if (next.checkValue !== undefined) checkValue = next.checkValue;
          draw();
        },
        setCheckValueOnly: (v) => { checkValue = v; },
        app,
        draw
      });
    } else if (activeTab === 'intrinsic') {
      renderIntrinsicTab(body, { irRules, irSearch, onSearch: (v) => { irSearch = v; draw(); }, app, draw });
    } else if (activeTab === 'pdfs') {
      renderClsiPdfsTab(body, clsiPdfs, app, draw);
    } else {
      renderOfficialLinksTab(body);
    }
  };

  draw();
}

function renderBreakpointsTab(body, ctx) {
  const { bps, uniqueOrganisms, antibioticsForOrg, stdFilter, orgFilter, bpSearch, checkOrganism, checkAntibiotic, checkMethod, checkValue, visibleLimit, onLoadMore, onFilterChange, app, draw } = ctx;
  const normQ = normalizeText(bpSearch.trim());

  const filtered = bps.filter((b) => {
    if (stdFilter !== 'all' && b.standard !== stdFilter) return false;
    if (orgFilter !== 'all' && b.organism !== orgFilter) return false;
    if (!normQ) return true;
    return normalizeText(`${b.standard} ${b.organism} ${b.antibiotic} ${b.group} ${b.notes} ${b.version}`).includes(normQ);
  });

  const shownRows = filtered.slice(0, visibleLimit);

  // Hàm render phần kết quả diễn giải nhanh (so sánh song song CLSI vs EUCAST cả khi EUCAST ghi thêm chỉ định trong ngoặc)
  const renderCheckResultHTML = (valStr) => {
    const baseAbx = normalizeText(checkAntibiotic.split('(')[0].split(',')[0].trim());
    const matchingPair = bps.filter((b) => {
      if (b.organism !== checkOrganism) return false;
      if (b.antibiotic === checkAntibiotic) return true;
      const bBase = normalizeText(b.antibiotic.split('(')[0].split(',')[0].trim());
      return baseAbx && bBase === baseAbx;
    });
    const numVal = parseFloat(String(valStr || '').replace(',', '.'));
    if (!valStr || valStr.trim() === '' || isNaN(numVal)) return '';
    return `
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:12px; padding-top:10px; border-top:1px dashed var(--border-strong);">
        ${matchingPair.map((bp) => {
          const res = evaluateValueAgainstRule(
            numVal,
            checkMethod === 'mic' ? bp.micS : bp.diskS,
            checkMethod === 'mic' ? bp.micI : bp.diskI,
            checkMethod === 'mic' ? bp.micR : bp.diskR,
            checkMethod === 'mic'
          );
          const badgeCls = res === 'S' ? 'badge-s' : res === 'R' ? 'badge-r' : res ? 'badge-i' : 'badge-neutral';
          const label =
            res === 'S'
              ? 'S (Nhạy cảm)'
              : res === 'SDD'
              ? 'SDD (Nhạy phụ thuộc liều)'
              : res === 'I'
              ? bp.standard === 'EUCAST'
                ? 'I (Nhạy liều cao - EUCAST)'
                : 'I (Trung gian)'
              : res === 'R'
              ? 'R (Đề kháng)'
              : 'Không có ngưỡng cho PP này';
          return `
            <div style="padding:8px 12px; border-radius:9px; background:var(--bg-surface); border:1px solid var(--border-subtle); display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
              <strong>${escapeHTML(bp.standard)}</strong>
              <span style="font-size:12px; color:var(--text-secondary);">${escapeHTML(bp.antibiotic)}</span>
              <span class="badge ${badgeCls}">${label}</span>
              <span class="mono" style="font-size:11.5px; color:var(--text-muted);">
                (${checkMethod === 'mic' ? `S: ${bp.micS} | I: ${bp.micI} | R: ${bp.micR}` : `S: ${bp.diskS} | I: ${bp.diskI} | R: ${bp.diskR}`})
              </span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  };

  body.innerHTML = `
    <div class="checker-box">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
        <strong style="font-size:14.5px; display:flex; align-items:center; gap:7px;">${icon('sparkles', 16)} Công cụ đối chiếu nhanh S / I / SDD / R (So sánh CLSI & EUCAST)</strong>
        <span class="form-hint">Nhập giá trị MIC (mg/L) hoặc đường kính đĩa giấy (mm)</span>
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(175px, 1fr)); gap:10px; align-items:end;">
        <div class="form-group">
          <label>Vi khuẩn</label>
          <select class="select" id="chk-org" ${uniqueOrganisms.length === 0 ? 'disabled' : ''}>
            ${uniqueOrganisms.length === 0
              ? '<option value="">-- Chưa có dữ liệu --</option>'
              : uniqueOrganisms.map((o) => `<option value="${escapeHTML(o)}" ${o === checkOrganism ? 'selected' : ''}>${escapeHTML(o)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Kháng sinh</label>
          <select class="select" id="chk-abx" ${antibioticsForOrg.length === 0 ? 'disabled' : ''}>
            ${antibioticsForOrg.length === 0
              ? '<option value="">-- Import Excel hoặc thêm mới --</option>'
              : antibioticsForOrg.map((a) => `<option value="${escapeHTML(a)}" ${a === checkAntibiotic ? 'selected' : ''}>${escapeHTML(a)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Phương pháp</label>
          <select class="select" id="chk-method">
            <option value="mic" ${checkMethod === 'mic' ? 'selected' : ''}>MIC (µg/mL hoặc mg/L)</option>
            <option value="disk" ${checkMethod === 'disk' ? 'selected' : ''}>Đĩa giấy Disk (mm)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Giá trị đo được</label>
          <input type="text" class="input mono" id="chk-val" placeholder="${checkMethod === 'mic' ? 'VD: 2 hoặc 0.5' : 'VD: 21'}" value="${escapeHTML(checkValue)}" />
        </div>
      </div>
      <div id="chk-result-slot">${renderCheckResultHTML(checkValue)}</div>
    </div>

    <div class="filter-bar">
      <div class="search-box">
        ${icon('search', 16)}
        <input type="text" class="input" id="bp-search" placeholder="Tìm nhanh vi khuẩn, kháng sinh (VD: Meropenem, Colistin, MRSA, Cefepime)..." value="${escapeHTML(bpSearch)}" />
      </div>
      <select class="select" id="bp-std-filter" style="width:155px;">
        <option value="all" ${stdFilter === 'all' ? 'selected' : ''}>CLSI & EUCAST</option>
        <option value="CLSI" ${stdFilter === 'CLSI' ? 'selected' : ''}>Chỉ CLSI</option>
        <option value="EUCAST" ${stdFilter === 'EUCAST' ? 'selected' : ''}>Chỉ EUCAST</option>
      </select>
      <select class="select" id="bp-org-filter" style="width:210px;">
        <option value="all">Tất cả nhóm vi khuẩn</option>
        ${uniqueOrganisms.map((o) => `<option value="${escapeHTML(o)}" ${orgFilter === o ? 'selected' : ''}>${escapeHTML(o)}</option>`).join('')}
      </select>
      <button class="btn btn-secondary btn-sm" id="bp-export-xlsx">${icon('download', 14)} Xuất Excel</button>
    </div>

    <div style="font-size:12px; color:var(--text-muted); margin-bottom:10px; display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px;">
      <span>✅ <strong>Nguồn chính thống đã nạp:</strong> <strong>CLSI M100 Ed36 (2026)</strong> &amp; <strong>EUCAST Clinical Breakpoint Tables v16.1 (24/06/2026 — tải trực tiếp từ eucast.org)</strong>.</span>
      <span>Hiển thị <strong>${shownRows.length}</strong> / <strong>${filtered.length}</strong> dòng khớp</span>
    </div>

    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Tiêu chuẩn</th>
            <th>Vi khuẩn</th>
            <th>Kháng sinh</th>
            <th>MIC: S / I(SDD) / R</th>
            <th>Disk (mm): S / I / R</th>
            <th>Ghi chú lâm sàng</th>
            <th style="width:84px;">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          ${shownRows.length === 0
            ? `<tr><td colspan="7" style="text-align:center; padding:28px; color:var(--text-muted);">${bps.length === 0 ? 'Chưa có dữ liệu Breakpoint nào. Hãy bấm <strong>Import Excel / CSV</strong> hoặc <strong>Thêm ngưỡng mới</strong> để nạp bảng CLSI / EUCAST của bạn.' : 'Không tìm thấy dữ liệu Breakpoint phù hợp.'}</td></tr>`
            : shownRows.map((b) => `
              <tr>
                <td>
                  <span class="badge ${b.standard === 'CLSI' ? 'badge-info' : 'badge-success'}">${escapeHTML(b.standard)}</span>
                  <div style="font-size:11px; color:var(--text-muted); margin-top:3px;">${escapeHTML(b.version || '')}</div>
                </td>
                <td><strong>${escapeHTML(b.organism)}</strong></td>
                <td>
                  <strong>${escapeHTML(b.antibiotic)}</strong>
                  ${b.group ? `<div style="font-size:11.5px; color:var(--text-muted);">${escapeHTML(b.group)}</div>` : ''}
                </td>
                <td class="mono" style="white-space:nowrap;">
                  <span class="bp-val-s">${escapeHTML(b.micS)}</span> /
                  <span class="bp-val-i">${escapeHTML(b.micI)}</span> /
                  <span class="bp-val-r">${escapeHTML(b.micR)}</span>
                </td>
                <td class="mono" style="white-space:nowrap;">
                  <span class="bp-val-s">${escapeHTML(b.diskS)}</span> /
                  <span class="bp-val-i">${escapeHTML(b.diskI)}</span> /
                  <span class="bp-val-r">${escapeHTML(b.diskR)}</span>
                </td>
                <td style="font-size:12.5px; color:var(--text-secondary); min-width:200px;">${escapeHTML(b.notes || '—')}</td>
                <td>
                  <div style="display:flex; gap:5px;">
                    <button class="btn-icon bp-edit-btn" data-id="${b.id}" title="Sửa">${icon('edit', 14)}</button>
                    <button class="btn-icon bp-del-btn" data-id="${b.id}" title="Xóa">${icon('trash', 14)}</button>
                  </div>
                </td>
              </tr>
            `).join('')
          }
        </tbody>
      </table>
    </div>
    ${filtered.length > shownRows.length ? `
      <div style="text-align:center; margin-top:14px;">
        <button class="btn btn-secondary" id="bp-load-more">Hiển thị thêm (${filtered.length - shownRows.length} dòng còn lại)</button>
      </div>
    ` : ''}
  `;

  body.querySelector('#chk-org').addEventListener('change', (e) => onFilterChange({ checkOrganism: e.target.value }));
  body.querySelector('#chk-abx').addEventListener('change', (e) => onFilterChange({ checkAntibiotic: e.target.value }));
  body.querySelector('#chk-method').addEventListener('change', (e) => onFilterChange({ checkMethod: e.target.value }));
  const valInput = body.querySelector('#chk-val');
  const resultSlot = body.querySelector('#chk-result-slot');
  valInput.addEventListener('input', (e) => {
    ctx.setCheckValueOnly(e.target.value);
    resultSlot.innerHTML = renderCheckResultHTML(e.target.value);
  });

  const sInput = body.querySelector('#bp-search');
  sInput.addEventListener('input', (e) => {
    onFilterChange({ bpSearch: e.target.value });
    const el = document.querySelector('#bp-search');
    if (el) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  });
  body.querySelector('#bp-std-filter').addEventListener('change', (e) => onFilterChange({ stdFilter: e.target.value }));
  body.querySelector('#bp-org-filter').addEventListener('change', (e) => onFilterChange({ orgFilter: e.target.value }));

  body.querySelector('#bp-export-xlsx').addEventListener('click', () => {
    try {
      exportBreakpointsToXLSX(filtered);
      showToast('Đã xuất bảng CLSI/EUCAST ra file Excel!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  const loadMoreBtn = body.querySelector('#bp-load-more');
  if (loadMoreBtn) loadMoreBtn.addEventListener('click', onLoadMore);

  body.querySelectorAll('.bp-edit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bp = app.state.breakpoints.find((x) => x.id === btn.dataset.id);
      if (bp) openBreakpointForm(app, bp, draw);
    });
  });

  body.querySelectorAll('.bp-del-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Xóa dòng Breakpoint này?')) return;
      await deleteItem(STORES.BREAKPOINTS, btn.dataset.id);
      await app.reloadState();
      showToast('Đã xóa ngưỡng Breakpoint.', 'info');
      draw();
    });
  });
}

function renderIntrinsicTab(body, { irRules, irSearch, onSearch, app, draw }) {
  const normQ = normalizeText(irSearch.trim());
  const filtered = irRules.filter((r) => {
    if (!normQ) return true;
    return normalizeText(`${r.organism} ${r.intrinsicAgents} ${r.mechanism} ${r.vitekAesNote}`).includes(normQ);
  });

  body.innerHTML = `
    <div class="filter-bar">
      <div class="search-box">
        ${icon('search', 16)}
        <input type="text" class="input" id="ir-search" placeholder="Tìm loài vi khuẩn, kháng sinh đề kháng tự nhiên, AmpC, MRSA, AES..." value="${escapeHTML(irSearch)}" />
      </div>
      <button class="btn btn-primary btn-sm" id="btn-add-ir">${icon('plus', 15)} Thêm quy tắc Intrinsic / AES</button>
    </div>

    ${filtered.length === 0
      ? `<div class="card empty-state">
          ${icon('shield', 34)}
          <h3>Chưa có quy tắc Intrinsic Resistance / AES nào</h3>
          <p>Bấm "Thêm quy tắc Intrinsic / AES" để thêm các lưu ý đề kháng tự nhiên của phòng xét nghiệm.</p>
        </div>`
      : `<div class="grid-2">
          ${filtered.map((r) => `
        <div class="card" style="display:flex; flex-direction:column; gap:8px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
            <h3 style="margin:0; font-size:15.5px; color:var(--brand-primary);">${escapeHTML(r.organism)}</h3>
            <div style="display:flex; gap:4px;">
              <button class="btn-icon ir-edit-btn" data-id="${r.id}">${icon('edit', 14)}</button>
              <button class="btn-icon ir-del-btn" data-id="${r.id}">${icon('trash', 14)}</button>
            </div>
          </div>
          <div>
            <span class="ts-section-label">Đề kháng tự nhiên / Suy luận R:</span>
            <div style="font-weight:700; color:var(--danger); font-size:13.5px;">${escapeHTML(r.intrinsicAgents)}</div>
          </div>
          <div>
            <span class="ts-section-label">Cơ chế:</span>
            <div style="font-size:13px; color:var(--text-secondary);">${escapeHTML(r.mechanism || '—')}</div>
          </div>
          <div style="padding:10px 12px; border-radius:9px; background:var(--info-bg); border:1px solid rgba(2,132,199,0.2);">
            <div style="font-size:11.5px; font-weight:750; color:var(--info); margin-bottom:2px;">LƯU Ý ĐỐI CHIẾU VITEK 2 AES</div>
            <div style="font-size:12.8px; color:var(--text-primary);">${escapeHTML(r.vitekAesNote || '—')}</div>
          </div>
          <div style="font-size:11.5px; color:var(--text-muted);">Nguồn: ${escapeHTML(r.source || 'CLSI / EUCAST')}</div>
        </div>
      `).join('')}
        </div>`
    }
  `;

  const sInput = body.querySelector('#ir-search');
  sInput.addEventListener('input', (e) => {
    onSearch(e.target.value);
    const el = document.querySelector('#ir-search');
    if (el) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  });

  body.querySelector('#btn-add-ir').addEventListener('click', () => openIntrinsicForm(app, null, draw));
  body.querySelectorAll('.ir-edit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rule = app.state.intrinsicRules.find((x) => x.id === btn.dataset.id);
      if (rule) openIntrinsicForm(app, rule, draw);
    });
  });
  body.querySelectorAll('.ir-del-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Xóa quy tắc Intrinsic Resistance này?')) return;
      await deleteItem(STORES.INTRINSIC_RULES, btn.dataset.id);
      await app.reloadState();
      draw();
    });
  });
}

function renderClsiPdfsTab(body, clsiPdfs, app, draw) {
  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
      <div>
        <strong>Tài liệu PDF CLSI M100 & EUCAST theo từng năm</strong>
        <div class="form-hint">File PDF tải lên ở đây tự động đồng bộ với Thư viện Manual và hỗ trợ tìm kiếm toàn văn & hỏi đáp AI!</div>
      </div>
      <button class="btn btn-primary btn-sm" id="btn-upload-clsi-pdf">${icon('upload', 15)} Nạp PDF CLSI / EUCAST</button>
    </div>

    ${clsiPdfs.length === 0
      ? `<div class="card empty-state">
          ${icon('book', 36)}
          <h3>Chưa có tài liệu PDF CLSI hoặc EUCAST nào</h3>
          <p>Tải lên file PDF CLSI M100 (2024, 2025, 2026...) hoặc EUCAST Breakpoint Tables PDF để tra cứu trực tiếp ngay cả khi ngoại tuyến.</p>
        </div>`
      : `<div class="grid-3">
          ${clsiPdfs.map((m) => `
            <div class="card" style="display:flex; flex-direction:column; gap:8px;">
              <div style="display:flex; justify-content:space-between;">
                <span class="badge ${m.category === 'eucast_doc' ? 'badge-success' : 'badge-info'}">${m.category === 'eucast_doc' ? 'EUCAST PDF' : 'CLSI PDF'}</span>
                <span class="badge badge-neutral">${escapeHTML(m.year || '')}</span>
              </div>
              <strong style="font-size:15px;">${escapeHTML(m.title)}</strong>
              <div class="form-hint">${m.pageCount ? `${m.pageCount} trang • ` : ''}${formatFileSize(m.fileSize)} ${m.version ? `• ${escapeHTML(m.version)}` : ''}</div>
              <div style="display:flex; gap:6px; margin-top:auto;">
                <button class="btn btn-primary btn-sm clsi-open-pdf" data-id="${m.id}" style="flex:1;">${icon('book', 14)} Đọc &amp; Tìm</button>
                <button class="btn btn-secondary btn-sm clsi-translate-pdf" data-id="${m.id}" title="Dịch tài liệu sang Tiếng Việt">${icon('languages', 14)} Dịch VI</button>
                <button class="btn-icon clsi-dl-pdf" data-id="${m.id}" title="Tải PDF về máy">${icon('download', 15)}</button>
              </div>
            </div>
          `).join('')}
        </div>`
    }
  `;

  body.querySelector('#btn-upload-clsi-pdf').addEventListener('click', () => {
    openManualUploadModal(app, 'clsi_eucast', draw, 'clsi_doc');
  });

  body.querySelectorAll('.clsi-open-pdf').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = app.state.manuals.find((x) => x.id === btn.dataset.id);
      if (m) openPdfViewer(m, 1);
    });
  });

  body.querySelectorAll('.clsi-translate-pdf').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = app.state.manuals.find((x) => x.id === btn.dataset.id);
      if (m) openPdfViewer(m, 1, { autoTranslate: true });
    });
  });

  body.querySelectorAll('.clsi-dl-pdf').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const m = app.state.manuals.find((x) => x.id === btn.dataset.id);
      if (!m || btn.disabled) return;
      btn.disabled = true;
      try {
        await downloadManualPdf(m);
      } finally {
        btn.disabled = false;
      }
    });
  });
}

function renderOfficialLinksTab(body) {
  body.innerHTML = `
    <div class="grid-2">
      ${OFFICIAL_CLSI_EUCAST_LINKS.map((link) => `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="card card-interactive" style="text-decoration:none; color:inherit; display:flex; flex-direction:column; gap:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="badge ${link.org === 'CLSI' ? 'badge-info' : link.org === 'EUCAST' ? 'badge-success' : 'badge-neutral'}">${escapeHTML(link.org)}</span>
            ${icon('external', 16)}
          </div>
          <strong style="font-size:15px;">${escapeHTML(link.title)}</strong>
          <p style="margin:0; font-size:13px; color:var(--text-secondary);">${escapeHTML(link.description)}</p>
          <span style="font-size:12px; color:var(--brand-secondary); word-break:break-all;">${escapeHTML(link.url)}</span>
        </a>
      `).join('')}
    </div>
  `;
}

function openBreakpointForm(app, existing, onSaved) {
  const isEdit = Boolean(existing);
  const bodyHTML = `
    <form id="bp-form" class="form-grid">
      <div class="form-group">
        <label>Tiêu chuẩn *</label>
        <select class="select" name="standard">
          <option value="CLSI" ${(!existing || existing.standard === 'CLSI') ? 'selected' : ''}>CLSI</option>
          <option value="EUCAST" ${existing?.standard === 'EUCAST' ? 'selected' : ''}>EUCAST</option>
        </select>
      </div>
      <div class="form-group">
        <label>Phiên bản / Năm</label>
        <input class="input" name="version" placeholder="VD: M100 Ed36 (2026) hoặc v16.0" value="${escapeHTML(existing?.version || '2026')}" />
      </div>
      <div class="form-group">
        <label>Vi khuẩn / Nhóm vi khuẩn *</label>
        <input class="input" name="organism" required placeholder="VD: Enterobacterales" value="${escapeHTML(existing?.organism || '')}" />
      </div>
      <div class="form-group">
        <label>Kháng sinh *</label>
        <input class="input" name="antibiotic" required placeholder="VD: Meropenem" value="${escapeHTML(existing?.antibiotic || '')}" />
      </div>
      <div class="form-group full">
        <label>Nhóm kháng sinh</label>
        <input class="input" name="group" placeholder="VD: Carbapenem, Cephalosporin 3rd..." value="${escapeHTML(existing?.group || '')}" />
      </div>
      <div class="form-group">
        <label>MIC Nhạy (S)</label>
        <input class="input mono" name="micS" placeholder="<= 1" value="${escapeHTML(existing?.micS || '-')}" />
      </div>
      <div class="form-group">
        <label>MIC Trung gian / SDD (I)</label>
        <input class="input mono" name="micI" placeholder="2 hoặc 4-8 (SDD)" value="${escapeHTML(existing?.micI || '-')}" />
      </div>
      <div class="form-group">
        <label>MIC Kháng (R)</label>
        <input class="input mono" name="micR" placeholder=">= 4 hoặc > 8" value="${escapeHTML(existing?.micR || '-')}" />
      </div>
      <div class="form-group">
        <label>Disk (mm) Nhạy (S)</label>
        <input class="input mono" name="diskS" placeholder=">= 23" value="${escapeHTML(existing?.diskS || '-')}" />
      </div>
      <div class="form-group">
        <label>Disk (mm) Trung gian (I)</label>
        <input class="input mono" name="diskI" placeholder="20-22" value="${escapeHTML(existing?.diskI || '-')}" />
      </div>
      <div class="form-group">
        <label>Disk (mm) Kháng (R)</label>
        <input class="input mono" name="diskR" placeholder="<= 19" value="${escapeHTML(existing?.diskR || '-')}" />
      </div>
      <div class="form-group full">
        <label>Ghi chú lâm sàng / ATU / Sàng lọc</label>
        <textarea class="textarea" name="notes">${escapeHTML(existing?.notes || '')}</textarea>
      </div>
      <div class="form-group full modal-footer" style="margin-top:4px;">
        <button type="button" class="btn btn-secondary" id="bp-cancel">Hủy</button>
        <button type="submit" class="btn btn-primary">${icon('check', 16)} ${isEdit ? 'Lưu thay đổi' : 'Thêm Breakpoint'}</button>
      </div>
    </form>
  `;

  openModal({
    title: isEdit ? 'Chỉnh sửa ngưỡng Breakpoint' : 'Thêm ngưỡng CLSI / EUCAST mới',
    size: 'md',
    bodyHTML,
    onMount: (root, close) => {
      root.querySelector('#bp-cancel').addEventListener('click', close);
      root.querySelector('#bp-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const rec = {
          id: existing?.id || generateId('bp'),
          standard: String(fd.get('standard')),
          version: String(fd.get('version') || '').trim(),
          organism: String(fd.get('organism') || '').trim(),
          antibiotic: String(fd.get('antibiotic') || '').trim(),
          group: String(fd.get('group') || '').trim(),
          micS: String(fd.get('micS') || '-').trim(),
          micI: String(fd.get('micI') || '-').trim(),
          micR: String(fd.get('micR') || '-').trim(),
          diskS: String(fd.get('diskS') || '-').trim(),
          diskI: String(fd.get('diskI') || '-').trim(),
          diskR: String(fd.get('diskR') || '-').trim(),
          notes: String(fd.get('notes') || '').trim()
        };
        await putItem(STORES.BREAKPOINTS, rec);
        await app.reloadState();
        close();
        showToast('Đã lưu ngưỡng Breakpoint!', 'success');
        onSaved();
      });
    }
  });
}

function openIntrinsicForm(app, existing, onSaved) {
  const isEdit = Boolean(existing);
  const bodyHTML = `
    <form id="ir-form" class="form-grid">
      <div class="form-group full">
        <label>Loài / Nhóm vi khuẩn *</label>
        <input class="input" name="organism" required placeholder="VD: Klebsiella pneumoniae" value="${escapeHTML(existing?.organism || '')}" />
      </div>
      <div class="form-group full">
        <label>Các kháng sinh đề kháng tự nhiên / Suy luận R *</label>
        <input class="input" name="intrinsicAgents" required placeholder="VD: Ampicillin, Ticarcillin" value="${escapeHTML(existing?.intrinsicAgents || '')}" />
      </div>
      <div class="form-group full">
        <label>Cơ chế đề kháng</label>
        <textarea class="textarea" name="mechanism">${escapeHTML(existing?.mechanism || '')}</textarea>
      </div>
      <div class="form-group full">
        <label>Lưu ý đối chiếu VITEK 2 AES</label>
        <textarea class="textarea" name="vitekAesNote">${escapeHTML(existing?.vitekAesNote || '')}</textarea>
      </div>
      <div class="form-group full">
        <label>Nguồn tài liệu</label>
        <input class="input" name="source" value="${escapeHTML(existing?.source || 'CLSI / EUCAST')}" />
      </div>
      <div class="form-group full modal-footer" style="margin-top:4px;">
        <button type="button" class="btn btn-secondary" id="ir-cancel">Hủy</button>
        <button type="submit" class="btn btn-primary">${icon('check', 16)} Lưu quy tắc</button>
      </div>
    </form>
  `;
  openModal({
    title: isEdit ? 'Chỉnh sửa quy tắc Intrinsic / AES' : 'Thêm quy tắc Intrinsic Resistance / AES',
    size: 'md',
    bodyHTML,
    onMount: (root, close) => {
      root.querySelector('#ir-cancel').addEventListener('click', close);
      root.querySelector('#ir-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const rec = {
          id: existing?.id || generateId('ir'),
          organism: String(fd.get('organism') || '').trim(),
          intrinsicAgents: String(fd.get('intrinsicAgents') || '').trim(),
          mechanism: String(fd.get('mechanism') || '').trim(),
          vitekAesNote: String(fd.get('vitekAesNote') || '').trim(),
          source: String(fd.get('source') || '').trim()
        };
        await putItem(STORES.INTRINSIC_RULES, rec);
        await app.reloadState();
        close();
        showToast('Đã lưu quy tắc Intrinsic Resistance!', 'success');
        onSaved();
      });
    }
  });
}

function openImportBreakpointsModal(app, onImported) {
  const bodyHTML = `
    <div style="display:flex; flex-direction:column; gap:14px;">
      <p style="margin:0; font-size:13.5px; color:var(--text-secondary);">
        Hỗ trợ nạp nhanh file <strong>Excel (.xlsx, .xls)</strong> hoặc <strong>CSV (.csv)</strong> chứa bảng Breakpoint CLSI M100 / EUCAST.<br/>
        Các cột hỗ trợ: <code>Standard, Version, Organism, Antibiotic, Group, MIC_S, MIC_I, MIC_R, Disk_S, Disk_I, Disk_R, Notes</code>.
      </p>
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-dl-template">${icon('download', 15)} Tải file Excel mẫu chuẩn (.xlsx)</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Tiêu chuẩn mặc định (nếu file không có cột Standard)</label>
          <select class="select" id="imp-std">
            <option value="CLSI">CLSI</option>
            <option value="EUCAST">EUCAST</option>
          </select>
        </div>
        <div class="form-group">
          <label>Phiên bản mặc định</label>
          <input class="input" id="imp-ver" value="2026" />
        </div>
      </div>
      <div class="form-group">
        <label>Chọn file Excel / CSV *</label>
        <input type="file" accept=".xlsx,.xls,.csv" id="imp-file" class="input" />
      </div>
      <div class="modal-footer" style="margin-top:4px;">
        <button type="button" class="btn btn-secondary" id="imp-cancel">Đóng</button>
        <button type="button" class="btn btn-primary" id="imp-run">${icon('upload', 15)} Nạp dữ liệu vào bảng</button>
      </div>
    </div>
  `;

  openModal({
    title: 'Import bảng Breakpoints từ Excel / CSV',
    size: 'md',
    bodyHTML,
    onMount: (root, close) => {
      root.querySelector('#imp-cancel').addEventListener('click', close);
      root.querySelector('#btn-dl-template').addEventListener('click', () => {
        try {
          downloadBreakpointTemplateXLSX();
          showToast('Đã tải file mẫu bMX_CLSI_EUCAST_Template.xlsx!', 'success');
        } catch (err) {
          showToast(err.message, 'error');
        }
      });

      root.querySelector('#imp-run').addEventListener('click', async () => {
        const file = root.querySelector('#imp-file').files?.[0];
        if (!file) {
          showToast('Vui lòng chọn file Excel hoặc CSV.', 'error');
          return;
        }
        try {
          const rows = await parseBreakpointsFile(
            file,
            root.querySelector('#imp-std').value,
            root.querySelector('#imp-ver').value
          );
          if (rows.length === 0) {
            showToast('Không đọc được dòng dữ liệu hợp lệ nào. Hãy kiểm tra tên cột theo file mẫu.', 'error');
            return;
          }
          await putMany(STORES.BREAKPOINTS, rows);
          await app.reloadState();
          close();
          showToast(`Đã import thành công ${rows.length} dòng Breakpoint!`, 'success');
          onImported();
        } catch (err) {
          showToast(`Lỗi đọc file: ${err.message}`, 'error');
        }
      });
    }
  });
}
