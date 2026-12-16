// Dịch vụ Tự động Đồng bộ 2 chiều lên GitHub Pages & Kho Tri Thức Gemini (GitHub Git Data API)
// BẢO MẬT: Personal Access Token (PAT) CHỈ lưu cục bộ trên trình duyệt chủ sở hữu (localStorage),
// tuyệt đối KHÔNG lưu trong mã nguồn hay commit lên repository công khai.

import { STORES, putMany, deleteItem } from './db.js';
import {
  buildServiceLogsOnlyMarkdown,
  buildUnifiedGeminiMarkdown
} from './gemini-export-service.js';

const STORAGE_KEY = 'bmx_hub_github_sync_v1';
const DELETED_KEY = 'bmx_hub_deleted_logs_v1';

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

async function fetchRemoteLogsPayload(cfg) {
  // Ưu tiên GitHub API khi có Token (dữ liệu tức thì, không trễ cache CDN Pages)
  if (cfg.token && cfg.owner && cfg.repo) {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/data/service-logs.json?ref=${encodeURIComponent(cfg.branch)}&t=${Date.now()}`,
        {
          headers: {
            Authorization: `Bearer ${cfg.token}`,
            Accept: 'application/vnd.github.raw+json',
            'X-GitHub-Api-Version': '2022-11-28'
          }
        }
      );
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback sang static file trên cùng origin
    }
  }

  try {
    const res = await fetch(`./data/service-logs.json?t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Offline hoặc file chưa tồn tại
  }
  return null;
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

  // Phát hiện xem máy cục bộ có ca nào mới hơn / chưa có trên GitHub hay không (so cả id lẫn nội dung)
  const remoteById = new Map(remote.logs.map((l) => [l.id, l]));
  const remoteByFp = new Map(remote.logs.map((l) => [logFingerprint(l), l]));
  const hasLocalAhead = (app.state.serviceLogs || []).some((l) => {
    const r = remoteById.get(l.id) || remoteByFp.get(logFingerprint(l));
    if (!r) return true;
    return String(l.updatedAt || l.createdAt || '') > String(r.updatedAt || r.createdAt || '');
  });

  const remoteCanonicalLogs = sanitizeLogsForGit(remote.logs);
  const remoteSnapshot = JSON.stringify({
    logs: remoteCanonicalLogs,
    deletedIds: Array.from(remoteDeleted).sort()
  });

  return {
    added,
    updated,
    deleted,
    hasLocalAhead,
    remoteDeletedIds: Array.from(remoteDeleted),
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
    const mergedDeleted = Array.from(new Set([...getDeletedLogIds(), ...(pullRes?.remoteDeletedIds || [])])).slice(-200);
    const localSnapshot = JSON.stringify({
      logs,
      deletedIds: [...mergedDeleted].sort()
    });
    if (!options.forcePush && pullRes?.remoteSnapshot && localSnapshot === pullRes.remoteSnapshot) {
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

    const filesMap = {
      'data/service-logs.json': jsonPayload,
      'js/data/seed-logs.js': buildSeedLogsJsSource(logs),
      'knowledge/service-logs-latest.md': buildServiceLogsOnlyMarkdown(logs)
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
