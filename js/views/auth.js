// Giao diện Cổng Đăng nhập & Đăng ký (Khóa riêng cho tài khoản Google ngoc220700@gmail.com)

import { icon } from '../components/icons.js';
import { escapeHTML } from '../services/pdf-service.js';
import {
  OWNER_EMAIL,
  getAuthConfig,
  saveAuthConfig,
  loginWithPassword,
  registerAccount,
  verifyGoogleCredential,
  loadGoogleIdentityScript
} from '../services/auth-service.js';

const GOOGLE_LOGO_SVG = `
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
`;

export function renderAuthScreen(root, onAuthenticated) {
  let activeTab = 'login'; // 'login' | 'register'
  let showGoogleSetup = false;
  let errorMsg = '';
  let infoMsg = '';

  const draw = async () => {
    const cfg = getAuthConfig();
    const hasGoogleClient = Boolean(cfg.googleClientId);
    const currentOrigin = window.location.origin;

    root.innerHTML = `
      <div class="auth-shell">
        <div class="auth-card card">
          <div class="auth-brand">
            <img src="./assets/icon.svg" alt="bMX Support Hub" class="auth-logo" />
            <div>
              <h1 class="auth-title">bMX Support Hub</h1>
              <p class="auth-subtitle">Cổng tài liệu Kỹ thuật &amp; Lâm sàng bioMérieux</p>
            </div>
          </div>

          <div class="auth-lock-banner">
            ${icon('shield', 17)}
            <div>
              <strong>Chế độ riêng tư — Khóa theo tài khoản Google</strong>
              <div>Chỉ cấp quyền truy cập cho email chủ sở hữu được phê duyệt (<code>${escapeHTML(OWNER_EMAIL)}</code>).</div>
            </div>
          </div>

          <div class="auth-tabs">
            <button type="button" class="auth-tab-btn ${activeTab === 'login' ? 'active' : ''}" data-tab="login">Đăng nhập</button>
            <button type="button" class="auth-tab-btn ${activeTab === 'register' ? 'active' : ''}" data-tab="register">Đăng ký</button>
          </div>

          ${errorMsg ? `<div class="auth-alert auth-alert-error">${icon('alert', 16)} <span>${escapeHTML(errorMsg)}</span></div>` : ''}
          ${infoMsg ? `<div class="auth-alert auth-alert-info">${icon('check', 16)} <span>${escapeHTML(infoMsg)}</span></div>` : ''}

          <!-- GOOGLE SIGN-IN SECTION -->
          <div class="auth-google-box">
            ${hasGoogleClient
              ? `<div id="google-signin-btn-slot" class="google-btn-slot"></div>
                 <div class="form-hint" style="text-align:center; margin-top:6px;">
                   Google OAuth đã kích hoạt • <button type="button" class="auth-link-btn" id="btn-toggle-gsetup">Đổi Client ID</button>
                 </div>`
              : `<button type="button" class="btn-google-signin" id="btn-google-setup-trigger">
                   ${GOOGLE_LOGO_SVG}
                   <span>Đăng nhập bằng Google (${escapeHTML(OWNER_EMAIL)})</span>
                 </button>`
            }

            ${showGoogleSetup ? `
              <div class="auth-google-setup">
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px; color:var(--text-primary);">
                  Kích hoạt nút Đăng nhập bằng Google thật (1 lần duy nhất):
                </div>
                <ol style="margin:0 0 10px; padding-left:18px; font-size:12px; color:var(--text-secondary); line-height:1.55;">
                  <li>Mở <strong>Google Cloud Console → APIs &amp; Services → Credentials → Create OAuth Client ID (Web application)</strong>.</li>
                  <li>Thêm Authorized JavaScript origin: <code class="mono">${escapeHTML(currentOrigin)}</code></li>
                  <li>Dán <strong>Client ID</strong> (dạng <code>...apps.googleusercontent.com</code>) vào ô bên dưới:</li>
                </ol>
                <div style="display:flex; gap:6px;">
                  <input type="text" class="input mono" id="inp-auth-google-cid" placeholder="123456789-xxxx.apps.googleusercontent.com" value="${escapeHTML(cfg.googleClientId || '')}" style="font-size:12px;" />
                  <button type="button" class="btn btn-primary btn-sm" id="btn-save-google-cid">Lưu</button>
                </div>
                <div class="form-hint" style="margin-top:6px;">
                  Trong lúc chưa dán Client ID, bạn vẫn có thể đăng nhập ngay bên dưới bằng tài khoản <strong>${escapeHTML(OWNER_EMAIL)}</strong> đã được tạo sẵn.
                </div>
              </div>
            ` : ''}
          </div>

          <div class="auth-divider"><span>hoặc dùng tài khoản Email &amp; Mật khẩu</span></div>

          ${activeTab === 'login' ? `
            <form id="auth-login-form" class="auth-form">
              <div class="form-group">
                <label for="login-email">Email Google</label>
                <input type="email" id="login-email" name="email" class="input" required autocomplete="username" placeholder="${escapeHTML(OWNER_EMAIL)}" value="${escapeHTML(OWNER_EMAIL)}" />
              </div>
              <div class="form-group">
                <label for="login-password">Mật khẩu</label>
                <div class="auth-pass-wrap">
                  <input type="password" id="login-password" name="password" class="input" required autocomplete="current-password" placeholder="Nhập mật khẩu tài khoản..." />
                  <button type="button" class="auth-eye-btn" id="btn-toggle-login-pw" title="Hiện/ẩn mật khẩu">👁</button>
                </div>
              </div>
              <label class="auth-remember">
                <input type="checkbox" name="remember" checked />
                <span>Ghi nhớ đăng nhập trên thiết bị này (30 ngày)</span>
              </label>
              <button type="submit" class="btn btn-primary auth-submit-btn" id="btn-login-submit">
                ${icon('check', 16)} Đăng nhập vào bMX Support Hub
              </button>
            </form>
          ` : `
            <form id="auth-register-form" class="auth-form">
              <div class="form-group">
                <label for="reg-name">Họ và tên</label>
                <input type="text" id="reg-name" name="name" class="input" required placeholder="VD: Trương Tống Bảo Ngọc" />
              </div>
              <div class="form-group">
                <label for="reg-email">Email Google được cấp phép</label>
                <input type="email" id="reg-email" name="email" class="input" required autocomplete="email" placeholder="${escapeHTML(OWNER_EMAIL)}" />
                <div class="form-hint">Hệ thống tự động từ chối mọi email không nằm trong danh sách cho phép của chủ sở hữu.</div>
              </div>
              <div class="form-group">
                <label for="reg-password">Mật khẩu (tối thiểu 8 ký tự)</label>
                <input type="password" id="reg-password" name="password" class="input" required minlength="8" autocomplete="new-password" placeholder="Nhập mật khẩu mạnh..." />
              </div>
              <div class="form-group">
                <label for="reg-confirm">Xác nhận mật khẩu</label>
                <input type="password" id="reg-confirm" name="confirmPassword" class="input" required minlength="8" autocomplete="new-password" placeholder="Nhập lại mật khẩu..." />
              </div>
              <button type="submit" class="btn btn-primary auth-submit-btn" id="btn-reg-submit">
                ${icon('plus', 16)} Tạo tài khoản mới
              </button>
            </form>
          `}

          <div class="auth-footer">
            <span>Bảo vệ riêng tư • Chỉ chấp nhận <strong>${escapeHTML(OWNER_EMAIL)}</strong></span>
          </div>
        </div>
      </div>
    `;

    // Bind tabs
    root.querySelectorAll('.auth-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        errorMsg = '';
        infoMsg = '';
        draw();
      });
    });

    // Google Setup toggle
    root.querySelector('#btn-google-setup-trigger')?.addEventListener('click', () => {
      showGoogleSetup = !showGoogleSetup;
      draw();
    });
    root.querySelector('#btn-toggle-gsetup')?.addEventListener('click', () => {
      showGoogleSetup = !showGoogleSetup;
      draw();
    });
    root.querySelector('#btn-save-google-cid')?.addEventListener('click', () => {
      const cid = root.querySelector('#inp-auth-google-cid')?.value?.trim() || '';
      if (cid && !cid.includes('.apps.googleusercontent.com')) {
        errorMsg = 'Google OAuth Client ID thường kết thúc bằng ".apps.googleusercontent.com". Vui lòng kiểm tra lại.';
        draw();
        return;
      }
      saveAuthConfig({ googleClientId: cid });
      showGoogleSetup = false;
      errorMsg = '';
      infoMsg = cid ? 'Đã lưu Google OAuth Client ID! Bạn có thể bấm nút Đăng nhập bằng Google ngay bên trên.' : 'Đã xóa Google Client ID.';
      draw();
    });

    // Render real Google Sign-In button if Client ID is configured
    if (hasGoogleClient) {
      const slot = root.querySelector('#google-signin-btn-slot');
      if (slot) {
        const loaded = await loadGoogleIdentityScript();
        if (loaded && window.google?.accounts?.id) {
          try {
            window.google.accounts.id.initialize({
              client_id: cfg.googleClientId,
              callback: (resp) => {
                try {
                  const session = verifyGoogleCredential(resp.credential, cfg.googleClientId);
                  onAuthenticated(session);
                } catch (err) {
                  errorMsg = err.message;
                  infoMsg = '';
                  draw();
                }
              },
              auto_select: false,
              cancel_on_tap_outside: true
            });
            window.google.accounts.id.renderButton(slot, {
              theme: 'outline',
              size: 'large',
              type: 'standard',
              text: 'signin_with',
              shape: 'rectangular',
              locale: 'vi',
              width: Math.min(360, Math.max(260, slot.clientWidth || 340))
            });
          } catch (gErr) {
            slot.innerHTML = `<div class="form-hint" style="color:var(--danger);">Không khởi tạo được Google Sign-In: ${escapeHTML(gErr.message)}</div>`;
          }
        } else {
          slot.innerHTML = `<div class="form-hint" style="text-align:center;">Đang ngoại tuyến (Offline) — vui lòng đăng nhập bằng Email &amp; Mật khẩu bên dưới.</div>`;
        }
      }
    }

    // Toggle password visibility
    root.querySelector('#btn-toggle-login-pw')?.addEventListener('click', () => {
      const inp = root.querySelector('#login-password');
      if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
    });

    // Login form submit
    root.querySelector('#auth-login-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const btn = root.querySelector('#btn-login-submit');
      btn.disabled = true;
      btn.textContent = 'Đang xác thực...';
      try {
        const session = await loginWithPassword(
          String(fd.get('email') || ''),
          String(fd.get('password') || ''),
          Boolean(fd.get('remember'))
        );
        onAuthenticated(session);
      } catch (err) {
        errorMsg = err.message;
        infoMsg = '';
        draw();
      }
    });

    // Register form submit
    root.querySelector('#auth-register-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const btn = root.querySelector('#btn-reg-submit');
      btn.disabled = true;
      btn.textContent = 'Đang kiểm tra quyền đăng ký...';
      try {
        const session = await registerAccount({
          name: String(fd.get('name') || ''),
          email: String(fd.get('email') || ''),
          password: String(fd.get('password') || ''),
          confirmPassword: String(fd.get('confirmPassword') || '')
        });
        onAuthenticated(session);
      } catch (err) {
        errorMsg = err.message;
        infoMsg = '';
        draw();
      }
    });
  };

  draw();
}
