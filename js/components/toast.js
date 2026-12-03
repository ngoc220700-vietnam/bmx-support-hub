// Hệ thống thông báo Toast và hộp thoại Modal dùng chung

import { icon } from './icons.js';

export function showToast(message, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  const iconName = type === 'success' ? 'check' : type === 'error' ? 'alert' : 'sparkles';
  el.innerHTML = `<span class="toast-icon">${icon(iconName, 16)}</span><span class="toast-msg">${message}</span>`;
  container.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 250);
  }, duration);
}

export function openModal({ title, bodyHTML, size = 'md', onMount = null }) {
  closeModal();
  const overlay = document.createElement('div');
  overlay.id = 'app-modal-overlay';
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-dialog modal-${size}" role="dialog" aria-modal="true">
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="btn-icon" id="modal-close-btn" title="Đóng">${icon('x', 20)}</button>
      </div>
      <div class="modal-body" id="modal-body-slot">${bodyHTML}</div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  const close = () => closeModal();
  overlay.querySelector('#modal-close-btn').addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  const onKey = (e) => {
    if (e.key === 'Escape') {
      close();
      document.removeEventListener('keydown', onKey);
    }
  };
  document.addEventListener('keydown', onKey);

  if (onMount) {
    onMount(overlay.querySelector('#modal-body-slot'), close);
  }
  return close;
}

export function closeModal() {
  const existing = document.getElementById('app-modal-overlay');
  if (existing) existing.remove();
  document.body.style.overflow = '';
}
