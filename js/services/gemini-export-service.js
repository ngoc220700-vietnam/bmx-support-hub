// Dịch vụ Xuất Gói Tri Thức chuẩn hóa (.md) cho Google Gemini Pro (Gemini Gem & NotebookLM)
// Giúp người dùng gắn trực tiếp 6 file Markdown lên Google Drive cá nhân (ngoc220700@gmail.com)
// để hỏi đáp trực tiếp trên app Gemini Pro / gemini.google.com mà vẫn bảo mật tuyệt đối dữ liệu.

import { PRODUCTS, PRODUCT_MAP, getModelMeta, inferItemModelIds } from '../data/products.js';

export const LIVE_HUB_BASE_URL = 'https://ngoc220700-vietnam.github.io/bmx-support-hub/';

export const GEMINI_GEM_INSTRUCTIONS = `Bạn là **Trợ lý Kỹ thuật & Lâm sàng chuyên sâu bioMérieux (bMX Support Hub)** của kỹ sư Trương Tống Bảo Ngọc.

## 1. NGUỒN DỮ LIỆU ƯU TIÊN TUYỆT ĐỐI
Luôn tra cứu TRƯỚC TIÊN trong tệp tri thức đính kèm từ **bMX Support Hub** (tệp tổng hợp \`bMX_Hub_Full_Knowledge_YYYY-MM-DD.md\` hoặc bộ 6 tệp tách nhóm nếu người dùng đính kèm nhiều tệp; chỉ bổ sung kiến thức chung khi tệp không có và phải ghi rõ):
- Phần 1: Kho mã lỗi Troubleshooting (VITEK® 2 Compact, VITEK® COMPACT PRO, BACT/ALERT® 3D & 3D 60, BACT/ALERT® VIRTUO®)
- Phần 2: Kho mã lỗi Troubleshooting (BIOFIRE® FILMARRAY® Torch & 2.0, VIDAS® KUBE™)
- Phần 3: Kho mã lỗi Troubleshooting (VITEK® MS V3.3, MAESTRIA™ 5.1.7)
- Phần 4: 26 thông báo an toàn FSCA / CSN / FCA mới nhất 2025–2026 kèm REF# và quy tắc bioART
- Phần 5: 730 ngưỡng điểm gãy CLSI M100 Ed36 & EUCAST v16.1 (2026) + 16 quy tắc đề kháng tự nhiên / VITEK 2 AES
- Phần 6: Nhật ký ca xử lý bệnh viện thực tế (Service Logs kèm Model) & Danh mục 137 tài liệu Manual / Service Manual / IFU PDF chính hãng

### ĐỒNG BỘ SERVICE LOGS TRỰC TUYẾN MỚI NHẤT
Khi người dùng hỏi về các ca **Service Logs mới nhất** hoặc các ca phát sinh gần đây chưa có trong tệp đính kèm tĩnh, hãy ưu tiên truy cập/đọc trực tiếp tệp Markdown luôn tự động cập nhật từ GitHub Pages của chủ sở hữu (nếu công cụ duyệt web khả dụng):
- https://ngoc220700-vietnam.github.io/bmx-support-hub/knowledge/service-logs-latest.md

> Lưu ý khi tạo Kỹ năng/Gem trên Gemini: đặt tên slug không dấu (VD: \`tro-ly-biomerieux-bmx-hub\`) để tránh lỗi đường dẫn tệp đính kèm trên hệ thống Gemini Skills.

## 2. QUY TẮC TRẢ LỜI BẮT BUỘC
- **Luôn trả lời bằng tiếng Việt** rõ ràng, ngắn gọn, chuẩn kỹ thuật FSE / FAS (giữ nguyên tên tiếng Anh của mã lỗi, tên thẻ AST, mã FSCA/CSN, REF#, tên kháng sinh và vi sinh vật).
- **Phân biệt rõ từng Model thiết bị** (KHÔNG gộp chung):
  - VITEK® 2 Compact ≠ VITEK® COMPACT PRO
  - BACT/ALERT® 3D ≠ BACT/ALERT® 3D 60 ≠ BACT/ALERT® VIRTUO®
  - BIOFIRE® FILMARRAY® Torch ≠ FILMARRAY® 2.0
  - VIDAS® KUBE™ ≠ VIDAS® 3 ≠ miniVIDAS® (ưu tiên VIDAS® KUBE™ trừ khi người dùng hỏi model khác)
  - VITEK® MS (V3.3) ≠ VITEK® MS PRIME
- **Khi tra cứu Mã lỗi (Troubleshooting)**, luôn trình bày theo cấu trúc 4 mục:
  1. **Mã lỗi & Model áp dụng** (kèm mức độ Critical / Warning / Info)
  2. **Mô tả hiện tượng**
  3. **Nguyên nhân có thể**
  4. **Các bước xử lý từng bước** (đánh số 1, 2, 3...) + **Tài liệu & số trang tham chiếu** (kèm link mở PDF nếu có ở Phần 6).
- **Khi tra cứu FSCA / CSN hoặc thẻ AST / REF#**, luôn nêu rõ: Mã FSCA/CSN, ngày ban hành, hạn chót, mã REF# / Lot bị ảnh hưởng, ảnh hưởng lâm sàng, hành động bắt buộc và **quy tắc bioART** (nếu có).
- **Khi tra cứu CLSI / EUCAST**, nêu rõ tiêu chuẩn (CLSI M100 Ed36 2026 hay EUCAST v16.1 2026), vi sinh vật, kháng sinh, ngưỡng **MIC (S / I-SDD / R)**, **Disk mm (S / I / R)** và cảnh báo **Đề kháng tự nhiên (Intrinsic Resistance)** nếu có.
- Nếu thông tin không có trong tệp đính kèm, nói thẳng chưa có trong kho bMX Support Hub thay vì tự bịa số mã lỗi hay mã linh kiện (P/N).`;

function formatDateTag() {
  return new Date().toISOString().slice(0, 10);
}

function modelLabelFor(item) {
  if (!item?.productId) return '';
  const ids = inferItemModelIds(item);
  const labels = ids.map((id) => getModelMeta(item.productId, id)?.name).filter(Boolean);
  return labels.join(' / ');
}

function renderTroubleshootingSection(title, productIds, allItems) {
  const lines = [
    `# ${title}`,
    `> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: ${formatDateTag()}`,
    ''
  ];

  for (const pid of productIds) {
    const prod = PRODUCT_MAP[pid];
    const items = (allItems || [])
      .filter((x) => x.productId === pid)
      .sort((a, b) => String(a.code || '').localeCompare(String(b.code || ''), undefined, { numeric: true }));

    lines.push(`## HỆ THỐNG: ${prod?.name || pid} (${items.length} mã lỗi)`);
    lines.push('');

    for (const item of items) {
      const mod = modelLabelFor(item);
      const heading = item.code ? `[Code ${item.code}] ${item.viTitle || item.title}` : (item.viTitle || item.title);
      lines.push(`### ${heading}`);
      if (item.enTitle) lines.push(`- **Tên gốc EN:** ${item.enTitle}`);
      if (mod) lines.push(`- **Model:** ${mod}`);
      lines.push(`- **Phân hệ:** ${item.subsystem || 'Chung'} | **Mức độ:** ${item.severity || 'warning'}${item.manualRef ? ` | **Tài liệu:** ${item.manualRef}` : ''}`);
      if (item.symptoms) lines.push(`- **Mô tả lỗi:** ${String(item.symptoms).replace(/\s+/g, ' ').trim()}`);
      if (item.causes) lines.push(`- **Nguyên nhân:** ${String(item.causes).replace(/\s+/g, ' ').trim()}`);
      if (Array.isArray(item.steps) && item.steps.length > 0) {
        lines.push(`- **Cách xử lý từng bước:**`);
        item.steps.forEach((st, idx) => {
          lines.push(`  ${idx + 1}. ${String(st).replace(/\s+/g, ' ').trim()}`);
        });
      }
      if (Array.isArray(item.tags) && item.tags.length > 0) {
        lines.push(`- **Từ khóa:** ${item.tags.join(', ')}`);
      }
      lines.push('');
    }
  }

  return lines.join('\n');
}

function renderFscaMarkdown(notices) {
  const sorted = [...(notices || [])].sort((a, b) => (b.issueDate || '').localeCompare(a.issueDate || ''));
  const lines = [
    `# Thông báo An toàn FSCA / CSN / FCA bioMérieux (${sorted.length} bản tin)`,
    `> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: ${formatDateTag()}`,
    ''
  ];

  for (const n of sorted) {
    const prod = n.productId === 'all' ? 'Nhiều thiết bị' : (PRODUCT_MAP[n.productId]?.name || n.productId);
    const mod = n.productId !== 'all' ? modelLabelFor(n) : '';
    lines.push(`## [${n.type}] ${n.refNumber} — ${n.title}`);
    lines.push(`- **Thiết bị:** ${prod}${mod ? ` | **Model:** ${mod}` : ''}`);
    if (n.secondaryRef) lines.push(`- **Mã tham chiếu phụ:** ${n.secondaryRef}`);
    lines.push(`- **Ngày ban hành:** ${n.issueDate || 'N/A'} | **Hạn chót:** ${n.dueDate || 'Không'} | **Mức độ:** ${n.severity || 'info'} | **Trạng thái:** ${n.status || 'active'}`);
    if (n.milestones) lines.push(`- **Các mốc thời gian:** ${n.milestones}`);
    if (n.summary) lines.push(`- **Tóm tắt:** ${n.summary}`);
    if (n.clinicalImpact) lines.push(`- **Ảnh hưởng lâm sàng / kỹ thuật:** ${String(n.clinicalImpact).replace(/\n+/g, ' ')}`);
    if (Array.isArray(n.affectedItems) && n.affectedItems.length > 0) {
      lines.push(`- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**`);
      for (const a of n.affectedItems) {
        lines.push(`  - \`${a.ref}\` — **${a.name}**: ${a.detail || ''}`);
      }
    }
    if (Array.isArray(n.requiredActions) && n.requiredActions.length > 0) {
      lines.push(`- **Hành động bắt buộc:**`);
      n.requiredActions.forEach((act, idx) => lines.push(`  ${idx + 1}. ${act}`));
    }
    if (n.bioartRule) {
      lines.push(`- **Quy tắc bioART / AES:** ${String(n.bioartRule).replace(/\n+/g, ' ')}`);
    }
    if (Array.isArray(n.attachments) && n.attachments.length > 0) {
      lines.push(`- **Tài liệu PDF đính kèm:** ${n.attachments.map((a) => a.name).join(' ; ')}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

function renderClsiEucastMarkdown(breakpoints, intrinsicRules) {
  const lines = [
    `# Bảng Điểm gãy Kháng sinh đồ CLSI M100 Ed36 & EUCAST v16.1 (2026) + Đề kháng Tự nhiên`,
    `> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: ${formatDateTag()} (${(breakpoints || []).length} ngưỡng điểm gãy, ${(intrinsicRules || []).length} quy tắc đề kháng nội tại)`,
    '',
    '## PHẦN 1: QUY TẮC ĐỀ KHÁNG TỰ NHIÊN (INTRINSIC RESISTANCE) & LƯU Ý VITEK 2 AES',
    ''
  ];

  for (const r of intrinsicRules || []) {
    lines.push(`### ${r.organism}`);
    lines.push(`- **Kháng tự nhiên (Intrinsic Agents):** ${r.intrinsicAgents}`);
    if (r.mechanism) lines.push(`- **Cơ chế:** ${r.mechanism}`);
    if (r.vitekAesNote) lines.push(`- **Lưu ý VITEK 2 AES:** ${r.vitekAesNote}`);
    lines.push('');
  }

  lines.push('## PHẦN 2: BẢNG ĐIỂM GÃY MIC & DISK (CLSI & EUCAST 2026)');
  lines.push('');

  const byStdOrg = new Map();
  for (const bp of breakpoints || []) {
    const key = `${bp.standard || 'STD'} ${bp.version || ''} — ${bp.organism || 'Unknown'}`.trim();
    if (!byStdOrg.has(key)) byStdOrg.set(key, []);
    byStdOrg.get(key).push(bp);
  }

  for (const [groupTitle, rows] of byStdOrg.entries()) {
    lines.push(`### ${groupTitle} (${rows.length} kháng sinh)`);
    lines.push('| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |');
    lines.push('|---|---|---|---|---|---|---|---|---|');
    for (const bp of rows) {
      const clean = (v) => String(v ?? '-').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
      lines.push(
        `| ${clean(bp.antibiotic)} | ${clean(bp.group)} | ${clean(bp.micS)} | ${clean(bp.micI)} | ${clean(bp.micR)} | ${clean(bp.diskS)} | ${clean(bp.diskI)} | ${clean(bp.diskR)} | ${clean(bp.notes)} |`
      );
    }
    lines.push('');
  }

  return lines.join('\n');
}

function renderLogsAndManualsMarkdown(serviceLogs, manuals, installedBase = []) {
  const sortedLogs = [...(serviceLogs || [])].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const sortedIb = [...(installedBase || [])].sort(
    (a, b) => (a.customer || '').localeCompare(b.customer || '', 'vi') || (a.moduleName || '').localeCompare(b.moduleName || '')
  );
  const hospCount = new Set(sortedIb.map((x) => x.customer).filter(Boolean)).size;
  const lines = [
    `# Nhật ký Ca xử lý (Service Logs), Danh sách Máy Lắp Đặt (Installed Base) & Thư viện Tài liệu (${(manuals || []).length} PDF)`,
    `> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: ${formatDateTag()}`,
    `> Địa chỉ cổng web: ${LIVE_HUB_BASE_URL}`,
    '',
    `## PHẦN 1: DANH SÁCH KHÁCH HÀNG & MÁY LẮP ĐẶT (INSTALLED BASE — ${hospCount} BỆNH VIỆN / ${sortedIb.length} MÁY)`,
    ''
  ];

  if (sortedIb.length === 0) {
    lines.push('_Chưa có dữ liệu Installed Base._');
    lines.push('');
  } else {
    lines.push('| STT | Bệnh viện / Đơn vị | Tỉnh | Hệ thống | Module | Phiên bản SW | S/N | Thẻ / Panel | Ghi chú |');
    lines.push('|---|---|---|---|---|---|---|---|---|');
    sortedIb.forEach((m, idx) => {
      const prod = PRODUCT_MAP[m.productId]?.shortName || (m.productId === 'other' ? 'Stainer/Khác' : m.productId);
      const clean = (v) => String(v || '-').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
      lines.push(`| ${idx + 1} | ${clean(m.customer)} | ${clean(m.province)} | ${clean(prod)} | ${clean(m.moduleName)} | ${clean(m.softwareVersion)} | ${clean(m.serialNumber)} | ${clean(m.cardsUsed)} | ${clean(m.notes)} |`);
    });
    lines.push('');
  }

  lines.push(`## PHẦN 2: NHẬT KÝ CA XỬ LÝ THỰC TẾ (SERVICE LOGS — ${sortedLogs.length} CA)`);
  lines.push('');

  if (sortedLogs.length === 0) {
    lines.push('_Chưa có nhật ký Service Log nào._');
    lines.push('');
  } else {
    for (const log of sortedLogs) {
      const prod = PRODUCT_MAP[log.productId]?.shortName || log.productId;
      const mod = getModelMeta(log.productId, log.modelId)?.name || '';
      lines.push(`### [${log.date}] ${log.customer} — ${prod}${mod ? ` (${mod})` : ''} (${log.jobType || 'Service'})`);
      lines.push(`- **Trạng thái:** ${log.status || 'resolved'} | **Thời lượng:** ${log.durationHours || 0} giờ${log.serialNumber ? ` | **S/N:** ${log.serialNumber}` : ''}`);
      lines.push(`- **Tóm tắt sự cố:** ${log.summary || ''}`);
      if (log.details) lines.push(`- **Chi tiết xử lý:** ${log.details}`);
      if (log.partsUsed) lines.push(`- **Linh kiện thay thế:** ${log.partsUsed}`);
      lines.push('');
    }
  }

  lines.push(`## PHẦN 3: DANH MỤC THƯ VIỆN MANUAL, SERVICE MANUAL & IFU HÓA CHẤT (${(manuals || []).length} TÀI LIỆU PDF)`);
  lines.push('');

  const order = [...PRODUCTS.map((p) => ({ id: p.id, name: p.name })), { id: 'clsi_eucast', name: 'CLSI & EUCAST (Tiêu chuẩn Vi sinh)' }];
  for (const grp of order) {
    const docs = (manuals || [])
      .filter((m) => m.productId === grp.id)
      .sort((a, b) => String(a.category || '').localeCompare(String(b.category || '')) || String(a.title || '').localeCompare(String(b.title || '')));
    if (docs.length === 0) continue;

    lines.push(`### ${grp.name} (${docs.length} PDF)`);
    for (const m of docs) {
      const mod = grp.id !== 'clsi_eucast' ? modelLabelFor(m) : '';
      const pdfUrl = m.fileUrl ? `${LIVE_HUB_BASE_URL}${String(m.fileUrl).replace(/^\.\//, '')}` : '';
      lines.push(
        `- **[${m.category}] ${m.title}**` +
        `${mod ? ` | Model: *${mod}*` : ''}` +
        `${m.version ? ` | Phiên bản: \`${m.version}\`` : ''}` +
        `${m.year ? ` (${m.year})` : ''}` +
        `${m.notes ? ` — ${m.notes}` : ''}` +
        `${pdfUrl ? ` | Link PDF: ${pdfUrl}` : ''}`
      );
    }
    lines.push('');
  }

  return lines.join('\n');
}

export function buildGeminiKnowledgeFiles(state) {
  return [
    {
      fileName: '01_Troubleshooting_VITEK2_BTA3D_VIRTUO.md',
      label: 'Troubleshooting VITEK 2 + BACT/ALERT 3D + VIRTUO',
      content: renderTroubleshootingSection(
        'Kho Mã lỗi Troubleshooting — VITEK® 2 Compact, BACT/ALERT® 3D & BACT/ALERT® VIRTUO®',
        ['vitek2', 'bactalert3d', 'virtuo'],
        state.troubleshooting
      )
    },
    {
      fileName: '02_Troubleshooting_FilmArray_VIDAS_KUBE.md',
      label: 'Troubleshooting BIOFIRE FILMARRAY + VIDAS KUBE',
      content: renderTroubleshootingSection(
        'Kho Mã lỗi Troubleshooting — BIOFIRE® FILMARRAY® Torch & VIDAS® KUBE™',
        ['filmarray', 'vidas'],
        state.troubleshooting
      )
    },
    {
      fileName: '03_Troubleshooting_VITEK_MS_MAESTRIA.md',
      label: 'Troubleshooting VITEK MS V3.3 + MAESTRIA 5.1.7',
      content: renderTroubleshootingSection(
        'Kho Mã lỗi Troubleshooting — VITEK® MS V3.3 & MAESTRIA™ 5.1.7',
        ['vitekms', 'maestria'],
        state.troubleshooting
      )
    },
    {
      fileName: '04_FSCA_CSN_2025_2026_All_7_Systems.md',
      label: 'Toàn bộ Thông báo An toàn FSCA / CSN / FCA (7 hệ thống)',
      content: renderFscaMarkdown(state.safetyNotices)
    },
    {
      fileName: '05_CLSI_EUCAST_2026_Breakpoints.md',
      label: 'Bảng điểm gãy CLSI M100 & EUCAST 2026 + Đề kháng tự nhiên',
      content: renderClsiEucastMarkdown(state.breakpoints, state.intrinsicRules)
    },
    {
      fileName: '06_Service_Logs_va_Danh_Muc_PDF.md',
      label: `Installed Base (${(state.installedBase || []).length} máy), Service Logs & Danh mục ${(state.manuals || []).length} PDF`,
      content: renderLogsAndManualsMarkdown(state.serviceLogs, state.manuals, state.installedBase)
    }
  ];
}

export function buildServiceLogsOnlyMarkdown(serviceLogs) {
  const sorted = [...(serviceLogs || [])].sort(
    (a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || '')
  );
  const lines = [
    `# Nhật ký ca xử lý bệnh viện mới nhất (Service Logs — bMX Support Hub)`,
    `> Tự động đồng bộ từ ứng dụng bMX Clinical & Field Support Hub — Cập nhật: ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`,
    `> Tổng số ca: **${sorted.length}** | Nguồn live: ${LIVE_HUB_BASE_URL}knowledge/service-logs-latest.md`,
    ''
  ];

  if (sorted.length === 0) {
    lines.push('_Chưa có nhật ký ca xử lý nào._');
  } else {
    for (const log of sorted) {
      const prod = PRODUCT_MAP[log.productId]?.name || log.productId;
      const mod = log.modelId ? getModelMeta(log.productId, log.modelId)?.name : '';
      lines.push(
        `- **${log.date || 'N/A'}** | **${log.customer || 'N/A'}** | ${prod}${mod ? ` (${mod})` : ''}` +
        `${log.serialNumber ? ` | S/N: \`${log.serialNumber}\`` : ''} | ${log.jobType || 'Troubleshooting'} | Trạng thái: ${log.status || 'resolved'} | Thời lượng: ${log.durationHours || 0}h`
      );
      if (log.summary) lines.push(`  - **Sự cố:** ${String(log.summary).replace(/\s+/g, ' ').trim()}`);
      if (log.details) lines.push(`  - **Chi tiết xử lý:** ${String(log.details).replace(/\s+/g, ' ').trim()}`);
      if (log.partsUsed) lines.push(`  - **Linh kiện thay thế:** ${String(log.partsUsed).replace(/\s+/g, ' ').trim()}`);
    }
  }
  lines.push('');
  return lines.join('\n');
}

export function buildUnifiedGeminiMarkdown(state) {
  const files = buildGeminiKnowledgeFiles(state);
  return {
    fileName: `bMX_Hub_Full_Knowledge_${formatDateTag()}.md`,
    content: files.map((f) => f.content).join('\n\n---\n\n')
  };
}

export function triggerTextDownload(fileName, content) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
