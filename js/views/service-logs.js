// Nhật ký ca xử lý / Service Log theo khách hàng, số Serial & thiết bị

import { PRODUCTS, PRODUCT_MAP, getProductModels, getModelMeta } from '../data/products.js';
import { icon } from '../components/icons.js';
import { openModal, showToast } from '../components/toast.js';
import { STORES, putItem, deleteItem, generateId } from '../services/db.js';
import { exportServiceLogsToXLSX } from '../services/excel-service.js';
import { escapeHTML, normalizeText } from '../services/pdf-service.js';
import {
  getGitHubSyncConfig,
  isGitHubSyncConfigured,
  pushServiceLogsToGitHub,
  pullRemoteServiceLogs,
  scheduleAutoSync,
  recordDeletedLogId,
  unrecordDeletedLogId
} from '../services/github-sync-service.js';
import {
  buildUnifiedGeminiMarkdown,
  triggerTextDownload
} from '../services/gemini-export-service.js';

const JOB_TYPES = [
  'Troubleshooting',
  'PM - Bảo dưỡng',
  'QCV / Calibration',
  'Installation / Lắp đặt',
  'Application Support / Đào tạo',
  'Software / LIS Update'
];

export function renderServiceLogs(container, app) {
  let query = '';
  let prodFilter = 'all';
  let modelFilter = 'all';
  let statusFilter = 'all';

  const draw = () => {
    const logs = app.state.serviceLogs || [];
    const ghCfg = getGitHubSyncConfig();
    const ghReady = isGitHubSyncConfigured();
    const normQ = normalizeText(query.trim());
    const prodModels = prodFilter !== 'all' ? getProductModels(prodFilter).filter((m) => !m.isShared) : [];
    if (modelFilter !== 'all' && !prodModels.some((m) => m.id === modelFilter)) {
      modelFilter = 'all';
    }

    const byProdLogs = logs.filter((l) => prodFilter === 'all' || l.productId === prodFilter);

    const filtered = byProdLogs
      .filter((l) => {
        if (modelFilter !== 'all' && l.modelId !== modelFilter) return false;
        if (statusFilter !== 'all' && l.status !== statusFilter) return false;
        if (!normQ) return true;
        const modName = getModelMeta(l.productId, l.modelId)?.name || '';
        return normalizeText(`${l.customer} ${modName} ${l.serialNumber} ${l.summary} ${l.details} ${l.partsUsed} ${l.jobType}`).includes(normQ);
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || ''));

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Nhật ký ca xử lý (Service Logs)</h1>
          <p>Lưu lịch sử hỗ trợ kỹ thuật, bảo dưỡng PM, linh kiện thay thế theo từng bệnh viện và số Serial máy.</p>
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
              : '• Sẵn sàng đẩy toàn bộ Service Logs lên GitHub Pages & URL Gemini'}
            ${ghCfg.pendingSync ? `<span class="badge badge-warning" style="margin-left:6px;">Đang chờ đồng bộ</span>` : ''}
            ${ghCfg.lastError ? `<div style="color:var(--danger); font-size:12px; margin-top:2px;">Lỗi gần nhất: ${escapeHTML(ghCfg.lastError)}</div>` : ''}
          ` : `
            <strong style="color:var(--text-primary);">${icon('cloud', 14)} Chưa bật Tự động đồng bộ GitHub Pages &amp; Gemini trên trình duyệt này</strong><br/>
            <span>Dán GitHub Token 1 lần duy nhất trong <strong>Cài đặt &amp; Cloud</strong> để mỗi khi bạn nhập/sửa ca mới sẽ tự động sao lưu lên GitHub Pages và cập nhật file cho Gemini.</span>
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

      <div class="filter-bar">
        <div class="search-box">
          ${icon('search', 16)}
          <input type="text" class="input" id="log-search" placeholder="Tìm theo tên bệnh viện, số Serial, mô tả lỗi, linh kiện..." value="${escapeHTML(query)}" />
        </div>
        <select class="select" id="log-prod-filter" style="width:185px;">
          <option value="all">Tất cả 7 thiết bị</option>
          ${PRODUCTS.map((p) => `<option value="${p.id}" ${prodFilter === p.id ? 'selected' : ''}>${escapeHTML(p.shortName)}</option>`).join('')}
        </select>
        <select class="select" id="log-status-filter" style="width:170px;">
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

    container.querySelector('#btn-new-log').addEventListener('click', () => openLogModal(app, null, draw));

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
          showToast(`Đã đồng bộ ${res.count} Service Logs lên GitHub Pages & file Gemini (${res.sha})!`, 'success', 4500);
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

    container.querySelectorAll('.btn-copy-log').forEach((btn) => {
      btn.addEventListener('click', () => {
        const l = app.state.serviceLogs.find((x) => x.id === btn.dataset.id);
        if (!l) return;
        const prod = PRODUCT_MAP[l.productId]?.name || l.productId;
        const modName = getModelMeta(l.productId, l.modelId)?.name || '';
        const txt = `BÁO CÁO XỬ LÝ KỸ THUẬT\nNgày: ${l.date}\nKhách hàng: ${l.customer}\nThiết bị: ${prod}${modName ? ` (${modName})` : ''} | S/N: ${l.serialNumber || 'N/A'}\nLoại việc: ${l.jobType}\nSự cố: ${l.summary}\nChi tiết thao tác: ${l.details}\nLinh kiện: ${l.partsUsed || 'Không'}\nThời lượng: ${l.durationHours || 0} giờ`;
        navigator.clipboard?.writeText(txt);
        showToast('Đã sao chép mẫu báo cáo Service Report!', 'success');
      });
    });

    container.querySelectorAll('.btn-edit-log').forEach((btn) => {
      btn.addEventListener('click', () => {
        const l = app.state.serviceLogs.find((x) => x.id === btn.dataset.id);
        if (l) openLogModal(app, l, draw);
      });
    });

    container.querySelectorAll('.btn-del-log').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Xóa nhật ký ca xử lý này?')) return;
        const delId = btn.dataset.id;
        await deleteItem(STORES.SERVICE_LOGS, delId);
        recordDeletedLogId(delId);
        await app.reloadState();
        showToast('Đã xóa nhật ký.', 'info');
        draw();
        scheduleAutoSync(app, {
          reason: `Delete Service Log ${delId}`,
          onDone: (res) => {
            if (res?.ok) {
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
  };

  draw();
}

function renderLogCard(log) {
  const prod = PRODUCT_MAP[log.productId] || { shortName: log.productId, accent: '#0B3D91', bgTint: 'var(--brand-soft)' };
  const mod = getModelMeta(log.productId, log.modelId);
  const statusMap = {
    resolved: '<span class="badge badge-success">Đã hoàn thành</span>',
    waiting_parts: '<span class="badge badge-warning">Chờ linh kiện</span>',
    in_progress: '<span class="badge badge-info">Đang xử lý</span>'
  };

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
        <div style="display:flex; gap:6px;">
          <button class="btn-icon btn-copy-log" data-id="${log.id}" title="Sao chép báo cáo">${icon('copy', 15)}</button>
          <button class="btn-icon btn-edit-log" data-id="${log.id}" title="Sửa">${icon('edit', 15)}</button>
          <button class="btn-icon btn-del-log" data-id="${log.id}" title="Xóa">${icon('trash', 15)}</button>
        </div>
      </div>

      <div style="font-size:13.5px; color:var(--text-secondary); white-space:pre-line; margin-top:6px;">${escapeHTML(log.details || '—')}</div>

      <div class="ts-section" style="display:flex; flex-wrap:wrap; gap:16px; font-size:12.5px; color:var(--text-muted);">
        <span>Linh kiện: <strong style="color:var(--text-primary);">${escapeHTML(log.partsUsed || 'Không sử dụng')}</strong></span>
        <span>Thời lượng: <strong style="color:var(--text-primary);">${log.durationHours || 0} giờ</strong></span>
      </div>
    </article>
  `;
}

function openLogModal(app, existing, onSaved) {
  const isEdit = Boolean(existing);
  const today = new Date().toISOString().slice(0, 10);

  const bodyHTML = `
    <form id="log-form" class="form-grid">
      <div class="form-group">
        <label>Ngày xử lý *</label>
        <input type="date" class="input" name="date" required value="${escapeHTML(existing?.date || today)}" />
      </div>
      <div class="form-group">
        <label>Thiết bị bioMérieux *</label>
        <select class="select" name="productId" id="log-prod-sel">
          ${PRODUCTS.map((p) => `<option value="${p.id}" ${existing?.productId === p.id ? 'selected' : ''}>${escapeHTML(p.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group" id="log-model-wrap">
        <label>Model cụ thể (nếu có)</label>
        <select class="select" name="modelId" id="log-model-sel"></select>
      </div>
      <div class="form-group">
        <label>Bệnh viện / Phòng xét nghiệm *</label>
        <input class="input" name="customer" required placeholder="VD: BV Bạch Mai - Khoa Vi sinh" value="${escapeHTML(existing?.customer || '')}" />
      </div>
      <div class="form-group">
        <label>Số Serial thiết bị (S/N)</label>
        <input class="input mono" name="serialNumber" placeholder="VD: VK2C-10482" value="${escapeHTML(existing?.serialNumber || '')}" />
      </div>
      <div class="form-group">
        <label>Loại công việc</label>
        <select class="select" name="jobType">
          ${JOB_TYPES.map((jt) => `<option value="${jt}" ${existing?.jobType === jt ? 'selected' : ''}>${jt}</option>`).join('')}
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
        <input class="input" name="summary" required placeholder="VD: Thay gioăng cửa Vacuum và kiểm tra Leak Test..." value="${escapeHTML(existing?.summary || '')}" />
      </div>
      <div class="form-group full">
        <label>Chi tiết kiểm tra & thao tác đã thực hiện</label>
        <textarea class="textarea" name="details" style="min-height:110px;" placeholder="Ghi rõ thông số đo được, kết quả test sau sửa chữa...">${escapeHTML(existing?.details || '')}</textarea>
      </div>
      <div class="form-group">
        <label>Linh kiện / Vật tư sử dụng</label>
        <input class="input" name="partsUsed" placeholder="VD: Pump Seal Kit (P/N ...)" value="${escapeHTML(existing?.partsUsed || '')}" />
      </div>
      <div class="form-group">
        <label>Thời lượng xử lý (giờ)</label>
        <input type="number" step="0.5" min="0" class="input" name="durationHours" value="${existing?.durationHours ?? 1}" />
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
      const syncModels = (keepExisting = false) => {
        const models = getProductModels(prodSel.value).filter((m) => !m.isShared);
        if (models.length <= 1) {
          modelWrap.classList.add('hidden');
          modelSel.innerHTML = '<option value="">—</option>';
          return;
        }
        modelWrap.classList.remove('hidden');
        const curVal = keepExisting ? (existing?.modelId || '') : '';
        modelSel.innerHTML = `<option value="">Chung / Chưa chọn Model</option>` +
          models.map((m) => `<option value="${m.id}" ${curVal === m.id ? 'selected' : ''}>${escapeHTML(m.name)}</option>`).join('');
      };
      syncModels(true);
      prodSel.addEventListener('change', () => syncModels(false));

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
          images: existing?.images || [],
          createdAt: existing?.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        await putItem(STORES.SERVICE_LOGS, rec);
        unrecordDeletedLogId(rec.id);
        await app.reloadState();
        close();
        const queued = scheduleAutoSync(app, {
          reason: `${isEdit ? 'Update' : 'Add'} Service Log: ${rec.customer} (${rec.date})`,
          onDone: (res) => {
            if (res?.ok) {
              showToast(`Đã tự động đồng bộ ${res.count} Service Logs lên GitHub Pages & URL Gemini (${res.sha})!`, 'success', 4500);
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
