// Cài đặt Hệ thống: Kết nối Cloud Supabase, Cấu hình AI API Key, Sao lưu / Khôi phục JSON & Bộ nhớ

import { icon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import {
  setSetting,
  exportAllDataJSON,
  importAllDataJSON,
  getStorageEstimate,
  wipeAllUserData,
  loadSampleClsiEucastData
} from '../services/db.js';
import {
  testCloudConnection,
  signInCloud,
  signOutCloud,
  getCloudUser,
  syncWithSupabase
} from '../services/cloud-service.js';
import { escapeHTML, formatFileSize } from '../services/pdf-service.js';

export async function renderSettings(container, app) {
  const aiConfig = app.state.aiConfig || { provider: 'gemini', model: 'gemini-2.5-flash', apiKey: '', baseUrl: '' };
  const sbConfig = app.state.supabaseConfig || { url: '', anonKey: '' };
  const est = await getStorageEstimate();
  const cloudUser = sbConfig.url && sbConfig.anonKey ? await getCloudUser(sbConfig) : null;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Cài đặt Cloud, AI & Quản lý Dữ liệu</h1>
        <p>Đồng bộ dữ liệu & Manual PDF lên Supabase để mở trên điện thoại/iPad khi đi hiện trường, và cấu hình Trợ lý AI.</p>
      </div>
    </div>

    <div class="grid-2" style="align-items:start;">
      <!-- CLOUD SUPABASE -->
      <div class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <h3 style="margin:0; font-size:16px; display:flex; align-items:center; gap:8px;">${icon('cloud', 18)} Đồng bộ Cloud (Supabase)</h3>
          <span class="badge ${cloudUser ? 'badge-success' : sbConfig.url ? 'badge-info' : 'badge-neutral'}">
            ${cloudUser ? `Đã đăng nhập: ${escapeHTML(cloudUser.email)}` : sbConfig.url ? 'Đã lưu cấu hình' : 'Chế độ Cục bộ (Offline)'}
          </span>
        </div>
        <p style="font-size:13px; color:var(--text-secondary); margin-top:0;">
          Kết nối dự án <strong>Supabase</strong> miễn phí (PostgreSQL + Storage) để lưu toàn bộ User/Service Manual PDF và dữ liệu trực tuyến, đồng bộ tự động giữa Laptop, iPad và Điện thoại.
        </p>

        <form id="sb-config-form" class="form-grid" style="margin-bottom:14px;">
          <div class="form-group full">
            <label>Supabase Project URL</label>
            <input class="input mono" name="url" placeholder="https://xxxxxxxxxxxx.supabase.co" value="${escapeHTML(sbConfig.url || '')}" />
          </div>
          <div class="form-group full">
            <label>Supabase Anon Public Key</label>
            <input type="password" class="input mono" name="anonKey" placeholder="eyJhbGciOiJIUzI1NiIs..." value="${escapeHTML(sbConfig.anonKey || '')}" />
          </div>
          <div class="form-group full" style="flex-direction:row; gap:8px; flex-wrap:wrap;">
            <button type="submit" class="btn btn-primary btn-sm">${icon('check', 15)} Lưu kết nối</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-test-sb">Kiểm tra kết nối</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-sync-sb">${icon('refresh', 15)} Đồng bộ ngay (Push & Pull)</button>
          </div>
        </form>

        <div id="sb-sync-status" style="font-size:12.5px; color:var(--brand-secondary); margin-bottom:12px;"></div>

        <div style="padding-top:12px; border-top:1px solid var(--border-subtle);">
          <div style="font-size:13px; font-weight:700; margin-bottom:8px;">Đăng nhập bảo mật tài liệu (Supabase Auth)</div>
          ${cloudUser ? `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
              <span style="font-size:13px;">Tài khoản: <strong>${escapeHTML(cloudUser.email)}</strong></span>
              <button class="btn btn-danger btn-sm" id="btn-sb-logout">Đăng xuất</button>
            </div>
          ` : `
            <form id="sb-auth-form" class="form-grid">
              <div class="form-group">
                <input type="email" class="input" name="email" placeholder="Email đăng nhập Supabase" required />
              </div>
              <div class="form-group">
                <input type="password" class="input" name="password" placeholder="Mật khẩu" required />
              </div>
              <div class="form-group full">
                <button type="submit" class="btn btn-secondary btn-sm">Đăng nhập bảo vệ Service Manual</button>
              </div>
            </form>
          `}
        </div>

        <details style="margin-top:14px; font-size:12.5px; color:var(--text-secondary);">
          <summary style="cursor:pointer; font-weight:700; color:var(--text-primary);">Hướng dẫn thiết lập Supabase trong 3 phút</summary>
          <ol style="padding-left:18px; margin:8px 0 0; line-height:1.7;">
            <li>Tạo dự án miễn phí tại <strong>supabase.com</strong>.</li>
            <li>Mở <strong>SQL Editor</strong> trong Supabase, dán toàn bộ nội dung file <code>supabase/schema.sql</code> trong thư mục dự án rồi bấm <strong>Run</strong>.</li>
            <li>Vào <strong>Authentication → Users → Add User</strong> để tạo 1 tài khoản email/mật khẩu cá nhân (giúp bảo mật Service Manual nội bộ).</li>
            <li>Vào <strong>Project Settings → API</strong>, copy <em>Project URL</em> và <em>anon public key</em> dán vào ô trên rồi bấm <strong>Đồng bộ ngay</strong>.</li>
          </ol>
        </details>
      </div>

      <!-- AI CONFIG + BACKUP -->
      <div style="display:flex; flex-direction:column; gap:16px;">
        <div class="card">
          <h3 style="margin:0 0 10px; font-size:16px; display:flex; align-items:center; gap:8px;">${icon('sparkles', 18)} Cấu hình Trợ lý AI (Manual RAG)</h3>
          <p style="font-size:13px; color:var(--text-secondary); margin-top:0;">
            API Key chỉ được lưu cục bộ trên trình duyệt của bạn, không gửi qua máy chủ trung gian. Khuyên dùng <strong>Google Gemini API</strong> (miễn phí/chi phí thấp, xử lý tiếng Việt và tài liệu y sinh rất tốt).
          </p>
          <form id="ai-config-form" class="form-grid">
            <div class="form-group">
              <label>Nhà cung cấp AI</label>
              <select class="select" name="provider" id="ai-provider-sel">
                <option value="gemini" ${aiConfig.provider !== 'openai' ? 'selected' : ''}>Google Gemini API (Khuyên dùng)</option>
                <option value="openai" ${aiConfig.provider === 'openai' ? 'selected' : ''}>OpenAI / OpenAI-Compatible</option>
              </select>
            </div>
            <div class="form-group">
              <label>Tên Model</label>
              <input class="input mono" name="model" id="ai-model-inp" value="${escapeHTML(aiConfig.model || 'gemini-2.5-flash')}" />
            </div>
            <div class="form-group full" id="ai-baseurl-wrap" style="${aiConfig.provider === 'openai' ? '' : 'display:none;'}">
              <label>API Base URL (OpenAI / DeepSeek / OpenRouter)</label>
              <input class="input mono" name="baseUrl" placeholder="https://api.openai.com/v1" value="${escapeHTML(aiConfig.baseUrl || '')}" />
            </div>
            <div class="form-group full">
              <label>API Key</label>
              <input type="password" class="input mono" name="apiKey" placeholder="AIzaSy... hoặc sk-..." value="${escapeHTML(aiConfig.apiKey || '')}" />
            </div>
            <div class="form-group full">
              <button type="submit" class="btn btn-primary btn-sm">${icon('check', 15)} Lưu cấu hình AI</button>
            </div>
          </form>
        </div>

        <div class="card">
          <h3 style="margin:0 0 10px; font-size:16px; display:flex; align-items:center; gap:8px;">${icon('cpu', 18)} Sao lưu dữ liệu & Bộ nhớ cục bộ</h3>
          <div style="font-size:13px; color:var(--text-secondary); margin-bottom:12px;">
            Bộ nhớ trình duyệt đang dùng: <strong>${formatFileSize(est.usage)}</strong>
            ${est.quota ? ` / ${formatFileSize(est.quota)}` : ''}
            <br/>
            Tổng cộng: <strong>${app.state.troubleshooting.length}</strong> lỗi • <strong>${(app.state.safetyNotices || []).length}</strong> FSCA/CSN • <strong>${app.state.manuals.length}</strong> PDF (${app.state.pdfPages.length} trang) • <strong>${app.state.serviceLogs.length}</strong> Service Log • <strong>${app.state.breakpoints.length}</strong> Breakpoints.
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button class="btn btn-secondary btn-sm" id="btn-export-json">${icon('download', 15)} Xuất bản sao lưu (.json)</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              ${icon('upload', 15)} Khôi phục từ JSON
              <input type="file" accept=".json" id="inp-import-json" class="hidden" />
            </label>
            <button class="btn btn-secondary btn-sm" id="btn-load-sample-clsi">${icon('microscope', 15)} Nạp bảng CLSI/EUCAST mẫu</button>
            <button class="btn btn-danger btn-sm" id="btn-wipe-all-data">${icon('trash', 15)} Xóa sạch toàn bộ dữ liệu</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // AI provider switch
  const provSel = container.querySelector('#ai-provider-sel');
  const modelInp = container.querySelector('#ai-model-inp');
  const baseUrlWrap = container.querySelector('#ai-baseurl-wrap');
  provSel.addEventListener('change', () => {
    if (provSel.value === 'openai') {
      baseUrlWrap.style.display = '';
      if (modelInp.value.startsWith('gemini')) modelInp.value = 'gpt-4o-mini';
    } else {
      baseUrlWrap.style.display = 'none';
      if (!modelInp.value.startsWith('gemini')) modelInp.value = 'gemini-2.5-flash';
    }
  });

  // Save AI config
  container.querySelector('#ai-config-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextAi = {
      provider: String(fd.get('provider')),
      model: String(fd.get('model') || 'gemini-2.5-flash').trim(),
      baseUrl: String(fd.get('baseUrl') || '').trim(),
      apiKey: String(fd.get('apiKey') || '').trim()
    };
    await setSetting('ai_config', nextAi);
    await app.reloadState();
    showToast('Đã lưu cấu hình Trợ lý AI!', 'success');
  });

  // Save Supabase config
  container.querySelector('#sb-config-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextSb = {
      url: String(fd.get('url') || '').trim(),
      anonKey: String(fd.get('anonKey') || '').trim()
    };
    await setSetting('supabase_config', nextSb);
    await app.reloadState();
    app.updateCloudPill();
    showToast('Đã lưu cấu hình Supabase Cloud!', 'success');
    renderSettings(container, app);
  });

  // Test Supabase
  container.querySelector('#btn-test-sb').addEventListener('click', async () => {
    const fd = new FormData(container.querySelector('#sb-config-form'));
    const cfg = { url: String(fd.get('url') || '').trim(), anonKey: String(fd.get('anonKey') || '').trim() };
    try {
      await testCloudConnection(cfg);
      showToast('Kết nối Supabase thành công!', 'success');
    } catch (err) {
      showToast(err.message, 'error', 5500);
    }
  });

  // Sync Supabase
  container.querySelector('#btn-sync-sb').addEventListener('click', async () => {
    const statusEl = container.querySelector('#sb-sync-status');
    const fd = new FormData(container.querySelector('#sb-config-form'));
    const cfg = { url: String(fd.get('url') || '').trim(), anonKey: String(fd.get('anonKey') || '').trim() };
    try {
      const stats = await syncWithSupabase(cfg, (msg) => {
        statusEl.textContent = msg;
      });
      await app.reloadState();
      showToast(
        `Đồng bộ thành công! Đẩy ${stats.pushed} mục, tải ${stats.pulled} mục, PDF tải lên: ${stats.pdfUploaded}, tải về: ${stats.pdfDownloaded}.`,
        'success',
        5000
      );
    } catch (err) {
      statusEl.textContent = `Lỗi đồng bộ: ${err.message}`;
      showToast(err.message, 'error', 5500);
    }
  });

  // Auth login / logout
  const authForm = container.querySelector('#sb-auth-form');
  if (authForm) {
    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await signInCloud(app.state.supabaseConfig, String(fd.get('email')), String(fd.get('password')));
        showToast('Đăng nhập Supabase thành công!', 'success');
        renderSettings(container, app);
      } catch (err) {
        showToast(`Đăng nhập thất bại: ${err.message}`, 'error');
      }
    });
  }

  const logoutBtn = container.querySelector('#btn-sb-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await signOutCloud(app.state.supabaseConfig);
      showToast('Đã đăng xuất khỏi Supabase.', 'info');
      renderSettings(container, app);
    });
  }

  // Export JSON backup
  container.querySelector('#btn-export-json').addEventListener('click', async () => {
    const payload = await exportAllDataJSON();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bMX_Hub_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Đã xuất file sao lưu JSON!', 'success');
  });

  // Import JSON backup
  container.querySelector('#inp-import-json').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      const count = await importAllDataJSON(json);
      await app.reloadState();
      showToast(
        `Khôi phục xong: ${count.troubleshooting} lỗi, ${count.serviceLogs} nhật ký, ${count.breakpoints} Breakpoints!`,
        'success'
      );
      renderSettings(container, app);
    } catch (err) {
      showToast(`Lỗi khôi phục JSON: ${err.message}`, 'error');
    }
  });

  // Load sample CLSI/EUCAST optionally
  container.querySelector('#btn-load-sample-clsi').addEventListener('click', async () => {
    await loadSampleClsiEucastData();
    await app.reloadState();
    showToast('Đã nạp lại bộ bảng CLSI / EUCAST & Intrinsic Resistance tham khảo!', 'success');
    renderSettings(container, app);
  });

  // Wipe all user data cleanly
  container.querySelector('#btn-wipe-all-data').addEventListener('click', async () => {
    if (!confirm('Xóa sạch toàn bộ Troubleshooting, FSCA/CSN, Manual PDF, Service Log, Breakpoints và lịch sử AI? (Vẫn giữ cài đặt API Key & Supabase)')) {
      return;
    }
    await wipeAllUserData(true);
    await app.reloadState();
    showToast('Đã xóa sạch toàn bộ dữ liệu! Hệ thống đã sẵn sàng nạp tài liệu mới.', 'success');
    renderSettings(container, app);
  });
}
