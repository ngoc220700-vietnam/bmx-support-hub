// Danh sách 7 hệ thống sản phẩm bioMérieux được hỗ trợ

export const PRODUCTS = [
  {
    id: 'vitek2',
    name: 'VITEK® 2 / COMPACT PRO',
    shortName: 'VITEK 2',
    category: 'ID / AST Tự động',
    hasReagents: true,
    reagentLabel: 'Thẻ ID / AST',
    accent: '#0066B3',
    bgTint: 'rgba(0, 102, 179, 0.1)',
    description: 'Hệ thống định danh (ID) và kháng sinh đồ (AST) tự động tích hợp AES — tách riêng theo Model VITEK® 2 Compact và VITEK® COMPACT PRO.',
    models: [
      { id: 'v2-compact', name: 'VITEK® 2 Compact', shortName: 'VITEK 2 Compact', accent: '#0066B3', desc: 'Model VITEK® 2 Compact (15 / 30 / 60)' },
      { id: 'v2-compact-pro', name: 'VITEK® COMPACT PRO', shortName: 'VITEK COMPACT PRO', accent: '#0284C7', desc: 'Model thế hệ mới VITEK® COMPACT PRO' },
      { id: 'v2-shared', name: 'Dùng chung (Phần mềm & Thẻ ID/AST)', shortName: 'Chung SW / Thẻ AST', accent: '#475569', desc: 'Phần mềm VITEK 2 Systems, Thẻ ID/AST & Breakpoint dùng chung', isShared: true }
    ],
    subsystems: [
      'Vacuum / Filling Station',
      'Sealing / Cutting',
      'Carousel / Incubator',
      'Optics / Transmittance',
      'Barcode Reader',
      'Software / AES / PC'
    ],
    quickChecks: [
      'Kiểm tra mức chân không (Vacuum level) và gioăng buồng hút thẻ',
      'Kiểm tra độ sạch dây nhiệt cắt ống (Sealer wire) và khe nạp thẻ',
      'Kiểm tra nhiệt độ buồng ủ (35.5°C ± 1°C) và trạng thái đầu đọc quang học',
      'Đối chiếu quy tắc AES và phiên bản phần mềm VITEK 2 Systems'
    ]
  },
  {
    id: 'bactalert3d',
    name: 'BACT/ALERT® 3D',
    shortName: 'BACT/ALERT 3D',
    category: 'Cấy máu tự động',
    hasReagents: true,
    reagentLabel: 'Chai cấy máu FA/FN/PF Plus',
    accent: '#008B8B',
    bgTint: 'rgba(0, 139, 139, 0.1)',
    description: 'Hệ thống phát hiện vi sinh vật trong cấy máu và dịch cơ thể theo nguyên lý đo màu CO2 — tách riêng BACT/ALERT® 3D và 3D 60.',
    models: [
      { id: 'bta-3d', name: 'BACT/ALERT® 3D (120 / 240 / Select)', shortName: 'BACT/ALERT 3D', accent: '#008B8B', desc: 'Dòng BACT/ALERT® 3D tiêu chuẩn (Control / Incubator / Dual-T)' },
      { id: 'bta-3d-60', name: 'BACT/ALERT® 3D 60', shortName: 'BACT/ALERT 3D 60', accent: '#0D9488', desc: 'Model nhỏ gọn BACT/ALERT® 3D 60' },
      { id: 'bta-3d-shared', name: 'Dùng chung (Chai cấy máu & Mã lỗi)', shortName: 'Chung Chai / Mã lỗi', accent: '#475569', desc: 'Chai cấy máu FA/FN/PF Plus, mã lỗi & hướng dẫn chung', isShared: true }
    ],
    subsystems: [
      'Incubator / Thermal',
      'Agitation / Rocking',
      'Optical Cell / Photodetector',
      'Control Module / Display',
      'Barcode Scanner',
      'Cell Calibration / Standards'
    ],
    quickChecks: [
      'Kiểm tra nhiệt độ từng ngăn ủ (36.0°C ± 1.5°C) và quạt tản nhiệt sau máy',
      'Kiểm tra chuyển động lắc (Agitation) của các khay đựng chai cấy máu',
      'Vệ sinh hốc quang học (Cell) và chạy kiểm tra chuẩn quang học (Reflectance Standards)',
      'Kiểm tra dây cáp giao tiếp giữa Control Module và Incubator Module'
    ]
  },
  {
    id: 'virtuo',
    name: 'BACT/ALERT® VIRTUO®',
    shortName: 'VIRTUO',
    category: 'Cấy máu thế hệ mới',
    hasReagents: true,
    reagentLabel: 'Chai cấy máu FA/FN/PF Plus',
    accent: '#0284C7',
    bgTint: 'rgba(2, 132, 199, 0.1)',
    description: 'Hệ thống cấy máu tự động hoàn toàn với băng chuyền nạp chai, cảm biến thể tích máu và cánh tay robot.',
    subsystems: [
      'Loading Conveyor / Sensors',
      'Blood Level Sensing',
      'Robotics / Transfer Arm',
      'Smart Scanning / Vision',
      'Thermal / Agitation',
      'Unloading Chute / Software'
    ],
    quickChecks: [
      'Kiểm tra cảm biến nạp chai (Loading bay) và khay xả chai âm tính (Waste chute)',
      'Kiểm tra nhãn mã vạch chai có bị nhăn, che khuất cảm biến thể tích máu hay không',
      'Kiểm tra hành trình cánh tay robot (Arm homing) và khóa liên động cửa (Door interlock)',
      'Kiểm tra kết nối mạng với MYLA / MAESTRIA'
    ]
  },
  {
    id: 'filmarray',
    name: 'BIOFIRE® FILMARRAY®',
    shortName: 'FilmArray',
    category: 'Sinh học phân tử PCR',
    hasReagents: true,
    reagentLabel: 'Túi Pouch Panel PCR',
    accent: '#7C3AED',
    bgTint: 'rgba(124, 58, 237, 0.1)',
    description: 'Hệ thống PCR đa mồi tự động chẩn đoán hội chứng — tách riêng FILMARRAY® Torch và FILMARRAY® 2.0.',
    models: [
      { id: 'fa-torch', name: 'BIOFIRE® FILMARRAY® Torch', shortName: 'FilmArray Torch', accent: '#7C3AED', desc: 'Hệ thống đa module BIOFIRE® FILMARRAY® Torch (Base & Modules)' },
      { id: 'fa-20', name: 'BIOFIRE® FILMARRAY® 2.0', shortName: 'FilmArray 2.0', accent: '#6D28D9', desc: 'Hệ thống BIOFIRE® FILMARRAY® 2.0' },
      { id: 'fa-shared', name: 'Dùng chung (Panels IFU / LIS / VILINK)', shortName: 'Chung Panels / LIS', accent: '#475569', desc: 'Túi Pouch Panel PCR, HL7 / LIS & VILINK dùng chung', isShared: true }
    ],
    subsystems: [
      'Pouch Hydration / Vacuum',
      'Pneumatics / Bladders',
      'Thermal Cycling / Heater',
      'Optics / Fluorescence Camera',
      'Torch Module / Bay',
      'Software / LIS Interface'
    ],
    quickChecks: [
      'Kiểm tra độ kín chân không của túi Pouch trước khi bơm dung dịch Hydration',
      'Kiểm tra kết nối nguồn và cáp USB/Ethernet giữa Module và Base/Laptop',
      'Kiểm tra nhật ký nhiệt độ, áp suất khí nén (Bladder pressure) và đường cong nóng chảy (Melt curve)',
      'Đảm bảo khe tản nhiệt phía sau Torch/2.0 không bị bụi bẩn gây quá nhiệt'
    ]
  },
  {
    id: 'vidas',
    name: 'VIDAS®',
    shortName: 'VIDAS',
    category: 'Miễn dịch tự động ELFA',
    hasReagents: true,
    reagentLabel: 'Thanh thử & SPR Reagent',
    accent: '#059669',
    bgTint: 'rgba(5, 150, 105, 0.1)',
    description: 'Hệ thống miễn dịch tự động ELFA — tách riêng VIDAS® KUBE™, VIDAS® 3 và VIDAS® / miniVIDAS®.',
    models: [
      { id: 'vidas-kube', name: 'VIDAS® KUBE™', shortName: 'VIDAS KUBE', accent: '#059669', desc: 'Thế hệ mới VIDAS® KUBE™ (Clinical Use, SM, PM, Error Codes)' },
      { id: 'vidas-3', name: 'VIDAS® 3', shortName: 'VIDAS 3', accent: '#10B981', desc: 'Hệ thống miễn dịch tự động VIDAS® 3' },
      { id: 'vidas-classic', name: 'VIDAS® / miniVIDAS®', shortName: 'VIDAS / miniVIDAS', accent: '#047857', desc: 'Dòng VIDAS®, miniVIDAS® & VIDAS PC' }
    ],
    subsystems: [
      'SPR Pipettor / Pump Seals',
      'Tray / Strip Carrier',
      'Optical Scanner (ELFA 450nm)',
      'Thermal Block / Incubator',
      'QCV / Calibration / MLE',
      'Software / Printer / LIS'
    ],
    quickChecks: [
      'Kiểm tra kết quả QCV gần nhất (giá trị TV1) để đánh giá độ kín bơm pipet SPR',
      'Vệ sinh đầu côn SPR (SPR cones) và kiểm tra độ phẳng khay thanh thử (Strip tray)',
      'Kiểm tra ống chuẩn quang học (Optical Scanner Check) ở bước sóng 450nm',
      'Kiểm tra Master Lot Entry (MLE) và hạn sử dụng bộ hiệu chuẩn S1/C1/C2'
    ]
  },
  {
    id: 'vitekms',
    name: 'VITEK® MS',
    shortName: 'VITEK MS',
    category: 'Khối phổ MALDI-TOF',
    hasReagents: true,
    reagentLabel: 'CHCA Matrix / Target Slide',
    accent: '#D97706',
    bgTint: 'rgba(217, 119, 6, 0.1)',
    description: 'Hệ thống định danh vi sinh vật siêu tốc bằng khối phổ MALDI-TOF — tách riêng VITEK® MS (V3.2/V3.3) và VITEK® MS PRIME.',
    models: [
      { id: 'vms-v3', name: 'VITEK® MS (V3.2 / V3.3)', shortName: 'VITEK MS V3.3', accent: '#D97706', desc: 'Hệ thống VITEK® MS tiêu chuẩn (V3.2 / V3.3)' },
      { id: 'vms-prime', name: 'VITEK® MS PRIME', shortName: 'VITEK MS PRIME', accent: '#B45309', desc: 'Hệ thống thế hệ mới VITEK® MS PRIME' },
      { id: 'vms-shared', name: 'Dùng chung (Hóa chất / Target Slide)', shortName: 'Chung Hóa chất', accent: '#475569', desc: 'IFU Hóa chất CHCA, FA, Target Slide, Myco/Mould', isShared: true }
    ],
    subsystems: [
      'High Vacuum / Turbo Pump',
      'Laser / Optics / HV',
      'Target Slide / XY Stage',
      'Calibration (ATCC 8739)',
      'Acquisition / MYLA-KB',
      'Prep Station / Matrix'
    ],
    quickChecks: [
      'Kiểm tra áp suất buồng chân không (High Vacuum < 1e-6 mbar) và bơm sơ cấp (Roughing pump oil)',
      'Kiểm tra chất lượng chấm chủng chuẩn E. coli ATCC 8739 và ma trận CHCA',
      'Kiểm tra độ sạch đĩa mục tiêu (Target slide adapter) và cơ cấu khóa tải đĩa (Load-lock)',
      'Kiểm tra số xung laser (Laser shots) và tình trạng máy chủ MYLA / Knowledge Base'
    ]
  },
  {
    id: 'maestria',
    name: 'MAESTRIA™',
    shortName: 'MAESTRIA',
    category: 'Middleware Vi sinh',
    hasReagents: false,
    reagentLabel: '',
    accent: '#E11D48',
    bgTint: 'rgba(225, 29, 72, 0.1)',
    description: 'Phần mềm Middleware quản lý quy trình phòng xét nghiệm vi sinh, kết nối thiết bị bioMérieux và LIS.',
    subsystems: [
      'LIS Interface (HL7 / ASTM)',
      'Instrument Drivers / BCI',
      'Rule Engine / Auto-Validation',
      'Database / Backup / Server',
      'Network / Ports / Firewall',
      'User Roles / Reporting'
    ],
    quickChecks: [
      'Kiểm tra trạng thái dịch vụ (Windows/Linux Services) và kết nối giữa các máy phân tích tới Server',
      'Kiểm tra hàng đợi bản tin HL7/ASTM (Message Queue) giữa MAESTRIA và LIS bệnh viện',
      'Kiểm tra dung lượng ổ cứng lưu trữ Database và lịch sao lưu tự động',
      'Kiểm tra cấu hình quy tắc báo cáo kháng sinh đồ (CLSI/EUCAST mapping) và chữ ký số'
    ]
  }
];

export const PRODUCT_MAP = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

export function getProductModels(productId) {
  return PRODUCT_MAP[productId]?.models || [];
}

export function getModelMeta(productId, modelId) {
  if (!modelId) return null;
  return getProductModels(productId).find((m) => m.id === modelId) || null;
}

// Tự động suy luận danh sách Model áp dụng cho bất kỳ tài liệu / mã lỗi / thông báo nào nếu chưa gán thủ công
export function inferItemModelIds(item) {
  if (!item) return [];
  if (Array.isArray(item.modelIds) && item.modelIds.length > 0) return item.modelIds;
  if (item.modelId) return [item.modelId];

  const pid = item.productId;
  const models = getProductModels(pid);
  if (!models.length) return [];

  const text = `${item.id || ''} ${item.title || ''} ${item.fileName || ''} ${item.version || ''} ${item.notes || ''} ${item.refNumber || ''} ${item.secondaryRef || ''} ${item.manualRef || ''}`.toLowerCase();

  if (pid === 'vitek2') {
    const isPro = text.includes('compact pro') || text.includes('062903') || text.includes('2026-1456') || text.includes('423465');
    const isCompact = text.includes('vitek 2 compact') || text.includes('v2c') || text.includes('040436') || text.includes('049293') || String(item.id || '').startsWith('v2-');
    if (isPro && isCompact) return ['v2-compact', 'v2-compact-pro'];
    if (isPro) return ['v2-compact-pro'];
    if (isCompact) return ['v2-compact'];
    return ['v2-shared'];
  }

  if (pid === 'bactalert3d') {
    const is60 = text.includes('3d 60') || text.includes('3d-60') || text.includes('3d60');
    const isErrorCode = Boolean(item.errorGroup) || String(item.id || '').startsWith('bta-') || String(item.id || '').startsWith('bta3d-');
    if (isErrorCode) return ['bta-3d', 'bta-3d-60'];
    const isShared = item.category === 'reagent_ifu' || text.includes('error-codes') || text.includes('false-negative') || text.includes('bottle-auth') || text.includes('bcid2');
    if (is60) return ['bta-3d-60'];
    if (isShared) return ['bta-3d-shared'];
    return ['bta-3d'];
  }

  if (pid === 'filmarray') {
    const isTorch = text.includes('torch') || text.includes('htfa') || text.includes('069765') || String(item.id || '').startsWith('fa-');
    const is20 = text.includes('2.0') || text.includes('flm2') || text.includes('2023-238');
    if (isTorch && is20) return ['fa-torch', 'fa-20'];
    if (isTorch) return ['fa-torch'];
    if (is20) return ['fa-20'];
    return ['fa-shared'];
  }

  if (pid === 'vidas') {
    if (text.includes('kube') || String(item.id || '').startsWith('vk-') || String(item.id || '').startsWith('lib-vk-')) return ['vidas-kube'];
    if (text.includes('vidas 3') || text.includes('vidas3')) return ['vidas-3'];
    return ['vidas-classic'];
  }

  if (pid === 'vitekms') {
    const isPrime = text.includes('prime') || text.includes('2026-1382');
    const isShared = item.category === 'reagent_ifu';
    if (isPrime) return ['vms-prime'];
    if (isShared) return ['vms-shared'];
    return ['vms-v3'];
  }

  return [];
}

export function itemMatchesModel(item, modelFilter) {
  if (!modelFilter || modelFilter === 'all') return true;
  const ids = inferItemModelIds(item);
  if (!ids.length) return true;
  return ids.includes(modelFilter);
}

export const MANUAL_CATEGORIES = [
  { id: 'user_manual', label: 'User Manual', color: '#0284C7' },
  { id: 'service_manual', label: 'Service Manual', color: '#DC2626' },
  { id: 'reagent_ifu', label: 'IFU Hóa chất (Reagent)', color: '#7C3AED' },
  { id: 'quick_guide', label: 'Quick Reference Guide', color: '#059669' },
  { id: 'tech_bulletin', label: 'Technical Bulletin / FSN', color: '#D97706' },
  { id: 'clsi_doc', label: 'Tài liệu CLSI', color: '#4F46E5' },
  { id: 'eucast_doc', label: 'Tài liệu EUCAST', color: '#0D9488' }
];
