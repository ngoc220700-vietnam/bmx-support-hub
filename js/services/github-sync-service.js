// Dịch vụ Tự động Đồng bộ 2 chiều lên GitHub Pages & Kho Tri Thức Gemini (GitHub Git Data API)
// BẢO MẬT: Personal Access Token (PAT) CHỈ lưu cục bộ trên trình duyệt chủ sở hữu (localStorage),
// tuyệt đối KHÔNG lưu trong mã nguồn hay commit lên repository công khai.

import { STORES, getById, putItem, putMany, deleteItem } from './db.js';
import {
  buildServiceLogsOnlyMarkdown,
  buildUnifiedGeminiMarkdown
} from './gemini-export-service.js';

const STORAGE_KEY = 'bmx_hub_github_sync_v1';
const DELETED_KEY = 'bmx_hub_deleted_logs_v1';
const DELETED_TS_KEY = 'bmx_hub_deleted_ts_v1';
const DELETED_IB_KEY = 'bmx_hub_deleted_ib_v1';
const DELETED_CONTACT_KEY = 'bmx_hub_deleted_contacts_v1';

export const DEFAULT_GITHUB_SYNC_CONFIG = {
  owner: 'ngoc220700-vietnam',
  repo: 'bmx-support-hub',
  branch: 'main',
  token: '',
  autoSync: true,
  syncFullKnowledge: true,
  lastSyncedAt: '',
  lastCommitSha: '',
  lastError: '',
  pendingSync: false
};

export const LIVE_SERVICE_LOGS_JSON_URL =
  'https://ngoc220700-vietnam.github.io/bmx-support-hub/data/service-logs.json';
export const LIVE_GEMINI_LOGS_MD_URL =
  'https://ngoc220700-vietnam.github.io/bmx-support-hub/knowledge/service-logs-latest.md';
export const LIVE_GEMINI_FULL_MD_URL =
  'https://ngoc220700-vietnam.github.io/bmx-support-hub/knowledge/bMX_Hub_Full_Knowledge.md';

export function getGitHubSyncConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      ...DEFAULT_GITHUB_SYNC_CONFIG,
      ...parsed,
      owner: String(parsed.owner || DEFAULT_GITHUB_SYNC_CONFIG.owner).trim(),
      repo: String(parsed.repo || DEFAULT_GITHUB_SYNC_CONFIG.repo).trim(),
      branch: String(parsed.branch || DEFAULT_GITHUB_SYNC_CONFIG.branch).trim(),
      token: String(parsed.token || '').trim(),
      autoSync: parsed.autoSync !== undefined ? Boolean(parsed.autoSync) : true,
      syncFullKnowledge: parsed.syncFullKnowledge !== undefined ? Boolean(parsed.syncFullKnowledge) : true
    };
  } catch {
    return { ...DEFAULT_GITHUB_SYNC_CONFIG };
  }
}

export function saveGitHubSyncConfig(patch = {}) {
  const cur = getGitHubSyncConfig();
  const next = {
    ...cur,
    ...patch,
    owner: String(patch.owner !== undefined ? patch.owner : cur.owner).trim() || DEFAULT_GITHUB_SYNC_CONFIG.owner,
    repo: String(patch.repo !== undefined ? patch.repo : cur.repo).trim() || DEFAULT_GITHUB_SYNC_CONFIG.repo,
    branch: String(patch.branch !== undefined ? patch.branch : cur.branch).trim() || DEFAULT_GITHUB_SYNC_CONFIG.branch,
    token: String(patch.token !== undefined ? patch.token : cur.token).trim()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function isGitHubSyncConfigured() {
  const cfg = getGitHubSyncConfig();
  return Boolean(cfg.token && cfg.owner && cfg.repo);
}

// Tạo mã ghép nối nhanh 1 dòng (chỉ dùng nội bộ giữa các thiết bị của chủ sở hữu — KHÔNG chia sẻ công khai)
export function exportSyncPairingCode() {
  const cfg = getGitHubSyncConfig();
  if (!cfg.token) throw new Error('Chưa lưu GitHub Token trên thiết bị này.');
  const payload = JSON.stringify({
    o: cfg.owner,
    r: cfg.repo,
    b: cfg.branch,
    t: cfg.token,
    a: cfg.autoSync ? 1 : 0,
    f: cfg.syncFullKnowledge ? 1 : 0
  });
  const encoded = btoa(unescape(encodeURIComponent(payload)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return `bmx-sync:${encoded}`;
}

export function buildSyncMagicUrl() {
  const code = exportSyncPairingCode();
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}#bmx_sync=${encodeURIComponent(code)}`;
}

export function importSyncPairingCode(rawInput) {
  let str = String(rawInput || '').trim();
  if (!str) throw new Error('Vui lòng dán Mã ghép nối hoặc Link đồng bộ.');
  // Hỗ trợ dán cả Link đầy đủ chứa #bmx_sync=... hoặc mã bmx-sync:...
  const hashIdx = str.indexOf('#bmx_sync=');
  if (hashIdx >= 0) {
    str = decodeURIComponent(str.slice(hashIdx + '#bmx_sync='.length).split('&')[0]);
  }
  if (!str.startsWith('bmx-sync:')) {
    throw new Error('Mã ghép nối không đúng định dạng (phải bắt đầu bằng "bmx-sync:").');
  }
  const b64 = str.slice('bmx-sync:'.length).replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const parsed = JSON.parse(decodeURIComponent(escape(atob(pad))));
  if (!parsed?.t) throw new Error('Mã ghép nối bị thiếu Token.');
  return saveGitHubSyncConfig({
    owner: parsed.o || DEFAULT_GITHUB_SYNC_CONFIG.owner,
    repo: parsed.r || DEFAULT_GITHUB_SYNC_CONFIG.repo,
    branch: parsed.b || DEFAULT_GITHUB_SYNC_CONFIG.branch,
    token: parsed.t,
    autoSync: parsed.a !== 0,
    syncFullKnowledge: parsed.f !== 0
  });
}

// Tự động nhận diện & kích hoạt cấu hình khi mở Link ghép nối 1 chạm (#bmx_sync=...), xóa ngay khỏi thanh địa chỉ
export function consumeSyncHashFromUrl() {
  try {
    const hash = window.location.hash || '';
    if (!hash.includes('bmx_sync=')) return null;
    const cfg = importSyncPairingCode(hash);
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    } else {
      window.location.hash = '';
    }
    return cfg;
  } catch {
    return null;
  }
}

export function getDeletedLogIds() {
  try {
    const raw = localStorage.getItem(DELETED_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter(Boolean) : [];
  } catch {
    return [];
  }
}

export function recordDeletedLogId(id) {
  if (!id) return;
  const set = new Set(getDeletedLogIds());
  set.add(String(id));
  localStorage.setItem(DELETED_KEY, JSON.stringify(Array.from(set).slice(-200)));
}

export function unrecordDeletedLogId(id) {
  if (!id) return;
  const next = getDeletedLogIds().filter((x) => x !== String(id));
  localStorage.setItem(DELETED_KEY, JSON.stringify(next));
}

export function getDeletedTsIds() {
  try {
    const raw = localStorage.getItem(DELETED_TS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter(Boolean) : [];
  } catch {
    return [];
  }
}

export function recordDeletedTsId(id) {
  if (!id) return;
  const set = new Set(getDeletedTsIds());
  set.add(String(id));
  localStorage.setItem(DELETED_TS_KEY, JSON.stringify(Array.from(set).slice(-200)));
}

export function unrecordDeletedTsId(id) {
  if (!id) return;
  const next = getDeletedTsIds().filter((x) => x !== String(id));
  localStorage.setItem(DELETED_TS_KEY, JSON.stringify(next));
}

export function getDeletedIbIds() {
  try {
    const raw = localStorage.getItem(DELETED_IB_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter(Boolean) : [];
  } catch {
    return [];
  }
}

export function recordDeletedIbId(id) {
  if (!id) return;
  const set = new Set(getDeletedIbIds());
  set.add(String(id));
  localStorage.setItem(DELETED_IB_KEY, JSON.stringify(Array.from(set).slice(-200)));
}

export function unrecordDeletedIbId(id) {
  if (!id) return;
  const next = getDeletedIbIds().filter((x) => x !== String(id));
  localStorage.setItem(DELETED_IB_KEY, JSON.stringify(next));
}

export function getDeletedContactIds() {
  try {
    const raw = localStorage.getItem(DELETED_CONTACT_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter(Boolean) : [];
  } catch {
    return [];
  }
}

export function recordDeletedContactId(id) {
  if (!id) return;
  const set = new Set(getDeletedContactIds());
  set.add(String(id));
  localStorage.setItem(DELETED_CONTACT_KEY, JSON.stringify(Array.from(set).slice(-300)));
}

export function unrecordDeletedContactId(id) {
  if (!id) return;
  const next = getDeletedContactIds().filter((x) => x !== String(id));
  localStorage.setItem(DELETED_CONTACT_KEY, JSON.stringify(next));
}

function ghHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json'
  };
}

async function ghFetchJson(url, token, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      ...ghHeaders(token),
      ...(options.headers || {})
    }
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }
  if (!res.ok) {
    const msg = data?.message || `HTTP ${res.status}`;
    const err = new Error(`GitHub API (${res.status}): ${msg}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export async function testGitHubConnection(cfgInput = null) {
  const cfg = cfgInput ? { ...getGitHubSyncConfig(), ...cfgInput } : getGitHubSyncConfig();
  if (!cfg.token) throw new Error('Vui lòng nhập GitHub Personal Access Token (PAT).');
  const data = await ghFetchJson(
    `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`,
    cfg.token
  );
  if (data?.permissions && data.permissions.push === false) {
    throw new Error('Token chỉ có quyền đọc (read-only), cần quyền Contents: Read & Write (hoặc scope repo).');
  }
  return {
    fullName: data.full_name,
    defaultBranch: data.default_branch,
    private: Boolean(data.private)
  };
}

function sanitizeLogsForGit(logs) {
  const sorted = [...(logs || [])]
    .map((l) => {
      const imgs = Array.isArray(l.images)
        ? l.images.filter((src) => typeof src === 'string' && src.length <= 350000)
        : [];
      const pdfs = Array.isArray(l.pdfAttachments)
        ? l.pdfAttachments
            .filter((p) => p && p.id && p.name)
            .slice(0, 3)
            .map((p) => ({
              id: String(p.id),
              name: String(p.name),
              size: Number(p.size) || 0,
              ...(p.syncedPath ? { syncedPath: String(p.syncedPath) } : {})
            }))
        : [];
      return {
        id: String(l.id),
        date: String(l.date || ''),
        productId: String(l.productId || 'vitek2'),
        ...(l.modelId ? { modelId: String(l.modelId) } : {}),
        customer: String(l.customer || ''),
        serialNumber: String(l.serialNumber || ''),
        jobType: String(l.jobType || 'Troubleshooting'),
        status: String(l.status || 'resolved'),
        summary: String(l.summary || ''),
        details: String(l.details || ''),
        partsUsed: String(l.partsUsed || ''),
        durationHours: Number(l.durationHours) || 0,
        images: imgs,
        ...(pdfs.length > 0 ? { pdfAttachments: pdfs } : {}),
        createdAt: String(l.createdAt || new Date().toISOString()),
        updatedAt: String(l.updatedAt || l.createdAt || new Date().toISOString())
      };
    })
    .sort(
      (a, b) =>
        (b.date || '').localeCompare(a.date || '') ||
        (b.updatedAt || '').localeCompare(a.updatedAt || '') ||
        (b.createdAt || '').localeCompare(a.createdAt || '') ||
        (a.id || '').localeCompare(b.id || '')
    );

  // Khử trùng lặp theo nội dung (ngày + thiết bị + khách hàng + tóm tắt) trước khi ghi lên GitHub
  const seenFp = new Set();
  const deduped = [];
  for (const item of sorted) {
    const fp = `${item.date}|${item.productId}|${item.customer.trim().toLowerCase()}|${item.summary.trim().toLowerCase()}`;
    if (seenFp.has(fp)) continue;
    seenFp.add(fp);
    deduped.push(item);
  }
  return deduped;
}

function buildSeedLogsJsSource(logs) {
  return (
    `// Nhật ký ca xử lý thực tế (Service Logs) — tự động đồng bộ từ bMX Support Hub\n\n` +
    `export const SEED_SERVICE_LOGS = ${JSON.stringify(logs, null, 2)};\n`
  );
}

function sanitizeInstalledBaseForGit(items) {
  return [...(items || [])]
    .filter((x) => x && x.id)
    .map((x) => ({
      id: String(x.id),
      customer: String(x.customer || '').trim(),
      province: String(x.province || '').trim(),
      productId: String(x.productId || 'other').trim(),
      modelId: String(x.modelId || '').trim(),
      moduleName: String(x.moduleName || '').trim(),
      softwareVersion: String(x.softwareVersion || '').trim(),
      serialNumber: String(x.serialNumber || '').trim(),
      cardsUsed: String(x.cardsUsed || '').trim(),
      owner: String(x.owner || 'Bảo Ngọc').trim(),
      notes: String(x.notes || '').trim(),
      updatedAt: String(x.updatedAt || '2026-12-18T04:10:00Z')
    }))
    .sort((a, b) => (a.id || '').localeCompare(b.id || ''));
}

function sanitizeContactsForGit(contacts) {
  return [...(contacts || [])]
    .filter((c) => c && c.id)
    .map((c) => ({
      id: String(c.id),
      customer: String(c.customer || '').trim(),
      province: String(c.province || '').trim(),
      name: String(c.name || '').trim(),
      role: String(c.role || '').trim(),
      department: String(c.department || '').trim(),
      phone: String(c.phone || '').trim(),
      email: String(c.email || '').trim(),
      systems: String(c.systems || '').trim(),
      notes: String(c.notes || '').trim(),
      updatedAt: String(c.updatedAt || '2026-12-18T06:00:00Z')
    }))
    .sort((a, b) => (a.id || '').localeCompare(b.id || ''));
}

function bytesToBase64(bytes) {
  const chunkSize = 0x8000;
  const parts = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    parts.push(String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize)));
  }
  return btoa(parts.join(''));
}

function base64ToBytes(b64) {
  const bin = atob(String(b64 || ''));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function encryptPdfBlobToJson(blob, token, meta = {}) {
  const key = await deriveContactsAesKey(token);
  if (!key) throw new Error('Trình duyệt không hỗ trợ Web Crypto API để mã hóa PDF.');
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plainBuf = await blob.arrayBuffer();
  const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plainBuf);
  return JSON.stringify({
    encrypted: true,
    alg: 'AES-256-GCM',
    id: String(meta.id || ''),
    name: String(meta.name || 'service-log.pdf'),
    size: blob.size,
    iv: bytesToBase64(iv),
    data: bytesToBase64(new Uint8Array(cipherBuf))
  });
}

// Tải & giải mã PDF đính kèm Service Log từ GitHub về IndexedDB nếu thiết bị hiện tại chưa có sẵn cục bộ
export async function fetchAndDecryptServiceLogPdf(att) {
  if (!att?.id) return null;
  const localRec = await getById(STORES.PDF_BLOBS, att.id);
  if (localRec?.blob) return localRec.blob;
  if (!att.syncedPath) return null;

  const cfg = getGitHubSyncConfig();
  const remoteObj = await fetchRemoteJsonFile(cfg, att.syncedPath);
  if (!remoteObj || !remoteObj.encrypted || !remoteObj.iv || !remoteObj.data) {
    throw new Error('Không tìm thấy tệp PDF đã đồng bộ trên GitHub.');
  }
  if (!cfg.token) {
    throw new Error('Cần ghép nối GitHub Auto-Sync trên thiết bị này để giải mã PDF biên bản.');
  }
  const key = await deriveContactsAesKey(cfg.token);
  if (!key) throw new Error('Trình duyệt không hỗ trợ Web Crypto API.');
  const plainBuf = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: base64ToBytes(remoteObj.iv) },
    key,
    base64ToBytes(remoteObj.data)
  );
  const blob = new Blob([plainBuf], { type: 'application/pdf' });
  await putItem(STORES.PDF_BLOBS, { id: att.id, blob });
  return blob;
}

async function deriveContactsAesKey(token) {
  if (!crypto?.subtle || !token) return null;
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(String(token)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: enc.encode('bmx-support-hub-contacts-e2ee-v1'),
      iterations: 100000,
      hash: 'SHA-256'
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptContactsPayload(plainObj, token, nowIso) {
  const key = await deriveContactsAesKey(token);
  if (!key) {
    throw new Error('Trình duyệt không hỗ trợ Web Crypto API để mã hóa danh bạ.');
  }
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plainBytes = new TextEncoder().encode(JSON.stringify(plainObj));
  const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plainBytes);
  return {
    encrypted: true,
    alg: 'AES-256-GCM',
    updatedAt: nowIso,
    count: Array.isArray(plainObj.contacts) ? plainObj.contacts.length : 0,
    iv: bytesToBase64(iv),
    data: bytesToBase64(new Uint8Array(cipherBuf))
  };
}

export async function decryptContactsPayload(remoteObj, token) {
  if (!remoteObj || typeof remoteObj !== 'object') return null;
  if (!remoteObj.encrypted) {
    return {
      contacts: Array.isArray(remoteObj.contacts) ? remoteObj.contacts : [],
      deletedIds: Array.isArray(remoteObj.deletedIds) ? remoteObj.deletedIds : []
    };
  }
  if (!token || !remoteObj.iv || !remoteObj.data) return null;
  try {
    const key = await deriveContactsAesKey(token);
    if (!key) return null;
    const iv = base64ToBytes(remoteObj.iv);
    const cipherBytes = base64ToBytes(remoteObj.data);
    const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipherBytes);
    const parsed = JSON.parse(new TextDecoder().decode(plainBuf));
    return {
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : []
    };
  } catch {
    return null;
  }
}

async function fetchRemoteJsonFile(cfg, repoPath) {
  if (cfg.token && cfg.owner && cfg.repo) {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${repoPath}?ref=${encodeURIComponent(cfg.branch)}&t=${Date.now()}`,
        {
          headers: {
            Authorization: `Bearer ${cfg.token}`,
            Accept: 'application/vnd.github.raw+json',
            'X-GitHub-Api-Version': '2022-11-28'
          }
        }
      );
      if (res.ok) return await res.json();
    } catch {
      // fallback static
    }
  }
  try {
    const res = await fetch(`./${repoPath}?t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch {
    // offline
  }
  return null;
}

async function fetchRemoteLogsPayload(cfg) {
  return fetchRemoteJsonFile(cfg, 'data/service-logs.json');
}

function buildLocalOverridesPayload(app, extraDeletedTs = []) {
  const notices = app.state.safetyNotices || [];
  const fscaOverrides = {};
  const customNotices = [];

  for (const n of notices) {
    const hasCust = Array.isArray(n.customerTracking) && n.customerTracking.length > 0;
    const isCustom = Boolean(n.isCustomNotice || (n.userModified && String(n.id || '').startsWith('sn-') && !n.attachments?.some((a) => String(a.manualId || '').startsWith('lib-'))));
    if (isCustom) {
      customNotices.push({ ...n, isCustomNotice: true });
    } else if (hasCust || n.userModified) {
      fscaOverrides[n.id] = {
        status: n.status || 'active',
        customerTracking: Array.isArray(n.customerTracking) ? n.customerTracking : [],
        updatedAt: n.updatedAt || ''
      };
    }
  }
  customNotices.sort((a, b) => (a.id || '').localeCompare(b.id || ''));

  const sortedFscaOverrides = {};
  for (const k of Object.keys(fscaOverrides).sort()) {
    sortedFscaOverrides[k] = fscaOverrides[k];
  }

  const customTroubleshooting = (app.state.troubleshooting || [])
    .filter((t) => Boolean(t.userModified))
    .map((t) => ({
      ...t,
      images: Array.isArray(t.images) ? t.images.filter((s) => typeof s === 'string' && s.length <= 280000).slice(0, 3) : []
    }))
    .sort((a, b) => (a.id || '').localeCompare(b.id || ''));

  const deletedTroubleshootingIds = Array.from(new Set([...getDeletedTsIds(), ...extraDeletedTs])).sort().slice(-200);

  return {
    fscaOverrides: sortedFscaOverrides,
    customNotices,
    customTroubleshooting,
    deletedTroubleshootingIds
  };
}

// Kéo Service Logs mới nhất từ GitHub / GitHub Pages về IndexedDB (merge thông minh, không làm mất ca cục bộ chưa đồng bộ)
export async function pullRemoteServiceLogs(app) {
  if (!navigator.onLine) return { skipped: true, reason: 'offline' };
  const cfg = getGitHubSyncConfig();
  const remote = await fetchRemoteLogsPayload(cfg);
  if (!remote || !Array.isArray(remote.logs)) {
    return { skipped: true, reason: 'no_remote' };
  }

  const localLogs = app.state.serviceLogs || [];
  const localById = new Map(localLogs.map((l) => [l.id, l]));
  const logFingerprint = (l) =>
    `${String(l.date || '').trim()}|${String(l.productId || '').trim()}|${String(l.customer || '').trim().toLowerCase()}|${String(l.summary || '').trim().toLowerCase()}`;
  const localByFp = new Map(localLogs.map((l) => [logFingerprint(l), l]));
  const localDeleted = new Set(getDeletedLogIds());
  const remoteDeleted = new Set(Array.isArray(remote.deletedIds) ? remote.deletedIds : []);

  const toUpsert = [];
  let added = 0;
  let updated = 0;
  let deleted = 0;

  for (const rLog of remote.logs) {
    if (!rLog?.id || localDeleted.has(rLog.id)) continue;
    const local = localById.get(rLog.id);
    if (!local) {
      // Tránh nhân đôi nếu trình duyệt gốc (VD: Microsoft Edge) đã nhập ca y hệt nhưng có id ngẫu nhiên khác
      const dupLocal = localByFp.get(logFingerprint(rLog));
      if (dupLocal) {
        continue;
      }
      toUpsert.push(rLog);
      added++;
    } else {
      const rTs = String(rLog.updatedAt || rLog.createdAt || '');
      const lTs = String(local.updatedAt || local.createdAt || '');
      if (rTs > lTs) {
        toUpsert.push(rLog);
        updated++;
      }
    }
  }

  // Nếu máy khác đã xóa một ca đã từng tồn tại (nằm trong remoteDeleted) thì xóa tương ứng
  for (const delId of remoteDeleted) {
    if (localById.has(delId)) {
      await deleteItem(STORES.SERVICE_LOGS, delId);
      deleted++;
    }
  }

  if (toUpsert.length > 0) {
    await putMany(STORES.SERVICE_LOGS, toUpsert);
  }

  if (added > 0 || updated > 0 || deleted > 0) {
    await app.reloadState();
  }

  // Kéo thêm data/user-overrides.json (tiến độ FSCA theo bệnh viện & mã lỗi tự thêm/sửa)
  const remoteOverrides = await fetchRemoteJsonFile(cfg, 'data/user-overrides.json');
  let overridesChanged = false;
  let remoteDeletedTs = [];
  let remoteOverridesSnapshot = '';

  if (remoteOverrides && typeof remoteOverrides === 'object') {
    const localNotices = app.state.safetyNotices || [];
    const localNoticeById = new Map(localNotices.map((n) => [n.id, n]));
    const noticesToUpsert = [];

    // 1. Gộp tiến độ khách hàng FSCA/CSN
    const fscaOv = remoteOverrides.fscaOverrides && typeof remoteOverrides.fscaOverrides === 'object' ? remoteOverrides.fscaOverrides : {};
    for (const [nid, ov] of Object.entries(fscaOv)) {
      const cur = localNoticeById.get(nid);
      if (!cur || !ov) continue;
      const rTs = String(ov.updatedAt || '');
      const lTs = String(cur.updatedAt || '');
      if (rTs > lTs || (!cur.customerTracking?.length && ov.customerTracking?.length)) {
        noticesToUpsert.push({
          ...cur,
          status: ov.status || cur.status,
          customerTracking: Array.isArray(ov.customerTracking) ? ov.customerTracking : (cur.customerTracking || []),
          userModified: true,
          updatedAt: rTs || cur.updatedAt
        });
      }
    }

    // 2. Gộp thông báo FSCA/CSN do người dùng tự tạo
    for (const cn of Array.isArray(remoteOverrides.customNotices) ? remoteOverrides.customNotices : []) {
      if (!cn?.id) continue;
      const cur = localNoticeById.get(cn.id);
      if (!cur || String(cn.updatedAt || '') > String(cur.updatedAt || '')) {
        noticesToUpsert.push({ ...cn, isCustomNotice: true, userModified: true });
      }
    }

    if (noticesToUpsert.length > 0) {
      await putMany(STORES.SAFETY_NOTICES, noticesToUpsert);
      overridesChanged = true;
    }

    // 3. Gộp mã lỗi Troubleshooting do người dùng tự thêm/sửa & xóa theo tombstone
    const localTs = app.state.troubleshooting || [];
    const localTsById = new Map(localTs.map((t) => [t.id, t]));
    const localDelTs = new Set(getDeletedTsIds());
    remoteDeletedTs = Array.isArray(remoteOverrides.deletedTroubleshootingIds) ? remoteOverrides.deletedTroubleshootingIds : [];
    const tsToUpsert = [];

    for (const rt of Array.isArray(remoteOverrides.customTroubleshooting) ? remoteOverrides.customTroubleshooting : []) {
      if (!rt?.id || localDelTs.has(rt.id)) continue;
      const cur = localTsById.get(rt.id);
      if (!cur || String(rt.updatedAt || '') > String(cur.updatedAt || '')) {
        tsToUpsert.push({ ...rt, userModified: true });
      }
    }
    if (tsToUpsert.length > 0) {
      await putMany(STORES.TROUBLESHOOTING, tsToUpsert);
      overridesChanged = true;
    }
    for (const delTsId of remoteDeletedTs) {
      if (localTsById.has(delTsId)) {
        await deleteItem(STORES.TROUBLESHOOTING, delTsId);
        overridesChanged = true;
      }
    }

    if (overridesChanged) {
      await app.reloadState();
    }

    const normRemoteOv = {
      fscaOverrides: Object.fromEntries(Object.keys(fscaOv).sort().map((k) => [k, fscaOv[k]])),
      customNotices: [...(remoteOverrides.customNotices || [])].sort((a, b) => (a.id || '').localeCompare(b.id || '')),
      customTroubleshooting: [...(remoteOverrides.customTroubleshooting || [])].sort((a, b) => (a.id || '').localeCompare(b.id || '')),
      deletedTroubleshootingIds: [...remoteDeletedTs].sort()
    };
    remoteOverridesSnapshot = JSON.stringify(normRemoteOv);
  }

  // Kéo thêm data/installed-base.json (danh sách Khách hàng & Máy lắp đặt 2 chiều)
  const remoteIb = await fetchRemoteJsonFile(cfg, 'data/installed-base.json');
  let ibChanged = false;
  let remoteDeletedIb = [];
  let remoteIbSnapshot = '';

  if (remoteIb && Array.isArray(remoteIb.items)) {
    const localIb = app.state.installedBase || [];
    const localIbById = new Map(localIb.map((x) => [x.id, x]));
    const localDelIb = new Set(getDeletedIbIds());
    remoteDeletedIb = Array.isArray(remoteIb.deletedIds) ? remoteIb.deletedIds : [];
    const ibToUpsert = [];

    for (const rItem of remoteIb.items) {
      if (!rItem?.id || localDelIb.has(rItem.id)) continue;
      const cur = localIbById.get(rItem.id);
      if (!cur || String(rItem.updatedAt || '') > String(cur.updatedAt || '')) {
        ibToUpsert.push(rItem);
      }
    }
    if (ibToUpsert.length > 0) {
      await putMany(STORES.INSTALLED_BASE, ibToUpsert);
      ibChanged = true;
    }
    for (const delIbId of remoteDeletedIb) {
      if (localIbById.has(delIbId)) {
        await deleteItem(STORES.INSTALLED_BASE, delIbId);
        ibChanged = true;
      }
    }
    if (ibChanged) {
      await app.reloadState();
    }
    remoteIbSnapshot = JSON.stringify({
      items: sanitizeInstalledBaseForGit(remoteIb.items),
      deletedIds: [...remoteDeletedIb].sort()
    });
  }

  // Kéo thêm data/customer-contacts.json (Danh bạ khách hàng mã hóa AES-256-GCM 2 chiều)
  const remoteContactsRaw = await fetchRemoteJsonFile(cfg, 'data/customer-contacts.json');
  const remoteContacts = await decryptContactsPayload(remoteContactsRaw, cfg.token);
  let contactsChanged = false;
  let remoteDeletedContacts = [];
  let remoteContactsSnapshot = '';

  if (remoteContacts && Array.isArray(remoteContacts.contacts)) {
    const localContacts = app.state.contacts || [];
    const localContactById = new Map(localContacts.map((c) => [c.id, c]));
    const localDelContacts = new Set(getDeletedContactIds());
    remoteDeletedContacts = Array.isArray(remoteContacts.deletedIds) ? remoteContacts.deletedIds : [];
    const contactsToUpsert = [];

    for (const rc of remoteContacts.contacts) {
      if (!rc?.id || localDelContacts.has(rc.id)) continue;
      const cur = localContactById.get(rc.id);
      if (!cur || String(rc.updatedAt || '') > String(cur.updatedAt || '')) {
        contactsToUpsert.push(rc);
      }
    }
    if (contactsToUpsert.length > 0) {
      await putMany(STORES.CONTACTS, contactsToUpsert);
      contactsChanged = true;
    }
    for (const delCid of remoteDeletedContacts) {
      if (localContactById.has(delCid)) {
        await deleteItem(STORES.CONTACTS, delCid);
        contactsChanged = true;
      }
    }
    if (contactsChanged) {
      await app.reloadState();
    }
    remoteContactsSnapshot = JSON.stringify({
      contacts: sanitizeContactsForGit(remoteContacts.contacts),
      deletedIds: [...remoteDeletedContacts].sort()
    });
  }

  // Phát hiện xem máy cục bộ có ca Service Log, FSCA/Troubleshooting, Installed Base HOẶC Danh bạ nào mới hơn GitHub không
  const remoteById = new Map(remote.logs.map((l) => [l.id, l]));
  const remoteByFp = new Map(remote.logs.map((l) => [logFingerprint(l), l]));
  const hasLocalLogsAhead = (app.state.serviceLogs || []).some((l) => {
    const r = remoteById.get(l.id) || remoteByFp.get(logFingerprint(l));
    if (!r) return true;
    return String(l.updatedAt || l.createdAt || '') > String(r.updatedAt || r.createdAt || '');
  });
  const localOvNow = buildLocalOverridesPayload(app, remoteDeletedTs);
  const localOvSnapshot = JSON.stringify(localOvNow);
  const hasLocalOverridesAhead = Boolean(remoteOverridesSnapshot) && localOvSnapshot !== remoteOverridesSnapshot;
  const localIbNowSnapshot = JSON.stringify({
    items: sanitizeInstalledBaseForGit(app.state.installedBase || []),
    deletedIds: Array.from(new Set([...getDeletedIbIds(), ...remoteDeletedIb])).sort().slice(-200)
  });
  const hasLocalIbAhead = Boolean(remoteIbSnapshot) && localIbNowSnapshot !== remoteIbSnapshot;
  const localContactsNowSnapshot = JSON.stringify({
    contacts: sanitizeContactsForGit(app.state.contacts || []),
    deletedIds: Array.from(new Set([...getDeletedContactIds(), ...remoteDeletedContacts])).sort().slice(-300)
  });
  const hasLocalContactsAhead = Boolean(remoteContactsSnapshot) && localContactsNowSnapshot !== remoteContactsSnapshot;
  const hasLocalAhead = hasLocalLogsAhead || hasLocalOverridesAhead || hasLocalIbAhead || hasLocalContactsAhead;

  const remoteCanonicalLogs = sanitizeLogsForGit(remote.logs);
  const remoteSnapshot = JSON.stringify({
    logs: remoteCanonicalLogs,
    deletedIds: Array.from(remoteDeleted).sort(),
    overrides: remoteOverridesSnapshot,
    installedBase: remoteIbSnapshot,
    contacts: remoteContactsSnapshot
  });

  return {
    added,
    updated,
    deleted,
    overridesChanged,
    ibChanged,
    contactsChanged,
    hasLocalAhead,
    remoteDeletedIds: Array.from(remoteDeleted),
    remoteDeletedTsIds: remoteDeletedTs,
    remoteDeletedIbIds: remoteDeletedIb,
    remoteDeletedContactIds: remoteDeletedContacts,
    remoteSnapshot,
    total: (app.state.serviceLogs || []).length
  };
}

// Đồng bộ 2 chiều hoàn chỉnh: kéo mới từ GitHub -> gộp -> nếu máy này có ca mới hơn thì tự đẩy lên lại!
export async function syncBidirectionalNow(app, { forcePush = false, reason = '2-way Auto-Sync Service Logs' } = {}) {
  const pullRes = await pullRemoteServiceLogs(app);
  const cfg = getGitHubSyncConfig();
  if (cfg.token && (forcePush || pullRes.hasLocalAhead || cfg.pendingSync)) {
    const pushRes = await pushServiceLogsToGitHub(app, { reason, forcePush });
    return { pulled: pullRes, pushed: pushRes };
  }
  return { pulled: pullRes, pushed: null };
}

async function commitFilesAtomically(cfg, filesMap, commitMessage) {
  const base = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`;

  const attemptCommit = async () => {
    const refData = await ghFetchJson(`${base}/git/ref/heads/${encodeURIComponent(cfg.branch)}`, cfg.token);
    const headSha = refData.object.sha;
    const commitData = await ghFetchJson(`${base}/git/commits/${headSha}`, cfg.token);
    const baseTreeSha = commitData.tree.sha;

    // Tạo blob UTF-8 cho từng file để đảm bảo an toàn với file lớn (kể cả Full Knowledge ~850KB)
    const treeEntries = [];
    for (const [path, content] of Object.entries(filesMap)) {
      const blob = await ghFetchJson(`${base}/git/blobs`, cfg.token, {
        method: 'POST',
        body: JSON.stringify({ content, encoding: 'utf-8' })
      });
      treeEntries.push({
        path,
        mode: '100644',
        type: 'blob',
        sha: blob.sha
      });
    }

    const newTree = await ghFetchJson(`${base}/git/trees`, cfg.token, {
      method: 'POST',
      body: JSON.stringify({
        base_tree: baseTreeSha,
        tree: treeEntries
      })
    });

    const newCommit = await ghFetchJson(`${base}/git/commits`, cfg.token, {
      method: 'POST',
      body: JSON.stringify({
        message: commitMessage,
        tree: newTree.sha,
        parents: [headSha]
      })
    });

    await ghFetchJson(`${base}/git/refs/heads/${encodeURIComponent(cfg.branch)}`, cfg.token, {
      method: 'PATCH',
      body: JSON.stringify({ sha: newCommit.sha, force: false })
    });

    return newCommit.sha;
  };

  try {
    return await attemptCommit();
  } catch (err) {
    // Nếu vừa có commit song song (409 / 422), thử lại 1 lần trên HEAD mới nhất
    if (err.status === 409 || err.status === 422) {
      return await attemptCommit();
    }
    throw err;
  }
}

let _syncInFlight = false;
let _debounceTimer = null;

// Đẩy toàn bộ Service Logs (sau khi merge 2 chiều với remote) + file tri thức Gemini lên GitHub trong 1 commit duy nhất
export async function pushServiceLogsToGitHub(app, options = {}) {
  const cfg = getGitHubSyncConfig();
  if (!cfg.token) {
    throw new Error('Chưa cấu hình GitHub Token trong mục Cài đặt & Cloud.');
  }
  if (!navigator.onLine) {
    saveGitHubSyncConfig({ pendingSync: true, lastError: 'Đang ngoại tuyến — sẽ tự đẩy khi có mạng.' });
    return { queued: true };
  }
  if (_syncInFlight) {
    saveGitHubSyncConfig({ pendingSync: true });
    return { queued: true };
  }

  _syncInFlight = true;
  try {
    // Kéo & merge dữ liệu remote trước để tránh ghi đè ca nhập từ thiết bị khác
    const pullRes = await pullRemoteServiceLogs(app);

    const logs = sanitizeLogsForGit(app.state.serviceLogs || []);
    const pdfEncFilesToUpload = {};
    const logsNeedingLocalUpdate = [];

    // Kiểm tra các file PDF đính kèm Service Log mới chưa đồng bộ -> mã hóa AES-256-GCM để đẩy lên GitHub (<= 10 MB/file)
    for (const log of logs) {
      if (!Array.isArray(log.pdfAttachments) || log.pdfAttachments.length === 0) continue;
      let logTouched = false;
      for (const att of log.pdfAttachments) {
        if (!att.id || att.syncedPath) continue;
        const blobRec = await getById(STORES.PDF_BLOBS, att.id);
        if (blobRec?.blob && blobRec.blob.size <= 10 * 1024 * 1024) {
          const encPath = `data/service-log-pdfs/${att.id}.enc.json`;
          pdfEncFilesToUpload[encPath] = await encryptPdfBlobToJson(blobRec.blob, cfg.token, att);
          att.syncedPath = encPath;
          att.size = blobRec.blob.size;
          logTouched = true;
        }
      }
      if (logTouched) {
        const orig = (app.state.serviceLogs || []).find((x) => x.id === log.id);
        if (orig) {
          logsNeedingLocalUpdate.push({ ...orig, pdfAttachments: log.pdfAttachments });
        }
      }
    }

    const mergedDeleted = Array.from(new Set([...getDeletedLogIds(), ...(pullRes?.remoteDeletedIds || [])])).slice(-200);
    const localOverrides = buildLocalOverridesPayload(app, pullRes?.remoteDeletedTsIds || []);
    const localOverridesStr = JSON.stringify(localOverrides);
    const ibItems = sanitizeInstalledBaseForGit(app.state.installedBase || []);
    const mergedDeletedIb = Array.from(new Set([...getDeletedIbIds(), ...(pullRes?.remoteDeletedIbIds || [])])).sort().slice(-200);
    const localIbStr = JSON.stringify({ items: ibItems, deletedIds: mergedDeletedIb });
    const contactItems = sanitizeContactsForGit(app.state.contacts || []);
    const mergedDeletedContacts = Array.from(new Set([...getDeletedContactIds(), ...(pullRes?.remoteDeletedContactIds || [])])).sort().slice(-300);
    const localContactsStr = JSON.stringify({ contacts: contactItems, deletedIds: mergedDeletedContacts });
    const localSnapshot = JSON.stringify({
      logs,
      deletedIds: [...mergedDeleted].sort(),
      overrides: localOverridesStr,
      installedBase: localIbStr,
      contacts: localContactsStr
    });
    if (!options.forcePush && Object.keys(pdfEncFilesToUpload).length === 0 && pullRes?.remoteSnapshot && localSnapshot === pullRes.remoteSnapshot) {
      saveGitHubSyncConfig({ pendingSync: false, lastError: '' });
      app.updateCloudPill?.();
      return { ok: true, skippedNoChange: true, count: logs.length, sha: cfg.lastCommitSha || '' };
    }
    const nowIso = new Date().toISOString();

    const jsonPayload = JSON.stringify(
      {
        updatedAt: nowIso,
        count: logs.length,
        deletedIds: mergedDeleted,
        logs
      },
      null,
      2
    ) + '\n';

    const overridesJsonPayload = JSON.stringify(
      {
        updatedAt: nowIso,
        ...localOverrides
      },
      null,
      2
    ) + '\n';

    const ibJsonPayload = JSON.stringify(
      {
        updatedAt: nowIso,
        count: ibItems.length,
        deletedIds: mergedDeletedIb,
        items: ibItems
      },
      null,
      2
    ) + '\n';

    // Danh bạ khách hàng LUÔN được mã hóa đầu cuối AES-256-GCM trước khi ghi lên GitHub để bảo vệ SĐT/Email cá nhân
    const contactsJsonPayload =
      JSON.stringify(
        contactItems.length > 0 || mergedDeletedContacts.length > 0
          ? await encryptContactsPayload({ contacts: contactItems, deletedIds: mergedDeletedContacts }, cfg.token, nowIso)
          : { encrypted: false, updatedAt: nowIso, count: 0, deletedIds: [], contacts: [] },
        null,
        2
      ) + '\n';

    const filesMap = {
      'data/service-logs.json': jsonPayload,
      'data/user-overrides.json': overridesJsonPayload,
      'data/installed-base.json': ibJsonPayload,
      'data/customer-contacts.json': contactsJsonPayload,
      'js/data/seed-logs.js': buildSeedLogsJsSource(logs),
      'knowledge/service-logs-latest.md': buildServiceLogsOnlyMarkdown(logs),
      ...pdfEncFilesToUpload
    };

    const includeFull = options.includeFullKnowledge !== undefined
      ? Boolean(options.includeFullKnowledge)
      : Boolean(cfg.syncFullKnowledge);

    if (includeFull) {
      const fullDoc = buildUnifiedGeminiMarkdown(app.state);
      filesMap['knowledge/bMX_Hub_Full_Knowledge.md'] = fullDoc.content;
    }

    const reason = options.reason || `Auto-sync ${logs.length} Service Logs`;
    const sha = await commitFilesAtomically(
      cfg,
      filesMap,
      `${reason} (${nowIso.slice(0, 16).replace('T', ' ')} UTC)`
    );

    const shortSha = String(sha).slice(0, 7);
    if (logsNeedingLocalUpdate.length > 0) {
      await putMany(STORES.SERVICE_LOGS, logsNeedingLocalUpdate);
      await app.reloadState();
    }
    saveGitHubSyncConfig({
      lastSyncedAt: nowIso,
      lastCommitSha: shortSha,
      lastError: '',
      pendingSync: false
    });

    app.updateCloudPill?.();
    return {
      ok: true,
      sha: shortSha,
      count: logs.length,
      includeFull,
      syncedAt: nowIso
    };
  } catch (err) {
    saveGitHubSyncConfig({
      lastError: err.message || 'Lỗi đồng bộ GitHub',
      pendingSync: true
    });
    app.updateCloudPill?.();
    throw err;
  } finally {
    _syncInFlight = false;
  }
}

export function scheduleAutoSync(app, { reason = 'Auto-sync Service Logs', onDone = null, onError = null } = {}) {
  const cfg = getGitHubSyncConfig();
  if (!cfg.token || !cfg.autoSync) return false;

  if (_debounceTimer) clearTimeout(_debounceTimer);
  _debounceTimer = setTimeout(async () => {
    _debounceTimer = null;
    try {
      const res = await pushServiceLogsToGitHub(app, { reason });
      if (onDone) onDone(res);
    } catch (err) {
      if (onError) onError(err);
    }
  }, 900);
  return true;
}
