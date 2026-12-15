// Hệ thống xác thực bảo mật đơn chủ sở hữu (Single-Owner Auth + Google Identity Services OAuth 2.0)
// Mặc định khóa chặt CHỈ cho phép tài khoản Google chủ sở hữu: ngoc220700@gmail.com

export const OWNER_EMAIL = 'ngoc220700@gmail.com';
export const OWNER_NAME = 'Trương Tống Bảo Ngọc';

// Khi có Google Cloud OAuth 2.0 Client ID (Web Application), có thể điền trực tiếp tại đây
// hoặc nhập 1 lần trong mục Cài đặt -> Bảo mật Tài khoản & Google Sign-In
export const DEFAULT_GOOGLE_CLIENT_ID = '';

const STORAGE_KEYS = {
  USERS: 'bmx_hub_auth_users_v1',
  SESSION: 'bmx_hub_auth_session_v1',
  CONFIG: 'bmx_hub_auth_config_v1'
};

// Tài khoản chủ sở hữu được khởi tạo sẵn (chỉ lưu hash SHA-256 5000 vòng kèm salt, không lưu mật khẩu rõ)
const DEFAULT_OWNER_USER = {
  email: OWNER_EMAIL,
  name: OWNER_NAME,
  role: 'owner',
  provider: 'password',
  salt: 'bmx_ngoc_220700_s2',
  passwordHash: '1902da3c555d29ac090ba0a37246a544c8e8ce7fab87cbb743ebdfa565a12312',
  passwordVersion: 2,
  mustChangePassword: false,
  createdAt: '2026-12-06T04:15:00Z',
  updatedAt: '2026-12-15T03:04:00Z'
};

// Pure-JS SHA-256 dự phòng (dùng khi mở trên HTTP LAN không có Web Crypto subtle)
function sha256FallbackHex(str) {
  const utf8 = unescape(encodeURIComponent(str));
  const bytes = new Uint8Array(utf8.length);
  for (let i = 0; i < utf8.length; i++) bytes[i] = utf8.charCodeAt(i);

  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const w = new Uint32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7].map((x) => x.toString(16).padStart(8, '0')).join('');
}

async function sha256Hex(str) {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const data = new TextEncoder().encode(str);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return sha256FallbackHex(str);
}

export async function hashPassword(password, salt) {
  let cur = `${salt}:${password}`;
  for (let i = 0; i < 5000; i++) {
    cur = await sha256Hex(cur);
  }
  return cur;
}

function generateSalt() {
  const arr = new Uint8Array(12);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function getAuthConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CONFIG);
    const parsed = raw ? JSON.parse(raw) : {};
    const list = Array.isArray(parsed.allowedEmails) ? parsed.allowedEmails.map(normalizeEmail).filter(Boolean) : [];
    if (!list.includes(OWNER_EMAIL)) list.unshift(OWNER_EMAIL);
    return {
      googleClientId: String(parsed.googleClientId || DEFAULT_GOOGLE_CLIENT_ID || '').trim(),
      allowedEmails: Array.from(new Set(list)),
      requireGoogleOnly: Boolean(parsed.requireGoogleOnly)
    };
  } catch {
    return {
      googleClientId: DEFAULT_GOOGLE_CLIENT_ID,
      allowedEmails: [OWNER_EMAIL],
      requireGoogleOnly: false
    };
  }
}

export function saveAuthConfig(patch = {}) {
  const cur = getAuthConfig();
  const nextList = Array.isArray(patch.allowedEmails)
    ? patch.allowedEmails.map(normalizeEmail).filter(Boolean)
    : cur.allowedEmails;
  if (!nextList.includes(OWNER_EMAIL)) nextList.unshift(OWNER_EMAIL);
  const next = {
    googleClientId: patch.googleClientId !== undefined ? String(patch.googleClientId || '').trim() : cur.googleClientId,
    allowedEmails: Array.from(new Set(nextList)),
    requireGoogleOnly: patch.requireGoogleOnly !== undefined ? Boolean(patch.requireGoogleOnly) : cur.requireGoogleOnly
  };
  localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(next));
  return next;
}

export function isEmailAllowed(email) {
  const norm = normalizeEmail(email);
  if (!norm) return false;
  return getAuthConfig().allowedEmails.includes(norm);
}

export function getUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    const list = raw ? JSON.parse(raw) : [];
    const users = Array.isArray(list) ? list : [];
    const ownerIdx = users.findIndex((u) => normalizeEmail(u.email) === OWNER_EMAIL);
    if (ownerIdx < 0) {
      users.unshift({ ...DEFAULT_OWNER_USER });
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } else if ((users[ownerIdx].passwordVersion || 1) < DEFAULT_OWNER_USER.passwordVersion) {
      users[ownerIdx] = {
        ...users[ownerIdx],
        salt: DEFAULT_OWNER_USER.salt,
        passwordHash: DEFAULT_OWNER_USER.passwordHash,
        passwordVersion: DEFAULT_OWNER_USER.passwordVersion,
        mustChangePassword: false,
        updatedAt: DEFAULT_OWNER_USER.updatedAt
      };
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
    return users;
  } catch {
    return [{ ...DEFAULT_OWNER_USER }];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

export function getActiveSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION) || sessionStorage.getItem(STORAGE_KEYS.SESSION);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session?.email || !session?.expiresAt) return null;
    if (Date.now() > Number(session.expiresAt)) {
      logoutSession();
      return null;
    }
    if (!isEmailAllowed(session.email)) {
      logoutSession();
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

function persistSession(session, remember = true) {
  const payload = JSON.stringify(session);
  if (remember) {
    localStorage.setItem(STORAGE_KEYS.SESSION, payload);
    sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  } else {
    sessionStorage.setItem(STORAGE_KEYS.SESSION, payload);
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
  return session;
}

export function logoutSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  try {
    if (window.google?.accounts?.id) {
      window.google.accounts.id.disableAutoSelect();
    }
  } catch {
    // ignore
  }
}

export async function loginWithPassword(email, password, remember = true) {
  const normEmail = normalizeEmail(email);
  if (!normEmail || !password) {
    throw new Error('Vui lòng nhập đầy đủ Email và Mật khẩu.');
  }
  if (!isEmailAllowed(normEmail)) {
    throw new Error(`Truy cập bị từ chối! Hệ thống này khóa riêng cho tài khoản chủ sở hữu (${OWNER_EMAIL}).`);
  }
  const cfg = getAuthConfig();
  if (cfg.requireGoogleOnly && cfg.googleClientId) {
    throw new Error('Hệ thống đang bật chế độ chỉ cho phép đăng nhập bằng nút Google Sign-In.');
  }
  const users = getUsers();
  const user = users.find((u) => normalizeEmail(u.email) === normEmail);
  if (!user) {
    throw new Error('Tài khoản chưa được thiết lập mật khẩu. Hãy chuyển sang tab Đăng ký hoặc đăng nhập bằng Google.');
  }
  const computed = await hashPassword(password, user.salt);
  if (computed !== user.passwordHash) {
    throw new Error('Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.');
  }

  const ttlMs = remember ? 30 * 24 * 60 * 60 * 1000 : 12 * 60 * 60 * 1000;
  return persistSession(
    {
      email: user.email,
      name: user.name || OWNER_NAME,
      role: user.role || (normEmail === OWNER_EMAIL ? 'owner' : 'member'),
      provider: 'password',
      picture: user.picture || '',
      mustChangePassword: Boolean(user.mustChangePassword),
      loggedInAt: new Date().toISOString(),
      expiresAt: Date.now() + ttlMs
    },
    remember
  );
}

export async function registerAccount({ name, email, password, confirmPassword }) {
  const normEmail = normalizeEmail(email);
  const cleanName = String(name || '').trim();
  if (!cleanName || !normEmail || !password) {
    throw new Error('Vui lòng điền đầy đủ Họ tên, Email Google và Mật khẩu.');
  }
  if (!isEmailAllowed(normEmail)) {
    throw new Error(`Đăng ký bị chặn! Chỉ email Google được cấp phép (${OWNER_EMAIL}) mới có thể tạo tài khoản trên hệ thống này.`);
  }
  if (password.length < 8) {
    throw new Error('Mật khẩu phải có ít nhất 8 ký tự để đảm bảo bảo mật.');
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    throw new Error('Mật khẩu xác nhận không khớp.');
  }

  const users = getUsers();
  const existing = users.find((u) => normalizeEmail(u.email) === normEmail);
  if (existing) {
    throw new Error(`Tài khoản ${normEmail} đã được tạo sẵn! Hãy chuyển sang tab "Đăng nhập" để vào hệ thống (sau đó có thể đổi mật khẩu trong Cài đặt).`);
  }

  const salt = generateSalt();
  const passwordHash = await hashPassword(password, salt);
  const newUser = {
    email: normEmail,
    name: cleanName,
    role: normEmail === OWNER_EMAIL ? 'owner' : 'member',
    provider: 'password',
    salt,
    passwordHash,
    mustChangePassword: false,
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  saveUsers(users);

  return persistSession(
    {
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      provider: 'password',
      picture: '',
      mustChangePassword: false,
      loggedInAt: new Date().toISOString(),
      expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000
    },
    true
  );
}

export async function changePassword(email, currentPassword, newPassword) {
  const normEmail = normalizeEmail(email);
  if (!newPassword || newPassword.length < 8) {
    throw new Error('Mật khẩu mới phải có ít nhất 8 ký tự.');
  }
  const users = getUsers();
  const idx = users.findIndex((u) => normalizeEmail(u.email) === normEmail);
  if (idx < 0) throw new Error('Không tìm thấy tài khoản.');

  const user = users[idx];
  const curHash = await hashPassword(currentPassword, user.salt);
  if (curHash !== user.passwordHash) {
    throw new Error('Mật khẩu hiện tại không đúng.');
  }

  const newSalt = generateSalt();
  const newHash = await hashPassword(newPassword, newSalt);
  users[idx] = {
    ...user,
    salt: newSalt,
    passwordHash: newHash,
    passwordVersion: Math.max(user.passwordVersion || 1, DEFAULT_OWNER_USER.passwordVersion),
    mustChangePassword: false,
    updatedAt: new Date().toISOString()
  };
  saveUsers(users);

  const session = getActiveSession();
  if (session && normalizeEmail(session.email) === normEmail) {
    persistSession({ ...session, mustChangePassword: false }, true);
  }
  return true;
}

// Giải mã & kiểm tra Google Identity Services JWT (ID Token)
function decodeJwtPayload(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) throw new Error('Mã xác thực Google không hợp lệ.');
  const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const binStr = atob(padded);
  const bytes = Uint8Array.from(binStr, (c) => c.charCodeAt(0));
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

export function verifyGoogleCredential(credential, expectedClientId) {
  const payload = decodeJwtPayload(credential);
  const email = normalizeEmail(payload.email);

  if (!payload.email_verified) {
    throw new Error('Email Google chưa được xác minh.');
  }
  if (expectedClientId && payload.aud !== expectedClientId) {
    throw new Error('Google Client ID không khớp với cấu hình hệ thống.');
  }
  if (payload.exp && payload.exp * 1000 < Date.now()) {
    throw new Error('Phiên xác thực Google đã hết hạn. Vui lòng thử lại.');
  }
  if (!isEmailAllowed(email)) {
    throw new Error(`Truy cập bị từ chối! Tài khoản Google "${email}" không nằm trong danh sách được phép (chỉ chấp nhận ${OWNER_EMAIL}).`);
  }

  // Cập nhật ảnh đại diện / tên từ Google cho hồ sơ người dùng
  const users = getUsers();
  const idx = users.findIndex((u) => normalizeEmail(u.email) === email);
  if (idx >= 0) {
    users[idx] = {
      ...users[idx],
      name: payload.name || users[idx].name || OWNER_NAME,
      picture: payload.picture || users[idx].picture || '',
      googleSub: payload.sub || users[idx].googleSub || ''
    };
    saveUsers(users);
  }

  return persistSession(
    {
      email,
      name: payload.name || OWNER_NAME,
      role: email === OWNER_EMAIL ? 'owner' : 'member',
      provider: 'google',
      picture: payload.picture || '',
      mustChangePassword: false,
      loggedInAt: new Date().toISOString(),
      expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000
    },
    true
  );
}

let gsiScriptPromise = null;
export function loadGoogleIdentityScript() {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.google?.accounts?.id) return Promise.resolve(true);
  if (gsiScriptPromise) return gsiScriptPromise;

  gsiScriptPromise = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(Boolean(window.google?.accounts?.id));
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
  return gsiScriptPromise;
}
