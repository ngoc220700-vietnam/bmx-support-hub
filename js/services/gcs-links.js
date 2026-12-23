// Tiện ích liên kết trực tiếp tới các công cụ nội bộ trên GCS Portal (bioMérieux)
// Chỉ điều hướng hợp lệ sang trang chính chủ (yêu cầu phiên SSO bioMérieux) — không lưu hay sao chép thuật toán nội bộ.

import { showToast } from '../components/toast.js';

const GCS_PWGEN_STORAGE_KEY = 'bmx_gcs_pwgen_url_v1';
export const DEFAULT_GCS_PWGEN_URL = 'https://gcs.biomerieux.fr/password_generator.php';

export function getGcsPwGenUrl() {
  try {
    const saved = String(localStorage.getItem(GCS_PWGEN_STORAGE_KEY) || '').trim();
    if (saved && /^https?:\/\//i.test(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return DEFAULT_GCS_PWGEN_URL;
}

export function saveGcsPwGenUrl(rawUrl) {
  const cleaned = String(rawUrl || '').trim();
  if (!cleaned) {
    localStorage.removeItem(GCS_PWGEN_STORAGE_KEY);
    return DEFAULT_GCS_PWGEN_URL;
  }
  if (!/^https?:\/\//i.test(cleaned)) {
    throw new Error('Đường dẫn phải bắt đầu bằng https:// hoặc http://');
  }
  localStorage.setItem(GCS_PWGEN_STORAGE_KEY, cleaned);
  return cleaned;
}

// Sao chép nhanh S/N (nếu có) trước khi mở GCS Password Generator (gọi từ thẻ <a> hoặc nút bấm)
export function notifyGcsPasswordCopy({ serialNumber = '', moduleName = '' } = {}) {
  const sn = String(serialNumber || '').trim();
  if (sn) {
    navigator.clipboard?.writeText(sn).catch(() => {});
    showToast(`Đã sao chép S/N "${sn}" — dán vào GCS Password Generator!`, 'success', 3200);
  } else if (moduleName) {
    showToast(`Đang mở GCS Password Generator cho ${moduleName}...`, 'info', 2200);
  }
}

export function openGcsPasswordGenerator(ctx = {}) {
  notifyGcsPasswordCopy(ctx);
  window.open(getGcsPwGenUrl(), '_blank', 'noopener,noreferrer');
}
