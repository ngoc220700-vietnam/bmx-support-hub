// Bộ điều khiển chính của ứng dụng SPA bMX Clinical & Field Support Hub

import { PRODUCTS, PRODUCT_MAP } from './data/products.js';
import { STORES, initializeDatabase, getAll, getSetting, setSetting } from './services/db.js';
import { searchIndexedPdfPages, escapeHTML, normalizeText } from './services/pdf-service.js';
import { icon } from './components/icons.js';
import { openModal } from './components/toast.js';
import { openPdfViewer } from './components/pdf-viewer.js';

import { renderDashboard } from './views/dashboard.js';
import { renderTroubleshooting } from './views/troubleshooting.js';
import { renderFscaCsn } from './views/fsca-csn.js';
import { renderManuals } from './views/manuals.js';
import { renderServiceLogs } from './views/service-logs.js';
import { renderClsiEucast } from './views/clsi-eucast.js';
import { renderAIAssistant } from './views/ai-assistant.js';
import { renderSettings } from './views/settings.js';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Tổng quan', icon: 'home', mobile: true },
  { id: 'troubleshooting', label: 'Troubleshooting', icon: 'wrench', mobile: true },
  { id: 'fsca', label: 'FSCA & CSN', icon: 'alert', mobile: true },
  { id: 'manuals', label: 'Manual & IFU', icon: 'book', mobile: true },
  { id: 'clsi', label: 'CLSI & EUCAST', icon: 'microscope', mobile: true },
  { id: 'logs', label: 'Service Logs', icon: 'clipboard', mobile: false },
  { id: 'ai', label: 'Trợ lý AI RAG', icon: 'sparkles', mobile: false },
  { id: 'settings', label: 'Cài đặt & Cloud', icon: 'settings', mobile: false }
];

const app = {
  currentView: 'dashboard',
  filters: {
    productId: 'all',
    manualProductId: 'all',
    manualCategory: 'all',
    fscaProductId: 'all',
    fscaQuery: '',
    tsQuery: ''
  },
  state: {
    troubleshooting: [],
    safetyNotices: [],
    manuals: [],
    pdfPages: [],
    serviceLogs: [],
    breakpoints: [],
    intrinsicRules: [],
    chatHistory: [],
    aiConfig: {},
    supabaseConfig: {},
    theme: 'light'
  },

  async init() {
    await initializeDatabase();
    await this.reloadState();
    this.applyTheme(this.state.theme || 'light');
    this.renderShell();
    this.bindGlobalShortcuts();
    this.navigate('dashboard');
    this.registerServiceWorker();
  },

  async reloadState() {
    const [
      troubleshooting,
      safetyNotices,
      manuals,
      pdfPages,
      serviceLogs,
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
      getAll(STORES.BREAKPOINTS),
      getAll(STORES.INTRINSIC_RULES),
      getAll(STORES.CHAT_HISTORY),
      getSetting('ai_config', { provider: 'gemini', model: 'gemini-2.5-flash', apiKey: '', baseUrl: '' }),
      getSetting('supabase_config', { url: '', anonKey: '' }),
      getSetting('theme', 'light')
    ]);

    this.state = {
      troubleshooting,
      safetyNotices,
      manuals,
      pdfPages,
      serviceLogs,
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

            <div class="nav-section-label" style="margin-top:10px;">7 Hệ thống bioMérieux</div>
            ${PRODUCTS.map((p) => `
              <button class="nav-item sidebar-product-btn" data-pid="${p.id}">
                <span class="sidebar-product-dot" style="background:${p.accent};"></span>
                <span>${escapeHTML(p.shortName)}</span>
              </button>
            `).join('')}
          </nav>
          <div class="sidebar-footer">
            <button class="cloud-pill" id="sidebar-cloud-pill" title="Mở cài đặt Cloud Supabase">
              <span class="dot"></span>
              <span id="sidebar-cloud-label">Chế độ Cục bộ</span>
            </button>
            <span style="font-size:11px;">v1.0 PWA</span>
          </div>
        </aside>

        <div class="main-area">
          <header class="topbar">
            <div class="topbar-left">
              <button class="btn-icon mobile-menu-btn" id="mobile-menu-btn" aria-label="Mở menu">${icon('menu', 20)}</button>
              <button class="global-search-trigger" id="global-search-btn">
                ${icon('search', 16)}
                <span>Tìm nhanh mã lỗi, trang PDF Manual, CLSI/EUCAST...</span>
                <kbd>Ctrl K</kbd>
              </button>
            </div>
            <div class="topbar-actions">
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
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const closeDrawer = () => {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
    };

    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      sidebar.classList.toggle('open');
      backdrop.classList.toggle('open');
    });
    backdrop.addEventListener('click', closeDrawer);

    root.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        this.navigate(btn.dataset.view);
      });
    });

    root.querySelectorAll('.sidebar-product-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        this.filters.productId = btn.dataset.pid;
        this.navigate('troubleshooting');
      });
    });

    document.getElementById('theme-toggle-btn').addEventListener('click', () => this.toggleTheme());
    document.getElementById('topbar-ai-btn').addEventListener('click', () => this.navigate('ai'));
    document.getElementById('sidebar-cloud-pill').addEventListener('click', () => {
      closeDrawer();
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
    const configured = Boolean(this.state.supabaseConfig?.url && this.state.supabaseConfig?.anonKey);
    pill.classList.toggle('online', configured);
    label.textContent = configured ? 'Cloud Supabase' : 'Lưu cục bộ (Offline)';
  },

  navigate(viewId, options = {}) {
    this.currentView = viewId;
    document.querySelectorAll('[data-view]').forEach((el) => {
      el.classList.toggle('active', el.dataset.view === viewId);
    });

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
      case 'logs':
        renderServiceLogs(main, this);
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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.openCommandPalette();
      }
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

          // FSCA / CSN Safety Notices
          for (const sn of this.state.safetyNotices || []) {
            const refText = (sn.affectedItems || []).map((i) => `${i.ref} ${i.name} ${i.detail}`).join(' ');
            if (normalizeText(`${sn.type} ${sn.refNumber} ${sn.secondaryRef} ${sn.title} ${sn.summary} ${refText}`).includes(normQ)) {
              rows.push({
                kind: `${sn.type} ${sn.refNumber}`,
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
