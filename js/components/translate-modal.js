// Hộp thoại dịch nhanh sang Tiếng Việt cho bất kỳ nội dung văn bản / ghi chú / thẻ Troubleshooting / FSCA nào

import { icon } from './icons.js';
import { openModal, showToast } from './toast.js';
import { translateToVietnamese } from '../services/translate-service.js';
import { escapeHTML } from '../services/pdf-service.js';

export function openTranslateTextModal({ title = 'Dịch sang Tiếng Việt', sourceText = '' }) {
  const bodyHTML = `
    <div style="display:flex; flex-direction:column; gap:12px;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
        <span class="badge badge-info" id="tm-engine-badge">Đang dịch sang Tiếng Việt...</span>
        <div style="display:flex; gap:6px;">
          <button class="btn btn-secondary btn-sm" id="tm-retranslate-btn">${icon('refresh', 14)} Dịch lại</button>
          <button class="btn btn-primary btn-sm" id="tm-copy-btn">${icon('copy', 14)} Sao chép bản dịch</button>
        </div>
      </div>

      <div class="grid-2" style="gap:12px;">
        <div class="form-group">
          <label>Nội dung gốc</label>
          <textarea class="textarea" id="tm-source" style="min-height:240px; font-size:13px;">${escapeHTML(sourceText)}</textarea>
        </div>
        <div class="form-group">
          <label>Bản dịch Tiếng Việt</label>
          <textarea class="textarea" id="tm-target" style="min-height:240px; font-size:13.5px;" placeholder="Đang xử lý dịch thuật..."></textarea>
        </div>
      </div>
      <div class="form-hint">
        💡 Nếu bạn đã nhập <strong>Gemini / OpenAI API Key</strong> trong mục Cài đặt, hệ thống sẽ dịch bằng AI chuyên sâu thuật ngữ bioMérieux &amp; CLSI/EUCAST; nếu chưa nhập, hệ thống tự động dùng Google Dịch miễn phí.
      </div>
    </div>
  `;

  openModal({
    title: `${title} (Dịch Tiếng Việt)`,
    size: 'lg',
    bodyHTML,
    onMount: (root) => {
      const badgeEl = root.querySelector('#tm-engine-badge');
      const srcEl = root.querySelector('#tm-source');
      const tgtEl = root.querySelector('#tm-target');
      const reBtn = root.querySelector('#tm-retranslate-btn');

      const run = async () => {
        const text = srcEl.value.trim();
        if (!text) return;
        reBtn.disabled = true;
        badgeEl.textContent = '⏳ Đang dịch sang Tiếng Việt...';
        tgtEl.value = '';
        try {
          const { translatedText, engine } = await translateToVietnamese(text);
          tgtEl.value = translatedText;
          badgeEl.textContent = `Hoàn tất • ${engine}`;
          badgeEl.className = 'badge badge-success';
        } catch (err) {
          badgeEl.textContent = 'Lỗi dịch thuật';
          badgeEl.className = 'badge badge-critical';
          tgtEl.value = `⚠️ ${err.message}`;
          showToast(err.message, 'error', 4500);
        } finally {
          reBtn.disabled = false;
        }
      };

      reBtn.addEventListener('click', run);
      root.querySelector('#tm-copy-btn').addEventListener('click', () => {
        if (!tgtEl.value.trim()) return;
        navigator.clipboard?.writeText(tgtEl.value);
        showToast('Đã sao chép bản dịch Tiếng Việt!', 'success');
      });

      run();
    }
  });
}
