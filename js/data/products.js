// Danh sách 7 hệ thống sản phẩm bioMérieux được hỗ trợ

export const PRODUCTS = [
  {
    id: 'vitek2',
    name: 'VITEK® 2 Compact',
    shortName: 'VITEK 2 Compact',
    category: 'ID / AST Tự động',
    hasReagents: true,
    reagentLabel: 'Thẻ ID / AST',
    accent: '#0066B3',
    bgTint: 'rgba(0, 102, 179, 0.1)',
    description: 'Hệ thống định danh vi sinh vật (ID) và kháng sinh đồ (AST) tự động tích hợp hệ chuyên gia AES.',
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
    description: 'Hệ thống phát hiện vi sinh vật trong cấy máu và dịch cơ thể theo nguyên lý đo màu CO2.',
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
    description: 'Hệ thống PCR đa mồi tự động chẩn đoán hội chứng (Hô hấp, Nhiễm khuẩn huyết, Tiêu hóa, Viêm màng não...).',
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
    description: 'Hệ thống miễn dịch tự động (VIDAS / miniVIDAS / VIDAS 3 / KUBE) sử dụng công nghệ huỳnh quang ELFA.',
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
    description: 'Hệ thống định danh vi sinh vật siêu tốc bằng công nghệ khối phổ MALDI-TOF (VITEK MS & MS PRIME).',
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

export const MANUAL_CATEGORIES = [
  { id: 'user_manual', label: 'User Manual', color: '#0284C7' },
  { id: 'service_manual', label: 'Service Manual', color: '#DC2626' },
  { id: 'reagent_ifu', label: 'IFU Hóa chất (Reagent)', color: '#7C3AED' },
  { id: 'quick_guide', label: 'Quick Reference Guide', color: '#059669' },
  { id: 'tech_bulletin', label: 'Technical Bulletin / FSN', color: '#D97706' },
  { id: 'clsi_doc', label: 'Tài liệu CLSI', color: '#4F46E5' },
  { id: 'eucast_doc', label: 'Tài liệu EUCAST', color: '#0D9488' }
];
