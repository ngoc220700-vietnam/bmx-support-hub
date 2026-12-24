// Nhật ký ca xử lý / Service Log theo khách hàng, số Serial & thiết bị
// Hỗ trợ: Chụp/đính kèm ảnh hiện trường, Lọc theo Bệnh viện & Tháng, Thống kê giờ hỗ trợ,
// In / Lưu PDF Biên bản hỗ trợ, Tạo nhanh từ mã lỗi Troubleshooting & Tự động đồng bộ 2 chiều GitHub Pages / Gemini.

import { PRODUCTS, PRODUCT_MAP, getProductModels, getModelMeta } from '../data/products.js';
import { icon } from '../components/icons.js';
import { openModal, showToast } from '../components/toast.js';
import { openPdfViewer, downloadManualPdf } from '../components/pdf-viewer.js';
import { STORES, getById, putItem, deleteItem, generateId } from '../services/db.js';
import { exportServiceLogsToXLSX } from '../services/excel-service.js';
import { escapeHTML, normalizeText, formatFileSize } from '../services/pdf-service.js';
import {
  getGitHubSyncConfig,
  isGitHubSyncConfigured,
  pushServiceLogsToGitHub,
  pullRemoteServiceLogs,
  scheduleAutoSync,
  recordDeletedLogId,
  unrecordDeletedLogId,
  fetchAndDecryptServiceLogPdf
} from '../services/github-sync-service.js';
import {
  buildUnifiedGeminiMarkdown,
  triggerTextDownload
} from '../services/gemini-export-service.js';
import { hospitalNamesMatch } from './installed-base.js';

const JOB_TYPES = [
  'Troubleshooting',
  'PM - Bảo dưỡng',
  'QCV / Calibration',
  'Installation / Lắp đặt',
  'Application Support / Đào tạo',
  'Software / LIS Update'
];

async function compressLogImage(file, maxWidth = 900) {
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
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function openPrintServiceReport(log) {
  const prod = PRODUCT_MAP[log.productId]?.name || log.productId;
  const mod = getModelMeta(log.productId, log.modelId)?.name || '';
  const statusVi =
    log.status === 'resolved'
      ? 'Đã hoàn thành'
      : log.status === 'waiting_parts'
      ? 'Chờ linh kiện'
      : 'Đang xử lý';
  const imgs = Array.isArray(log.images) ? log.images : [];
  const pdfs = Array.isArray(log.pdfAttachments) ? log.pdfAttachments : [];

  const reportHTML = `
    <div id="printable-service-report" style="font-family:system-ui,-apple-system,sans-serif; color:#0F172A; line-height:1.6;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:2px solid #0B3D91; padding-bottom:12px; margin-bottom:16px;">
        <div>
          <div style="font-size:18px; font-weight:800; color:#0B3D91;">BIÊN BẢN HỖ TRỢ KỸ THUẬT (SERVICE REPORT)</div>
          <div style="font-size:12.5px; color:#475569;">bMX Clinical &amp; Field Support Hub — bioMérieux Systems</div>
        </div>
        <div style="text-align:right; font-size:12.5px; color:#334155;">
          <div><strong>Ngày:</strong> ${escapeHTML(log.date || '')}</div>
          <div><strong>Trạng thái:</strong> ${escapeHTML(statusVi)}</div>
        </div>
      </div>

      <table style="width:100%; border-collapse:collapse; margin-bottom:14px; font-size:13.5px;">
        <tr>
          <td style="padding:7px 10px; border:1px solid #CBD5E1; background:#F8FAFC; width:28%; font-weight:700;">Bệnh viện / Đơn vị</td>
          <td style="padding:7px 10px; border:1px solid #CBD5E1;" colspan="3"><strong>${escapeHTML(log.customer || '—')}</strong></td>
        </tr>
        <tr>
          <td style="padding:7px 10px; border:1px solid #CBD5E1; background:#F8FAFC; font-weight:700;">Hệ thống / Model</td>
          <td style="padding:7px 10px; border:1px solid #CBD5E1;">${escapeHTML(prod)}${mod ? ` (${escapeHTML(mod)})` : ''}</td>
          <td style="padding:7px 10px; border:1px solid #CBD5E1; background:#F8FAFC; width:20%; font-weight:700;">Số Serial (S/N)</td>
          <td style="padding:7px 10px; border:1px solid #CBD5E1; font-family:monospace;">${escapeHTML(log.serialNumber || 'N/A')}</td>
        </tr>
        <tr>
          <td style="padding:7px 10px; border:1px solid #CBD5E1; background:#F8FAFC; font-weight:700;">Loại công việc</td>
          <td style="padding:7px 10px; border:1px solid #CBD5E1;">${escapeHTML(log.jobType || 'Troubleshooting')}</td>
          <td style="padding:7px 10px; border:1px solid #CBD5E1; background:#F8FAFC; font-weight:700;">Thời lượng</td>
          <td style="padding:7px 10px; border:1px solid #CBD5E1;">${Number(log.durationHours) || 0} giờ</td>
        </tr>
        <tr>
          <td style="padding:7px 10px; border:1px solid #CBD5E1; background:#F8FAFC; font-weight:700;">Linh kiện sử dụng</td>
          <td style="padding:7px 10px; border:1px solid #CBD5E1;" colspan="3">${escapeHTML(log.partsUsed || 'Không sử dụng')}</td>
        </tr>
      </table>

      <div style="margin-bottom:12px;">
        <div style="font-weight:700; font-size:13.5px; color:#0B3D91; margin-bottom:4px;">1. Tóm tắt sự cố / Yêu cầu</div>
        <div style="padding:10px 12px; border:1px solid #CBD5E1; border-radius:6px; background:#F8FAFC; font-size:13.5px;">${escapeHTML(log.summary || '—')}</div>
      </div>

      <div style="margin-bottom:14px;">
        <div style="font-weight:700; font-size:13.5px; color:#0B3D91; margin-bottom:4px;">2. Chi tiết kiểm tra &amp; Thao tác xử lý</div>
        <div style="padding:10px 12px; border:1px solid #CBD5E1; border-radius:6px; min-height:70px; white-space:pre-line; font-size:13.5px;">${escapeHTML(log.details || '—')}</div>
      </div>

      ${imgs.length > 0 ? `
        <div style="margin-bottom:14px;">
          <div style="font-weight:700; font-size:13.5px; color:#0B3D91; margin-bottom:6px;">3. Hình ảnh hiện trường (${imgs.length} ảnh)</div>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            ${imgs.map((src) => `<img src="${src}" style="max-width:240px; max-height:190px; border-radius:6px; border:1px solid #CBD5E1; object-fit:cover;" />`).join('')}
          </div>
        </div>
      ` : ''}

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-top:26px; text-align:center; font-size:13px;">
        <div>
          <strong>ĐẠI DIỆN KHOA XÉT NGHIỆM</strong>
          <div style="color:#64748B; font-size:11.5px;">(Ký, ghi rõ họ tên)</div>
          <div style="height:56px;"></div>
        </div>
        <div>
          <strong>KỸ SƯ HỖ TRỢ KỸ THUẬT</strong>
          <div style="color:#64748B; font-size:11.5px;">(Ký, ghi rõ họ tên)</div>
          <div style="height:56px;"></div>
        </div>
      </div>
    </div>
  `;

  openModal({
    title: `Biên bản hỗ trợ — ${log.customer} (${log.date})`,
    size: 'lg',
    bodyHTML: `
      <div style="background:#FFFFFF; padding:18px; border-radius:10px; border:1px solid var(--border-subtle);">
        ${reportHTML}
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" id="sr-close-btn">Đóng</button>
        <button type="button" class="btn btn-primary" id="sr-print-btn">${icon('download', 15)} In / Lưu thành PDF</button>
      </div>
    `,
    onMount: (root, close) => {
      root.querySelector('#sr-close-btn')?.addEventListener('click', close);
      root.querySelector('#sr-print-btn')?.addEventListener('click', () => {
        const w = window.open('', '_blank', 'width=900,height=720');
        if (!w) {
          window.print();
          return;
        }
        w.document.write(`<!doctype html><html lang="vi"><head><meta charset="utf-8"/><title>Service Report - ${escapeHTML(log.customer)} (${escapeHTML(log.date)})</title><style>@page{margin:14mm;}body{margin:0;padding:12px;}</style></head><body>${reportHTML}</body></html>`);
        w.document.close();
        setTimeout(() => {
          w.focus();
          w.print();
        }, 250);
      });
    }
  });
}

export function renderServiceLogs(container, app, options = {}) {
  let query = options.query || '';
  let prodFilter = 'all';
  let modelFilter = 'all';
  let statusFilter = 'all';
  let customerFilter = 'all';
  let monthFilter = 'all'; // 'all' | 'YYYY-MM'

  const draw = () => {
    const logs = app.state.serviceLogs || [];
    const ghCfg = getGitHubSyncConfig();
    const ghReady = isGitHubSyncConfigured();
    const normQ = normalizeText(query.trim());
    const prodModels = prodFilter !== 'all' ? getProductModels(prodFilter).filter((m) => !m.isShared) : [];
    if (modelFilter !== 'all' && !prodModels.some((m) => m.id === modelFilter)) {
      modelFilter = 'all';
    }

    const uniqueCustomers = Array.from(new Set(logs.map((l) => String(l.customer || '').trim()).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'vi'));
    const uniqueMonths = Array.from(new Set(logs.map((l) => String(l.date || '').slice(0, 7)).filter((m) => /^\d{4}-\d{2}$/.test(m)))).sort((a, b) => b.localeCompare(a));

    if (customerFilter !== 'all' && !uniqueCustomers.includes(customerFilter)) customerFilter = 'all';
    if (monthFilter !== 'all' && !uniqueMonths.includes(monthFilter)) monthFilter = 'all';

    const byProdLogs = logs.filter((l) => prodFilter === 'all' || l.productId === prodFilter);

    const filtered = byProdLogs
      .filter((l) => {
        if (modelFilter !== 'all' && l.modelId !== modelFilter) return false;
        if (statusFilter !== 'all' && l.status !== statusFilter) return false;
        if (customerFilter !== 'all' && String(l.customer || '').trim() !== customerFilter) return false;
        if (monthFilter !== 'all' && String(l.date || '').slice(0, 7) !== monthFilter) return false;
        if (!normQ) return true;
        const modName = getModelMeta(l.productId, l.modelId)?.name || '';
        return (
          normalizeText(`${l.customer} ${modName} ${l.serialNumber} ${l.summary} ${l.details} ${l.partsUsed} ${l.jobType}`).includes(normQ) ||
          hospitalNamesMatch(l.customer, query)
        );
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || ''));

    const totalHours = Math.round(filtered.reduce((s, l) => s + (Number(l.durationHours) || 0), 0) * 10) / 10;
    const resolvedCnt = filtered.filter((l) => l.status === 'resolved').length;
    const openCnt = filtered.length - resolvedCnt;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Nhật ký ca xử lý (Service Logs)</h1>
          <p>Lưu lịch sử hỗ trợ kỹ thuật, ảnh chụp hiện trường, bảo dưỡng PM, biên bản PDF &amp; tự đồng bộ đa thiết bị.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" id="btn-export-logs">${icon('download', 16)} Xuất Excel (.xlsx)</button>
          <button class="btn btn-primary" id="btn-new-log">${icon('plus', 16)} Ghi nhận ca mới</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:14px; padding:12px 15px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; border-left:4px solid ${ghReady ? '#059669' : '#D97706'}; background:var(--bg-surface);">
        <div style="font-size:12.8px; color:var(--text-secondary); line-height:1.5;">
          ${ghReady ? `
            <strong style="color:var(--text-primary);">${icon('cloud', 14)} Tự động đồng bộ GitHub Pages &amp; Gemini:</strong>
            <span class="badge ${ghCfg.autoSync ? 'badge-success' : 'badge-neutral'}" style="margin:0 4px;">${ghCfg.autoSync ? 'ĐANG BẬT' : 'Thủ công'}</span>
            ${ghCfg.lastSyncedAt
              ? `• Lần cuối: <strong>${escapeHTML(new Date(ghCfg.lastSyncedAt).toLocaleString('vi-VN'))}</strong> ${ghCfg.lastCommitSha ? `(<code class="mono">${escapeHTML(ghCfg.lastCommitSha)}</code>)` : ''}`
              : '• Sẵn sàng đẩy toàn bộ Service Logs, tiến độ FSCA & Mã lỗi tự thêm lên GitHub'}
            ${ghCfg.pendingSync ? `<span class="badge badge-warning" style="margin-left:6px;">Đang chờ đồng bộ</span>` : ''}
            ${ghCfg.lastError ? `<div style="color:var(--danger); font-size:12px; margin-top:2px;">Lỗi gần nhất: ${escapeHTML(ghCfg.lastError)}</div>` : ''}
          ` : `
            <strong style="color:var(--text-primary);">${icon('cloud', 14)} Chưa bật Tự động đồng bộ GitHub Pages &amp; Gemini trên trình duyệt này</strong><br/>
            <span>Dán Mã ghép nối <code>bmx-sync:...</code> 1 lần trong <strong>Cài đặt &amp; Cloud</strong> để tự đồng bộ Service Logs, FSCA &amp; Mã lỗi trên mọi thiết bị.</span>
          `}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:7px;">
          ${ghReady ? `
            <button type="button" class="btn btn-primary btn-sm" id="btn-gh-sync-now">${icon('refresh', 14)} Đồng bộ ngay (${logs.length} ca)</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-gh-pull-now">${icon('download', 14)} Kéo từ GitHub</button>
          ` : `
            <button type="button" class="btn btn-primary btn-sm" id="btn-gh-open-settings">${icon('settings', 14)} Bật Auto-Sync (1 phút)</button>
          `}
          <button type="button" class="btn btn-ghost btn-sm" id="btn-logs-dl-gemini" title="Tải file .md tổng hợp mới nhất để nạp lại vào Gemini Skill nếu cần">${icon('sparkles', 14)} Tải gói Gemini (.md)</button>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
        <div class="card" style="padding:9px 14px; display:flex; align-items:center; gap:8px; flex:1; min-width:140px;">
          <span style="font-size:12px; color:var(--text-muted);">Số ca hiển thị</span>
          <strong style="font-size:18px; color:var(--brand-primary); margin-left:auto;">${filtered.length}</strong>
        </div>
        <div class="card" style="padding:9px 14px; display:flex; align-items:center; gap:8px; flex:1; min-width:140px;">
          <span style="font-size:12px; color:var(--text-muted);">Tổng giờ hỗ trợ</span>
          <strong style="font-size:18px; color:#0284C7; margin-left:auto;">${totalHours}h</strong>
        </div>
        <div class="card" style="padding:9px 14px; display:flex; align-items:center; gap:8px; flex:1; min-width:140px;">
          <span style="font-size:12px; color:var(--text-muted);">Đã hoàn thành</span>
          <strong style="font-size:18px; color:#059669; margin-left:auto;">${resolvedCnt}</strong>
        </div>
        <div class="card" style="padding:9px 14px; display:flex; align-items:center; gap:8px; flex:1; min-width:140px;">
          <span style="font-size:12px; color:var(--text-muted);">Đang mở / Chờ LK</span>
          <strong style="font-size:18px; color:${openCnt > 0 ? '#D97706' : 'var(--text-muted)'}; margin-left:auto;">${openCnt}</strong>
        </div>
      </div>

      <div class="filter-bar">
        <div class="search-box">
          ${icon('search', 16)}
          <input type="text" class="input" id="log-search" placeholder="Tìm theo tên bệnh viện, số Serial, mô tả lỗi, linh kiện..." value="${escapeHTML(query)}" />
        </div>
        <select class="select" id="log-cust-filter" style="width:190px;">
          <option value="all">Tất cả Bệnh viện (${uniqueCustomers.length})</option>
          ${uniqueCustomers.map((c) => `<option value="${escapeHTML(c)}" ${customerFilter === c ? 'selected' : ''}>${escapeHTML(c)}</option>`).join('')}
        </select>
        <select class="select" id="log-month-filter" style="width:145px;">
          <option value="all">Mọi tháng</option>
          ${uniqueMonths.map((m) => `<option value="${escapeHTML(m)}" ${monthFilter === m ? 'selected' : ''}>Tháng ${escapeHTML(m.slice(5))}/${escapeHTML(m.slice(0, 4))}</option>`).join('')}
        </select>
        <select class="select" id="log-prod-filter" style="width:165px;">
          <option value="all">Tất cả 7 thiết bị</option>
          ${PRODUCTS.map((p) => `<option value="${p.id}" ${prodFilter === p.id ? 'selected' : ''}>${escapeHTML(p.shortName)}</option>`).join('')}
        </select>
        <select class="select" id="log-status-filter" style="width:155px;">
          <option value="all">Mọi trạng thái</option>
          <option value="in_progress" ${statusFilter === 'in_progress' ? 'selected' : ''}>Đang xử lý</option>
          <option value="waiting_parts" ${statusFilter === 'waiting_parts' ? 'selected' : ''}>Chờ linh kiện</option>
          <option value="resolved" ${statusFilter === 'resolved' ? 'selected' : ''}>Đã hoàn thành</option>
        </select>
      </div>

      ${prodFilter !== 'all' && prodModels.length > 1 ? `
        <div class="model-filter-bar" id="log-model-bar">
          <span class="model-filter-label">Model (${escapeHTML(PRODUCT_MAP[prodFilter]?.shortName || prodFilter)}):</span>
          <button type="button" class="model-pill ${modelFilter === 'all' ? 'active' : ''}" data-mid="all">Tất cả (${byProdLogs.length})</button>
          ${prodModels.map((mod) => {
            const cnt = byProdLogs.filter((l) => l.modelId === mod.id).length;
            return `<button type="button" class="model-pill ${modelFilter === mod.id ? 'active' : ''}" data-mid="${mod.id}">${escapeHTML(mod.shortName)} (${cnt})</button>`;
          }).join('')}
        </div>
      ` : ''}

      ${filtered.length === 0
        ? `<div class="card empty-state">
            ${icon('clipboard', 36)}
            <h3>Chưa có nhật ký ca xử lý nào khớp điều kiện</h3>
            <p>Ghi lại các ca thực tế để tra cứu nhanh lịch sử máy khi khách hàng gọi hỗ trợ lần sau.</p>
          </div>`
        : `<div class="ts-list">
            ${filtered.map((l) => renderLogCard(l)).join('')}
          </div>`
      }
    `;

    const sInput = container.querySelector('#log-search');
    sInput.addEventListener('input', (e) => {
      query = e.target.value;
      draw();
      const el = container.querySelector('#log-search');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });

    container.querySelector('#log-cust-filter').addEventListener('change', (e) => {
      customerFilter = e.target.value;
      draw();
    });
    container.querySelector('#log-month-filter').addEventListener('change', (e) => {
      monthFilter = e.target.value;
      draw();
    });
    container.querySelector('#log-prod-filter').addEventListener('change', (e) => {
      prodFilter = e.target.value;
      modelFilter = 'all';
      draw();
    });
    container.querySelectorAll('#log-model-bar .model-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        modelFilter = btn.dataset.mid;
        draw();
      });
    });
    container.querySelector('#log-status-filter').addEventListener('change', (e) => {
      statusFilter = e.target.value;
      draw();
    });

    container.querySelector('#btn-new-log').addEventListener('click', () => openLogModal(app, null, {}, draw));

    container.querySelector('#btn-gh-open-settings')?.addEventListener('click', () => {
      app.navigate('settings');
    });

    container.querySelector('#btn-gh-sync-now')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = 'Đang đồng bộ...';
      try {
        const res = await pushServiceLogsToGitHub(app, {
          reason: `Sync ${app.state.serviceLogs.length} Service Logs & Gemini Knowledge`,
          includeFullKnowledge: true,
          forcePush: true
        });
        if (res?.ok) {
          showToast(`Đã đồng bộ ${res.count} Service Logs, FSCA & Mã lỗi lên GitHub Pages (${res.sha})!`, 'success', 4500);
        } else if (res?.queued) {
          showToast('Đang ngoại tuyến hoặc đang bận — đã đưa vào hàng đợi tự đồng bộ.', 'info');
        }
      } catch (err) {
        showToast(err.message, 'error', 6000);
      } finally {
        draw();
      }
    });

    container.querySelector('#btn-gh-pull-now')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = 'Đang kéo...';
      try {
        const res = await pullRemoteServiceLogs(app);
        if (res.skipped) {
          showToast('Chưa có thay đổi mới từ GitHub.', 'info');
        } else {
          showToast(`Đã đồng bộ về máy: +${res.added} mới, ${res.updated} cập nhật, -${res.deleted} xóa (Tổng ${res.total} ca).`, 'success');
        }
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        draw();
      }
    });

    container.querySelector('#btn-logs-dl-gemini')?.addEventListener('click', () => {
      const unified = buildUnifiedGeminiMarkdown(app.state);
      triggerTextDownload(unified.fileName, unified.content);
      showToast(`Đã tải ${unified.fileName} kèm đủ ${app.state.serviceLogs.length} Service Logs cho Gemini!`, 'success');
    });

    container.querySelector('#btn-export-logs').addEventListener('click', () => {
      try {
        exportServiceLogsToXLSX(filtered, PRODUCT_MAP);
        showToast(`Đã xuất ${filtered.length} ca xử lý ra file Excel!`, 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    container.querySelectorAll('.btn-print-log').forEach((btn) => {
      btn.addEventListener('click', () => {
        const l = app.state.serviceLogs.find((x) => x.id === btn.dataset.id);
        if (l) openPrintServiceReport(l);
      });
    });

    container.querySelectorAll('.btn-copy-log').forEach((btn) => {
      btn.addEventListener('click', () => {
        const l = app.state.serviceLogs.find((x) => x.id === btn.dataset.id);
        if (!l) return;
        const prod = PRODUCT_MAP[l.productId]?.name || l.productId;
        const modName = getModelMeta(l.productId, l.modelId)?.name || '';
        const stVi = l.status === 'resolved' ? 'Đã hoàn thành' : l.status === 'waiting_parts' ? 'Chờ linh kiện' : 'Đang xử lý';
        const txt = [
          `📋 BÁO CÁO HỖ TRỢ KỸ THUẬT (${l.date})`,
          `🏥 Đơn vị: ${l.customer}`,
          `🔬 Thiết bị: ${prod}${modName ? ` — ${modName}` : ''}${l.serialNumber ? ` | S/N: ${l.serialNumber}` : ''}`,
          `🛠️ Hạng mục: ${l.jobType} | Trạng thái: ${stVi}`,
          `⚠️ Sự cố: ${l.summary}`,
          `✅ Chi tiết xử lý: ${l.details || '—'}`,
          `📦 Linh kiện: ${l.partsUsed || 'Không sử dụng'} | ⏱️ Thời lượng: ${l.durationHours || 0} giờ`
        ].join('\n');
        navigator.clipboard?.writeText(txt);
        showToast('Đã sao chép mẫu báo cáo gửi Zalo!', 'success');
      });
    });

    container.querySelectorAll('.btn-edit-log').forEach((btn) => {
      btn.addEventListener('click', () => {
        const l = app.state.serviceLogs.find((x) => x.id === btn.dataset.id);
        if (l) openLogModal(app, l, {}, draw);
      });
    });

    container.querySelectorAll('.btn-del-log').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Xóa nhật ký ca xử lý này?')) return;
        const delId = btn.dataset.id;
        const targetLog = app.state.serviceLogs.find((x) => x.id === delId);
        if (Array.isArray(targetLog?.pdfAttachments)) {
          for (const att of targetLog.pdfAttachments) {
            if (att?.id) await deleteItem(STORES.PDF_BLOBS, att.id);
          }
        }
        await deleteItem(STORES.SERVICE_LOGS, delId);
        recordDeletedLogId(delId);
        await app.reloadState();
        showToast('Đã xóa nhật ký.', 'info');
        draw();
        scheduleAutoSync(app, {
          reason: `Delete Service Log ${delId}`,
          onDone: (res) => {
            if (res?.ok && !res.skippedNoChange) {
              showToast(`Đã tự động đồng bộ xóa lên GitHub Pages (${res.count} ca, ${res.sha})!`, 'success');
              if (app.currentView === 'logs') draw();
            }
          },
          onError: (err) => {
            showToast(`Lưu cục bộ OK, nhưng lỗi tự đồng bộ GitHub: ${err.message}`, 'error', 5500);
            if (app.currentView === 'logs') draw();
          }
        });
      });
    });

    container.querySelectorAll('.log-thumb-img').forEach((img) => {
      img.addEventListener('click', () => {
        openModal({
          title: 'Ảnh chụp hiện trường',
          size: 'lg',
          bodyHTML: `<div style="text-align:center;"><img src="${img.src}" style="max-width:100%; max-height:74vh; border-radius:10px;" /></div>`
        });
      });
    });

    const resolveLogPdfAttachment = async (logId, attId) => {
      const log = app.state.serviceLogs.find((x) => x.id === logId);
      const att = (log?.pdfAttachments || []).find((p) => p.id === attId);
      if (!log || !att) return null;
      const localRec = await getById(STORES.PDF_BLOBS, att.id);
      if (!localRec?.blob && att.syncedPath) {
        showToast('Đang tải & giải mã file PDF biên bản từ Cloud...', 'info', 2500);
        await fetchAndDecryptServiceLogPdf(att);
      }
      return {
        manual: {
          id: att.id,
          title: `${log.customer} (${log.date}) — ${att.name}`,
          fileName: att.name,
          fileSize: att.size || 0
        },
        att
      };
    };

    container.querySelectorAll('.btn-open-log-pdf').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (btn.disabled) return;
        btn.disabled = true;
        try {
          const resolved = await resolveLogPdfAttachment(btn.dataset.logId, btn.dataset.attId);
          if (!resolved) {
            showToast('Không tìm thấy tệp PDF đính kèm.', 'error');
            return;
          }
          openPdfViewer(resolved.manual, 1, { forceStartPage: true });
        } catch (err) {
          showToast(`Không mở được PDF đính kèm: ${err.message}`, 'error', 4500);
        } finally {
          btn.disabled = false;
        }
      });
    });

    container.querySelectorAll('.btn-dl-log-pdf').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (btn.disabled) return;
        btn.disabled = true;
        try {
          const resolved = await resolveLogPdfAttachment(btn.dataset.logId, btn.dataset.attId);
          if (!resolved) {
            showToast('Không tìm thấy tệp PDF đính kèm.', 'error');
            return;
          }
          await downloadManualPdf(resolved.manual);
        } catch (err) {
          showToast(`Không tải được PDF đính kèm: ${err.message}`, 'error', 4500);
        } finally {
          btn.disabled = false;
        }
      });
    });
  };

  draw();

  if (options.openNewModal || options.openNew) {
    openLogModal(app, null, options.prefill || {}, draw);
  }
}

function renderLogCard(log) {
  const prod = PRODUCT_MAP[log.productId] || { shortName: log.productId, accent: '#0B3D91', bgTint: 'var(--brand-soft)' };
  const mod = getModelMeta(log.productId, log.modelId);
  const statusMap = {
    resolved: '<span class="badge badge-success">Đã hoàn thành</span>',
    waiting_parts: '<span class="badge badge-warning">Chờ linh kiện</span>',
    in_progress: '<span class="badge badge-info">Đang xử lý</span>'
  };
  const imgs = Array.isArray(log.images) ? log.images : [];
  const pdfs = Array.isArray(log.pdfAttachments) ? log.pdfAttachments : [];

  return `
    <article class="card ts-card">
      <div class="ts-card-header">
        <div>
          <div class="ts-meta">
            <span class="badge badge-neutral mono">${escapeHTML(log.date)}</span>
            <span class="badge" style="background:${prod.bgTint}; color:${prod.accent};">${escapeHTML(prod.shortName)}</span>
            ${mod ? `<span class="badge badge-neutral" style="border-color:${mod.accent || 'var(--border-strong)'}50; color:${mod.accent || 'var(--text-secondary)'};">${escapeHTML(mod.shortName)}</span>` : ''}
            ${log.serialNumber ? `<span class="code-chip">S/N: ${escapeHTML(log.serialNumber)}</span>` : ''}
            <span class="badge badge-neutral">${escapeHTML(log.jobType)}</span>
            ${statusMap[log.status] || ''}
          </div>
          <h3 class="ts-title">${escapeHTML(log.customer)} — ${escapeHTML(log.summary)}</h3>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn-icon btn-print-log" data-id="${log.id}" title="Xem &amp; In / Lưu PDF Biên bản hỗ trợ">${icon('fileText', 15)}</button>
          <button class="btn-icon btn-copy-log" data-id="${log.id}" title="Sao chép mẫu báo cáo Zalo">${icon('copy', 15)}</button>
          <button class="btn-icon btn-edit-log" data-id="${log.id}" title="Sửa">${icon('edit', 15)}</button>
          <button class="btn-icon btn-del-log" data-id="${log.id}" title="Xóa">${icon('trash', 15)}</button>
        </div>
      </div>

      <div style="font-size:13.5px; color:var(--text-secondary); white-space:pre-line; margin-top:6px;">${escapeHTML(log.details || '—')}</div>

      ${imgs.length > 0 ? `
        <div class="thumb-row" style="margin-top:10px;">
          ${imgs.map((src) => `<img class="thumb-img log-thumb-img" src="${src}" alt="Ảnh hiện trường" />`).join('')}
        </div>
      ` : ''}

      ${pdfs.length > 0 ? `
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:7px; margin-top:10px;">
          <span style="font-size:12.2px; font-weight:700; color:var(--text-secondary);">${icon('fileText', 14)} Biên bản PDF ký tay:</span>
          ${pdfs.map((p) => `
            <span style="display:inline-flex; align-items:center; gap:6px; padding:4px 9px; border-radius:8px; background:var(--bg-surface-2); border:1px solid var(--border-strong); font-size:12px;">
              <button type="button" class="btn-ghost btn-open-log-pdf" data-log-id="${log.id}" data-att-id="${p.id}" style="border:none; cursor:pointer; color:var(--brand-secondary); font-weight:650; padding:0;">
                ${escapeHTML(p.name)}${p.size ? ` (${formatFileSize(p.size)})` : ''}
              </button>
              <button type="button" class="badge badge-success btn-dl-log-pdf" data-log-id="${log.id}" data-att-id="${p.id}" title="Tải file PDF biên bản về máy" style="border:none; cursor:pointer; font-size:11px; padding:2px 6px; display:inline-flex; align-items:center; gap:3px;">${icon('download', 11)} Tải</button>
            </span>
          `).join('')}
        </div>
      ` : ''}

      <div class="ts-section" style="display:flex; flex-wrap:wrap; gap:16px; font-size:12.5px; color:var(--text-muted);">
        <span>Linh kiện: <strong style="color:var(--text-primary);">${escapeHTML(log.partsUsed || 'Không sử dụng')}</strong></span>
        <span>Thời lượng: <strong style="color:var(--text-primary);">${log.durationHours || 0} giờ</strong></span>
        ${imgs.length > 0 ? `<span>Ảnh đính kèm: <strong style="color:var(--text-primary);">${imgs.length} ảnh</strong></span>` : ''}
        ${pdfs.length > 0 ? `<span>Biên bản PDF: <strong style="color:var(--text-primary);">${pdfs.length} file</strong></span>` : ''}
      </div>
    </article>
  `;
}

function openLogModal(app, existing, prefill = {}, onSaved = () => {}) {
  const isEdit = Boolean(existing);
  const today = new Date().toISOString().slice(0, 10);
  const currentImages = Array.isArray(existing?.images) ? [...existing.images] : [];
  const currentPdfs = Array.isArray(existing?.pdfAttachments) ? existing.pdfAttachments.map((p) => ({ ...p })) : [];
  const pendingPdfBlobs = new Map();
  const removedPdfIds = [];
  const initProd = existing?.productId || prefill.productId || PRODUCTS[0].id;
  const initModel = existing?.modelId || prefill.modelId || '';
  const initJob = existing?.jobType || prefill.jobType || JOB_TYPES[0];
  const knownCustomers = Array.from(
    new Set([
      ...(app.state.installedBase || []).map((m) => String(m.customer || '').trim()),
      ...(app.state.serviceLogs || []).map((l) => String(l.customer || '').trim())
    ].filter(Boolean))
  ).sort((a, b) => a.localeCompare(b, 'vi'));
  const ibMachines = [...(app.state.installedBase || [])].sort(
    (a, b) => (a.customer || '').localeCompare(b.customer || '', 'vi') || (a.moduleName || '').localeCompare(b.moduleName || '')
  );

  const bodyHTML = `
    <form id="log-form" class="form-grid">
      ${!isEdit && ibMachines.length > 0 ? `
        <div class="form-group full" style="background:var(--bg-subtle); padding:10px 12px; border-radius:10px; border:1px dashed var(--border-strong);">
          <label style="color:var(--brand-primary); font-weight:700;">⚡ Chọn nhanh máy từ Installed Base (${ibMachines.length} máy) — tự điền Bệnh viện, Hệ thống, Model &amp; S/N</label>
          <select class="select" id="log-ib-picker">
            <option value="">— Hoặc tự nhập thủ công bên dưới —</option>
            ${ibMachines.map((m) => `<option value="${escapeHTML(m.id)}">${escapeHTML(m.customer)} (${escapeHTML(m.province || '')}) — ${escapeHTML(m.moduleName)} [${escapeHTML(m.softwareVersion || 'N/A')}]${m.serialNumber ? ` | S/N: ${escapeHTML(m.serialNumber)}` : ''}</option>`).join('')}
          </select>
        </div>
      ` : ''}
      <div class="form-group">
        <label>Ngày xử lý *</label>
        <input type="date" class="input" name="date" required value="${escapeHTML(existing?.date || today)}" />
      </div>
      <div class="form-group">
        <label>Thiết bị bioMérieux *</label>
        <select class="select" name="productId" id="log-prod-sel">
          ${PRODUCTS.map((p) => `<option value="${p.id}" ${initProd === p.id ? 'selected' : ''}>${escapeHTML(p.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group" id="log-model-wrap">
        <label>Model cụ thể (nếu có)</label>
        <select class="select" name="modelId" id="log-model-sel"></select>
      </div>
      <div class="form-group">
        <label>Bệnh viện / Phòng xét nghiệm *</label>
        <input class="input" name="customer" list="log-customer-datalist" required placeholder="VD: BV Đà Nẵng - Khoa Vi sinh" value="${escapeHTML(existing?.customer || prefill.customer || '')}" />
        <datalist id="log-customer-datalist">
          ${knownCustomers.map((c) => `<option value="${escapeHTML(c)}"></option>`).join('')}
        </datalist>
      </div>
      <div class="form-group">
        <label>Số Serial thiết bị (S/N)</label>
        <input class="input mono" name="serialNumber" placeholder="VD: VK2C-10482" value="${escapeHTML(existing?.serialNumber || prefill.serialNumber || '')}" />
      </div>
      <div class="form-group">
        <label>Loại công việc</label>
        <select class="select" name="jobType">
          ${JOB_TYPES.map((jt) => `<option value="${jt}" ${initJob === jt ? 'selected' : ''}>${jt}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Trạng thái</label>
        <select class="select" name="status">
          <option value="resolved" ${(!existing || existing.status === 'resolved') ? 'selected' : ''}>Đã hoàn thành</option>
          <option value="in_progress" ${existing?.status === 'in_progress' ? 'selected' : ''}>Đang xử lý</option>
          <option value="waiting_parts" ${existing?.status === 'waiting_parts' ? 'selected' : ''}>Chờ linh kiện</option>
        </select>
      </div>
      <div class="form-group full">
        <label>Tóm tắt vấn đề / Tiêu đề ca *</label>
        <input class="input" name="summary" required placeholder="VD: Thay gioăng cửa Vacuum và kiểm tra Leak Test..." value="${escapeHTML(existing?.summary || prefill.summary || '')}" />
      </div>
      <div class="form-group full">
        <label>Chi tiết kiểm tra &amp; thao tác đã thực hiện</label>
        <textarea class="textarea" name="details" style="min-height:110px;" placeholder="Ghi rõ thông số đo được, kết quả test sau sửa chữa...">${escapeHTML(existing?.details || prefill.details || '')}</textarea>
      </div>
      <div class="form-group">
        <label>Linh kiện / Vật tư sử dụng</label>
        <input class="input" name="partsUsed" placeholder="VD: Pump Seal Kit (P/N ...)" value="${escapeHTML(existing?.partsUsed || '')}" />
      </div>
      <div class="form-group">
        <label>Thời lượng xử lý (giờ)</label>
        <input type="number" step="0.5" min="0" class="input" name="durationHours" value="${existing?.durationHours ?? 1}" />
      </div>
      <div class="form-group full">
        <label>Biên bản dịch vụ PDF có chữ ký KH (tối đa 3 file PDF, ≤ 10 MB/file)</label>
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
          <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
            ${icon('upload', 14)} Đính kèm tệp PDF
            <input type="file" accept="application/pdf,.pdf" multiple id="log-pdf-input" class="hidden" />
          </label>
          <span class="form-hint" style="margin:0;">🔒 Mã hóa AES-256-GCM tự động khi đồng bộ sang iPhone / iPad / Edge</span>
        </div>
        <div id="log-pdf-list" style="display:flex; flex-direction:column; gap:6px; margin-top:8px;"></div>
      </div>
      <div class="form-group full">
        <label>Ảnh chụp hiện trường (Màn hình lỗi / Tem S/N / Linh kiện — tối đa 3 ảnh)</label>
        <input type="file" accept="image/*" multiple id="log-img-input" class="input" />
        <div class="thumb-row" id="log-img-preview" style="margin-top:6px;"></div>
      </div>
      <div class="form-group full modal-footer" style="margin-top:4px;">
        <button type="button" class="btn btn-secondary" id="log-cancel">Hủy</button>
        <button type="submit" class="btn btn-primary">${icon('check', 16)} ${isEdit ? 'Cập nhật' : 'Lưu nhật ký'}</button>
      </div>
    </form>
  `;

  openModal({
    title: isEdit ? 'Chỉnh sửa Nhật ký ca xử lý' : 'Ghi nhận Nhật ký ca xử lý mới',
    size: 'lg',
    bodyHTML,
    onMount: (root, close) => {
      const prodSel = root.querySelector('#log-prod-sel');
      const modelWrap = root.querySelector('#log-model-wrap');
      const modelSel = root.querySelector('#log-model-sel');
      const syncModels = (keepInit = false) => {
        const models = getProductModels(prodSel.value).filter((m) => !m.isShared);
        if (models.length <= 1) {
          modelWrap.classList.add('hidden');
          modelSel.innerHTML = '<option value="">—</option>';
          return;
        }
        modelWrap.classList.remove('hidden');
        const curVal = keepInit ? initModel : '';
        modelSel.innerHTML = `<option value="">Chung / Chưa chọn Model</option>` +
          models.map((m) => `<option value="${m.id}" ${curVal === m.id ? 'selected' : ''}>${escapeHTML(m.name)}</option>`).join('');
      };
      syncModels(true);
      prodSel.addEventListener('change', () => syncModels(false));

      // Chọn nhanh từ Installed Base -> tự điền Bệnh viện, Thiết bị, Model, S/N
      root.querySelector('#log-ib-picker')?.addEventListener('change', (e) => {
        const picked = ibMachines.find((x) => x.id === e.target.value);
        if (!picked) return;
        const custInp = root.querySelector('input[name="customer"]');
        const snInp = root.querySelector('input[name="serialNumber"]');
        const sumInp = root.querySelector('input[name="summary"]');
        if (custInp) custInp.value = picked.customer || '';
        if (snInp) snInp.value = picked.serialNumber || '';
        if (picked.productId && PRODUCT_MAP[picked.productId]) {
          prodSel.value = picked.productId;
          syncModels(false);
          if (picked.modelId) modelSel.value = picked.modelId;
        } else if (sumInp && !sumInp.value.trim()) {
          sumInp.value = `[${picked.moduleName}] `;
        }
      });

      const pdfListEl = root.querySelector('#log-pdf-list');
      const renderPdfList = () => {
        if (!pdfListEl) return;
        if (currentPdfs.length === 0) {
          pdfListEl.innerHTML = '';
          return;
        }
        pdfListEl.innerHTML = currentPdfs
          .map(
            (p, idx) => `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:7px 10px; border-radius:8px; background:var(--bg-surface-2); border:1px solid var(--border-strong); font-size:12.5px;">
              <div style="display:flex; align-items:center; gap:7px; min-width:0;">
                ${icon('fileText', 15)}
                <strong style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHTML(p.name)}</strong>
                <span style="color:var(--text-muted); flex-shrink:0;">${p.size ? `(${formatFileSize(p.size)})` : ''}</span>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-rm-log-pdf="${idx}" style="color:var(--danger); padding:2px 7px;">× Gỡ</button>
            </div>
          `
          )
          .join('');
        pdfListEl.querySelectorAll('[data-rm-log-pdf]').forEach((b) => {
          b.addEventListener('click', () => {
            const idx = Number(b.dataset.rmLogPdf);
            const [removed] = currentPdfs.splice(idx, 1);
            if (removed?.id) {
              pendingPdfBlobs.delete(removed.id);
              removedPdfIds.push(removed.id);
            }
            renderPdfList();
          });
        });
      };
      renderPdfList();

      root.querySelector('#log-pdf-input')?.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        for (const f of files) {
          if (currentPdfs.length >= 3) {
            showToast('Chỉ đính kèm tối đa 3 tệp PDF cho mỗi Service Log.', 'info');
            break;
          }
          if (!f.name.toLowerCase().endsWith('.pdf') && f.type !== 'application/pdf') {
            showToast(`"${f.name}" không phải tệp PDF.`, 'error');
            continue;
          }
          if (f.size > 10 * 1024 * 1024) {
            showToast(`"${f.name}" lớn hơn 10 MB — hãy nén nhẹ PDF trước khi đính kèm để đồng bộ nhanh.`, 'error', 4500);
            continue;
          }
          const attId = generateId('logpdf');
          const buf = await f.arrayBuffer();
          const blob = new Blob([buf], { type: 'application/pdf' });
          pendingPdfBlobs.set(attId, blob);
          currentPdfs.push({
            id: attId,
            name: f.name,
            size: blob.size
          });
        }
        e.target.value = '';
        renderPdfList();
      });

      const previewEl = root.querySelector('#log-img-preview');
      const renderThumbs = () => {
        previewEl.innerHTML = currentImages
          .map(
            (src, idx) => `
            <div style="position:relative;">
              <img src="${src}" class="thumb-img" />
              <button type="button" data-rm-log-img="${idx}" style="position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:50%;border:none;background:#DC2626;color:#fff;cursor:pointer;font-size:11px;">×</button>
            </div>
          `
          )
          .join('');
        previewEl.querySelectorAll('[data-rm-log-img]').forEach((b) => {
          b.addEventListener('click', () => {
            currentImages.splice(Number(b.dataset.rmLogImg), 1);
            renderThumbs();
          });
        });
      };
      renderThumbs();

      root.querySelector('#log-img-input')?.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        for (const f of files) {
          if (currentImages.length >= 3) {
            showToast('Chỉ giữ tối đa 3 ảnh/ca để đồng bộ nhanh lên GitHub Pages.', 'info');
            break;
          }
          try {
            const url = await compressLogImage(f, 900);
            currentImages.push(url);
          } catch {
            showToast(`Không thể đọc ảnh ${f.name}`, 'error');
          }
        }
        renderThumbs();
      });

      root.querySelector('#log-cancel').addEventListener('click', close);
      root.querySelector('#log-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const rec = {
          id: existing?.id || generateId('log'),
          date: String(fd.get('date')),
          productId: String(fd.get('productId')),
          modelId: String(fd.get('modelId') || '').trim() || undefined,
          customer: String(fd.get('customer') || '').trim(),
          serialNumber: String(fd.get('serialNumber') || '').trim(),
          jobType: String(fd.get('jobType')),
          status: String(fd.get('status')),
          summary: String(fd.get('summary') || '').trim(),
          details: String(fd.get('details') || '').trim(),
          partsUsed: String(fd.get('partsUsed') || '').trim(),
          durationHours: Number(fd.get('durationHours')) || 0,
          images: currentImages,
          pdfAttachments: currentPdfs,
          createdAt: existing?.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        for (const [attId, blob] of pendingPdfBlobs.entries()) {
          await putItem(STORES.PDF_BLOBS, { id: attId, blob });
        }
        for (const rmId of removedPdfIds) {
          await deleteItem(STORES.PDF_BLOBS, rmId);
        }
        await putItem(STORES.SERVICE_LOGS, rec);
        unrecordDeletedLogId(rec.id);
        await app.reloadState();
        close();
        const queued = scheduleAutoSync(app, {
          reason: `${isEdit ? 'Update' : 'Add'} Service Log: ${rec.customer} (${rec.date})`,
          onDone: (res) => {
            if (res?.ok && !res.skippedNoChange) {
              showToast(`Đã tự động đồng bộ ${res.count} Service Logs lên GitHub Pages, mọi thiết bị & Gemini (${res.sha})!`, 'success', 4500);
              if (app.currentView === 'logs') onSaved();
            }
          },
          onError: (err) => {
            showToast(`Đã lưu trên máy, nhưng chưa đẩy được lên GitHub: ${err.message}`, 'error', 6000);
            if (app.currentView === 'logs') onSaved();
          }
        });
        showToast(
          queued
            ? 'Đã lưu Service Log! Đang tự động đồng bộ lên GitHub Pages, mọi thiết bị & Gemini...'
            : 'Đã lưu cục bộ trên máy này (chưa bật Auto-Sync — vào Cài đặt & Cloud dán Mã ghép nối 1 lần để tự đồng bộ mọi thiết bị).',
          queued ? 'success' : 'info',
          queued ? 3500 : 5500
        );
        onSaved();
      });
    }
  });
}
