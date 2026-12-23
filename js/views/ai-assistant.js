// Trợ lý AI Hỏi-Đáp dựa trên tài liệu Manual PDF, Troubleshooting, Service Log & CLSI/EUCAST (Local RAG)

import { PRODUCTS } from '../data/products.js';
import { icon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { openPdfViewer, downloadManualPdf } from '../components/pdf-viewer.js';
import { askAIAssistant } from '../services/ai-service.js';
import { escapeHTML } from '../services/pdf-service.js';
import { STORES, putItem, clearStore, generateId } from '../services/db.js';

function formatBasicMarkdown(text = '') {
  let html = escapeHTML(text);
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/`([^`]+)`/g, '<code class="code-chip">$1</code>');
  html = html.replace(/\n/g, '<br/>');
  return html;
}

const STARTER_PROMPTS = [
  'Tóm tắt FSCA FA-TWD-000064 và quy tắc bioART cho thẻ VITEK 2 AST GN (423934, 424501)',
  'VITEK 2 Compact báo lỗi Vacuum Filling Timeout thì kiểm tra những gì trước?',
  'So sánh ngưỡng MIC Meropenem của Enterobacterales giữa CLSI và EUCAST',
  'Proteus mirabilis có đề kháng tự nhiên với kháng sinh nào theo VITEK 2 AES?'
];

export function renderAIAssistant(container, app, options = {}) {
  let scope = options.scope || 'all';
  let isSending = false;

  const draw = () => {
    const aiConfig = app.state.aiConfig || {};
    const hasKey = Boolean(aiConfig.apiKey && aiConfig.apiKey.trim());
    const messages = (app.state.chatHistory || []).slice().sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));

    container.innerHTML = `
      <div class="page-header" style="margin-bottom:14px;">
        <div>
          <h1>Trợ lý AI Hỏi-Đáp Tài liệu (Manual RAG)</h1>
          <p>Tự động truy xuất nội dung từ các trang PDF Manual bạn đã nạp, kho Troubleshooting và bảng CLSI / EUCAST.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary btn-sm" id="ai-export-gemini-gem" style="color:#6D28D9; border-color:rgba(124,58,237,0.35);">${icon('sparkles', 15)} Gắn vào Gemini Pro (Gem)</button>
          <button class="btn btn-secondary btn-sm" id="ai-open-settings">${icon('settings', 15)} ${hasKey ? `Đang dùng ${aiConfig.provider === 'openai' ? 'OpenAI API' : 'Gemini API'}` : 'Cấu hình API Key'}</button>
          ${messages.length > 0 ? `<button class="btn btn-ghost btn-sm" id="ai-clear-chat">${icon('trash', 15)} Xóa hội thoại</button>` : ''}
        </div>
      </div>

      <div class="chat-shell">
        <div class="chat-header">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span style="font-size:12.5px; font-weight:700; color:var(--text-secondary);">Phạm vi tra cứu:</span>
            <select class="select" id="ai-scope-select" style="width:210px; padding:5px 10px;">
              <option value="all" ${scope === 'all' ? 'selected' : ''}>Tất cả thiết bị & CLSI/EUCAST</option>
              ${PRODUCTS.map((p) => `<option value="${p.id}" ${scope === p.id ? 'selected' : ''}>Chỉ ${escapeHTML(p.shortName)}</option>`).join('')}
              <option value="clsi_eucast" ${scope === 'clsi_eucast' ? 'selected' : ''}>Chỉ CLSI & EUCAST</option>
            </select>
          </div>
          <div style="font-size:12px; color:var(--text-muted);">
            Nguồn sẵn có: <strong>${app.state.manuals.length}</strong> PDF (${app.state.pdfPages.length} trang) • <strong>${app.state.troubleshooting.length}</strong> lỗi • <strong>${app.state.breakpoints.length}</strong> ngưỡng AST
          </div>
        </div>

        <div class="chat-messages" id="ai-chat-messages">
          ${messages.length === 0
            ? `<div style="margin:auto; text-align:center; max-width:620px; padding:20px;">
                <div style="width:52px;height:52px;border-radius:14px;background:var(--brand-soft);color:var(--brand-primary);display:inline-grid;place-items:center;margin-bottom:10px;">
                  ${icon('sparkles', 26)}
                </div>
                <h3 style="margin:0 0 6px;">Hỏi bất kỳ lỗi máy bioMérieux hoặc tiêu chuẩn CLSI/EUCAST</h3>
                <p style="font-size:13px; color:var(--text-secondary); margin:0 0 16px;">
                  ${hasKey
                    ? 'AI sẽ tự động tìm các trang liên quan nhất trong Manual PDF & kho lỗi của bạn để tổng hợp hướng dẫn chi tiết có trích dẫn số trang.'
                    : 'Bạn chưa nhập API Key — hiện đang hoạt động ở <strong>Chế độ Tra cứu thông minh cục bộ</strong> (tìm trực tiếp trong Manual PDF & kho dữ liệu miễn phí). Nhập Gemini API Key trong Cài đặt để bật AI tổng hợp câu trả lời.'}
                </p>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:8px; text-align:left;">
                  ${STARTER_PROMPTS.map((q) => `
                    <button class="card card-interactive starter-q-btn" data-q="${escapeHTML(q)}" style="padding:10px 12px; font-size:12.5px; text-align:left;">
                      "${escapeHTML(q)}"
                    </button>
                  `).join('')}
                </div>
              </div>`
            : messages.map((msg) => renderChatBubble(msg)).join('')
          }
          ${isSending ? `<div class="chat-msg assistant"><em>Đang tra cứu tài liệu và tổng hợp câu trả lời...</em></div>` : ''}
        </div>

        <form class="chat-composer" id="ai-chat-form">
          <input type="text" class="input" id="ai-question-input" placeholder="Nhập câu hỏi về mã lỗi, bảo trì máy hoặc CLSI/EUCAST..." value="${escapeHTML(options.prefillQuestion || '')}" ${isSending ? 'disabled' : ''} />
          <button type="submit" class="btn btn-primary" ${isSending ? 'disabled' : ''}>${icon('send', 16)} Gửi</button>
        </form>
      </div>
    `;

    // Scroll to bottom
    const msgBox = container.querySelector('#ai-chat-messages');
    msgBox.scrollTop = msgBox.scrollHeight;

    container.querySelector('#ai-export-gemini-gem')?.addEventListener('click', () => {
      app.navigate('settings');
      setTimeout(() => {
        document.getElementById('settings-gemini-gem-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    });
    container.querySelector('#ai-open-settings').addEventListener('click', () => app.navigate('settings'));
    container.querySelector('#ai-scope-select').addEventListener('change', (e) => {
      scope = e.target.value;
    });

    const clearBtn = container.querySelector('#ai-clear-chat');
    if (clearBtn) {
      clearBtn.addEventListener('click', async () => {
        await clearStore(STORES.CHAT_HISTORY);
        await app.reloadState();
        draw();
      });
    }

    const sendQuestion = async (text) => {
      const q = (text || '').trim();
      if (!q || isSending) return;
      options.prefillQuestion = '';
      isSending = true;

      const userMsg = {
        id: generateId('msg'),
        role: 'user',
        content: q,
        createdAt: new Date().toISOString()
      };
      await putItem(STORES.CHAT_HISTORY, userMsg);
      await app.reloadState();
      draw();

      try {
        const res = await askAIAssistant(q, app.state, app.state.aiConfig, scope);
        const botMsg = {
          id: generateId('msg'),
          role: 'assistant',
          content: res.answer,
          citations: res.citations,
          mode: res.mode,
          createdAt: new Date().toISOString()
        };
        await putItem(STORES.CHAT_HISTORY, botMsg);
        await app.reloadState();
      } catch (err) {
        const errMsg = {
          id: generateId('msg'),
          role: 'assistant',
          content: `⚠️ **Không gọi được AI API:** ${err.message}\n\nHãy kiểm tra lại API Key / Model trong mục **Cài đặt & Cloud**.`,
          citations: [],
          createdAt: new Date().toISOString()
        };
        await putItem(STORES.CHAT_HISTORY, errMsg);
        await app.reloadState();
        showToast(err.message, 'error');
      } finally {
        isSending = false;
        draw();
      }
    };

    container.querySelector('#ai-chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      sendQuestion(container.querySelector('#ai-question-input').value);
    });

    container.querySelectorAll('.starter-q-btn').forEach((btn) => {
      btn.addEventListener('click', () => sendQuestion(btn.dataset.q));
    });

    // Citation deep links
    container.querySelectorAll('.citation-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const type = chip.dataset.ctype;
        if (type === 'manual_page' || type === 'manual_doc') {
          const m = app.state.manuals.find((x) => x.id === chip.dataset.manualId);
          if (m) openPdfViewer(m, Number(chip.dataset.page) || 1);
          else showToast('Không tìm thấy tài liệu PDF trong thư viện.', 'error');
        } else if (type === 'troubleshooting') {
          app.filters.productId = chip.dataset.productId || 'all';
          app.navigate('troubleshooting');
        } else if (type === 'safety_notice') {
          app.navigate('fsca');
        } else if (type === 'breakpoint' || type === 'intrinsic_rule') {
          app.navigate('clsi');
        } else if (type === 'service_log') {
          app.navigate('logs');
        }
      });
    });

    container.querySelectorAll('.btn-ai-dl-pdf').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const m = app.state.manuals.find((x) => x.id === btn.dataset.manualId);
        if (!m || btn.disabled) return;
        btn.disabled = true;
        try {
          await downloadManualPdf(m);
        } finally {
          btn.disabled = false;
        }
      });
    });
  };

  draw();
}

function renderChatBubble(msg) {
  const isUser = msg.role === 'user';
  const citations = msg.citations || [];
  return `
    <div class="chat-msg ${isUser ? 'user' : 'assistant'}">
      <div>${isUser ? escapeHTML(msg.content) : formatBasicMarkdown(msg.content)}</div>
      ${!isUser && citations.length > 0 ? `
        <div class="chat-citations">
          ${citations.slice(0, 6).map((c) => {
            const isPdf = c.type === 'manual_page' || c.type === 'manual_doc';
            return `
              <span style="display:inline-flex; align-items:center; gap:3px;">
                <button class="citation-chip" data-ctype="${c.type}" data-manual-id="${c.manualId || ''}" data-page="${c.page || 1}" data-product-id="${c.productId || ''}">
                  ${icon(isPdf ? 'book' : c.type === 'troubleshooting' ? 'wrench' : c.type === 'safety_notice' ? 'alert' : 'microscope', 13)}
                  <span>${escapeHTML(c.title)}</span>
                </button>
                ${isPdf && c.manualId ? `<button type="button" class="citation-chip btn-ai-dl-pdf" data-manual-id="${c.manualId}" title="Tải PDF này về máy" style="padding:4px 7px;">${icon('download', 12)}</button>` : ''}
              </span>
            `;
          }).join('')}
        </div>
      ` : ''}
    </div>
  `;
}
