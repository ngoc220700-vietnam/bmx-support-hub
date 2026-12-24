// Bộ điều khiển chính của ứng dụng SPA bMX Clinical & Field Support Hub

import { PRODUCTS, PRODUCT_MAP } from './data/products.js';
import { STORES, initializeDatabase, getAll, getSetting, setSetting } from './services/db.js';
import { searchIndexedPdfPages, escapeHTML, normalizeText } from './services/pdf-service.js';
import { icon } from './components/icons.js';
import { openModal, showToast } from './components/toast.js';
import { openPdfViewer } from './components/pdf-viewer.js';
import { getActiveSession, logoutSession } from './services/auth-service.js';
import { getGcsPwGenUrl } from './services/gcs-links.js';
import {
  getGitHubSyncConfig,
  isGitHubSyncConfigured,
  pullRemoteServiceLogs,
  pushServiceLogsToGitHub,
  syncBidirectionalNow,
  consumeSyncHashFromUrl
} from './services/github-sync-service.js';
import { renderAuthScreen } from './views/auth.js';

import { renderDashboard } from './views/dashboard.js';
import { renderTroubleshooting } from './views/troubleshooting.js';
import { renderFscaCsn } from './views/fsca-csn.js';
import { renderManuals } from './views/manuals.js';
import { renderServiceLogs } from './views/service-logs.js';
import { renderInstalledBase } from './views/installed-base.js';
import { renderClsiEucast } from './views/clsi-eucast.js';
import { renderAIAssistant } from './views/ai-assistant.js';
import { renderSettings } from './views/settings.js';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Tổng quan', icon: 'home', mobile: true },
  { id: 'troubleshooting', label: 'Troubleshooting', icon: 'wrench', mobile: true },
  { id: 'fsca', label: 'FSCA & CSN', icon: 'alert', mobile: true },
  { id: 'manuals', label: 'Manual & IFU', icon: 'book', mobile: true },
  { id: 'clsi', label: 'CLSI & EUCAST', icon: 'microscope', mobile: true },
  { id: 'customers', label: 'Khách hàng & Máy', icon: 'building', mobile: false },
  { id: 'logs', label: 'Service Logs', icon: 'clipboard', mobile: false },
  { id: 'ai', label: 'Trợ lý AI RAG', icon: 'sparkles', mobile: false },
  { id: 'settings', label: 'Cài đặt & Cloud', icon: 'settings', mobile: false }
];

const app = {
  currentView: 'dashboard',
  filters: {
    productId: 'all',
    modelId: 'all',
    manualProductId: 'all',
    manualModelId: 'all',
    manualCategory: 'all',
    fscaProductId: 'all',
    fscaModelId: 'all',
    fscaQuery: '',
    tsQuery: ''
  },
  state: {
    authSession: null,
    troubleshooting: [],
    safetyNotices: [],
    manuals: [],
    pdfPages: [],
    serviceLogs: [],
    installedBase: [],
    contacts: [],
    breakpoints: [],
    intrinsicRules: [],
    chatHistory: [],
    aiConfig: {},
    supabaseConfig: {},
    theme: 'light'
  },
  _shortcutsBound: false,

  async init() {
    this.registerServiceWorker();
    const savedTheme = localStorage.getItem('bmx_theme_pref') || 'light';
    this.applyTheme(savedTheme);
    // Nếu mở từ Link ghép nối 1 chạm (#bmx_sync=...), kích hoạt sẵn cấu hình Auto-Sync trước khi vào màn hình đăng nhập
    const pairedCfg = consumeSyncHashFromUrl();
    if (pairedCfg) {
      this._justPairedSync = true;
    }

    const session = getActiveSession();
    if (!session) {
      this.showAuthGate();
      return;
    }
    await this.bootAuthenticatedApp(session);
  },

  showAuthGate() {
    this.state.authSession = null;
    const root = document.getElementById('app-root');
    renderAuthScreen(root, async (session) => {
      await this.bootAuthenticatedApp(session);
      showToast(`Chào mừng ${session.name || session.email} đã đăng nhập!`, 'success');
    });
  },

  async bootAuthenticatedApp(session) {
    this.state.authSession = session;
    const root = document.getElementById('app-root');
    root.innerHTML = `
      <div style="display:grid; place-items:center; min-height:100vh; color:#475569; font-family:system-ui,sans-serif;">
        Đang tải dữ liệu bMX Clinical &amp; Field Support Hub...
      </div>
    `;
    await initializeDatabase();
    await this.reloadState();
    this.state.authSession = session;
    this.applyTheme(this.state.theme || 'light');
    this.renderShell();
    if (!this._shortcutsBound) {
      this.bindGlobalShortcuts();
      this._shortcutsBound = true;
    }
    this.navigate('dashboard');

    // Tự động đồng bộ 2 chiều Service Logs với GitHub ở nền (kéo ca mới từ máy khác & tự đẩy ca chưa gửi từ máy này!)
    this._lastAutoPullAt = Date.now();
    syncBidirectionalNow(this, {
      forcePush: Boolean(this._justPairedSync),
      reason: this._justPairedSync ? 'Initial 2-way Sync after device pairing' : 'Auto 2-way Sync Service Logs'
    })
      .then((res) => {
        const p = res?.pulled;
        if (this._justPairedSync) {
          this._justPairedSync = false;
          this.updateCloudPill();
          showToast(`Đã ghép nối & đồng bộ 2 chiều thành công (${this.state.serviceLogs.length} Service Logs)!`, 'success', 5000);
        } else if (p && (p.added > 0 || p.updated > 0 || p.deleted > 0)) {
          showToast(`Đã đồng bộ +${p.added} ca Service Log mới từ thiết bị khác!`, 'info');
        }
        if ((p && (p.added > 0 || p.updated > 0 || p.deleted > 0 || p.overridesChanged || p.ibChanged || p.contactsChanged)) || res?.pushed?.ok) {
          if (['dashboard', 'logs', 'customers', 'fsca', 'settings'].includes(this.currentView)) {
            this.navigate(this.currentView);
          }
        }
      })
      .catch(() => {});
  },

  logout() {
    logoutSession();
    this.showAuthGate();
    showToast('Đã đăng xuất khỏi bMX Support Hub.', 'info');
  },

  async reloadState() {
    const [
      troubleshooting,
      safetyNotices,
      manuals,
      pdfPages,
      serviceLogs,
      installedBase,
      contacts,
      breakpoints,
      intrinsicRules,
      chatHistory,
      aiConfig,
      supabaseConfig,
      theme
    ] = await Promise.all([
      getAll(STORES.TROUBLESHOOTING),
      getAll(STORES.SAFETY_NOTICES),
      getAll(STORES.MANUALS),
      getAll(STORES.PDF_PAGES),
      getAll(STORES.SERVICE_LOGS),
      getAll(STORES.INSTALLED_BASE),
      getAll(STORES.CONTACTS),
      getAll(STORES.BREAKPOINTS),
      getAll(STORES.INTRINSIC_RULES),
      getAll(STORES.CHAT_HISTORY),
      getSetting('ai_config', { provider: 'gemini', model: 'gemini-2.5-flash', apiKey: '', baseUrl: '' }),
      getSetting('supabase_config', { url: '', anonKey: '' }),
      getSetting('theme', 'light')
    ]);

    this.state = {
      authSession: this.state.authSession,
      troubleshooting,
      safetyNotices,
      manuals,
      pdfPages,
      serviceLogs,
      installedBase,
      contacts,
      breakpoints,
      intrinsicRules,
      chatHistory,
      aiConfig,
      supabaseConfig,
      theme
    };
    this.updateSidebarCounts();
    this.updateCloudPill();
  },

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bmx_theme_pref', theme);
    this.state.theme = theme;
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon', 18);
      btn.title = theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối';
    }
  },

  async toggleTheme() {
    const next = this.state.theme === 'dark' ? 'light' : 'dark';
    await setSetting('theme', next);
    this.applyTheme(next);
  },

  async reloadApp(triggerBtn = null) {
    if (this._reloading) return;
    this._reloading = true;
    const btn = triggerBtn || document.getElementById('topbar-reload-btn');
    if (btn) {
      btn.classList.add('is-spinning');
      btn.disabled = true;
    }
    showToast('Đang tải lại & kiểm tra bản cập nhật mới...', 'info', 2200);
    const withTimeout = (promise, ms) =>
      Promise.race([
        promise.catch(() => {}),
        new Promise((resolve) => setTimeout(resolve, ms))
      ]);
    try {
      if ('serviceWorker' in navigator && navigator.onLine) {
        await withTimeout(
          navigator.serviceWorker.getRegistration().then(async (reg) => {
            if (!reg) return;
            await reg.update();
            if (reg.waiting) {
              reg.waiting.postMessage({ type: 'SKIP_WAITING' });
            }
          }),
          1800
        );
      }
      if (navigator.onLine) {
        await withTimeout(pullRemoteServiceLogs(this), 2000);
      }
    } finally {
      window.location.reload();
    }
  },

  renderShell() {
    const root = document.getElementById('app-root');
    root.innerHTML = `
      <div class="app-shell">
        <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
        <aside class="sidebar" id="app-sidebar">
          <div class="sidebar-brand">
            <img src="./assets/icon.svg" alt="bMX Hub" class="brand-logo" />
            <div class="brand-text">
              <strong>bMX Support Hub</strong>
              <span>Field & Clinical Tools</span>
            </div>
          </div>
          <nav class="sidebar-nav">
            <div class="nav-section-label">Điều hướng chính</div>
            ${NAV_ITEMS.map((item) => `
              <button class="nav-item" data-view="${item.id}">
                ${icon(item.icon, 18)}
                <span>${item.label}</span>
                <span class="nav-badge hidden" id="nav-badge-${item.id}"></span>
              </button>
            `).join('')}
            <a class="nav-item" id="sidebar-gcs-pwgen" href="${escapeHTML(getGcsPwGenUrl())}" target="_blank" rel="noopener noreferrer" title="Mở GCS Portal Password Generator (bioMérieux)" style="text-decoration:none;">
              ${icon('key', 18)}
              <span>Password Generator</span>
              <span style="margin-left:auto; opacity:0.65; display:inline-flex;">${icon('external', 13)}</span>
            </a>

            <button type="button" class="sidebar-section-toggle" id="sidebar-systems-toggle" aria-expanded="false">
              <span>7 Hệ thống &amp; Model</span>
              <span class="sidebar-toggle-caret" id="sidebar-systems-caret">▸</span>
            </button>
            <div class="sidebar-systems-list hidden" id="sidebar-systems-list">
            ${PRODUCTS.map((p) => `
              <button class="nav-item sidebar-product-btn" data-pid="${p.id}">
                <span class="sidebar-product-dot" style="background:${p.accent};"></span>
                <span>${escapeHTML(p.shortName)}</span>
              </button>
              ${(p.models || []).filter((m) => !m.isShared).length > 1 ? `
                <div class="sidebar-submodels">
                  ${p.models.filter((m) => !m.isShared).map((m) => `
                    <button class="sidebar-submodel-btn" data-pid="${p.id}" data-mid="${m.id}">
                      <span class="sidebar-product-dot" style="background:${m.accent || p.accent}; width:6px; height:6px;"></span>
                      <span>${escapeHTML(m.shortName)}</span>
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            `).join('')}
            </div>
          </nav>
          <div class="sidebar-footer">
            <button class="cloud-pill" id="sidebar-cloud-pill" title="Mở cài đặt Cloud Supabase">
              <span class="dot"></span>
              <span id="sidebar-cloud-label">Chế độ Cục bộ</span>
            </button>
            <button class="btn btn-ghost btn-sm" id="sidebar-logout-btn" title="Đăng xuất tài khoản" style="padding:4px 8px; font-size:11.5px; color:var(--danger);">Đăng xuất</button>
          </div>
        </aside>

        <div class="main-area">
          <header class="topbar">
            <div class="topbar-left">
              <button class="btn-icon sidebar-toggle-btn" id="mobile-menu-btn" title="Ẩn / Hiện thanh menu bên trái (Ctrl+B)" aria-label="Ẩn hoặc hiện thanh menu">${icon('panelLeft', 19)}</button>
              <button class="global-search-trigger" id="global-search-btn">
                ${icon('search', 16)}
                <span>Tìm nhanh mã lỗi, trang PDF Manual, CLSI/EUCAST...</span>
                <kbd>Ctrl K</kbd>
              </button>
            </div>
            <div class="topbar-actions">
              ${this.state.authSession ? `
                <button class="topbar-user-pill" id="topbar-user-btn" title="Tài khoản: ${escapeHTML(this.state.authSession.email)} (Bấm để mở Cài đặt & Đổi mật khẩu)">
                  ${this.state.authSession.picture
                    ? `<img src="${escapeHTML(this.state.authSession.picture)}" alt="" class="topbar-avatar" />`
                    : `<span class="topbar-avatar-fallback">${escapeHTML((this.state.authSession.name || this.state.authSession.email || 'N').slice(0, 1).toUpperCase())}</span>`}
                  <span class="hide-xs topbar-user-email">${escapeHTML(this.state.authSession.email)}</span>
                </button>
              ` : ''}
              <button class="btn-icon" id="topbar-reload-btn" title="Tải lại trang &amp; kiểm tra bản cập nhật mới (iPhone / iPad PWA)" aria-label="Tải lại trang">${icon('refresh', 18)}</button>
              <button class="btn-icon" id="theme-toggle-btn" title="Đổi giao diện Sáng/Tối">${icon(this.state.theme === 'dark' ? 'sun' : 'moon', 18)}</button>
              <button class="btn btn-primary btn-sm" id="topbar-ai-btn">${icon('sparkles', 15)} <span class="hide-xs">Hỏi AI</span></button>
            </div>
          </header>

          <main class="page-content" id="page-content"></main>
        </div>

        <nav class="mobile-bottom-nav">
          ${NAV_ITEMS.filter((i) => i.mobile).map((item) => `
            <button class="mobile-nav-btn" data-view="${item.id}">
              ${icon(item.icon, 19)}
              <span>${item.label.replace('Thư viện ', '').replace('Trợ lý ', '')}</span>
            </button>
          `).join('')}
        </nav>
      </div>
    `;

    // Bind navigation
    const shell = root.querySelector('.app-shell');
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const isMobileViewport = () => window.matchMedia('(max-width: 820px)').matches;
    const closeDrawer = () => {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
    };
    const applyDesktopCollapsed = (collapsed) => {
      if (!shell) return;
      shell.classList.toggle('sidebar-collapsed', collapsed);
      if (toggleBtn) {
        toggleBtn.title = collapsed
          ? 'Hiện thanh menu bên trái (Ctrl+B)'
          : 'Ẩn thanh menu bên trái (Ctrl+B)';
        toggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      }
      try {
        localStorage.setItem('bmx_sidebar_collapsed_v1', collapsed ? '1' : '0');
      } catch {
        // ignore
      }
    };
    if (localStorage.getItem('bmx_sidebar_collapsed_v1') === '1') {
      applyDesktopCollapsed(true);
    }
    this._toggleSidebar = () => {
      if (isMobileViewport()) {
        sidebar.classList.toggle('open');
        backdrop.classList.toggle('open');
      } else {
        applyDesktopCollapsed(!shell.classList.contains('sidebar-collapsed'));
      }
    };

    toggleBtn.addEventListener('click', () => this._toggleSidebar());
    backdrop.addEventListener('click', closeDrawer);

    root.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        this.navigate(btn.dataset.view);
      });
    });

    // Thu/mở danh sách 7 Hệ thống & Model bên Sidebar (mặc định thu gọn cho thoáng)
    const sysToggle = document.getElementById('sidebar-systems-toggle');
    const sysList = document.getElementById('sidebar-systems-list');
    const sysCaret = document.getElementById('sidebar-systems-caret');
    const setSystemsOpen = (open) => {
      if (!sysList || !sysToggle) return;
      sysList.classList.toggle('hidden', !open);
      sysToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (sysCaret) sysCaret.textContent = open ? '▾' : '▸';
      try {
        localStorage.setItem('bmx_sidebar_systems_open', open ? '1' : '0');
      } catch {
        // ignore
      }
    };
    if (localStorage.getItem('bmx_sidebar_systems_open') === '1') {
      setSystemsOpen(true);
    }
    sysToggle?.addEventListener('click', () => {
      const isOpen = !sysList.classList.contains('hidden');
      setSystemsOpen(!isOpen);
    });

    root.querySelectorAll('.sidebar-product-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        const pid = btn.dataset.pid;
        if (this.currentView === 'manuals') {
          this.filters.manualProductId = pid;
          this.filters.manualModelId = 'all';
          this.navigate('manuals', { productId: pid, modelId: 'all' });
        } else if (this.currentView === 'fsca') {
          this.filters.fscaProductId = pid;
          this.filters.fscaModelId = 'all';
          this.navigate('fsca', { productId: pid, modelId: 'all' });
        } else {
          this.filters.productId = pid;
          this.filters.modelId = 'all';
          this.navigate('troubleshooting', { productId: pid, modelId: 'all' });
        }
      });
    });

    root.querySelectorAll('.sidebar-submodel-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        const pid = btn.dataset.pid;
        const mid = btn.dataset.mid;
        if (this.currentView === 'fsca') {
          this.filters.fscaProductId = pid;
          this.filters.fscaModelId = mid;
          this.navigate('fsca', { productId: pid, modelId: mid });
        } else if (this.currentView === 'manuals') {
          this.filters.manualProductId = pid;
          this.filters.manualModelId = mid;
          this.navigate('manuals', { productId: pid, modelId: mid });
        } else {
          this.filters.productId = pid;
          this.filters.modelId = mid;
          this.navigate('troubleshooting', { productId: pid, modelId: mid });
        }
      });
    });

    document.getElementById('topbar-reload-btn')?.addEventListener('click', (e) => this.reloadApp(e.currentTarget));
    document.getElementById('theme-toggle-btn').addEventListener('click', () => this.toggleTheme());
    document.getElementById('topbar-ai-btn').addEventListener('click', () => this.navigate('ai'));
    document.getElementById('sidebar-cloud-pill').addEventListener('click', () => {
      closeDrawer();
      this.navigate('settings');
    });
    document.getElementById('sidebar-logout-btn')?.addEventListener('click', () => {
      closeDrawer();
      this.logout();
    });
    document.getElementById('topbar-user-btn')?.addEventListener('click', () => {
      this.navigate('settings');
    });
    document.getElementById('global-search-btn').addEventListener('click', () => this.openCommandPalette());

    this.updateSidebarCounts();
    this.updateCloudPill();
  },

  updateSidebarCounts() {
    const map = {
      troubleshooting: this.state.troubleshooting.length,
      fsca: (this.state.safetyNotices || []).filter((n) => n.status !== 'closed').length,
      manuals: this.state.manuals.length,
      customers: (this.state.installedBase || []).length,
      logs: this.state.serviceLogs.length,
      clsi: this.state.breakpoints.length
    };
    for (const [id, count] of Object.entries(map)) {
      const el = document.getElementById(`nav-badge-${id}`);
      if (!el) continue;
      if (count > 0) {
        el.textContent = count;
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }
  },

  updateCloudPill() {
    const pill = document.getElementById('sidebar-cloud-pill');
    const label = document.getElementById('sidebar-cloud-label');
    if (!pill || !label) return;
    const sbConfigured = Boolean(this.state.supabaseConfig?.url && this.state.supabaseConfig?.anonKey);
    const ghConfigured = isGitHubSyncConfigured();
    pill.classList.toggle('online', sbConfigured || ghConfigured);
    label.textContent = ghConfigured
      ? 'GitHub Auto-Sync'
      : sbConfigured
      ? 'Cloud Supabase'
      : 'Lưu cục bộ (Offline)';
  },

  syncSidebarActiveState() {
    let activePid = 'all';
    let activeMid = 'all';
    if (this.currentView === 'troubleshooting') {
      activePid = this.filters.productId || 'all';
      activeMid = this.filters.modelId || 'all';
    } else if (this.currentView === 'manuals') {
      activePid = this.filters.manualProductId || 'all';
      activeMid = this.filters.manualModelId || 'all';
    } else if (this.currentView === 'fsca') {
      activePid = this.filters.fscaProductId || 'all';
      activeMid = this.filters.fscaModelId || 'all';
    }
    document.querySelectorAll('.sidebar-product-btn').forEach((el) => {
      el.classList.toggle('active', activePid === el.dataset.pid && activeMid === 'all');
    });
    document.querySelectorAll('.sidebar-submodel-btn').forEach((el) => {
      el.classList.toggle('active', activePid === el.dataset.pid && activeMid === el.dataset.mid);
    });
  },

  navigate(viewId, options = {}) {
    this.currentView = viewId;
    document.querySelectorAll('[data-view]').forEach((el) => {
      el.classList.toggle('active', el.dataset.view === viewId);
    });
    this.syncSidebarActiveState();

    const main = document.getElementById('page-content');
    main.innerHTML = '';
    window.scrollTo({ top: 0, behavior: 'instant' });

    switch (viewId) {
      case 'dashboard':
        renderDashboard(main, this);
        break;
      case 'troubleshooting':
        renderTroubleshooting(main, this, options);
        break;
      case 'fsca':
        renderFscaCsn(main, this, options);
        break;
      case 'manuals':
        renderManuals(main, this, options);
        break;
      case 'customers':
        renderInstalledBase(main, this, options);
        break;
      case 'logs':
        renderServiceLogs(main, this, options);
        break;
      case 'clsi':
        renderClsiEucast(main, this);
        break;
      case 'ai':
        renderAIAssistant(main, this, options);
        break;
      case 'settings':
        renderSettings(main, this);
        break;
      default:
        renderDashboard(main, this);
    }
  },

  bindGlobalShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (!this.state.authSession) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.openCommandPalette();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && !document.activeElement?.isContentEditable) {
          e.preventDefault();
          this._toggleSidebar?.();
        }
      }
    });
    window.addEventListener('online', () => {
      if (!this.state.authSession) return;
      const ghCfg = getGitHubSyncConfig();
      if (ghCfg.token && ghCfg.autoSync) {
        syncBidirectionalNow(this, { reason: 'Auto-sync Service Logs (reconnected)' })
          .then((res) => {
            if (res?.pushed?.ok) {
              showToast(`Đã có mạng trở lại — tự động đồng bộ ${res.pushed.count} Service Logs lên GitHub Pages!`, 'success');
            }
          })
          .catch(() => {});
      }
    });
    // Tự động kéo dữ liệu mới mỗi khi mở lại app trên iPhone/iPad hoặc chuyển lại tab trình duyệt (giãn cách tối thiểu 15 giây)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible' || !this.state.authSession || !navigator.onLine) return;
      const now = Date.now();
      if (now - (this._lastAutoPullAt || 0) < 15000) return;
      this._lastAutoPullAt = now;
      syncBidirectionalNow(this, { reason: 'Auto-sync on app resume' })
        .then((res) => {
          const p = res?.pulled;
          if (p && (p.added > 0 || p.updated > 0 || p.deleted > 0)) {
            if (this.currentView === 'dashboard' || this.currentView === 'logs') {
              this.navigate(this.currentView);
            }
            showToast(`Đã tự động cập nhật ${p.total} Service Logs từ thiết bị khác!`, 'info');
          }
        })
        .catch(() => {});
    });
  },

  openCommandPalette() {
    openModal({
      title: 'Tìm kiếm nhanh toàn hệ thống (Ctrl + K)',
      size: 'md',
      bodyHTML: `
        <div class="search-box" style="margin-bottom:14px;">
          ${icon('search', 16)}
          <input type="text" class="input" id="cmd-search-input" placeholder="Gõ mã lỗi, tên máy, từ khóa trong PDF Manual, kháng sinh CLSI/EUCAST..." autofocus />
        </div>
        <div id="cmd-results" style="display:flex; flex-direction:column; gap:8px; max-height:55vh; overflow-y:auto;">
          <div class="form-hint" style="text-align:center; padding:18px;">Nhập ít nhất 2 ký tự để tìm đồng thời trên Troubleshooting, PDF Manual, Service Log và CLSI/EUCAST.</div>
        </div>
      `,
      onMount: (root, close) => {
        const inp = root.querySelector('#cmd-search-input');
        const resBox = root.querySelector('#cmd-results');
        setTimeout(() => inp.focus(), 40);

        inp.addEventListener('input', () => {
          const q = inp.value.trim();
          if (q.length < 2) {
            resBox.innerHTML = '<div class="form-hint" style="text-align:center; padding:18px;">Nhập ít nhất 2 ký tự để tìm kiếm...</div>';
            return;
          }
          const normQ = normalizeText(q);
          const rows = [];

          // Danh bạ khách hàng (Họ tên, Chức vụ, SĐT, Bệnh viện)
          for (const ct of this.state.contacts || []) {
            if (normalizeText(`${ct.name} ${ct.role} ${ct.department} ${ct.phone} ${ct.email} ${ct.customer} ${ct.province} ${ct.systems} ${ct.notes}`).includes(normQ)) {
              rows.push({
                kind: 'Danh bạ KH',
                badge: 'badge-info',
                title: `${ct.name}${ct.role ? ` — ${ct.role}` : ''}`,
                sub: `${ct.customer || ''}${ct.phone ? ` • 📞 ${ct.phone}` : ''}`,
                action: () => {
                  close();
                  this.navigate('customers', { viewMode: 'contacts', query: ct.name });
                }
              });
            }
          }

          // Installed Base (Bệnh viện & Máy lắp đặt)
          for (const ib of this.state.installedBase || []) {
            if (normalizeText(`${ib.customer} ${ib.province} ${ib.moduleName} ${ib.softwareVersion} ${ib.serialNumber} ${ib.notes}`).includes(normQ)) {
              rows.push({
                kind: 'Installed Base',
                badge: 'badge-success',
                title: `${ib.customer} — ${ib.moduleName}`,
                sub: `${ib.province || ''}${ib.softwareVersion ? ` • SW: ${ib.softwareVersion}` : ''}${ib.serialNumber ? ` • S/N: ${ib.serialNumber}` : ''}`,
                action: () => {
                  close();
                  this.navigate('customers', { query: ib.customer });
                }
              });
            }
          }

          // FSCA / CSN Safety Notices
          for (const sn of this.state.safetyNotices || []) {
            const refText = (sn.affectedItems || []).map((i) => `${i.ref} ${i.name} ${i.detail}`).join(' ');
            if (normalizeText(`${sn.type} ${sn.refNumber} ${sn.secondaryRef} ${sn.title} ${sn.summary} ${refText}`).includes(normQ)) {
              const refLabel = String(sn.refNumber || '').toUpperCase().startsWith(String(sn.type || '').toUpperCase())
                ? sn.refNumber
                : `${sn.type} ${sn.refNumber}`;
              rows.push({
                kind: refLabel,
                badge: sn.type === 'FSCA' ? 'badge-critical' : 'badge-info',
                title: sn.title,
                sub: `${PRODUCT_MAP[sn.productId]?.shortName || sn.productId}${sn.dueDate ? ` • Hạn: ${sn.dueDate}` : ''}`,
                action: () => {
                  this.filters.fscaProductId = 'all';
                  this.filters.fscaQuery = sn.refNumber;
                  close();
                  this.navigate('fsca');
                }
              });
            }
          }

          // Troubleshooting
          for (const t of this.state.troubleshooting) {
            if (normalizeText(`${t.code} ${t.title} ${t.symptoms} ${t.causes} ${(t.tags || []).join(' ')}`).includes(normQ)) {
              rows.push({
                kind: 'Troubleshooting',
                badge: 'badge-critical',
                title: `${t.code ? `[${t.code}] ` : ''}${t.title}`,
                sub: PRODUCT_MAP[t.productId]?.shortName || t.productId,
                action: () => {
                  this.filters.productId = t.productId;
                  this.filters.tsQuery = '';
                  close();
                  this.navigate('troubleshooting', { productId: t.productId, selectedId: t.id });
                }
              });
            }
          }

          // Manuals & Reagent IFUs by title / version / notes
          for (const m of this.state.manuals || []) {
            if (normalizeText(`${m.title} ${m.version || ''} ${m.notes || ''} ${m.fileName || ''}`).includes(normQ)) {
              rows.push({
                kind: m.category === 'reagent_ifu' ? 'IFU Hóa chất' : m.category === 'service_manual' ? 'Service Manual' : 'PDF Manual',
                badge: m.category === 'reagent_ifu' ? 'badge-warning' : 'badge-info',
                title: m.title,
                sub: `${PRODUCT_MAP[m.productId]?.shortName || 'CLSI / EUCAST'}${m.version ? ` • ${m.version}` : ''}`,
                action: () => {
                  close();
                  openPdfViewer(m, 1);
                }
              });
            }
          }

          // PDF pages
          const pdfHits = searchIndexedPdfPages(q, this.state.manuals, this.state.pdfPages, { limit: 6 });
          for (const h of pdfHits) {
            rows.push({
              kind: `PDF Trang ${h.page}`,
              badge: 'badge-info',
              title: h.manualTitle,
              sub: h.snippet.slice(0, 120),
              action: () => {
                const m = this.state.manuals.find((x) => x.id === h.manualId);
                close();
                if (m) openPdfViewer(m, h.page, { highlightQuery: q });
              }
            });
          }

          // Breakpoints
          for (const b of this.state.breakpoints) {
            if (normalizeText(`${b.standard} ${b.organism} ${b.antibiotic} ${b.notes}`).includes(normQ)) {
              rows.push({
                kind: b.standard,
                badge: b.standard === 'EUCAST' ? 'badge-success' : 'badge-info',
                title: `${b.organism} — ${b.antibiotic}`,
                sub: `MIC: S ${b.micS} | I ${b.micI} | R ${b.micR}`,
                action: () => {
                  close();
                  this.navigate('clsi');
                }
              });
            }
          }

          if (rows.length === 0) {
            resBox.innerHTML = `<div class="form-hint" style="text-align:center; padding:18px;">Không tìm thấy kết quả khớp "${escapeHTML(q)}".</div>`;
            return;
          }

          resBox.innerHTML = rows
            .slice(0, 14)
            .map(
              (r, idx) => `
              <button class="card card-interactive cmd-row" data-idx="${idx}" style="padding:10px 12px; text-align:left; display:flex; flex-direction:column; gap:3px;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="badge ${r.badge}">${escapeHTML(r.kind)}</span>
                  <strong style="font-size:13.5px;">${escapeHTML(r.title)}</strong>
                </div>
                <span style="font-size:12px; color:var(--text-secondary);">${escapeHTML(r.sub)}</span>
              </button>
            `
            )
            .join('');

          resBox.querySelectorAll('.cmd-row').forEach((btn) => {
            btn.addEventListener('click', () => rows[Number(btn.dataset.idx)].action());
          });
        });
      }
    });
  },

  registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (reloaded) return;
        reloaded = true;
        window.location.reload();
      });
      navigator.serviceWorker
        .register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => reg.update().catch(() => {}))
        .catch(() => {});
    }
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
