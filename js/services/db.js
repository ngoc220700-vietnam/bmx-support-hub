// IndexedDB Persistence Layer cho bMX Clinical & Field Support Hub
// Lưu trữ cục bộ toàn bộ dữ liệu + file PDF dung lượng lớn + chỉ mục tìm kiếm từng trang

import { SEED_TROUBLESHOOTING } from '../data/seed-troubleshooting.js';
import { BTA3D_ERROR_CODES } from '../data/bta3d-error-codes.js';
import { VITEK2_ERROR_CODES } from '../data/vitek2-error-codes.js';
import { VITEK_COMPACT_PRO_ERROR_CODES } from '../data/vitek-compact-pro-error-codes.js';
import { VIRTUO_ERROR_CODES } from '../data/virtuo-error-codes.js';
import { FILMARRAY_ERROR_CODES } from '../data/filmarray-error-codes.js';
import { FILMARRAY_20_ERROR_CODES } from '../data/filmarray-20-error-codes.js';
import { VIDAS_KUBE_ERROR_CODES } from '../data/vidas-kube-error-codes.js';
import { VITEKMS_ERROR_CODES } from '../data/vitekms-error-codes.js';
import { MAESTRIA_ERROR_CODES } from '../data/maestria-error-codes.js';
import { OFFICIAL_BREAKPOINTS, OFFICIAL_INTRINSIC_RULES } from '../data/official-clsi-eucast.js';
import { SEED_SERVICE_LOGS } from '../data/seed-logs.js';
import { BUNDLED_SAFETY_NOTICES } from '../data/seed-fsca.js';
import { BUNDLED_LIBRARY_MANUALS } from '../data/library-manifest.js';
import { SEED_INSTALLED_BASE } from '../data/installed-base.js';

const DB_NAME = 'bmx_support_hub_db';
const DB_VERSION = 5;

export const STORES = {
  TROUBLESHOOTING: 'troubleshooting',
  SAFETY_NOTICES: 'safety_notices',
  MANUALS: 'manuals',
  PDF_BLOBS: 'pdf_blobs',
  PDF_PAGES: 'pdf_pages',
  TRANSLATIONS: 'translations',
  SERVICE_LOGS: 'service_logs',
  INSTALLED_BASE: 'installed_base',
  CONTACTS: 'customer_contacts',
  BREAKPOINTS: 'breakpoints',
  INTRINSIC_RULES: 'intrinsic_rules',
  SETTINGS: 'settings',
  CHAT_HISTORY: 'chat_history'
};

let dbPromise = null;

export function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORES.TROUBLESHOOTING)) {
        const s = db.createObjectStore(STORES.TROUBLESHOOTING, { keyPath: 'id' });
        s.createIndex('productId', 'productId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.SAFETY_NOTICES)) {
        const s = db.createObjectStore(STORES.SAFETY_NOTICES, { keyPath: 'id' });
        s.createIndex('productId', 'productId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.MANUALS)) {
        const s = db.createObjectStore(STORES.MANUALS, { keyPath: 'id' });
        s.createIndex('productId', 'productId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.PDF_BLOBS)) {
        db.createObjectStore(STORES.PDF_BLOBS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.PDF_PAGES)) {
        const s = db.createObjectStore(STORES.PDF_PAGES, { keyPath: 'id' });
        s.createIndex('manualId', 'manualId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.TRANSLATIONS)) {
        const s = db.createObjectStore(STORES.TRANSLATIONS, { keyPath: 'id' });
        s.createIndex('manualId', 'manualId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.SERVICE_LOGS)) {
        const s = db.createObjectStore(STORES.SERVICE_LOGS, { keyPath: 'id' });
        s.createIndex('productId', 'productId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.INSTALLED_BASE)) {
        const s = db.createObjectStore(STORES.INSTALLED_BASE, { keyPath: 'id' });
        s.createIndex('productId', 'productId', { unique: false });
        s.createIndex('customer', 'customer', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.CONTACTS)) {
        const s = db.createObjectStore(STORES.CONTACTS, { keyPath: 'id' });
        s.createIndex('customer', 'customer', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.BREAKPOINTS)) {
        const s = db.createObjectStore(STORES.BREAKPOINTS, { keyPath: 'id' });
        s.createIndex('standard', 'standard', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.INTRINSIC_RULES)) {
        db.createObjectStore(STORES.INTRINSIC_RULES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.SETTINGS)) {
        db.createObjectStore(STORES.SETTINGS, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORES.CHAT_HISTORY)) {
        db.createObjectStore(STORES.CHAT_HISTORY, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function runTx(storeName, mode, operation) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    const req = operation(store, tx);
    if (req && typeof req.onsuccess !== 'undefined') {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } else {
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    }
  });
}

export async function getAll(storeName) {
  return runTx(storeName, 'readonly', (store) => store.getAll());
}

export async function getAllKeys(storeName) {
  return runTx(storeName, 'readonly', (store) => store.getAllKeys());
}

export async function getById(storeName, id) {
  return runTx(storeName, 'readonly', (store) => store.get(id));
}

export async function putItem(storeName, item) {
  return runTx(storeName, 'readwrite', (store) => store.put(item));
}

export async function putMany(storeName, items) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    for (const item of items) {
      store.put(item);
    }
    tx.oncomplete = () => resolve(items.length);
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteItem(storeName, id) {
  return runTx(storeName, 'readwrite', (store) => store.delete(id));
}

export async function clearStore(storeName) {
  return runTx(storeName, 'readwrite', (store) => store.clear());
}

export async function deletePdfPagesByManual(manualId) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES.PDF_PAGES, 'readwrite');
    const idx = tx.objectStore(STORES.PDF_PAGES).index('manualId');
    const req = idx.openCursor(IDBKeyRange.only(manualId));
    req.onsuccess = (e) => {
      const cursor = e.target.result;
      if (cursor) {
        cursor.delete();
        cursor.continue();
      }
    };
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getPdfPagesByManual(manualId) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES.PDF_PAGES, 'readonly');
    const idx = tx.objectStore(STORES.PDF_PAGES).index('manualId');
    const req = idx.getAll(IDBKeyRange.only(manualId));
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

export async function getSetting(key, fallback = null) {
  const rec = await getById(STORES.SETTINGS, key);
  return rec ? rec.value : fallback;
}

export async function setSetting(key, value) {
  return putItem(STORES.SETTINGS, { key, value });
}

export async function wipeAllUserData(preserveSettings = true) {
  await openDB();
  const storesToClear = [
    STORES.TROUBLESHOOTING,
    STORES.SAFETY_NOTICES,
    STORES.MANUALS,
    STORES.PDF_BLOBS,
    STORES.PDF_PAGES,
    STORES.TRANSLATIONS,
    STORES.SERVICE_LOGS,
    STORES.INSTALLED_BASE,
    STORES.CONTACTS,
    STORES.BREAKPOINTS,
    STORES.INTRINSIC_RULES,
    STORES.CHAT_HISTORY
  ];
  for (const s of storesToClear) {
    await clearStore(s);
  }
  if (!preserveSettings) {
    await clearStore(STORES.SETTINGS);
  }
}

export async function loadSampleClsiEucastData() {
  await putMany(STORES.BREAKPOINTS, OFFICIAL_BREAKPOINTS);
  await putMany(STORES.INTRINSIC_RULES, OFFICIAL_INTRINSIC_RULES);
}

export async function loadBundledBmxLibrary() {
  await putMany(STORES.MANUALS, BUNDLED_LIBRARY_MANUALS);
  await putMany(STORES.SAFETY_NOTICES, BUNDLED_SAFETY_NOTICES);
  return {
    manuals: BUNDLED_LIBRARY_MANUALS.length,
    safetyNotices: BUNDLED_SAFETY_NOTICES.length
  };
}

export async function initializeDatabase() {
  await openDB();
  // 1. Nạp bộ thư viện PDF đã lọc từ Desktop\BMX + 7 tài liệu EUCAST chính thống mới nhất
  const syncedBmx = await getSetting('bmx_library_import_v2', false);
  if (!syncedBmx) {
    await wipeAllUserData(true);
    await loadBundledBmxLibrary();
    await setSetting('clean_reset_v1', true);
    await setSetting('bmx_library_import_v2', true);
  }
  // 2. Nạp bộ bảng Breakpoint & Intrinsic Resistance chính thống (CLSI M100 Ed36 2026 + EUCAST v16.1 2026) & cập nhật danh sách PDF EUCAST mới
  const syncedClsi = await getSetting('official_clsi_eucast_2026_v1', false);
  if (!syncedClsi) {
    await putMany(STORES.MANUALS, BUNDLED_LIBRARY_MANUALS);
    await clearStore(STORES.BREAKPOINTS);
    await clearStore(STORES.INTRINSIC_RULES);
    await putMany(STORES.BREAKPOINTS, OFFICIAL_BREAKPOINTS);
    await putMany(STORES.INTRINSIC_RULES, OFFICIAL_INTRINSIC_RULES);
    await setSetting('official_clsi_eucast_2026_v1', true);
  }
  // 3. Nạp bộ 66 mã lỗi chính thức BACT/ALERT 3D (Instrument Faults 1-820 & Operator Errors 901-967)
  const syncedBtaCodes = await getSetting('bta3d_error_codes_v1', false);
  if (!syncedBtaCodes) {
    await putMany(STORES.TROUBLESHOOTING, BTA3D_ERROR_CODES);
    await setSetting('bta3d_error_codes_v1', true);
  }
  // 4. Nạp bộ mã lỗi chính thức VITEK 2 Compact (Table 21: Detail Codes 2-276 + Interventions từ UM 040436-04 2025-08)
  const syncedV2Codes = await getSetting('vitek2_error_codes_v1', false);
  if (!syncedV2Codes) {
    await putMany(STORES.TROUBLESHOOTING, VITEK2_ERROR_CODES);
    await setSetting('vitek2_error_codes_v1', true);
  }
  // 5. Nạp bộ 101 mã lỗi & cảnh báo chính thức BACT/ALERT VIRTUO (Rel 3.1: Tables 19, 20, 21 từ UM 050574-02)
  const syncedVirtuoCodes = await getSetting('virtuo_error_codes_v1', false);
  if (!syncedVirtuoCodes) {
    await putMany(STORES.TROUBLESHOOTING, VIRTUO_ERROR_CODES);
    await setSetting('virtuo_error_codes_v1', true);
  }
  // 6. Nạp bổ sung CSN 2026-1213-0 (VITEK Oxacillin & Cefoxitin Screen ISO Evaluation) + bản PDF đính kèm
  const syncedCsn1213 = await getSetting('csn_2026_1213_v1', false);
  if (!syncedCsn1213) {
    const newNotice = BUNDLED_SAFETY_NOTICES.find((n) => n.id === 'sn-csn-2026-1213');
    const newManual = BUNDLED_LIBRARY_MANUALS.find((m) => m.id === 'lib-csn-2026-1213');
    if (newNotice) await putItem(STORES.SAFETY_NOTICES, newNotice);
    if (newManual) await putItem(STORES.MANUALS, newManual);
    await setSetting('csn_2026_1213_v1', true);
  }
  // 7. Nạp bộ 46 mã lỗi & quy trình xử lý chính thức BIOFIRE FilmArray Torch (1012-7003, Hardware/LED, Pouch/Controls, Software/Network)
  const syncedFilmArrayCodes = await getSetting('filmarray_error_codes_v1', false);
  if (!syncedFilmArrayCodes) {
    await putMany(STORES.TROUBLESHOOTING, FILMARRAY_ERROR_CODES);
    await setSetting('filmarray_error_codes_v1', true);
  }
  // 8. Nạp bộ 7 tài liệu chính hãng VIDAS KUBE Clinical Use (UM VI/EN, Optic Clean, Instrument/Software SM, PM, BCI LIS)
  const syncedVidasKubeDocs = await getSetting('vidas_kube_manuals_v1', false);
  if (!syncedVidasKubeDocs) {
    const vkManuals = BUNDLED_LIBRARY_MANUALS.filter((m) => String(m.id).startsWith('lib-vk-'));
    if (vkManuals.length > 0) await putMany(STORES.MANUALS, vkManuals);
    await setSetting('vidas_kube_manuals_v1', true);
  }
  // 9. Nạp bộ 56 mã lỗi & quy trình xử lý chính thức VIDAS KUBE (C001-C304, sub-codes 45-9996, UM Phụ lục B, Software SM Section 12)
  const syncedVidasKubeCodes = await getSetting('vidas_kube_error_codes_v1', false);
  if (!syncedVidasKubeCodes) {
    await putMany(STORES.TROUBLESHOOTING, VIDAS_KUBE_ERROR_CODES);
    await setSetting('vidas_kube_error_codes_v1', true);
  }
  // 10. Nạp bộ 12 tài liệu chính hãng VITEK MS (6 Manual + 6 IFU Hóa chất) & 64 mã lỗi Troubleshooting VITEK MS V3.3
  const syncedVitekMs = await getSetting('vitekms_manuals_and_codes_v1', false);
  if (!syncedVitekMs) {
    const vmsManuals = BUNDLED_LIBRARY_MANUALS.filter((m) => String(m.id).startsWith('lib-vms-'));
    if (vmsManuals.length > 0) await putMany(STORES.MANUALS, vmsManuals);
    await putMany(STORES.TROUBLESHOOTING, VITEKMS_ERROR_CODES);
    await setSetting('vitekms_manuals_and_codes_v1', true);
  }
  // 11. Nạp bộ 48 mã lỗi & quy trình xử lý chính thức MAESTRIA 5.1.7 (Supervision, Connectivity, LIS/BCI, ActiveMQ, Notification Center, CLARION, VILINK & 14 Known Issues)
  const syncedMaestriaCodes = await getSetting('maestria_error_codes_v1', false);
  if (!syncedMaestriaCodes) {
    await putMany(STORES.TROUBLESHOOTING, MAESTRIA_ERROR_CODES);
    await setSetting('maestria_error_codes_v1', true);
  }
  // 12. Nạp 10 tài liệu GCS Portal đợt 1 (FilmArray SM/TS/LIS/HL7/VILINK, MAESTRIA Vault/LIS Rev 11, BTA 3D DN24-005), 2 CSN mới & 3 Service Logs thực tế của người dùng
  const syncedGcsBatch1 = await getSetting('gcs_batch1_and_user_logs_v1', false);
  if (!syncedGcsBatch1) {
    const gcsManuals = BUNDLED_LIBRARY_MANUALS.filter((m) => String(m.id).startsWith('lib-gcs-'));
    if (gcsManuals.length > 0) await putMany(STORES.MANUALS, gcsManuals);
    const gcsNotices = BUNDLED_SAFETY_NOTICES.filter((n) => ['sn-csn-2026-1405', 'sn-csn-2026-1352'].includes(n.id));
    if (gcsNotices.length > 0) await putMany(STORES.SAFETY_NOTICES, gcsNotices);
    for (const oldSampleId of ['log-001', 'log-002', 'log-003']) {
      await deleteItem(STORES.SERVICE_LOGS, oldSampleId);
    }
    await putMany(STORES.SERVICE_LOGS, SEED_SERVICE_LOGS);
    await setSetting('gcs_batch1_and_user_logs_v1', true);
  }
  // 13. Nạp toàn bộ 18 FSCA/CSN PDF + 2 FA tracking từ GCS Portal (nâng lên 26 FSCA/CSN) & 4 Service Manual mới (VITEK 2 Compact 049293-03, VITEK COMPACT PRO 062903-03, BTA 3D PM 514692-6EN1, Escalation Sheets 2023-333-4) + nâng cấp VIRTUO SM 044439-08 & CSN 2026-1213-1
  const syncedGcsFull = await getSetting('gcs_fsca_and_service_manuals_v2', false);
  if (!syncedGcsFull) {
    const updatedManuals = BUNDLED_LIBRARY_MANUALS.filter(
      (m) => String(m.id).startsWith('lib-gcs-') || m.id === 'lib-csn-2026-1213' || m.id === 'lib-vir-sm-31'
    );
    if (updatedManuals.length > 0) await putMany(STORES.MANUALS, updatedManuals);

    const existingNotices = await getAll(STORES.SAFETY_NOTICES);
    const trackingById = new Map(existingNotices.map((n) => [n.id, n.customerTracking || []]));
    const mergedNotices = BUNDLED_SAFETY_NOTICES.map((n) => ({
      ...n,
      customerTracking: trackingById.get(n.id)?.length ? trackingById.get(n.id) : (n.customerTracking || [])
    }));
    await putMany(STORES.SAFETY_NOTICES, mergedNotices);
    await setSetting('gcs_fsca_and_service_manuals_v2', true);
  }
  // 14. Nạp bổ sung Package Insert / IFU chính hãng thẻ VITEK 2 AST-N443 (REF 424541, 062412-01)
  const syncedAstN443 = await getSetting('vitek2_ifu_ast_n443_v1', false);
  if (!syncedAstN443) {
    const n443 = BUNDLED_LIBRARY_MANUALS.find((m) => m.id === 'lib-v2-ifu-ast-n443');
    if (n443) await putItem(STORES.MANUALS, n443);
    await setSetting('vitek2_ifu_ast_n443_v1', true);
  }
  // 15. Nạp bộ 36 mục mã lỗi & quy trình chẩn đoán chính thức riêng cho Model VITEK COMPACT PRO (062903-03, Tables 22–30, EVOTerm, SHCB Fuse, CSN 2026-1456-0, IOLAN SDS1, RSBR/BitLocker)
  const syncedV2ProCodes = await getSetting('vitek_compact_pro_error_codes_v1', false);
  if (!syncedV2ProCodes) {
    await putMany(STORES.TROUBLESHOOTING, VITEK_COMPACT_PRO_ERROR_CODES);
    await setSetting('vitek_compact_pro_error_codes_v1', true);
  }
  // 16. Nâng cấp CSN 2026-1315-0 với đầy đủ Customer Letter BMX.2.016821 (29 trang — Bảng 1–3 CLSI M100-Ed36 & hướng dẫn cấu hình AES) kèm cả 2 file PDF (29tr + 7tr)
  const syncedCsn1315 = await getSetting('csn_2026_1315_bmx016821_v2', false);
  if (!syncedCsn1315) {
    const csn1315Notice = BUNDLED_SAFETY_NOTICES.find((n) => n.id === 'sn-csn-2026-1315');
    const csn1315Manual = BUNDLED_LIBRARY_MANUALS.find((m) => m.id === 'lib-csn-2026-1315');
    if (csn1315Notice) await putItem(STORES.SAFETY_NOTICES, csn1315Notice);
    if (csn1315Manual) await putItem(STORES.MANUALS, csn1315Manual);
    await setSetting('csn_2026_1315_bmx016821_v2', true);
  }
  // 17. Đồng bộ bổ sung 3 ca Service Logs mới (2026-12-10 & 2026-12-11: BV Miền Núi Phía Bắc Quảng Nam, BV Đà Nẵng x2) chống trùng lặp theo nội dung
  const synced6Logs = await getSetting('service_logs_6_sync_20261215_v1', false);
  if (!synced6Logs) {
    const existingLogs = await getAll(STORES.SERVICE_LOGS);
    const fp = (l) => `${String(l.date || '').trim()}|${String(l.productId || '').trim()}|${String(l.customer || '').trim().toLowerCase()}|${String(l.summary || '').trim().toLowerCase()}`;
    const existingIds = new Set(existingLogs.map((l) => l.id));
    const existingFps = new Set(existingLogs.map(fp));
    const missing = SEED_SERVICE_LOGS.filter((s) => !existingIds.has(s.id) && !existingFps.has(fp(s)));
    if (missing.length > 0) await putMany(STORES.SERVICE_LOGS, missing);
    await setSetting('service_logs_6_sync_20261215_v1', true);
  }
  // 18. Nạp bộ mã lỗi & quy trình chẩn đoán BIOFIRE FILMARRAY 2.0
  const syncedFa20 = await getSetting('filmarray_20_error_codes_v1', false);
  if (!syncedFa20) {
    await putMany(STORES.TROUBLESHOOTING, FILMARRAY_20_ERROR_CODES);
    await setSetting('filmarray_20_error_codes_v1', true);
  }
  // 19. Nâng cấp lên bộ 33 mục mã lỗi CHÍNH HÃNG 100% cho BIOFIRE FILMARRAY 2.0 từ ITI0025-11 (VI/EN Jul 2026) + 055852 Rev 06.A (Feb 2026) & nạp 8 PDF mới (145 PDF)
  const syncedFa20Official = await getSetting('filmarray_20_official_iti0025_055852_v2', false);
  if (!syncedFa20Official) {
    const existingTs = await getAll(STORES.TROUBLESHOOTING);
    for (const item of existingTs) {
      if (String(item.id || '').startsWith('fa20-code-')) {
        await deleteItem(STORES.TROUBLESHOOTING, item.id);
      }
    }
    await putMany(STORES.TROUBLESHOOTING, FILMARRAY_20_ERROR_CODES);

    const newBiofireIds = new Set([
      'lib-fa20-um-vi',
      'lib-fa20-um-en',
      'lib-gcs-fa-err-055852',
      'lib-gcs-fa-pm-1400',
      'lib-gcs-fa-torch-barcode',
      'lib-gcs-fa-fss2023',
      'lib-gcs-fa20-win10',
      'lib-gcs-fa-ctrl-faq'
    ]);
    const newBiofireManuals = BUNDLED_LIBRARY_MANUALS.filter((m) => newBiofireIds.has(m.id));
    if (newBiofireManuals.length > 0) await putMany(STORES.MANUALS, newBiofireManuals);
    await setSetting('filmarray_20_official_iti0025_055852_v2', true);
  }
  // 20. Nạp danh sách Installed Base (41 máy / 22 bệnh viện khu vực Miền Trung & Tây Nguyên)
  const syncedInstalledBase = await getSetting('installed_base_41_v1', false);
  if (!syncedInstalledBase) {
    const existingIb = await getAll(STORES.INSTALLED_BASE);
    if (existingIb.length === 0) {
      await putMany(STORES.INSTALLED_BASE, SEED_INSTALLED_BASE);
    } else {
      const existingIds = new Set(existingIb.map((x) => x.id));
      const missing = SEED_INSTALLED_BASE.filter((x) => !existingIds.has(x.id));
      if (missing.length > 0) await putMany(STORES.INSTALLED_BASE, missing);
    }
    await setSetting('installed_base_41_v1', true);
  }
  // 21. Nạp đợt 13 thông báo FSCA/CSN/FCA mới nhất cuối năm 2026 từ GCS Portal kèm 16 PDF gốc (tổng 39 FSCA/CSN, 161 PDF)
  const syncedDec2026Fsca = await getSetting('gcs_fsca_csn_dec2026_batch_v1', false);
  if (!syncedDec2026Fsca) {
    const newNoticeIds = new Set([
      'sn-crm-2025-910-1',
      'sn-crm-2026-1511',
      'sn-csn-2026-1203',
      'sn-crm-2026-1540',
      'sn-csn-2026-1502',
      'sn-crm-2026-1417-1',
      'sn-crm-2026-1475',
      'sn-crm-2026-1437',
      'sn-crm-2026-1476',
      'sn-crm-2024-640-1',
      'sn-fca-000067',
      'sn-crm-2024-628-1',
      'sn-crm-2026-1535'
    ]);
    const existingNotices = await getAll(STORES.SAFETY_NOTICES);
    const existingNoticeIds = new Set(existingNotices.map((n) => n.id));
    const noticesToAdd = BUNDLED_SAFETY_NOTICES.filter((n) => newNoticeIds.has(n.id) && !existingNoticeIds.has(n.id));
    if (noticesToAdd.length > 0) await putMany(STORES.SAFETY_NOTICES, noticesToAdd);

    const newPdfIds = new Set([
      'lib-gcs-csn-2026-1511',
      'lib-gcs-csn-2025-910-1',
      'lib-gcs-csn-2026-1203',
      'lib-gcs-csn-2026-1540',
      'lib-gcs-csn-2026-1298-3',
      'lib-gcs-csn-2026-1502',
      'lib-gcs-csn-2026-1417-1',
      'lib-gcs-csn-2026-1427',
      'lib-gcs-csn-2026-1475',
      'lib-gcs-csn-2026-1437',
      'lib-gcs-csn-2026-1481',
      'lib-gcs-csn-2026-1476',
      'lib-gcs-csn-2024-640-1',
      'lib-gcs-fca-000067',
      'lib-gcs-csn-2024-628-1',
      'lib-gcs-csn-2026-1535'
    ]);
    const manualsToAdd = BUNDLED_LIBRARY_MANUALS.filter((m) => newPdfIds.has(m.id));
    if (manualsToAdd.length > 0) await putMany(STORES.MANUALS, manualsToAdd);
    await setSetting('gcs_fsca_csn_dec2026_batch_v1', true);
  }
}

export async function exportAllDataJSON() {
  const [troubleshooting, safetyNotices, manuals, serviceLogs, installedBase, contacts, breakpoints, intrinsicRules, settings] = await Promise.all([
    getAll(STORES.TROUBLESHOOTING),
    getAll(STORES.SAFETY_NOTICES),
    getAll(STORES.MANUALS),
    getAll(STORES.SERVICE_LOGS),
    getAll(STORES.INSTALLED_BASE),
    getAll(STORES.CONTACTS),
    getAll(STORES.BREAKPOINTS),
    getAll(STORES.INTRINSIC_RULES),
    getAll(STORES.SETTINGS)
  ]);

  // Không xuất API Key bí mật ra file chia sẻ mặc định, nhưng giữ các cấu hình khác
  const safeSettings = settings.filter((s) => s.key !== 'ai_config');

  return {
    app: 'bMX Clinical & Field Support Hub',
    schemaVersion: 4,
    exportedAt: new Date().toISOString(),
    note: 'File sao lưu dữ liệu văn bản & chỉ mục (không bao gồm nhị phân PDF lớn). Hãy đồng bộ Cloud Supabase để lưu trữ file PDF trực tuyến.',
    data: {
      troubleshooting,
      safetyNotices,
      manuals,
      serviceLogs,
      installedBase,
      contacts,
      breakpoints,
      intrinsicRules,
      settings: safeSettings
    }
  };
}

export async function importAllDataJSON(payload) {
  if (!payload || !payload.data) {
    throw new Error('Định dạng file sao lưu JSON không hợp lệ.');
  }
  const d = payload.data;
  if (Array.isArray(d.troubleshooting)) await putMany(STORES.TROUBLESHOOTING, d.troubleshooting);
  if (Array.isArray(d.safetyNotices)) await putMany(STORES.SAFETY_NOTICES, d.safetyNotices);
  if (Array.isArray(d.serviceLogs)) await putMany(STORES.SERVICE_LOGS, d.serviceLogs);
  if (Array.isArray(d.installedBase)) await putMany(STORES.INSTALLED_BASE, d.installedBase);
  if (Array.isArray(d.contacts)) await putMany(STORES.CONTACTS, d.contacts);
  if (Array.isArray(d.breakpoints)) await putMany(STORES.BREAKPOINTS, d.breakpoints);
  if (Array.isArray(d.intrinsicRules)) await putMany(STORES.INTRINSIC_RULES, d.intrinsicRules);
  return {
    troubleshooting: d.troubleshooting?.length || 0,
    safetyNotices: d.safetyNotices?.length || 0,
    serviceLogs: d.serviceLogs?.length || 0,
    installedBase: d.installedBase?.length || 0,
    contacts: d.contacts?.length || 0,
    breakpoints: d.breakpoints?.length || 0,
    intrinsicRules: d.intrinsicRules?.length || 0
  };
}

export async function getStorageEstimate() {
  if (navigator.storage && navigator.storage.estimate) {
    const est = await navigator.storage.estimate();
    return { usage: est.usage || 0, quota: est.quota || 0 };
  }
  return { usage: 0, quota: 0 };
}

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
