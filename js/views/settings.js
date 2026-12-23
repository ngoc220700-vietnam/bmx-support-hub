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
import {
  OWNER_EMAIL,
  getAuthConfig,
  saveAuthConfig,
  changePassword,
  normalizeEmail
} from '../services/auth-service.js';
import {
  GEMINI_GEM_INSTRUCTIONS,
  buildGeminiKnowledgeFiles,
  buildUnifiedGeminiMarkdown,
  triggerTextDownload
} from '../services/gemini-export-service.js';
import {
  getGitHubSyncConfig,
  saveGitHubSyncConfig,
  isGitHubSyncConfigured,
  testGitHubConnection,
  pushServiceLogsToGitHub,
  pullRemoteServiceLogs,
  syncBidirectionalNow,
  exportSyncPairingCode,
  buildSyncMagicUrl,
  importSyncPairingCode,
  LIVE_GEMINI_LOGS_MD_URL,
  LIVE_GEMINI_FULL_MD_URL
} from '../services/github-sync-service.js';
import {
  DEFAULT_GCS_PWGEN_URL,
  getGcsPwGenUrl,
  saveGcsPwGenUrl
} from '../services/gcs-links.js';

export async function renderSettings(container, app) {
  const aiConfig = app.state.aiConfig || { provider: 'gemini', model: 'gemini-2.5-flash', apiKey: '', baseUrl: '' };
  const sbConfig = app.state.supabaseConfig || { url: '', anonKey: '' };
  const ghCfg = getGitHubSyncConfig();
  const ghReady = isGitHubSyncConfigured();
  const authCfg = getAuthConfig();
  const session = app.state.authSession;
  const est = await getStorageEstimate();
  const cloudUser = sbConfig.url && sbConfig.anonKey ? await getCloudUser(sbConfig) : null;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Cài đặt Tài khoản, Bảo mật, Cloud &amp; Dữ liệu</h1>
        <p>Quản lý quyền truy cập riêng cho tài khoản Google (<code>${escapeHTML(OWNER_EMAIL)}</code>), đồng bộ Supabase và cấu hình Trợ lý AI.</p>
      </div>
    </div>

    <!-- BẢO MẬT TÀI KHOẢN & GOOGLE SIGN-IN -->
    <div class="card" style="margin-bottom:18px; border-left:4px solid var(--brand-primary);">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:14px;">
        <div>
          <h3 style="margin:0; font-size:16px; display:flex; align-items:center; gap:8px;">${icon('shield', 18)} Bảo mật Tài khoản &amp; Đăng nhập Google</h3>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-top:3px;">
            Đang đăng nhập: <strong>${escapeHTML(session?.name || OWNER_EMAIL)}</strong> (<code>${escapeHTML(session?.email || OWNER_EMAIL)}</code>)
            • Phương thức: <span class="badge badge-info">${session?.provider === 'google' ? 'Google OAuth' : 'Email & Mật khẩu'}</span>
          </div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" id="btn-app-logout">Đăng xuất ngay</button>
      </div>

      <div class="grid-2" style="gap:16px; align-items:start;">
        <!-- Đổi mật khẩu -->
        <div style="padding:13px; border-radius:10px; background:var(--bg-surface-2); border:1px solid var(--border-subtle);">
          <div style="font-size:13.5px; font-weight:700; margin-bottom:8px;">Đổi mật khẩu tài khoản (${escapeHTML(session?.email || OWNER_EMAIL)})</div>
          <form id="app-change-pw-form" class="form-grid">
            <div class="form-group full">
              <label>Mật khẩu hiện tại</label>
              <input type="password" class="input" name="currentPassword" required autocomplete="current-password" placeholder="Nhập mật khẩu hiện tại..." />
            </div>
            <div class="form-group">
              <label>Mật khẩu mới (≥ 8 ký tự)</label>
              <input type="password" class="input" name="newPassword" required minlength="8" autocomplete="new-password" placeholder="Mật khẩu mới..." />
            </div>
            <div class="form-group">
              <label>Xác nhận mật khẩu mới</label>
              <input type="password" class="input" name="confirmNewPassword" required minlength="8" autocomplete="new-password" placeholder="Nhập lại mật khẩu mới..." />
            </div>
            <div class="form-group full">
              <button type="submit" class="btn btn-primary btn-sm">${icon('check', 15)} Cập nhật mật khẩu</button>
            </div>
          </form>
        </div>

        <!-- Cấu hình Google OAuth & Allowlist -->
        <div style="padding:13px; border-radius:10px; background:var(--bg-surface-2); border:1px solid var(--border-subtle);">
          <div style="font-size:13.5px; font-weight:700; margin-bottom:6px;">Cấu hình Đăng nhập Google OAuth &amp; Danh sách Email được phép</div>
          <form id="app-google-cfg-form" class="form-grid" style="margin-bottom:12px;">
            <div class="form-group full">
              <label>Google OAuth 2.0 Client ID (Web Application)</label>
              <input type="text" class="input mono" name="googleClientId" placeholder="123456789-xxxx.apps.googleusercontent.com" value="${escapeHTML(authCfg.googleClientId || '')}" />
              <div class="form-hint">Authorized JS Origin: <code class="mono">${escapeHTML(window.location.origin)}</code></div>
            </div>
            <div class="form-group full">
              <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:500;">
                <input type="checkbox" name="requireGoogleOnly" ${authCfg.requireGoogleOnly ? 'checked' : ''} />
                <span>Chỉ cho phép đăng nhập bằng nút Google (khóa mật khẩu khi đã có Client ID)</span>
              </label>
            </div>
            <div class="form-group full">
              <button type="submit" class="btn btn-secondary btn-sm">${icon('check', 15)} Lưu cấu hình Google OAuth</button>
            </div>
          </form>

          <div style="padding-top:10px; border-top:1px solid var(--border-subtle);">
            <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">Email được phép đăng nhập / đăng ký (Allowlist):</div>
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
              ${authCfg.allowedEmails.map((em) => `
                <span class="badge ${em === OWNER_EMAIL ? 'badge-success' : 'badge-neutral'}" style="gap:6px;">
                  ${escapeHTML(em)} ${em === OWNER_EMAIL ? '(Chủ sở hữu)' : `<button type="button" class="btn-rm-allow-email" data-email="${escapeHTML(em)}" style="border:none; background:none; cursor:pointer; color:var(--danger); font-weight:700; padding:0;">×</button>`}
                </span>
              `).join('')}
            </div>
            <div style="display:flex; gap:6px;">
              <input type="email" class="input" id="inp-add-allow-email" placeholder="Thêm email khác nếu muốn chia sẻ (tùy chọn)..." style="font-size:12.5px;" />
              <button type="button" class="btn btn-secondary btn-sm" id="btn-add-allow-email">Thêm</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- TỰ ĐỘNG ĐỒNG BỘ GITHUB PAGES & GEMINI KNOWLEDGE (2 CHIỀU) -->
    <div class="card" id="settings-github-sync-card" style="margin-bottom:18px; border-left:4px solid #059669; background:linear-gradient(135deg, rgba(5,150,105,0.05), rgba(2,132,199,0.03));">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
        <div>
          <h3 style="margin:0; font-size:16px; display:flex; align-items:center; gap:8px; color:#047857;">${icon('refresh', 18)} Tự động đồng bộ GitHub Pages &amp; Kho Tri Thức Gemini</h3>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-top:3px;">
            Mỗi khi bạn Thêm / Sửa / Xóa <strong>Service Logs</strong>, cập nhật <strong>theo dõi khách hàng FSCA/CSN</strong> hoặc tự <strong>thêm/sửa Mã lỗi</strong> trên bất kỳ thiết bị nào (Laptop, iPhone, iPad), hệ thống tự động đẩy <strong>1 commit duy nhất</strong> cập nhật <code>data/service-logs.json</code>, <code>data/user-overrides.json</code> và tệp tri thức Gemini lên GitHub Pages, đồng thời tự kéo 2 chiều giữa mọi thiết bị.
          </div>
        </div>
        <span class="badge ${ghReady ? 'badge-success' : 'badge-warning'}">
          ${ghReady ? (ghCfg.autoSync ? 'Auto-Sync ĐANG BẬT' : 'Đã kết nối (Thủ công)') : 'Chưa dán Token trên máy này'}
        </span>
      </div>

      <form id="gh-sync-config-form" class="form-grid" style="margin-bottom:12px;">
        <div class="form-group">
          <label>GitHub Owner / Username</label>
          <input class="input mono" name="owner" value="${escapeHTML(ghCfg.owner)}" required />
        </div>
        <div class="form-group">
          <label>Repository &amp; Branch</label>
          <div style="display:grid; grid-template-columns:2fr 1fr; gap:8px;">
            <input class="input mono" name="repo" value="${escapeHTML(ghCfg.repo)}" required />
            <input class="input mono" name="branch" value="${escapeHTML(ghCfg.branch)}" required />
          </div>
        </div>
        <div class="form-group full">
          <label>GitHub Personal Access Token (PAT — chỉ lưu cục bộ trên trình duyệt này, KHÔNG đưa lên code)</label>
          <input type="password" class="input mono" name="token" autocomplete="off" placeholder="ghp_... hoặc github_pat_... (dán 1 lần duy nhất trên mỗi thiết bị)" value="${escapeHTML(ghCfg.token || '')}" />
          <div class="form-hint">Trên máy tính hiện tại, Token đã có sẵn trong file <code>C:\\Users\\DELL\\.bmx-hub-github.json</code> (mở bằng Notepad copy dán vào ô này 1 lần duy nhất).</div>
        </div>
        <div class="form-group full" style="gap:6px;">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:500;">
            <input type="checkbox" name="autoSync" ${ghCfg.autoSync ? 'checked' : ''} />
            <span>Tự động đẩy lên GitHub Pages &amp; cập nhật URL Gemini ngay sau mỗi lần Thêm / Sửa / Xóa Service Log</span>
          </label>
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:500;">
            <input type="checkbox" name="syncFullKnowledge" ${ghCfg.syncFullKnowledge ? 'checked' : ''} />
            <span>Đồng thời đẩy file tổng hợp đầy đủ <code>knowledge/bMX_Hub_Full_Knowledge.md</code> (~850 KB) mỗi lần đồng bộ</span>
          </label>
        </div>
        <div class="form-group full" style="flex-direction:row; gap:8px; flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary btn-sm">${icon('check', 15)} Lưu &amp; Kiểm tra kết nối</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-gh-push-now">${icon('upload', 15)} Đồng bộ ngay (${app.state.serviceLogs.length} Service Logs + Full Gemini .md)</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-gh-pull-settings">${icon('download', 15)} Kéo Service Logs từ GitHub về máy</button>
        </div>
      </form>

      <div id="gh-sync-status-line" style="font-size:12.5px; color:var(--text-secondary); padding:9px 11px; border-radius:8px; background:var(--bg-surface-2); border:1px solid var(--border-subtle); margin-bottom:12px;">
        <div>
          <strong>Trạng thái gần nhất:</strong>
          ${ghCfg.lastSyncedAt
            ? `Đồng bộ lúc <strong>${escapeHTML(new Date(ghCfg.lastSyncedAt).toLocaleString('vi-VN'))}</strong> — Commit <code class="mono">${escapeHTML(ghCfg.lastCommitSha || '')}</code>`
            : 'Chưa đồng bộ từ trình duyệt này.'}
          ${ghCfg.lastError ? ` <span style="color:var(--danger);">• Lỗi: ${escapeHTML(ghCfg.lastError)}</span>` : ''}
        </div>
        <div style="margin-top:6px; display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
          <span><strong>URL Tri thức live cho Gemini:</strong></span>
          <code class="mono" style="font-size:11.5px; word-break:break-all;">${escapeHTML(LIVE_GEMINI_LOGS_MD_URL)}</code>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-copy-gemini-live-url" style="padding:2px 8px; font-size:11.5px;">${icon('copy', 12)} Copy URL</button>
          <a href="${escapeHTML(LIVE_GEMINI_FULL_MD_URL)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm" style="padding:2px 8px; font-size:11.5px;">Mở Full .md</a>
        </div>
      </div>

      <!-- GHÉP NỐI NHANH 1 CHẠM GIỮA LAPTOP, IPHONE, IPAD, EDGE & ANTIGRAVITY -->
      <div style="padding:11px 13px; border-radius:9px; background:rgba(5,150,105,0.06); border:1px dashed rgba(5,150,105,0.4);">
        <div style="font-size:13px; font-weight:700; color:#047857; margin-bottom:6px;">Ghép nối nhanh 1 chạm cho iPhone, iPad, Edge, Chrome &amp; Antigravity</div>
        ${ghReady ? `
          <div style="font-size:12.2px; color:var(--text-secondary); margin-bottom:8px;">
            Máy này đã kết nối GitHub Auto-Sync! Bấm nút bên dưới để sao chép <strong>Mã ghép nối</strong> (hoặc <strong>Link 1 chạm</strong>), gửi vào Zalo <em>Cloud của tôi</em> / Ghi chú riêng rồi mở/dán trên <strong>iPhone, iPad, Edge</strong> — từ đó mọi thiết bị tự động đồng bộ 2 chiều với nhau 100%.
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-copy-pairing-code">${icon('copy', 14)} Sao chép Mã ghép nối nhanh (cho App iPhone / iPad)</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-magic-url">${icon('copy', 14)} Sao chép Link 1 chạm (cho Edge / Chrome / Antigravity)</button>
          </div>
        ` : `
          <div style="font-size:12.2px; color:var(--text-secondary); margin-bottom:8px;">
            Nếu bạn đã sao chép <strong>Mã ghép nối (<code>bmx-sync:...</code>)</strong> hoặc <strong>Link 1 chạm</strong> từ máy khác, chỉ cần dán vào ô dưới đây rồi bấm <strong>Kích hoạt &amp; Đồng bộ ngay</strong> (không cần gõ tay Token):
          </div>
        `}
        <div style="display:flex; flex-wrap:wrap; gap:7px; align-items:center;">
          <input type="password" class="input mono" id="inp-pairing-code" autocomplete="off" placeholder="Dán Mã ghép nối bmx-sync:... hoặc Link 1 chạm tại đây..." style="flex:1; min-width:220px; font-size:12px;" />
          <button type="button" class="btn btn-secondary btn-sm" id="btn-apply-pairing-code">${icon('check', 14)} Kích hoạt &amp; Đồng bộ 2 chiều ngay</button>
        </div>
        <div class="form-hint" style="margin-top:5px;">Lưu ý bảo mật: Mã ghép nối chứa Token GitHub cá nhân của bạn — chỉ dùng trên các thiết bị của riêng bạn, không chia sẻ cho người khác.</div>
      </div>
    </div>

    <!-- LIÊN KẾT GCS PORTAL PASSWORD GENERATOR -->
    <div class="card" style="margin-bottom:18px; border-left:4px solid #D97706;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
        <div>
          <h3 style="margin:0; font-size:16px; display:flex; align-items:center; gap:8px; color:#B45309;">${icon('key', 18)} GCS Portal — Password Generator</h3>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-top:3px;">
            Liên kết trực tiếp tới trang tạo mật khẩu kỹ thuật theo máy trên GCS Portal (dùng phiên đăng nhập SSO bioMérieux của trình duyệt, tự động sao chép S/N khi mở từ mục <strong>Khách hàng &amp; Máy</strong>).
          </div>
        </div>
        <a href="${escapeHTML(getGcsPwGenUrl())}" target="_blank" rel="noopener noreferrer" id="btn-settings-open-pwgen" class="btn btn-primary btn-sm" style="text-decoration:none;">
          ${icon('external', 14)} Mở Password Generator
        </a>
      </div>
      <form id="gcs-pwgen-form" style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
        <input type="url" class="input mono" id="inp-gcs-pwgen-url" value="${escapeHTML(getGcsPwGenUrl())}" placeholder="${escapeHTML(DEFAULT_GCS_PWGEN_URL)}" style="flex:1; min-width:240px; font-size:12.5px;" />
        <button type="submit" class="btn btn-secondary btn-sm">${icon('check', 14)} Lưu URL</button>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-reset-pwgen-url">Mặc định</button>
      </form>
    </div>

    <!-- LIÊN KẾT GEMINI PRO (GEMINI GEM & NOTEBOOKLM) -->
    <div class="card" id="settings-gemini-gem-card" style="margin-bottom:18px; border-left:4px solid #7C3AED; background:linear-gradient(135deg, rgba(124,58,237,0.04), rgba(2,132,199,0.03));">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
        <div>
          <h3 style="margin:0; font-size:16px; display:flex; align-items:center; gap:8px; color:#6D28D9;">${icon('sparkles', 18)} Liên kết với Google Gemini Pro (Gemini Gem &amp; NotebookLM)</h3>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-top:3px;">
            Xuất toàn bộ <strong>${app.state.troubleshooting.length}</strong> mã lỗi, <strong>${(app.state.safetyNotices || []).length}</strong> FSCA/CSN, <strong>${app.state.breakpoints.length}</strong> ngưỡng CLSI/EUCAST, <strong>${app.state.serviceLogs.length}</strong> Service Logs &amp; danh mục <strong>${app.state.manuals.length}</strong> PDF để gắn trực tiếp vào <strong>Gemini Gem / NotebookLM</strong> trên Google Drive riêng tư của bạn.
          </div>
        </div>
        <span class="badge badge-info">Riêng tư 100% trên Drive</span>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <button type="button" class="btn btn-primary btn-sm" id="btn-copy-gem-prompt">${icon('copy', 15)} Sao chép Gem Instructions</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-export-gem-6files">${icon('download', 15)} Tải bộ 6 file chuẩn (.md) cho Gemini Gem</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-export-gem-unified">${icon('fileText', 15)} Tải 1 file tổng hợp (.md) (gọn cho iPhone/NotebookLM)</button>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-export-gem-instructions-file">${icon('download', 14)} Tải file Hướng dẫn Gem (.txt)</button>
      </div>

      <details style="font-size:12.5px; color:var(--text-secondary);">
        <summary style="cursor:pointer; font-weight:700; color:var(--text-primary);">Hướng dẫn gắn vào Gemini Pro (gemini.google.com) hoặc NotebookLM trong 2 phút</summary>
        <ol style="padding-left:18px; margin:8px 0 0; line-height:1.7;">
          <li>Bấm <strong>Tải bộ 6 file chuẩn (.md)</strong> (hoặc <strong>Tải 1 file tổng hợp</strong>) rồi tải các file đó lên một thư mục riêng trên <strong>Google Drive</strong> của <code>${escapeHTML(OWNER_EMAIL)}</code> (VD: thư mục <code>bMX-Gemini-Knowledge</code>).</li>
          <li>Mở <strong>gemini.google.com</strong> (trên máy tính) → chọn <strong>Khám phá Gem (Explore Gems) → Gem mới (New Gem)</strong> → đặt tên <em>"Trợ lý bioMérieux (bMX Hub)"</em>.</li>
          <li>Bấm <strong>Sao chép Gem Instructions</strong> ở nút trên rồi dán vào ô <strong>Hướng dẫn (Instructions)</strong> của Gem.</li>
          <li>Trong mục <strong>Kiến thức (Knowledge)</strong> → chọn <strong>Thêm tệp → Thêm từ Google Drive</strong> → chọn toàn bộ các file <code>.md</code> vừa tải lên rồi bấm <strong>Lưu (Save)</strong>. Từ giờ mở app Gemini trên iPhone hay máy tính chọn Gem này là hỏi được toàn bộ dữ liệu!</li>
          <li><em>Mẹo nâng cao với gói Gemini Pro:</em> Bạn cũng có thể tạo 1 sổ tay trên <strong>notebooklm.google.com</strong> và nạp cả 6 file <code>.md</code> này kèm các file Service Manual PDF gốc (NotebookLM Plus hỗ trợ tới 300 nguồn).</li>
        </ol>
      </details>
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

  // Account security & Google OAuth events
  container.querySelector('#btn-app-logout')?.addEventListener('click', () => app.logout());

  container.querySelector('#app-change-pw-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const curPw = String(fd.get('currentPassword') || '');
    const newPw = String(fd.get('newPassword') || '');
    const confirmPw = String(fd.get('confirmNewPassword') || '');
    if (newPw !== confirmPw) {
      showToast('Mật khẩu mới và xác nhận không khớp.', 'error');
      return;
    }
    try {
      await changePassword(session?.email || OWNER_EMAIL, curPw, newPw);
      showToast('Đã cập nhật mật khẩu mới thành công!', 'success');
      e.target.reset();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  container.querySelector('#app-google-cfg-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const cid = String(fd.get('googleClientId') || '').trim();
    const requireGoogleOnly = Boolean(fd.get('requireGoogleOnly'));
    if (cid && !cid.includes('.apps.googleusercontent.com')) {
      showToast('Client ID Google thường kết thúc bằng ".apps.googleusercontent.com".', 'error');
      return;
    }
    saveAuthConfig({ googleClientId: cid, requireGoogleOnly });
    showToast('Đã lưu cấu hình Đăng nhập Google OAuth!', 'success');
    renderSettings(container, app);
  });

  container.querySelector('#btn-add-allow-email')?.addEventListener('click', () => {
    const inp = container.querySelector('#inp-add-allow-email');
    const em = normalizeEmail(inp?.value);
    if (!em || !em.includes('@')) {
      showToast('Vui lòng nhập email hợp lệ.', 'error');
      return;
    }
    const cur = getAuthConfig().allowedEmails;
    if (!cur.includes(em)) {
      saveAuthConfig({ allowedEmails: [...cur, em] });
      showToast(`Đã cấp phép cho ${em}.`, 'success');
      renderSettings(container, app);
    }
  });

  container.querySelectorAll('.btn-rm-allow-email').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = normalizeEmail(btn.dataset.email);
      if (target === OWNER_EMAIL) return;
      const next = getAuthConfig().allowedEmails.filter((x) => x !== target);
      saveAuthConfig({ allowedEmails: next });
      showToast(`Đã thu hồi quyền của ${target}.`, 'info');
      renderSettings(container, app);
    });
  });

  // GitHub Auto-Sync (GitHub Pages & Gemini Knowledge) events
  const ghStatusEl = container.querySelector('#gh-sync-status-line');
  container.querySelector('#gh-sync-config-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextCfg = saveGitHubSyncConfig({
      owner: String(fd.get('owner') || '').trim(),
      repo: String(fd.get('repo') || '').trim(),
      branch: String(fd.get('branch') || 'main').trim(),
      token: String(fd.get('token') || '').trim(),
      autoSync: Boolean(fd.get('autoSync')),
      syncFullKnowledge: Boolean(fd.get('syncFullKnowledge'))
    });
    app.updateCloudPill?.();
    if (!nextCfg.token) {
      showToast('Đã xóa GitHub Token trên trình duyệt này.', 'info');
      renderSettings(container, app);
      return;
    }
    try {
      const info = await testGitHubConnection(nextCfg);
      showToast(`Kết nối GitHub thành công tới ${info.fullName}! Sẵn sàng tự động đồng bộ.`, 'success', 4500);
      renderSettings(container, app);
    } catch (err) {
      showToast(err.message, 'error', 6000);
    }
  });

  container.querySelector('#btn-gh-push-now')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = 'Đang đồng bộ lên GitHub...';
    try {
      const res = await pushServiceLogsToGitHub(app, {
        reason: `Sync ${app.state.serviceLogs.length} Service Logs & Full Gemini Knowledge`,
        includeFullKnowledge: true,
        forcePush: true
      });
      if (res?.ok) {
        showToast(`Đã đẩy ${res.count} Service Logs + file Gemini lên GitHub Pages (commit ${res.sha})!`, 'success', 5000);
        if (ghStatusEl) ghStatusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      renderSettings(container, app);
    } catch (err) {
      showToast(err.message, 'error', 6000);
      btn.disabled = false;
      btn.textContent = `Đồng bộ ngay (${app.state.serviceLogs.length} Service Logs + Full Gemini .md)`;
    }
  });

  container.querySelector('#btn-gh-pull-settings')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = 'Đang kéo...';
    try {
      const res = await pullRemoteServiceLogs(app);
      if (res.skipped) {
        showToast('Chưa có thay đổi mới từ GitHub.', 'info');
      } else {
        showToast(`Đã kéo Service Logs từ GitHub: +${res.added} mới, ${res.updated} cập nhật (Tổng ${res.total} ca).`, 'success');
      }
      renderSettings(container, app);
    } catch (err) {
      showToast(err.message, 'error');
      btn.disabled = false;
    }
  });

  container.querySelector('#btn-copy-gemini-live-url')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard?.writeText(LIVE_GEMINI_LOGS_MD_URL);
      showToast('Đã sao chép URL Service Logs live cho Gemini!', 'success');
    } catch {
      showToast(LIVE_GEMINI_LOGS_MD_URL, 'info');
    }
  });

  container.querySelector('#btn-copy-pairing-code')?.addEventListener('click', async () => {
    try {
      const code = exportSyncPairingCode();
      await navigator.clipboard?.writeText(code);
      showToast('Đã sao chép Mã ghép nối nhanh! Mở app trên iPhone/iPad -> Cài đặt & Cloud -> dán vào ô ghép nối là tự đồng bộ 2 chiều.', 'success', 5500);
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  container.querySelector('#btn-copy-magic-url')?.addEventListener('click', async () => {
    try {
      const url = buildSyncMagicUrl();
      await navigator.clipboard?.writeText(url);
      showToast('Đã sao chép Link ghép nối 1 chạm! Mở link này trên Edge / Chrome / Antigravity là tự kích hoạt Auto-Sync ngay.', 'success', 5500);
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  container.querySelector('#btn-apply-pairing-code')?.addEventListener('click', async (e) => {
    const inp = container.querySelector('#inp-pairing-code');
    const btn = e.currentTarget;
    const raw = inp?.value || '';
    try {
      const cfg = importSyncPairingCode(raw);
      btn.disabled = true;
      btn.textContent = 'Đang kiểm tra & đồng bộ...';
      await testGitHubConnection(cfg);
      const res = await syncBidirectionalNow(app, {
        forcePush: true,
        reason: '2-way Sync after device pairing'
      });
      app.updateCloudPill?.();
      const total = res?.pushed?.count || res?.pulled?.total || app.state.serviceLogs.length;
      showToast(`Đã ghép nối & đồng bộ 2 chiều thành công (${total} Service Logs)!`, 'success', 5000);
      renderSettings(container, app);
    } catch (err) {
      showToast(err.message, 'error', 6000);
      btn.disabled = false;
      btn.innerHTML = `${icon('check', 14)} Kích hoạt &amp; Đồng bộ 2 chiều ngay`;
    }
  });

  // Gemini Pro (Gemini Gem & NotebookLM) export events
  container.querySelector('#btn-copy-gem-prompt')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard?.writeText(GEMINI_GEM_INSTRUCTIONS);
      showToast('Đã sao chép Gem Instructions! Dán trực tiếp vào ô Hướng dẫn khi tạo Gem trên gemini.google.com.', 'success');
    } catch {
      triggerTextDownload('00_GEM_INSTRUCTIONS_DAN_VAO_GEMINI.txt', GEMINI_GEM_INSTRUCTIONS);
      showToast('Đã tải tệp 00_GEM_INSTRUCTIONS_DAN_VAO_GEMINI.txt!', 'info');
    }
  });

  container.querySelector('#btn-export-gem-instructions-file')?.addEventListener('click', () => {
    triggerTextDownload('00_GEM_INSTRUCTIONS_DAN_VAO_GEMINI.txt', GEMINI_GEM_INSTRUCTIONS);
    showToast('Đã tải file câu lệnh Gem Instructions (.txt)!', 'success');
  });

  container.querySelector('#btn-export-gem-unified')?.addEventListener('click', () => {
    const unified = buildUnifiedGeminiMarkdown(app.state);
    triggerTextDownload(unified.fileName, unified.content);
    showToast(`Đã xuất file tổng hợp ${unified.fileName} cho Gemini Pro / NotebookLM!`, 'success');
  });

  container.querySelector('#btn-export-gem-6files')?.addEventListener('click', () => {
    const files = buildGeminiKnowledgeFiles(app.state);
    files.forEach((f, idx) => {
      setTimeout(() => triggerTextDownload(f.fileName, f.content), idx * 280);
    });
    showToast(`Đang tải lần lượt ${files.length} file Tri thức chuẩn (.md) cho Gemini Gem!`, 'success');
  });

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

  // Lưu / khôi phục URL GCS Password Generator
  container.querySelector('#gcs-pwgen-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    try {
      const savedUrl = saveGcsPwGenUrl(container.querySelector('#inp-gcs-pwgen-url')?.value);
      const sbLink = document.getElementById('sidebar-gcs-pwgen');
      if (sbLink) sbLink.href = savedUrl;
      const openBtn = container.querySelector('#btn-settings-open-pwgen');
      if (openBtn) openBtn.href = savedUrl;
      showToast('Đã lưu đường dẫn GCS Password Generator!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  container.querySelector('#btn-reset-pwgen-url')?.addEventListener('click', () => {
    const defUrl = saveGcsPwGenUrl('');
    const inp = container.querySelector('#inp-gcs-pwgen-url');
    if (inp) inp.value = defUrl;
    const sbLink = document.getElementById('sidebar-gcs-pwgen');
    if (sbLink) sbLink.href = defUrl;
    const openBtn = container.querySelector('#btn-settings-open-pwgen');
    if (openBtn) openBtn.href = defUrl;
    showToast('Đã khôi phục URL mặc định của GCS Password Generator.', 'info');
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
