// Dịch vụ Đồng bộ Cloud với Supabase (PostgreSQL + Storage Bucket 'manuals' + Auth)
// Giúp sử dụng xuyên suốt giữa Laptop, iPad và Điện thoại khi đi hiện trường

import { STORES, getAll, getById, putItem, putMany } from './db.js';
import { extractPdfPages } from './pdf-service.js';

let client = null;
let currentUrl = '';
let currentKey = '';

export function getSupabaseClient(config) {
  if (!config || !config.url || !config.anonKey) return null;
  if (!window.supabase || !window.supabase.createClient) {
    throw new Error('Thư viện Supabase SDK chưa được nạp.');
  }
  if (client && currentUrl === config.url && currentKey === config.anonKey) {
    return client;
  }
  currentUrl = config.url.trim();
  currentKey = config.anonKey.trim();
  client = window.supabase.createClient(currentUrl, currentKey);
  return client;
}

export async function testCloudConnection(config) {
  const sb = getSupabaseClient(config);
  if (!sb) throw new Error('Vui lòng nhập đầy đủ Supabase URL và Anon Key.');
  const { data: sessionData } = await sb.auth.getSession();
  const { error } = await sb.from('troubleshooting_cases').select('id').limit(1);
  if (error) {
    throw new Error(`Không truy cập được bảng dữ liệu (${error.message}). Hãy kiểm tra đã chạy supabase/schema.sql và đăng nhập nếu đã bật RLS.`);
  }
  return {
    connected: true,
    user: sessionData?.session?.user || null
  };
}

export async function signInCloud(config, email, password) {
  const sb = getSupabaseClient(config);
  if (!sb) throw new Error('Chưa cấu hình Supabase URL và Anon Key.');
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
  return data.user;
}

export async function signOutCloud(config) {
  const sb = getSupabaseClient(config);
  if (!sb) return;
  await sb.auth.signOut();
}

export async function getCloudUser(config) {
  try {
    const sb = getSupabaseClient(config);
    if (!sb) return null;
    const { data } = await sb.auth.getUser();
    return data?.user || null;
  } catch {
    return null;
  }
}

// Chuyển đổi camelCase <-> snake_case cho các bảng Postgres
const toTsRow = (x) => ({
  id: x.id,
  product_id: x.productId,
  code: x.code || '',
  title: x.title,
  subsystem: x.subsystem || '',
  severity: x.severity || 'warning',
  symptoms: x.symptoms || '',
  causes: x.causes || '',
  steps: x.steps || [],
  manual_ref: x.manualRef || '',
  manual_id: x.manualId || '',
  manual_page: x.manualPage || 0,
  tags: x.tags || [],
  images: x.images || [],
  updated_at: x.updatedAt || new Date().toISOString()
});

const fromTsRow = (r) => ({
  id: r.id,
  productId: r.product_id,
  code: r.code || '',
  title: r.title,
  subsystem: r.subsystem || '',
  severity: r.severity || 'warning',
  symptoms: r.symptoms || '',
  causes: r.causes || '',
  steps: r.steps || [],
  manualRef: r.manual_ref || '',
  manualId: r.manual_id || '',
  manualPage: r.manual_page || 0,
  tags: r.tags || [],
  images: r.images || [],
  updatedAt: r.updated_at || new Date().toISOString()
});

const toLogRow = (x) => ({
  id: x.id,
  date: x.date,
  customer: x.customer,
  product_id: x.productId,
  serial_number: x.serialNumber || '',
  job_type: x.jobType || 'Troubleshooting',
  status: x.status || 'resolved',
  summary: x.summary,
  details: x.details || '',
  parts_used: x.partsUsed || '',
  duration_hours: Number(x.durationHours || 0),
  images: x.images || [],
  created_at: x.createdAt || new Date().toISOString()
});

const fromLogRow = (r) => ({
  id: r.id,
  date: r.date,
  customer: r.customer,
  productId: r.product_id,
  serialNumber: r.serial_number || '',
  jobType: r.job_type || 'Troubleshooting',
  status: r.status || 'resolved',
  summary: r.summary,
  details: r.details || '',
  partsUsed: r.parts_used || '',
  durationHours: Number(r.duration_hours || 0),
  images: r.images || [],
  createdAt: r.created_at || new Date().toISOString()
});

const toBpRow = (x) => ({
  id: x.id,
  standard: x.standard,
  version: x.version || '',
  organism: x.organism,
  antibiotic: x.antibiotic,
  group: x.group || '',
  mic_s: x.micS || '-',
  mic_i: x.micI || '-',
  mic_r: x.micR || '-',
  disk_s: x.diskS || '-',
  disk_i: x.diskI || '-',
  disk_r: x.diskR || '-',
  notes: x.notes || ''
});

const fromBpRow = (r) => ({
  id: r.id,
  standard: r.standard,
  version: r.version || '',
  organism: r.organism,
  antibiotic: r.antibiotic,
  group: r.group || '',
  micS: r.mic_s || '-',
  micI: r.mic_i || '-',
  micR: r.mic_r || '-',
  diskS: r.disk_s || '-',
  diskI: r.disk_i || '-',
  diskR: r.disk_r || '-',
  notes: r.notes || ''
});

const toIrRow = (x) => ({
  id: x.id,
  organism: x.organism,
  intrinsic_agents: x.intrinsicAgents,
  mechanism: x.mechanism || '',
  vitek_aes_note: x.vitekAesNote || '',
  source: x.source || ''
});

const fromIrRow = (r) => ({
  id: r.id,
  organism: r.organism,
  intrinsicAgents: r.intrinsic_agents,
  mechanism: r.mechanism || '',
  vitekAesNote: r.vitek_aes_note || '',
  source: r.source || ''
});

const toSnRow = (x) => ({
  id: x.id,
  type: x.type || 'FSCA',
  ref_number: x.refNumber || '',
  secondary_ref: x.secondaryRef || '',
  product_id: x.productId || 'vitek2',
  title: x.title || '',
  issue_date: x.issueDate || '',
  due_date: x.dueDate || '',
  milestones: x.milestones || '',
  status: x.status || 'active',
  severity: x.severity || 'warning',
  summary: x.summary || '',
  clinical_impact: x.clinicalImpact || '',
  required_actions: x.requiredActions || [],
  bioart_rule: x.bioartRule || '',
  affected_items: x.affectedItems || [],
  attachments: x.attachments || [],
  customer_tracking: x.customerTracking || [],
  resource_url: x.resourceUrl || '',
  updated_at: x.updatedAt || new Date().toISOString()
});

const fromSnRow = (r) => ({
  id: r.id,
  type: r.type || 'FSCA',
  refNumber: r.ref_number || '',
  secondaryRef: r.secondary_ref || '',
  productId: r.product_id || 'vitek2',
  title: r.title || '',
  issueDate: r.issue_date || '',
  dueDate: r.due_date || '',
  milestones: r.milestones || '',
  status: r.status || 'active',
  severity: r.severity || 'warning',
  summary: r.summary || '',
  clinicalImpact: r.clinical_impact || '',
  requiredActions: r.required_actions || [],
  bioartRule: r.bioart_rule || '',
  affectedItems: r.affected_items || [],
  attachments: r.attachments || [],
  customerTracking: r.customer_tracking || [],
  resourceUrl: r.resource_url || '',
  updatedAt: r.updated_at || new Date().toISOString()
});

const toManualRow = (x) => ({
  id: x.id,
  title: x.title,
  product_id: x.productId,
  category: x.category,
  version: x.version || '',
  year: x.year || '',
  file_name: x.fileName,
  file_size: x.fileSize || 0,
  page_count: x.pageCount || 0,
  storage_path: x.storagePath || `${x.id}.pdf`,
  notes: x.notes || '',
  uploaded_at: x.uploadedAt || new Date().toISOString()
});

const fromManualRow = (r) => ({
  id: r.id,
  title: r.title,
  productId: r.product_id,
  category: r.category,
  version: r.version || '',
  year: r.year || '',
  fileName: r.file_name,
  fileSize: r.file_size || 0,
  pageCount: r.page_count || 0,
  storagePath: r.storage_path || `${r.id}.pdf`,
  notes: r.notes || '',
  uploadedAt: r.uploaded_at || new Date().toISOString(),
  cloudSynced: true
});

export async function syncWithSupabase(config, onStatus = () => {}) {
  const sb = getSupabaseClient(config);
  if (!sb) throw new Error('Chưa cấu hình thông tin kết nối Supabase.');

  const stats = { pushed: 0, pulled: 0, pdfUploaded: 0, pdfDownloaded: 0 };

  // 1. Troubleshooting Cases
  onStatus('Đang đồng bộ Kho Troubleshooting...');
  const localTs = await getAll(STORES.TROUBLESHOOTING);
  if (localTs.length > 0) {
    const { error } = await sb.from('troubleshooting_cases').upsert(localTs.map(toTsRow));
    if (error) throw new Error(`Lỗi đẩy Troubleshooting: ${error.message}`);
    stats.pushed += localTs.length;
  }
  const { data: remoteTs, error: tsErr } = await sb.from('troubleshooting_cases').select('*');
  if (tsErr) throw new Error(`Lỗi tải Troubleshooting: ${tsErr.message}`);
  if (remoteTs?.length) {
    await putMany(STORES.TROUBLESHOOTING, remoteTs.map(fromTsRow));
    stats.pulled += remoteTs.length;
  }

  // 2. Service Logs
  onStatus('Đang đồng bộ Nhật ký Service Log...');
  const localLogs = await getAll(STORES.SERVICE_LOGS);
  if (localLogs.length > 0) {
    const { error } = await sb.from('service_logs').upsert(localLogs.map(toLogRow));
    if (error) throw new Error(`Lỗi đẩy Service Log: ${error.message}`);
    stats.pushed += localLogs.length;
  }
  const { data: remoteLogs, error: logErr } = await sb.from('service_logs').select('*');
  if (logErr) throw new Error(`Lỗi tải Service Log: ${logErr.message}`);
  if (remoteLogs?.length) {
    await putMany(STORES.SERVICE_LOGS, remoteLogs.map(fromLogRow));
    stats.pulled += remoteLogs.length;
  }

  // 3. CLSI / EUCAST Breakpoints
  onStatus('Đang đồng bộ bảng CLSI & EUCAST Breakpoints...');
  const localBps = await getAll(STORES.BREAKPOINTS);
  if (localBps.length > 0) {
    const { error } = await sb.from('breakpoints').upsert(localBps.map(toBpRow));
    if (error) throw new Error(`Lỗi đẩy Breakpoints: ${error.message}`);
    stats.pushed += localBps.length;
  }
  const { data: remoteBps, error: bpErr } = await sb.from('breakpoints').select('*');
  if (bpErr) throw new Error(`Lỗi tải Breakpoints: ${bpErr.message}`);
  if (remoteBps?.length) {
    await putMany(STORES.BREAKPOINTS, remoteBps.map(fromBpRow));
    stats.pulled += remoteBps.length;
  }

  // 4. Intrinsic Resistance Rules
  onStatus('Đang đồng bộ Quy tắc Intrinsic Resistance / AES...');
  const localIr = await getAll(STORES.INTRINSIC_RULES);
  if (localIr.length > 0) {
    const { error } = await sb.from('intrinsic_rules').upsert(localIr.map(toIrRow));
    if (error) throw new Error(`Lỗi đẩy Intrinsic Rules: ${error.message}`);
    stats.pushed += localIr.length;
  }
  const { data: remoteIr, error: irErr } = await sb.from('intrinsic_rules').select('*');
  if (irErr) throw new Error(`Lỗi tải Intrinsic Rules: ${irErr.message}`);
  if (remoteIr?.length) {
    await putMany(STORES.INTRINSIC_RULES, remoteIr.map(fromIrRow));
    stats.pulled += remoteIr.length;
  }

  // 4b. Thông báo an toàn FSCA / CSN
  onStatus('Đang đồng bộ Thông báo an toàn FSCA / CSN...');
  const localSn = await getAll(STORES.SAFETY_NOTICES);
  if (localSn.length > 0) {
    const { error } = await sb.from('safety_notices').upsert(localSn.map(toSnRow));
    if (error) throw new Error(`Lỗi đẩy FSCA/CSN: ${error.message}`);
    stats.pushed += localSn.length;
  }
  const { data: remoteSn, error: snErr } = await sb.from('safety_notices').select('*');
  if (snErr) throw new Error(`Lỗi tải FSCA/CSN: ${snErr.message}`);
  if (remoteSn?.length) {
    await putMany(STORES.SAFETY_NOTICES, remoteSn.map(fromSnRow));
    stats.pulled += remoteSn.length;
  }

  // 5. Manuals Metadata & PDF Storage
  onStatus('Đang đồng bộ Thư viện Manual PDF...');
  const localManuals = await getAll(STORES.MANUALS);
  for (const m of localManuals) {
    if (!m.cloudSynced) {
      const blobRec = await getById(STORES.PDF_BLOBS, m.id);
      const storagePath = m.storagePath || `${m.id}.pdf`;
      if (blobRec?.blob) {
        onStatus(`Đang tải lên Cloud: ${m.title}...`);
        const { error: upErr } = await sb.storage
          .from('manuals')
          .upload(storagePath, blobRec.blob, { upsert: true, contentType: 'application/pdf' });
        if (upErr) throw new Error(`Lỗi tải file PDF (${m.title}): ${upErr.message}`);
        stats.pdfUploaded++;
      }
      const syncedMeta = { ...m, storagePath, cloudSynced: true };
      const { error: metaErr } = await sb.from('manuals').upsert(toManualRow(syncedMeta));
      if (metaErr) throw new Error(`Lỗi lưu metadata Manual: ${metaErr.message}`);
      await putItem(STORES.MANUALS, syncedMeta);
    }
  }

  const { data: remoteManuals, error: mErr } = await sb.from('manuals').select('*');
  if (mErr) throw new Error(`Lỗi tải danh sách Manual từ Cloud: ${mErr.message}`);
  if (remoteManuals?.length) {
    for (const rm of remoteManuals) {
      const meta = fromManualRow(rm);
      await putItem(STORES.MANUALS, meta);
      const localBlob = await getById(STORES.PDF_BLOBS, meta.id);
      if (!localBlob && meta.storagePath) {
        onStatus(`Đang tải về PDF từ Cloud: ${meta.title}...`);
        const { data: pdfData, error: dlErr } = await sb.storage.from('manuals').download(meta.storagePath);
        if (!dlErr && pdfData) {
          await putItem(STORES.PDF_BLOBS, { id: meta.id, blob: pdfData });
          try {
            const arrBuf = await pdfData.arrayBuffer();
            const extracted = await extractPdfPages(arrBuf);
            const pageRecords = extracted.pages.map((p) => ({
              id: `${meta.id}_p${p.page}`,
              manualId: meta.id,
              page: p.page,
              text: p.text
            }));
            await putMany(STORES.PDF_PAGES, pageRecords);
          } catch {
            // Bỏ qua lỗi index nếu file là bản scan không có lớp text
          }
          stats.pdfDownloaded++;
        }
      }
    }
  }

  onStatus('Đồng bộ Cloud hoàn tất!');
  return stats;
}
