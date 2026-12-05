// Toàn bộ 56 Mã lỗi Nhóm (C001–C304), Mã chi tiết Phần cứng/NSH/Phân khoang (45–9996), Đèn LED & Lỗi Phần mềm/LIS của VIDAS® KUBE™
// Trích xuất chính xác từ 4 tài liệu chính hãng bioMérieux:
// - VIDAS® KUBE™ User Manual Tiếng Việt (058677-03 — lib-vk-um-vi, 143 trang: LED pp.27–29, Supervision pp.112–116, Phụ lục B pp.135–137)
// - VIDAS® KUBE™ Instrument Service Manual (062660-05 — lib-vk-sm-inst, 320 trang: Section 10 pp.268–278)
// - VIDAS® KUBE™ Computer & Software Service Manual (062661-08 — lib-vk-sm-sw, 307 trang: Section 12 pp.205–212, Section 13 pp.223–224)
// Gồm đủ 3 nhóm:
// - 'instrument' (24 mục): Mã lỗi Phần cứng, NSH Quang học, Phân khoang, Nhiệt độ, Động cơ, Đèn LED & Nguồn (C001–C023, C050, PWR/LED)
// - 'operator'   (16 mục): Lỗi Hút mẫu Pipetting (Air/Clot), Tín hiệu RFU/RFV, Hiệu chuẩn, QC & Bảo trì Phốt bơm (C009–C010, C100–C201)
// - 'software'   (16 mục): Lỗi Phần mềm, Tính toán BRICE/KSET, LIS/BCI (C301–C304), Sao lưu (C212), In ấn, Cluster, BIOS/Liquibase/Vault

const NOW = '2026-12-05T10:30:00Z';

function makeVkCode({
  code,
  enTitle,
  viTitle,
  errorGroup, // 'instrument' | 'operator' | 'software'
  subsystem,
  severity = 'warning',
  symptoms,
  causes,
  steps,
  manualId = 'lib-vk-sm-inst',
  manualPage = 268,
  umViPage = 135,
  smInstPage = 268,
  smSwPage = 205,
  manualRef = '',
  tags = []
}) {
  return {
    id: `vidaskube-code-${String(code).replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}`,
    productId: 'vidas',
    code: String(code),
    title: `${viTitle} (${enTitle})`,
    viTitle,
    enTitle,
    errorGroup,
    subsystem,
    severity,
    symptoms,
    causes,
    steps,
    manualId,
    manualPage,
    umViPage,
    smInstPage,
    smSwPage,
    manualRef: manualRef || `VIDAS® KUBE™ — UM Tiếng Việt tr.${umViPage} / Instrument SM tr.${smInstPage}`,
    tags: ['vidas', 'vidas kube', 'kube', String(code).toLowerCase(), ...tags],
    images: [],
    updatedAt: NOW
  };
}

export const VIDAS_KUBE_ERROR_CODES = [
  // =========================================================================
  // NHÓM 1: LỖI PHẦN CỨNG, QUANG HỌC NSH, PHÂN KHOANG & ĐÈN LED (24 MỤC)
  // =========================================================================
  makeVkCode({
    code: 'C001',
    enTitle: 'CAMERA ISSUE (Sub-codes: 313, 977, 992, 993)',
    viTitle: 'Lỗi Camera nhận diện khay & mã vạch (Camera Issue)',
    errorGroup: 'instrument',
    subsystem: 'Camera / Tray Vision',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C001 hiển thị trong menu Supervision (gồm các mã chi tiết: 313 Camera Alignment Missing, 977 Communication error with CAMERA, 992 Pattern calibration expired / Autocalibration timeout, 993 Pattern not recognized / Blob in slot).',
    causes: '1. Khay đựng thanh thử (Tray) bị bẩn, vướng mảnh vỡ/dị vật (Blob) che khuất mẫu chuẩn nhận diện.\n2. Mất cân chỉnh/hiệu chuẩn mẫu Camera hoặc gián đoạn kết nối tạm thời tới Camera.',
    steps: [
      'Mở cửa phân khoang khi rảnh và vệ sinh sạch toàn bộ bề mặt khay thanh thử (Trays), đảm bảo không có vết bẩn/dị vật trong các rãnh đặt thanh thử.',
      'Vào menu Supervision (Giám sát) -> chọn mô-đun -> thực hiện khởi chạy lại thiết bị (Reinitialize the instrument).',
      'Nếu lỗi 313 / 977 / 992 / 993 vẫn lặp lại sau khi vệ sinh khay và khởi chạy lại -> liên hệ kỹ sư bioMérieux để kiểm tra căn chỉnh Camera.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 114,
    smInstPage: 268,
    tags: ['313', '977', '992', '993', 'camera', 'tray', 'alignment', 'pattern']
  }),
  makeVkCode({
    code: 'C002',
    enTitle: 'MODULE ALERT — Fan / Masterboard / Internal Sensor (Sub-codes: 310, 712, 961, 964, 965)',
    viTitle: 'Cảnh báo mô-đun: Quạt tản nhiệt giảm hiệu suất / Cảm biến nhiệt / Serial Masterboard',
    errorGroup: 'instrument',
    subsystem: 'Module / Cooling Fans',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C002 trong Supervision: suy giảm tốc độ/hiệu suất quạt nguồn (961 Power Fan Fail), quạt phân khoang A/B (964, 965 Section A/B Fan Fail), lỗi cảm biến nhiệt nội bộ (712), hoặc thiếu số Serial Masterboard (310).',
    causes: '1. Quạt làm mát bộ nguồn hoặc quạt phân khoang A/B bị bám bụi, khô bạc đạn hoặc sắp hỏng.\n2. Cảm biến nhiệt độ nội bộ mất tín hiệu hoặc lỗi cấu hình bo mạch chủ.',
    steps: [
      'Kiểm tra các khe hút/thoát gió phía sau và hai bên mô-đun VIDAS® KUBE™ không bị chắn sát tường hay đóng bụi dày.',
      'Vào menu Supervision -> thử khởi chạy lại thiết bị (Reinitialize the instrument).',
      'Nếu cảnh báo quạt (961/964/965) hoặc cảm biến (712) vẫn còn -> tạm dừng phân khoang bị ảnh hưởng và gọi kỹ sư bioMérieux đến thay quạt/kiểm tra phần cứng.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 114,
    smInstPage: 268,
    tags: ['310', '712', '961', '964', '965', 'fan', 'masterboard', 'module alert']
  }),
  makeVkCode({
    code: 'C003',
    enTitle: 'MODULE INSTALLATION ISSUE (Sub-codes: 165, 309, 311, 314, 315)',
    viTitle: 'Lỗi cài đặt mô-đun / Không khớp Serial NSH / Kernel / Spectralon',
    errorGroup: 'instrument',
    subsystem: 'Masterboard / Firmware / NSH',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C003 (làm đứng máy): 165 Spectralon calibration/bracket failure, 309 Serial NSH không khớp Firmware, 311 thiếu Serial thiết bị, 314 Kernel không tương thích, 315 lỗi kiểm tra CRC ứng dụng.',
    causes: '1. Lỗi cấu hình sau khi thay linh kiện/nâng cấp phần mềm hoặc hỏng dữ liệu cấu hình định danh trên Masterboard/NSH.\n2. Không tìm thấy khung chuẩn Spectralon trong quá trình cài đặt.',
    steps: [
      'Ghi lại chính xác mã lỗi chi tiết (165 / 309 / 311 / 314 / 315) trong menu Supervision -> Error details.',
      'Không tự ý tháo linh kiện hoặc chạy tiếp trên mô-đun báo C003.',
      'Liên hệ ngay kỹ sư dịch vụ bioMérieux (FSE) để đồng bộ lại số Serial, Kernel/CRC hoặc căn chỉnh khung Spectralon theo Instrument Service Manual.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 114,
    smInstPage: 268,
    tags: ['165', '309', '311', '314', '315', 'spectralon', 'kernel', 'crc', 'installation']
  }),
  makeVkCode({
    code: 'C004',
    enTitle: 'MODULE ISSUE — NSH / Power Temp / EEPROM / Motion (Sub-codes: 159, 350, 650, 656, 657, 666, 667, 707, 723, 724, 800, 812, 813, 933, 937, 972)',
    viTitle: 'Lỗi nghiêm trọng mô-đun (Đầu đọc NSH, Nhiệt độ nguồn, Động cơ NSH, EEPROM)',
    errorGroup: 'instrument',
    subsystem: 'Module / NSH / Power Supply',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C004: lỗi mất kết nối NSH (972), lỗi chuyển động/mất bước/không tìm thấy Home của NSH (800, 812, 813), nhiệt độ bộ nguồn vượt dải/lỗi cảm biến (707, 723, 724), lỗi PreAmp/ADC/LED feedback/EEPROM của NSH (159, 650, 656, 666, 667, 933, 937), lỗi kiểm tra OPT (657) hoặc đầy vùng nhớ log (350).',
    causes: '1. Kẹt cơ khí hoặc trượt bước trên cụm đầu đọc quang học NSH.\n2. Bộ nguồn quá nhiệt do môi trường phòng nóng hoặc quạt nguồn yếu.\n3. Lỗi mạch đọc quang học NSH, lỗi EEPROM hoặc hỏng cảm biến nguồn.',
    steps: [
      'Ghi lại mã lỗi chi tiết (VD: 800, 724, 972...) trong menu Supervision -> Error details.',
      'Kiểm tra nhiệt độ phòng xét nghiệm nằm trong dải 18°C – 30°C và khe thông gió bộ nguồn thông thoáng.',
      'Vào menu Supervision -> chọn mô-đun -> thực hiện khởi chạy lại thiết bị (Reinitialize the instrument).',
      'Nếu báo động C004 vẫn tiếp diễn sau khi khởi chạy lại -> ngưng vận hành mô-đun và gọi ngay kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 114,
    smInstPage: 268,
    tags: ['159', '350', '650', '656', '657', '666', '667', '707', '723', '724', '800', '812', '813', '933', '937', '972', 'nsh', 'eeprom', 'power supply']
  }),
  makeVkCode({
    code: 'C005',
    enTitle: 'MODULE LED ISSUE (Sub-code: 990)',
    viTitle: 'Lỗi mạch điều khiển đèn LED trạng thái tổng của mô-đun',
    errorGroup: 'instrument',
    subsystem: 'Module LED',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C005 (mã chi tiết 990: Failure on Global Led driver / LED communication failure).',
    causes: '1. Mất giao tiếp tạm thời hoặc lỗi bo mạch điều khiển đèn LED báo trạng thái phía trước mô-đun.',
    steps: [
      'Vào menu Supervision -> khởi chạy lại thiết bị (Reinitialize the instrument).',
      'Nếu cảnh báo C005 (990) vẫn tái diễn -> liên hệ kỹ sư bioMérieux để kiểm tra cáp và mạch Global LED.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 27,
    smInstPage: 268,
    tags: ['990', 'led', 'global led']
  }),
  makeVkCode({
    code: 'C006',
    enTitle: 'MODULE TEMPERATURE ISSUE (Sub-codes: 708, 713)',
    viTitle: 'Nhiệt độ bên trong mô-đun vượt giới hạn cao hoặc thấp',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Environment',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C006: nhiệt độ nội bộ mô-đun chạm ngưỡng cao (708 Internal Temperature high limit) hoặc ngưỡng thấp (713 Internal Temperature low limit).',
    causes: '1. Nhiệt độ phòng xét nghiệm nằm ngoài dải vận hành cho phép (18°C – 30°C) hoặc máy đặt sát nguồn nhiệt/ánh nắng trực tiếp/cửa gió điều hòa.\n2. Tắc bụi khe thông gió hoặc quạt làm mát mô-đun hoạt động kém.',
    steps: [
      'Kiểm tra ngay nhiệt độ phòng xét nghiệm đảm bảo nằm trong khoảng chuẩn 18°C đến 30°C.',
      'Kiểm tra khoảng trống tản nhiệt quanh mô-đun VIDAS® KUBE™ không bị bịt kín.',
      'Vào menu Supervision -> khởi chạy lại thiết bị (Reinitialize the instrument) sau khi môi trường ổn định.',
      'Nếu cảnh báo C006 (708/713) vẫn lặp lại -> dừng phân khoang và gọi kỹ sư bioMérieux kiểm tra quạt và cảm biến nhiệt nội bộ.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 114,
    smInstPage: 268,
    tags: ['708', '713', 'temperature', 'nhiet do', '18-30']
  }),
  makeVkCode({
    code: 'C007',
    enTitle: 'NEEDED DECONTAMINATION (Sub-code: 823)',
    viTitle: 'Cảnh báo nguy cơ nhiễm bẩn — Bắt buộc khử nhiễm phân khoang',
    errorGroup: 'instrument',
    subsystem: 'Section / Biosafety',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C007 (mã chi tiết 823: Caution: Risk of contamination / Protocol not completed due to Shutdown).',
    causes: '1. Thiết bị bị mất điện đột ngột hoặc tắt máy bất thường giữa lúc phân khoang đang chạy xét nghiệm (đầu côn SPR vẫn đang chứa mẫu/hóa chất có thể nhỏ giọt gây nhiễm bẩn phân khoang).',
    steps: [
      'Đeo đầy đủ đồ bảo hộ cá nhân (PPE: găng tay, áo choàng phòng lab).',
      'Mở phân khoang cẩn thận, tháo bỏ toàn bộ đầu đựng pha rắn (SPR) và các dãy thuốc thử (Strips) bị gián đoạn vào thùng rác thải sinh học (các kết quả đang chạy đều bị hủy, phải chạy lại mẫu bằng bộ hóa chất mới).',
      'Thực hiện đầy đủ quy trình khử nhiễm phân khoang (Decontamination procedure) theo hướng dẫn trong User Manual Tiếng Việt trước khi đưa phân khoang hoạt động trở lại.',
      'Kiểm tra lại nguồn điện/UPS để tránh lặp lại sự cố mất điện đột ngột.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 114,
    smInstPage: 268,
    tags: ['823', 'decontamination', 'contamination', 'khu nhiem', 'shutdown']
  }),
  makeVkCode({
    code: 'C008',
    enTitle: 'NEEDED SCANNER HEAD CLEANING (Sub-codes: 160, 654)',
    viTitle: 'Cần vệ sinh ống kính đầu đọc quang học NSH (Lệch chuẩn quang học)',
    errorGroup: 'instrument',
    subsystem: 'Optical Scanner (NSH)',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C008 trong Supervision: độ trôi hiệu chuẩn vượt >3% (160 Calibration Drift is excessive) hoặc cảnh báo tự hiệu chuẩn chuẩn rắn nội bộ (654 Internal Solid Standard Auto calibration Alert).',
    causes: '1. Ống kính đầu đọc quang học (NSH lens) bị bám bụi, hơi ẩm hoặc vết bẩn làm suy giảm tín hiệu huỳnh quang ELFA.',
    steps: [
      'Vào menu Supervision (Giám sát) / Maintenance (Bảo trì) trên phần mềm VIDAS® KUBE™ và làm theo hướng dẫn vệ sinh ống kính đầu đọc NSH (sử dụng bộ VIDAS® OPTIC CLEAN REF 424393 đúng phụ lục 060349-01).',
      'Sau khi vệ sinh ống kính sạch sẽ, thực hiện khởi chạy lại thiết bị (Reinitialize the instrument) để máy tự kiểm tra lại chuẩn quang học.',
      'Nếu cảnh báo C008 (160 / 654) vẫn xuất hiện -> liên hệ kỹ sư bioMérieux kiểm tra đầu đọc NSH.'
    ],
    manualId: 'lib-vk-um-vi',
    manualPage: 137,
    umViPage: 137,
    smInstPage: 268,
    tags: ['160', '654', 'scanner head', 'nsh', 'optic clean', 'lens', 've sinh ong kinh']
  }),
  makeVkCode({
    code: 'C011',
    enTitle: 'RUN EXECUTION ISSUE — Section Door Open / Command Error (Sub-codes: 899, 900)',
    viTitle: 'Lỗi thực thi lượt chạy — Cửa phân khoang mở hoặc sai lệnh phần cứng',
    errorGroup: 'instrument',
    subsystem: 'Section / Run Execution',
    severity: 'critical',
    symptoms: 'Lỗi nhóm C011 trong Supervision: 899 Section door open (cửa phân khoang mở trong khi chạy quy trình) hoặc 900 Unknown Command / parameter / Release not corresponding.',
    causes: '1. Cửa phân khoang chưa đóng chặt hoặc cảm biến cửa bị hở giữa chu trình.\n2. Lỗi đồng bộ phiên bản Firmware hoặc lệnh điều khiển từ Masterboard xuống phân khoang.',
    steps: [
      'Kiểm tra đóng chặt cửa phân khoang; không mở cửa khi đèn phân khoang đang sáng Xanh lá chạy.',
      'Vào menu Supervision -> kiểm tra chi tiết mã 899 hoặc 900 -> thử khởi chạy lại phân khoang.',
      'Nếu vẫn lỗi (đặc biệt mã 900) -> gọi ngay kỹ sư bioMérieux kiểm tra cảm biến cửa và phiên bản Firmware.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 114,
    smInstPage: 268,
    tags: ['899', '900', 'door open', 'run execution']
  }),
  makeVkCode({
    code: 'C012',
    enTitle: 'SCANNER HEAD ISSUE — NSH Optical Alarm (Sub-codes: 45, 124, 161, 312, 655, 668, 669)',
    viTitle: 'Báo động nghiêm trọng đầu đọc quang học NSH (Tín hiệu huỳnh quang / Không khí / Chuẩn rắn)',
    errorGroup: 'instrument',
    subsystem: 'Optical Scanner (NSH)',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C012 làm dừng đo quang học: 45/124 Out of Air inf/sup error limit, 161 Calibration Drift repetitions failure, 312 NSH Adjustment missing, 655 Internal Solid Std Auto calibration Error, 668 Reference signal out of range, 669 Fluorescence/OPT signal out of range.',
    causes: '1. Ống kính đầu đọc NSH quá bẩn hoặc bị che khuất bởi mảnh vỡ/giọt dung dịch.\n2. Đầu đọc NSH bị lệch hiệu chuẩn quang học hoặc hỏng đèn/photodiode bên trong NSH.',
    steps: [
      'Thực hiện vệ sinh ống kính đầu đọc quang học NSH cẩn thận bằng bộ VIDAS® OPTIC CLEAN (REF 424393) theo hướng dẫn trên phần mềm.',
      'Kiểm tra xem có giếng đọc quang học nào của thanh thử bị vỡ hoặc dính dịch tràn trong khoang hay không.',
      'Vào menu Supervision -> thực hiện khởi chạy lại thiết bị (Reinitialize the instrument).',
      'Nếu báo động C012 (45, 124, 161, 312, 655, 668, 669) vẫn tiếp diễn -> ngưng sử dụng mô-đun và gọi kỹ sư bioMérieux kiểm tra/căn chỉnh hoặc thay NSH.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 137,
    smInstPage: 268,
    tags: ['45', '124', '161', '312', '655', '668', '669', 'scanner head', 'nsh', 'fluorescence', 'optic clean']
  }),
  makeVkCode({
    code: 'C013',
    enTitle: 'SECTION INSTALLATION ISSUE — EEPROM Parameters (Sub-codes: 929, 930, 940, 943)',
    viTitle: 'Lỗi cài đặt thông số EEPROM của phân khoang hoặc bo mạch áp suất PIB',
    errorGroup: 'instrument',
    subsystem: 'Section Board / PIB EEPROM',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C013: lỗi checksum hoặc chưa thiết lập thông số EEPROM của Section board (929, 940) hay bo mạch cảm biến áp suất PIB (930, 943: pump home / sensor 1–6 gain & calibration pressure).',
    causes: '1. Dữ liệu hiệu chuẩn xuất xưởng trong EEPROM của Section board hoặc PIB board bị lỗi/chưa nạp sau khi thay bo mạch.',
    steps: [
      'Ghi lại mã lỗi chi tiết (929, 930, 940 hoặc 943) và tên phân khoang (Section A/B) trong menu Supervision.',
      'Không chạy mẫu trên phân khoang báo C013 vì hệ số bơm/áp suất chưa được hiệu chuẩn hợp lệ.',
      'Gọi ngay kỹ sư bioMérieux (FSE) để nạp lại tham số EEPROM / hiệu chuẩn lại bo mạch PIB hoặc Section board.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['929', '930', '940', '943', 'eeprom', 'pib', 'section installation']
  }),
  makeVkCode({
    code: 'C014',
    enTitle: 'SECTION ISSUE — FPGA / Voltage / PIB / Pump / Heaters / Bus (Sub-codes: 258–283, 658, 706, 709, 814, 818–834, 903, 939, 957–960, 973, 979)',
    viTitle: 'Lỗi phần cứng nội bộ phân khoang (Bo mạch Section, Điện áp, PIB, Bơm, Cảm biến NTC, Gia nhiệt)',
    errorGroup: 'instrument',
    subsystem: 'Section Board / PIB / Pump',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C014 dừng phân khoang, gồm: lỗi FPGA (258–262), offset bo áp suất PIB kênh 1–6 (268–273), điện áp nguồn Section 5V/3.3V/1.2V/24V (274–279), lỗi NTC/dòng gia nhiệt SPR & Tray (280–283, 706, 709), lỗi OPT chưa chỉnh (658), lỗi Pump Home/driver/giao tiếp động cơ (814, 818, 819, 826, 827, 830–834), lệch cảm biến cửa (822), đồng bộ/tải protocol (824, 903, 939), lỗi bus QSPI/I2C/ADC/Reset Section (957–960, 973, 979).',
    causes: '1. Treo trạng thái phần cứng tạm thời trên bo mạch phân khoang (Section board / PIB board).\n2. Hỏng mạch nguồn, mạch driver động cơ bước, cảm biến nhiệt NTC, thanh gia nhiệt hoặc mất giao tiếp nội bộ.',
    steps: [
      'Ghi lại chính xác số mã chi tiết (VD: 274, 282, 814, 973...) và vị trí phân khoang trong Supervision -> Error details.',
      'Kiểm tra xem cửa phân khoang có đóng kín hoàn toàn không (nhất là mã 822) và không có vật cản bên trong.',
      'Vào menu Supervision -> chọn phân khoang bị lỗi -> thử khởi chạy lại phân khoang (Reinitialize the section).',
      'Nếu báo động C014 tiếp tục tái diễn -> bất hoạt phân khoang đó (các phân khoang khác vẫn chạy bình thường) và liên hệ kỹ sư bioMérieux kèm mã lỗi chi tiết.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['258', '259', '260', '261', '262', '268', '269', '270', '271', '272', '273', '274', '275', '276', '277', '278', '279', '280', '281', '282', '283', '658', '706', '709', '814', '818', '819', '822', '824', '826', '827', '830', '831', '832', '833', '834', '903', '939', '957', '958', '959', '960', '973', '979', 'fpga', 'pib', 'voltage', 'pump', 'section board']
  }),
  makeVkCode({
    code: 'C015',
    enTitle: 'SECTION LED ISSUE (Sub-code: 762)',
    viTitle: 'Lỗi mạch điều khiển đèn LED báo trạng thái phân khoang',
    errorGroup: 'instrument',
    subsystem: 'Section LED',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C015 (mã chi tiết 762: Failure on Section Led Driver — LED1/LED2/LED3 error).',
    causes: '1. Lỗi mạch điều khiển đèn LED báo trạng thái phía trên phân khoang.',
    steps: [
      'Vào menu Supervision -> chọn phân khoang -> khởi chạy lại phân khoang (Reinitialize the section).',
      'Nếu lỗi C015 (762) vẫn tiếp diễn -> liên hệ kỹ sư bioMérieux kiểm tra thanh đèn LED phân khoang.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 28,
    smInstPage: 269,
    tags: ['762', 'section led', 'led driver']
  }),
  makeVkCode({
    code: 'C016',
    enTitle: 'SECTION TEMPERATURE ISSUE — SPR / Tray Out of Range (Sub-codes: 702, 703, 704, 705)',
    viTitle: 'Nhiệt độ khối ủ SPR hoặc khay thanh thử (Tray) vượt ngoài dải chuẩn',
    errorGroup: 'instrument',
    subsystem: 'Thermal Block / Incubator',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C016 dừng phân khoang: 702/703 SPR Temp out of Range High/Low; 704/705 Tray Temp out of Range High/Low.',
    causes: '1. Nhiệt độ phòng xét nghiệm vượt ngoài khoảng 18°C – 30°C hoặc cửa phân khoang bị mở lâu.\n2. Thiết bị chưa đủ thời gian ổn định nhiệt độ sau khi bật máy, hoặc lỗi khối gia nhiệt/cảm biến nhiệt độ SPR/Tray.',
    steps: [
      'Kiểm tra nhiệt độ phòng xét nghiệm đảm bảo nằm trong khoảng chuẩn 18°C – 30°C và đóng kín cửa phân khoang.',
      'Chờ vài phút cho nhiệt độ khối ủ ổn định, sau đó vào Supervision -> khởi chạy lại phân khoang (Reinitialize the section).',
      'Nếu lỗi C016 (702–705) vẫn lặp lại -> dừng phân khoang bị lỗi và gọi kỹ sư bioMérieux kiểm tra khối gia nhiệt SPR/Tray.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['702', '703', '704', '705', 'spr temp', 'tray temp', 'nhiet do', 'incubator']
  }),
  makeVkCode({
    code: 'C017',
    enTitle: 'SPR MOTION ISSUE (Sub-codes: 806, 825)',
    viTitle: 'Lỗi chuyển động khối đầu đựng pha rắn SPR (Mất bước / Không tìm thấy vị trí Home)',
    errorGroup: 'instrument',
    subsystem: 'SPR Pipettor / Motion',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C017: 806 SPR Home step lost hoặc 825 SPR Home not found.',
    causes: '1. Đầu đựng pha rắn (SPR) bị đặt lệch, cong vênh hoặc vướng vật cản trong khối kẹp SPR.\n2. Kẹt trục cơ khí hoặc lỗi cảm biến vị trí gốc (Home sensor) của cụm SPR.',
    steps: [
      'Mở cửa phân khoang và kiểm tra kỹ bên trong xem có đầu côn SPR nào bị rơi, đặt lệch, gãy hoặc dị vật cản trở hành trình cụm SPR không.',
      'Tháo bỏ các SPR/thanh thử đang kẹt hoặc lỗi, đóng kín cửa phân khoang.',
      'Vào menu Supervision -> khởi chạy lại phân khoang (Reinitialize the section).',
      'Nếu lỗi C017 (806 / 825) vẫn lặp lại -> ngưng phân khoang và gọi kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['806', '825', 'spr motion', 'spr home', 'step lost']
  }),
  makeVkCode({
    code: 'C018',
    enTitle: 'TOWER MOTION ISSUE (Sub-codes: 807, 829)',
    viTitle: 'Lỗi chuyển động tháp trục đứng Tower (Không tìm thấy Home / Mất bước)',
    errorGroup: 'instrument',
    subsystem: 'Tower / Z-Axis Motion',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C018: 807 Tower Home not found hoặc 829 Tower Home step lost.',
    causes: '1. Thanh thử (Strip) đặt kênh không phẳng hoặc đầu SPR bị mắc vướng cản trở hành trình lên/xuống của cụm Tower.\n2. Kẹt trục vít me/dây đai hoặc hỏng cảm biến Home của Tower.',
    steps: [
      'Mở cửa phân khoang và kiểm tra toàn bộ khay thanh thử + cụm SPR tìm vật cản (thanh thử đặt kênh, màng nhôm chưa bóc/bị vướng, SPR lệch).',
      'Gỡ bỏ thanh thử/SPR lỗi và vệ sinh khu vực khay nếu có vết dính.',
      'Đóng cửa, vào Supervision -> khởi chạy lại phân khoang (Reinitialize the section).',
      'Nếu lỗi C018 (807 / 829) vẫn tái diễn -> dừng phân khoang và liên hệ kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['807', '829', 'tower motion', 'tower home', 'step lost']
  }),
  makeVkCode({
    code: 'C019',
    enTitle: 'TRAY MOTION ISSUE (Sub-codes: 805, 817)',
    viTitle: 'Lỗi chuyển động khay thanh thử Tray (Không tìm thấy Home / Mất bước)',
    errorGroup: 'instrument',
    subsystem: 'Tray / Strip Carrier',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C019: 805 / 817 Tray Home not found / Tray Motor steps lost.',
    causes: '1. Thanh thuốc thử (Strip) bị đặt ngược, đặt không lọt rãnh hoặc có dị vật/giấy nhãn kẹt dưới ray trượt khay Tray.\n2. Kẹt cơ khí ray trượt khay hoặc hỏng cảm biến Home của Tray.',
    steps: [
      'Mở cửa phân khoang, tháo hết thanh thử và kiểm tra kỹ dưới rãnh khay tìm dị vật, mảnh giấy nhãn hoặc vết dung dịch khô gây dính.',
      'Đặt lại thanh thử phẳng, đúng chiều và khớp hoàn toàn vào rãnh khay.',
      'Đóng cửa, vào menu Supervision -> khởi chạy lại phân khoang (Reinitialize the section).',
      'Nếu lỗi C019 (805 / 817) tiếp diễn -> gọi kỹ sư bioMérieux kiểm tra cơ cấu trượt khay Tray.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['805', '817', 'tray motion', 'tray home', 'strip carrier']
  }),
  makeVkCode({
    code: 'C020',
    enTitle: 'REJECTED COMMAND / Maintenance Mode (Sub-codes: 202, 904–910, 948)',
    viTitle: 'Lệnh điều khiển bị mô-đun từ chối (Sai trạng thái / Đang ở chế độ bảo trì / Sai ID cửa)',
    errorGroup: 'instrument',
    subsystem: 'Module Command / Firmware',
    severity: 'warning',
    symptoms: 'Lỗi nhóm C020: 202 Scheduler failed, 904–907 sai tham số/lệnh/chưa đăng nhập, 908 trạng thái thiết bị không phù hợp/bị khóa, 909 không cho phép kết nối, 910 lệch bộ đếm đóng cửa, 948 đang ở chế độ bảo trì (Maintenance Mode).',
    causes: '1. Mô-đun đang ở chế độ Maintenance Mode hoặc đang bận tác vụ khác khi nhận lệnh từ phần mềm.\n2. Lỗi đồng bộ phiên kết nối phần mềm – mô-đun.',
    steps: [
      'Kiểm tra xem mô-đun có đang ở chế độ Maintenance Mode (948) hay cửa phân khoang vừa đóng/mở bất thường (910) hay không.',
      'Thoát khỏi chế độ bảo trì (nếu đang mở) và kiểm tra trạng thái mô-đun trong menu Supervision.',
      'Thực hiện khởi chạy lại mô-đun trong Supervision; nếu vẫn lặp lại mã 202/904–910 -> liên hệ kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['202', '904', '905', '906', '907', '908', '909', '910', '948', 'rejected command', 'maintenance mode']
  }),
  makeVkCode({
    code: 'C021',
    enTitle: 'Section Start Run Button Issue (Sub-code: 898)',
    viTitle: 'Lỗi nút bấm khởi chạy phân khoang bị kẹt nhấn liên tục',
    errorGroup: 'instrument',
    subsystem: 'Section Front Button',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C021 (mã chi tiết 898: Section Start button always pressed).',
    causes: '1. Nút bấm Start vật lý ở mặt trước phân khoang bị kẹt cơ học, dính hóa chất/nước lau hoặc bị vật đè lên.\n2. Hỏng công tắc nút bấm.',
    steps: [
      'Kiểm tra bề mặt nút bấm Start phía trước phân khoang xem có bị kẹt, dính bẩn hay bị vật dụng chạm vào không.',
      'Vệ sinh nhẹ nhàng xung quanh nút bấm (không xịt chất lỏng trực tiếp vào khe nút).',
      'Vào menu Supervision -> khởi chạy lại phân khoang (Reinitialize the section). Nếu lỗi C021 (898) vẫn còn -> gọi kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['898', 'start button', 'always pressed']
  }),
  makeVkCode({
    code: 'C022',
    enTitle: 'RUN ABORTED (Sub-code: 850)',
    viTitle: 'Lượt chạy phân tích đã bị người dùng hủy (Run Aborted)',
    errorGroup: 'instrument',
    subsystem: 'Section / Run Control',
    severity: 'info',
    symptoms: 'Thông báo C022 (mã chi tiết 850: Protocol Aborted by the user) — lượt chạy tại phân khoang đã bị dừng thủ công.',
    causes: '1. Người vận hành chủ động dừng phân tích đang chạy từ màn hình phần mềm.',
    steps: [
      'Đợi phân khoang kết thúc quy trình dừng an toàn và mở cửa tháo bỏ toàn bộ SPR + thanh thử đã sử dụng (không bao giờ dùng lại thanh thử/SPR đã chạy dở).',
      'Nếu cần kết quả xét nghiệm, nạp thanh thử và SPR hoàn toàn mới để chạy lại mẫu.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['850', 'run aborted', 'protocol aborted']
  }),
  makeVkCode({
    code: 'C023',
    enTitle: 'FW Update Failure (Sub-code: 890)',
    viTitle: 'Cập nhật phần mềm vi chương trình (Firmware) mô-đun thất bại',
    errorGroup: 'instrument',
    subsystem: 'Masterboard / Firmware',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C023 (mã chi tiết 890: FW update failure — lỗi truyền tệp hoặc CRC không khớp).',
    causes: '1. Mất kết nối mạng nội bộ giữa Gateway và mô-đun trong lúc truyền gói Firmware.\n2. Tệp gói cập nhật bị hỏng CRC.',
    steps: [
      'Kiểm tra kết nối cáp mạng giữa mô-đun và máy tính/Gateway.',
      'Liên hệ kỹ sư bioMérieux để kiểm tra lại tệp gói cài đặt và thực hiện lại quy trình cập nhật (Update Procedure 137067-04).'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 272,
    umViPage: 114,
    smInstPage: 272,
    tags: ['890', 'fw update', 'firmware', 'crc']
  }),
  makeVkCode({
    code: 'C050',
    enTitle: 'COLLECT AND ALERT — Pro-active Maintenance Drift / Warning (Sub-codes: 126, 523, 524, 620, 622, 799, 804, 815, 816, 935, 963)',
    viTitle: 'Cảnh báo thu thập bảo trì chủ động (Trôi Home động cơ, Tắt máy không đúng quy trình, Ngưỡng khí/cục đông lần 2)',
    errorGroup: 'instrument',
    subsystem: 'Pro-active Maintenance',
    severity: 'info',
    symptoms: 'Nhóm sự kiện C050 (Collect and Alert) thu thập dữ liệu bảo trì dự phòng: trôi vị trí Home của NSH/Tray/Tower/Pump (799, 804, 815, 816), ngưỡng không khí quang học (126), áp suất phát hiện bọt khí/cục đông mức 2–3 (523, 524, 620, 622), tắt máy không qua quy trình Shutdown (963), lỗi ghi file bộ đếm (935).',
    causes: '1. Hao mòn cơ khí dần theo thời gian (cần bảo trì định kỳ PM) hoặc người vận hành tắt công tắc nguồn trực tiếp không dùng lệnh tắt máy chuẩn.\n2. Mẫu bệnh phẩm gần chạm ngưỡng bọt khí/cục máu đông.',
    steps: [
      'Với mã 963 (No shutdown procedure executed): luôn thực hiện tắt mô-đun đúng quy trình qua phần mềm trước khi gạt công tắc nguồn.',
      'Với các mã trôi Home (799, 804, 815, 816) hoặc khí quang học (126): ghi nhận để báo kỹ sư bioMérieux kiểm tra trong kỳ bảo trì phòng ngừa (PM 062663-08) gần nhất.',
      'Với các mã áp suất khí/cục đông (523, 524, 620, 622): kiểm tra lại thể tích và chất lượng ly tâm mẫu bệnh phẩm.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    tags: ['126', '523', '524', '620', '622', '799', '804', '815', '816', '935', '963', 'collect and alert', 'home drift', 'pm']
  }),
  makeVkCode({
    code: 'PWR-OFF',
    enTitle: 'The VIDAS KUBE instrument does not power on',
    viTitle: 'Thiết bị VIDAS® KUBE™ không bật nguồn được (Kiểm tra nguồn & Cầu chì)',
    errorGroup: 'instrument',
    subsystem: 'Power Supply / Fuses',
    severity: 'critical',
    symptoms: 'Nhấn khởi động nhưng thiết bị VIDAS® KUBE™ không có tín hiệu nguồn, toàn bộ đèn LED phía trước tắt.',
    causes: '1. Phòng xét nghiệm bị mất điện hoặc ổ cắm/UPS ngắt.\n2. Cáp nguồn chưa cắm chặt vào ổ điện hoặc vào sau máy.\n3. Công tắc nguồn ở mặt sau thiết bị đang ở vị trí OFF (O).\n4. Đứt cầu chì bảo vệ nguồn.',
    steps: [
      'Kiểm tra nguồn điện phòng xét nghiệm / UPS (nếu mất điện, liên hệ bộ phận bảo trì bệnh viện).',
      'Kiểm tra cắm chặt cáp nguồn vào cả phía sau máy lẫn ổ điện tường.',
      'Kiểm tra công tắc nguồn ở mặt sau thiết bị VIDAS® KUBE™ và bật sang vị trí ON (I), sau đó khởi động hệ thống.',
      'Nếu tất cả các bước trên đều bình thường nhưng máy vẫn không lên nguồn -> tiến hành thay cầu chì (Fuses) theo hướng dẫn trong User Manual Tiếng Việt rồi khởi động lại. Nếu vẫn không được -> gọi đại diện bioMérieux.'
    ],
    manualId: 'lib-vk-um-vi',
    manualPage: 135,
    umViPage: 135,
    smInstPage: 268,
    tags: ['power on', 'khong bat nguon', 'cau chi', 'fuse', 'off']
  }),
  makeVkCode({
    code: 'LED-ALARM',
    enTitle: 'Instrument / Section Status LEDs (Orange/Red) & Alarm/Alert Sounds',
    viTitle: 'Giải mã Đèn LED tổng / Đèn phân khoang (Cam, Đỏ) & Âm thanh cảnh báo/báo lỗi',
    errorGroup: 'instrument',
    subsystem: 'Status LEDs / Audio Alarms',
    severity: 'warning',
    symptoms: 'Đèn LED tổng góc trên bên phải máy hoặc đèn phân khoang nhấp nháy Cam/Đỏ; biểu tượng menu Supervision chuyển Cam hoặc Đỏ; máy phát âm thanh cảnh báo (2 chuỗi 3 giây gồm 5 tiếng bíp, lặp mỗi 10 phút) hoặc báo lỗi (2 chuỗi 1 giây gồm 3 tiếng bíp, lặp mỗi 10 phút).',
    causes: '1. Đèn CAM (sáng/nhấp nháy): Sự cố KHÔNG làm đứng máy — vẫn có thể chạy máy và bảo trì ở chế độ hiệu suất giảm.\n2. Đèn ĐỎ (sáng/nhấp nháy): Sự cố LÀM ĐỨNG MÁY — không thể chạy máy/bảo trì cho đến khi giải quyết xong cảnh báo.',
    steps: [
      'Nhấp trực tiếp vào biểu tượng menu Supervision (Giám sát) đang đổi màu Cam hoặc Đỏ trên thanh tiêu đề phần mềm để xác nhận âm báo và xem chi tiết mã lỗi (C001–C304).',
      'Xem mục Current Events (sắp xếp từ cũ nhất đến mới nhất) và Error details để xác định mô-đun/phân khoang bị ảnh hưởng.',
      'Nếu là đèn phân khoang màu Đỏ dừng chạy: xem loại sự cố trong Supervision để biết có được phép khởi động lại lượt chạy hay phải tháo bỏ thanh thử.',
      'Tra cứu đúng mã Cxxx hiển thị trong Supervision ngay tại kho Troubleshooting này để thực hiện các bước khôi phục.'
    ],
    manualId: 'lib-vk-um-vi',
    manualPage: 27,
    umViPage: 27,
    smInstPage: 15,
    tags: ['led', 'cam', 'do', 'orange', 'red', 'beep', 'am bao', 'supervision']
  }),

  // =========================================================================
  // NHÓM 2: LỖI HÚT MẪU (PIPETTING), HIỆU CHUẨN, QC & BẢO TRÌ VẬN HÀNH (16 MỤC)
  // =========================================================================
  makeVkCode({
    code: 'C009',
    enTitle: 'PIPETTING ISSUE: AIR (Sub-code: 522)',
    viTitle: 'Lỗi hút mẫu: Phát hiện bọt khí hoặc thiếu thể tích mẫu (Air Detection)',
    errorGroup: 'operator',
    subsystem: 'SPR Pipettor / Sample Volume',
    severity: 'warning',
    symptoms: 'Cảnh báo Warning nhóm C009 tại vị trí slot (mã chi tiết 522: Pressure Sensor: Air detected — 1st check / Air: Low Threshold). Kết quả mẫu tại vị trí đó không hợp lệ.',
    causes: '1. Thể tích mẫu bệnh phẩm hút vào giếng mẫu của thanh thử ít hơn quy định trong IFU.\n2. Có bọt khí lớn trong giếng mẫu hoặc đặt nhầm/hở phốt bơm SPR (cần kiểm tra QCV/thay phốt bơm).',
    steps: [
      'Kiểm tra lại chính xác thể tích mẫu bệnh phẩm yêu cầu trong IFU của xét nghiệm đang chạy (thường 100 µL hoặc 200 µL tùy loại test).',
      'Đảm bảo mẫu không có bọt khí trong giếng mẫu của thanh thử mới.',
      'Lấy thanh thử và SPR mới để chạy lại xét nghiệm.',
      'Nếu lỗi C009 (522) xảy ra lặp lại trên nhiều mẫu ở cùng 1 vị trí bơm -> kiểm tra kết quả QCV gần nhất (nghi rò phốt bơm Pump Seals) và liên hệ bioMérieux nếu vẫn tái diễn.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 137,
    smInstPage: 268,
    tags: ['522', 'air', 'bot khi', 'pipetting', 'sample volume', 'qcv', 'pump seal']
  }),
  makeVkCode({
    code: 'C010',
    enTitle: 'PIPETTING ISSUE: CLOT (Sub-code: 520)',
    viTitle: 'Lỗi hút mẫu: Phát hiện cục máu đông hoặc mẫu quá đặc (Clot Detection)',
    errorGroup: 'operator',
    subsystem: 'SPR Pipettor / Sample Quality',
    severity: 'warning',
    symptoms: 'Cảnh báo Warning nhóm C010 tại vị trí slot (mã chi tiết 520: Pressure Sensor: Clot Detection / Clot: High Threshold).',
    causes: '1. Mẫu huyết thanh/huyết tương có cục máu đông, sợi fibrin, cặn lơ lửng hoặc quá nhớt làm tắc đầu hút SPR.\n2. Mẫu chưa được ly tâm đạt chuẩn trước khi nạp vào giếng mẫu.',
    steps: [
      'Kiểm tra trực quan chất lượng mẫu bệnh phẩm (tìm cục đông fibrin, cặn tế bào hoặc độ nhớt bất thường).',
      'Ly tâm lại mẫu bệnh phẩm theo đúng khuyến cáo trong IFU để lấy phần huyết thanh/huyết tương trong sạch.',
      'Dùng thanh thử và đầu đựng pha rắn (SPR) hoàn toàn mới để chạy lại xét nghiệm.',
      'Nếu lỗi C010 (520) lặp lại ngay cả với mẫu trong sạch đạt chuẩn -> gọi kỹ sư bioMérieux kiểm tra cảm biến áp suất PIB/bơm.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 268,
    umViPage: 114,
    smInstPage: 268,
    tags: ['520', 'clot', 'cuc mau dong', 'fibrin', 'pipetting']
  }),
  makeVkCode({
    code: 'C100',
    enTitle: 'Manage Analysis with Background Issue',
    viTitle: 'Lỗi tín hiệu nền huỳnh quang cao bất thường (Background Issue)',
    errorGroup: 'operator',
    subsystem: 'Reagent Strip / ELFA Optics',
    severity: 'critical',
    symptoms: 'Lỗi lượt chạy nhóm C100 (Software SM Section 12.1): giá trị nền huỳnh quang (Background reading) của thanh thử vượt ngưỡng cho phép, kết quả không được tính.',
    causes: '1. Thanh thuốc thử (Strip) bị hỏng cơ chất (substrate bị thủy phân/nhiễm bẩn), bảo quản sai nhiệt độ (2–8°C) hoặc hết hạn dùng.\n2. Bẩn ở cuvette đọc quang học của thanh thử hoặc bẩn ống kính NSH.',
    steps: [
      'Kiểm tra hạn sử dụng, điều kiện bảo quản (2–8°C) và ngoại quan cuvette quang học của thanh thuốc thử.',
      'Chạy lại mẫu bằng một thanh thuốc thử và SPR mới (nếu lỗi lặp lại trên cùng lô, kiểm tra sang lô khác hoặc kiểm tra bảo quản tủ lạnh).',
      'Nếu lỗi C100 xuất hiện trên nhiều xét nghiệm/lô khác nhau -> vệ sinh ống kính đầu đọc NSH bằng VIDAS® OPTIC CLEAN và kiểm tra QCV.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 137,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['background', 'substrate', 'strip', 'elfa']
  }),
  makeVkCode({
    code: 'C101',
    enTitle: 'Analysis with Signal (RFU/RFV) Issue — Range Min / Max (Sub-codes: 2003, 2004)',
    viTitle: 'Tín hiệu huỳnh quang RFU/RFV vượt ngoài giới hạn Min hoặc Max',
    errorGroup: 'operator',
    subsystem: 'Assay Signal / ELFA',
    severity: 'critical',
    symptoms: 'Lỗi lượt chạy nhóm C101: 2003 tín hiệu RFU/RFV thấp hơn giới hạn tối thiểu (Range min) hoặc 2004 vượt quá giới hạn tối đa (Range max).',
    causes: '1. Nồng độ chất phân tích trong mẫu quá cao vượt dải đo tuyến tính (cần pha loãng theo IFU) hoặc giếng mẫu bị bỏ trống/thiếu mẫu.\n2. Lỗi hóa chất, sai loại SPR/Strip hoặc suy giảm tín hiệu quang học.',
    steps: [
      'Kiểm tra khớp đúng tên xét nghiệm giữa SPR và thanh thử (Strip), kiểm tra đã nhỏ đúng thể tích mẫu vào giếng mẫu.',
      'Nếu là mã 2004 (vượt dải Max): kiểm tra IFU xem xét nghiệm có hỗ trợ pha loãng mẫu (dilution) hay không rồi chạy lại với tỷ lệ pha loãng phù hợp.',
      'Nếu là mã 2003 (dưới dải Min): kiểm tra lại thể tích mẫu, độ kín bơm (QCV) và chạy lại với thanh thử + SPR mới.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['2003', '2004', 'rfu', 'rfv', 'signal', 'range min', 'range max']
  }),
  makeVkCode({
    code: 'C102',
    enTitle: 'Overdiluted error for quantitative assay without interpretation',
    viTitle: 'Lỗi hệ số pha loãng quá mức cho phép đối với xét nghiệm định lượng',
    errorGroup: 'operator',
    subsystem: 'Assay Dilution / Calculation',
    severity: 'warning',
    symptoms: 'Lỗi nhóm C102: hệ số pha loãng khai báo vượt quá giới hạn quy định của xét nghiệm định lượng không có phiên giải định tính.',
    causes: '1. Nhập hệ số pha loãng (Dilution factor) cao hơn mức tối đa được IFU của xét nghiệm đó hỗ trợ.',
    steps: [
      'Đối chiếu hệ số pha loãng tối đa được phép trong tờ hướng dẫn sử dụng (IFU) của xét nghiệm tương ứng.',
      'Chuẩn bị lại mẫu với tỷ lệ pha loãng hợp lệ và khai báo đúng hệ số pha loãng trên phần mềm VIDAS® KUBE™.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['overdiluted', 'dilution', 'pha loang']
  }),
  makeVkCode({
    code: 'C105',
    enTitle: 'Control Out of Range',
    viTitle: 'Kết quả mẫu chứng nội kiểm (QC / C1 / C2) nằm ngoài dải cho phép',
    errorGroup: 'operator',
    subsystem: 'QC / Calibration',
    severity: 'warning',
    symptoms: 'Cảnh báo nhóm C105: kết quả chạy mẫu chứng (Control C1/C2 hoặc IQC) vượt ngoài giới hạn chấp nhận theo dữ liệu lô chuẩn MLE.',
    causes: '1. Mẫu chứng bị hoàn nguyên sai thể tích, hết hạn sau mở nắp hoặc bảo quản sai nhiệt độ.\n2. Nhầm lẫn vị trí giữa C1/C2/S1 hoặc hóa chất/hiệu chuẩn đã trôi.',
    steps: [
      'Kiểm tra hạn dùng, ngày mở nắp, điều kiện hoàn nguyên và nhiệt độ ổn định của lọ mẫu chứng (C1/C2) trước khi chạy.',
      'Xác nhận đã nhập đúng thẻ Master Lot Entry (MLE) cho đúng số Lot bộ kit đang sử dụng.',
      'Chạy lại mẫu chứng bằng thanh thử & SPR mới (dùng lọ Control mới nếu nghi ngờ hỏng).',
      'Nếu mẫu chứng vẫn ngoài dải -> tiến hành hiệu chuẩn lại (Recalibration) và kiểm tra QCV/bảo trì quang học.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['control', 'out of range', 'qc', 'c1', 'c2', 'mle']
  }),
  makeVkCode({
    code: 'C106',
    enTitle: 'Standard Homogeneity Issue',
    viTitle: 'Lỗi độ đồng nhất giữa các lần lặp mẫu chuẩn (Standard Homogeneity Issue)',
    errorGroup: 'operator',
    subsystem: 'Calibration / Standard',
    severity: 'critical',
    symptoms: 'Lỗi nhóm C106 khi thực hiện hiệu chuẩn: độ chênh lệch RFV giữa các giếng lặp của mẫu chuẩn S1 (duplicate/triplicate) vượt ngưỡng đồng nhất cho phép.',
    causes: '1. Hút sai thể tích mẫu chuẩn S1 vào một trong các thanh thử lặp hoặc có bọt khí.\n2. Mẫu chuẩn S1 chưa được trộn đều (vortex/lắc nhẹ) sau khi hoàn nguyên hoặc chưa đạt nhiệt độ phòng.\n3. Sai lệch thể tích hút giữa các đầu bơm SPR (cần chạy QCV kiểm tra độ kín phốt bơm).',
    steps: [
      'Trộn đều nhẹ nhàng lọ mẫu chuẩn S1 (tránh tạo bọt), đảm bảo đã để cân bằng nhiệt độ phòng theo đúng IFU.',
      'Dùng pipet đã hiệu chuẩn chính xác để nhỏ đúng thể tích S1 vào các thanh thử mới, tránh bọt khí.',
      'Thực hiện chạy hiệu chuẩn lại. Nếu lỗi C106 vẫn tái diễn -> chạy kiểm tra QCV để đánh giá độ đồng đều giữa các kênh bơm và thay phốt bơm nếu QCV không đạt.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 137,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['homogeneity', 'standard', 's1', 'calibration', 'hieu chuan']
  }),
  makeVkCode({
    code: 'C107',
    enTitle: 'Calibration with Incomplete Standard (Sub-code: 2401)',
    viTitle: 'Hiệu chuẩn với mẫu chuẩn chưa đầy đủ (Incomplete Standard Calibration)',
    errorGroup: 'operator',
    subsystem: 'Calibration / Warning Activation',
    severity: 'warning',
    symptoms: 'Cảnh báo nhóm C107 (mã 2401): hiệu chuẩn được thực hiện khi thiếu một phần số lần lặp mẫu chuẩn S1. Ngoài ra, theo Phụ lục B (UM tr.136), nếu trước đó đã bật tùy chọn "Computed with incomplete standard calibration" thì các hiệu chuẩn tạo ra trong lúc bật vẫn giữ nguyên cài đặt đó kể cả sau khi tắt tùy chọn.',
    causes: '1. Một trong các thanh thử S1 bị lỗi giữa chừng (VD: lỗi hút bọt khí) trong khi phần mềm cho phép tính với hiệu chuẩn chưa hoàn tất.',
    steps: [
      'Kiểm tra cài đặt trong menu Warning Activation (Kích hoạt cảnh báo) -> mục "Computed with incomplete standard calibration".',
      'Thực hiện hiệu chuẩn lại đầy đủ số lần lặp mẫu chuẩn S1 theo đúng IFU cho các xét nghiệm bị ảnh hưởng để thay thế hiệu chuẩn chưa hoàn tất.'
    ],
    manualId: 'lib-vk-um-vi',
    manualPage: 136,
    umViPage: 136,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ UM Tiếng Việt tr.136 / Software SM tr.205',
    tags: ['2401', 'incomplete standard', 'calibration', 'hieu chuan']
  }),
  makeVkCode({
    code: 'C108',
    enTitle: 'Calibration with Missing Control',
    viTitle: 'Hiệu chuẩn thiếu mẫu chứng đi kèm (Missing Control)',
    errorGroup: 'operator',
    subsystem: 'Calibration / QC',
    severity: 'warning',
    symptoms: 'Cảnh báo nhóm C108: quá trình hiệu chuẩn đã chạy mẫu chuẩn nhưng thiếu mẫu chứng (Control) bắt buộc theo quy định lô/xét nghiệm.',
    causes: '1. Chưa nạp kèm mẫu chứng C1/C2 khi chạy hiệu chuẩn hoặc thanh thử mẫu chứng bị lỗi.',
    steps: [
      'Nạp và chạy bổ sung mẫu chứng (C1/C2) tương ứng của cùng số Lot xét nghiệm để hoàn tất xác nhận hiệu chuẩn.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 135,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['missing control', 'calibration', 'mau chung']
  }),
  makeVkCode({
    code: 'C109',
    enTitle: 'Calibration with Control Out of Range',
    viTitle: 'Hiệu chuẩn có mẫu chứng vượt ngoài dải chấp nhận',
    errorGroup: 'operator',
    subsystem: 'Calibration / QC',
    severity: 'warning',
    symptoms: 'Cảnh báo nhóm C109: giá trị mẫu chuẩn đạt nhưng mẫu chứng C1/C2 chạy kèm hiệu chuẩn rơi ra ngoài dải cho phép.',
    causes: '1. Lọ mẫu chứng bị giảm chất lượng, sai thể tích hoàn nguyên hoặc nhầm lọ C1/C2.\n2. Sai dữ liệu MLE của lô hóa chất.',
    steps: [
      'Kiểm tra lại mã MLE đã nạp, hạn sử dụng và cách hoàn nguyên lọ mẫu chứng C1/C2.',
      'Chạy lại mẫu chứng (và chạy lại hiệu chuẩn nếu cần) bằng bộ thuốc thử & lọ Control đạt chuẩn.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['control out of range', 'calibration', 'c1', 'c2']
  }),
  makeVkCode({
    code: 'C110',
    enTitle: 'Calibration Invalid',
    viTitle: 'Hiệu chuẩn không hợp lệ (Calibration Invalid)',
    errorGroup: 'operator',
    subsystem: 'Calibration / MLE',
    severity: 'critical',
    symptoms: 'Lỗi nhóm C110: giá trị đo của mẫu chuẩn S1 nằm ngoài ngưỡng cho phép của Master Lot (MLE) khiến đường chuẩn bị đánh dấu Invalid.',
    causes: '1. Nhầm lọ mẫu chuẩn S1 của xét nghiệm/lô khác, hoặc S1 bị biến chất/hết hạn.\n2. Dữ liệu MLE chưa đúng với số Lot trên hộp hóa chất.\n3. Bơm hút thiếu thể tích hoặc đầu đọc quang học bị bẩn.',
    steps: [
      'Kiểm tra khớp chính xác số Lot trên hộp kit, lọ S1, thanh thử, SPR và dữ liệu MLE đã nhập trên phần mềm.',
      'Kiểm tra hạn dùng và điều kiện bảo quản của lọ S1 (lấy lọ S1 mới nếu nghi ngờ hỏng).',
      'Thực hiện hiệu chuẩn lại; nếu vẫn Invalid -> chạy QCV kiểm tra bơm và vệ sinh ống kính quang học NSH.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 136,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['calibration invalid', 'hieu chuan', 's1', 'mle']
  }),
  makeVkCode({
    code: 'C111',
    enTitle: 'Calibration Failed',
    viTitle: 'Hiệu chuẩn thất bại (Calibration Failed)',
    errorGroup: 'operator',
    subsystem: 'Calibration',
    severity: 'critical',
    symptoms: 'Lỗi nhóm C111: chu trình hiệu chuẩn thất bại hoàn toàn, không thể lưu đường chuẩn mới cho lô xét nghiệm.',
    causes: '1. Các thanh thử chuẩn bị lỗi trong lúc chạy (mất khí, cục đông, lỗi phân khoang hoặc sai bộ hóa chất).',
    steps: [
      'Kiểm tra chi tiết sự cố đi kèm của từng thanh thử S1 trong màn hình kết quả/Supervision.',
      'Khắc phục nguyên nhân gốc (mẫu chuẩn, thể tích, hoặc lỗi phân khoang) rồi chạy lại quy trình hiệu chuẩn mới.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 136,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['calibration failed', 'hieu chuan that bai']
  }),
  makeVkCode({
    code: 'C116',
    enTitle: 'Section Tray / SPR Block / Internal Temperature Out of Nominal Range during Run',
    viTitle: 'Cảnh báo nhiệt độ Khay / Khối SPR / Nội bộ dao động ngoài dải chuẩn trong khi chạy',
    errorGroup: 'operator',
    subsystem: 'Thermal / Run Warning',
    severity: 'warning',
    symptoms: 'Cảnh báo Warning nhóm C116 (Software SM pp.205–206): nhiệt độ khay thanh thử (Tray), khối SPR hoặc nhiệt độ nội bộ từng vượt dải danh định trong quá trình chạy phân tích (rồi tự ổn định lại trước/sau khi kết thúc).',
    causes: '1. Nhiệt độ phòng xét nghiệm thay đổi đột ngột (tắt điều hòa, nắng chiếu) hoặc mở cửa phân khoang gần sát lúc chạy.\n2. Hệ thống gia nhiệt/tản nhiệt mô-đun có dấu hiệu không ổn định.',
    steps: [
      'Kiểm tra lại điều kiện nhiệt độ môi trường phòng xét nghiệm (bắt buộc duy trì ổn định 18°C – 30°C).',
      'Đánh giá xem xét kết quả mẫu có cờ cảnh báo nhiệt độ C116 theo quy trình đảm bảo chất lượng phòng xét nghiệm (chạy kiểm tra lại bằng mẫu chứng QC nếu cần).',
      'Nếu cảnh báo C116 lặp lại thường xuyên -> liên hệ kỹ sư bioMérieux kiểm tra quạt và hệ thống điều nhiệt.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 269,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205–206',
    tags: ['temperature', 'nominal range', 'tray', 'spr', 'nhiet do']
  }),
  makeVkCode({
    code: 'C200',
    enTitle: 'Expired Calibration (Sub-code: 3405)',
    viTitle: 'Kết quả được tính bằng hiệu chuẩn đã hết hạn (Expired Calibration)',
    errorGroup: 'operator',
    subsystem: 'Calibration Validity',
    severity: 'warning',
    symptoms: 'Cảnh báo Warning nhóm C200 (mã chi tiết 3405: Result computed using an expired valid calibration).',
    causes: '1. Chu kỳ hiệu chuẩn của lô xét nghiệm (thường 14 hoặc 28 ngày tùy IFU) đã hết hạn nhưng mẫu bệnh nhân vẫn được chạy trước khi hiệu chuẩn lại.',
    steps: [
      'Thực hiện hiệu chuẩn lại (Recalibration) ngay bằng mẫu chuẩn S1 và mẫu chứng C1/C2 cho lô xét nghiệm đó.',
      'Rà soát/chạy lại các mẫu bệnh nhân có gắn cờ C200 theo quy định quản lý chất lượng của phòng xét nghiệm.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 136,
    smInstPage: 269,
    smSwPage: 206,
    tags: ['3405', 'expired calibration', 'het han hieu chuan']
  }),
  makeVkCode({
    code: 'C201',
    enTitle: 'No Available Recal — Pending Calibration Invalidated after 48h (Sub-code: 9996)',
    viTitle: 'Kết quả bị hủy do không có hiệu chuẩn hồi cứu trong vòng 48 giờ',
    errorGroup: 'operator',
    subsystem: 'Calibration / A Posteriori',
    severity: 'critical',
    symptoms: 'Lỗi nhóm C201 (mã chi tiết 9996: Result invalidated due to no calibration performed a posteriori — quá 48 giờ không có hiệu chuẩn hợp lệ).',
    causes: '1. Mẫu bệnh nhân được chạy ở trạng thái chờ hiệu chuẩn (pending calibration) nhưng trong 48 giờ tiếp theo phòng xét nghiệm không thực hiện hiệu chuẩn hợp lệ cho lô đó.',
    steps: [
      'Thực hiện hiệu chuẩn đầy đủ (S1 + Control) cho lô xét nghiệm trên mô-đun đang hoạt động.',
      'Tiến hành chạy lại (Perform again) các mẫu xét nghiệm đã bị đánh dấu hủy do mã C201 (9996).'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 136,
    smInstPage: 269,
    smSwPage: 206,
    tags: ['9996', 'no available recal', '48 hours', 'a posteriori', 'recalibration']
  }),
  makeVkCode({
    code: 'MAINT-SEAL',
    enTitle: 'Pump Seals Replacement / Shared Calibration Lost / Lot Icon without Action (Appendix B)',
    viTitle: 'Cảnh báo thay phốt bơm (Pump Seals) & Các tình huống vận hành trong Phụ lục B',
    errorGroup: 'operator',
    subsystem: 'Maintenance / Calibration Cluster',
    severity: 'warning',
    symptoms: 'Gồm các tình huống phổ biến trong Phụ lục B (UM Tiếng Việt tr.135–137): (1) Cảnh báo cần thay phốt bơm; (2) Đã hiệu chuẩn nhưng máy vẫn báo không có hiệu chuẩn khi bắt đầu chạy; (3) Lô xét nghiệm có biểu tượng nhưng không ghi "Cần thực hiện"; (4) Bàn phím ảo che mất ô nhập; (5) Ngày giờ bảo trì lệch múi giờ.',
    causes: '1. Phốt bơm (Pump Seals) đến hạn bảo trì theo số lượt chạy hoặc suy giảm độ kín.\n2. Thông tin hiệu chuẩn dùng chung (shared calibration) bị gián đoạn do mô-đun đã chạy hiệu chuẩn bị ngắt kết nối khỏi cụm (Cluster).\n3. Xét nghiệm chỉ có mẫu chứng, không có mẫu chuẩn (VD: TXGA). Ngày/Giờ lịch sử bảo trì hiển thị mặc định theo giờ UTC.',
    steps: [
      'CẢNH BÁO THAY PHỐT BƠM: Vào menu Maintenance (Bảo trì) trên phần mềm và thực hiện đúng quy trình thay phốt bơm (Pump Seals), sau đó chạy QCV kiểm tra. Nếu cảnh báo vẫn còn -> gọi đại diện bioMérieux.',
      'MẤT HIỆU CHUẨN DÙNG CHUNG TRONG CỤM: Kết nối lại mô-đun đã thực hiện hiệu chuẩn vào cụm (Cluster) để thực hiện hiệu chuẩn lại.',
      'LÔ XÉT NGHIỆM CÓ BIỂU TƯỢNG NHƯNG KHÔNG GHI "CẦN THỰC HIỆN" (VD: TXGA): Thực hiện chạy mẫu chứng (Control) — sau khi chạy xong biểu tượng sẽ tự biến mất.',
      'BÀN PHÍM ẢO CHE TRƯỜNG NHẬP: Chạm và giữ thanh tiêu đề của bàn phím ảo để kéo sang vị trí khác. Kéo thả tạo nhóm phân tích: dùng tính năng sửa đổi nhóm nếu bị nhảy vào nhóm đầu tiên khi đang cuộn.'
    ],
    manualId: 'lib-vk-um-vi',
    manualPage: 135,
    umViPage: 135,
    smInstPage: 268,
    tags: ['pump seal', 'phot bom', 'shared calibration', 'txga', 'utc', 'ban phim ao', 'phu luc b']
  }),

  // =========================================================================
  // NHÓM 3: LỖI PHẦN MỀM, TÍNH TOÁN, LIS/BCI, SAO LƯU & GATEWAY OS (16 MỤC)
  // =========================================================================
  makeVkCode({
    code: 'C104',
    enTitle: 'COMPUTE_ERROR — Computation Issue (Sub-code: 3502)',
    viTitle: 'Lỗi tính toán kết quả trên động cơ phân tích (Computation Issue)',
    errorGroup: 'software',
    subsystem: 'Calculation Engine',
    severity: 'critical',
    symptoms: 'Lỗi nhóm C104 (mã chi tiết 3502: Computation of results is impossible / Failure while calculating the result — calculation engine exception).',
    causes: '1. Ngoại lệ xảy ra trong bộ máy tính toán kết quả (Calculation Engine) hoặc dữ liệu thô bất thường.',
    steps: [
      'Ghi lại mã lỗi C104 (3502), tên xét nghiệm, số Lot và thời điểm xảy ra trong Supervision.',
      'Liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux để kiểm tra nhật ký hệ thống (kube-server.log) và xử lý động cơ tính toán.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 269,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['3502', 'compute error', 'computation', 'calculation engine']
  }),
  makeVkCode({
    code: 'C203',
    enTitle: 'Results Computed A Posteriori (Sub-code: 3501)',
    viTitle: 'Kết quả được tính toán hồi cứu sau khi có hiệu chuẩn hợp lệ',
    errorGroup: 'software',
    subsystem: 'Calculation / Calibration',
    severity: 'info',
    symptoms: 'Thông báo nhóm C203 (mã chi tiết 3501: Computation of result using a calibration performed "a posteriori" / Pending calibration validated within 48 hours).',
    causes: '1. Mẫu bệnh nhân được chạy trước khi có hiệu chuẩn, và trong vòng 48 giờ phòng xét nghiệm đã chạy hiệu chuẩn thành công nên phần mềm tự động tính lại kết quả hồi cứu.',
    steps: [
      'Đây là thông báo trạng thái (Info/Warning) xác nhận kết quả đã được tính dựa trên hiệu chuẩn thực hiện sau đó trong vòng 48 giờ.',
      'Rà soát và phê duyệt kết quả theo quy trình kiểm duyệt của phòng xét nghiệm.'
    ],
    manualId: 'lib-vk-sm-inst',
    manualPage: 269,
    umViPage: 114,
    smInstPage: 269,
    smSwPage: 206,
    tags: ['3501', 'a posteriori', 'pending calibration']
  }),
  makeVkCode({
    code: 'C210',
    enTitle: 'BRICE / KSET Calculation or Reporting Engine Unavailable (Sub-codes: 7105, 7106)',
    viTitle: 'Không khả dụng bộ máy tính toán (7105) hoặc xuất báo cáo kết quả KSET/BRICE (7106)',
    errorGroup: 'software',
    subsystem: 'BRICE / KSET Engine',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C210: 7105 (BRICE_UNAVAILABLE_ERROR — Computation KSET needed by software is unavailable) hoặc 7106 (BRICE_REPORTING_UNAVAILABLE_ERROR — Reporting KSET unavailable).',
    causes: '1. Dịch vụ tính toán/xuất báo cáo BRICE (KSET) trên máy tính/Gateway bị treo hoặc chưa khởi động.\n2. Lỗi cập nhật gói dữ liệu xét nghiệm (PTC / KSET).',
    steps: [
      'Khi các phân khoang đang chạy đã an toàn, thử khởi động lại máy tính/Gateway VIDAS® KUBE™.',
      'Kiểm tra lại trạng thái cảnh báo trong menu Supervision sau khi khởi động lại.',
      'Nếu lỗi C210 (7105 / 7106) vẫn còn -> liên hệ kỹ sư bioMérieux để kiểm tra dịch vụ BRICE/KSET và tệp nhật ký log.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 273,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['7105', '7106', 'brice', 'kset', 'calculation engine', 'reporting']
  }),
  makeVkCode({
    code: 'C211',
    enTitle: 'LOST_JMS_MESSAGE (Sub-code: 9700)',
    viTitle: 'Mất hoặc bỏ qua bản tin JMS không hợp lệ từ thiết bị',
    errorGroup: 'software',
    subsystem: 'Messaging / Software',
    severity: 'warning',
    symptoms: 'Báo động nhóm C211 (mã chi tiết 9700: LOST_JMS_MESSAGE — Invalid message from instrument ignored).',
    causes: '1. Nhiễu/gián đoạn hàng đợi bản tin nội bộ (JMS) giữa mô-đun VIDAS® KUBE™ và máy chủ phần mềm.',
    steps: [
      'Kiểm tra tình trạng các phân khoang đang chạy trong menu Supervision xem dữ liệu kết quả có đầy đủ không.',
      'Kiểm tra dây cáp mạng LAN giữa mô-đun và máy tính/Gateway.',
      'Nếu cảnh báo C211 (9700) xuất hiện lặp lại -> khởi động lại máy tính khi rảnh và gửi log cho kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 269,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205',
    tags: ['9700', 'jms', 'lost jms message']
  }),
  makeVkCode({
    code: 'C212',
    enTitle: 'No Recent Backup (> 48 hours) (Sub-code: 6206)',
    viTitle: 'Cảnh báo chưa có bản sao lưu dữ liệu trong 48 giờ gần nhất',
    errorGroup: 'software',
    subsystem: 'Data Backup',
    severity: 'warning',
    symptoms: 'Cảnh báo Warning nhóm C212 (mã chi tiết 6206: There is no data backup or data backup older than 48 hours in the E:\\BMX-BACKUP folder).',
    causes: '1. Chưa cắm USB/ổ lưu trữ sao lưu vào máy tính/Gateway (ổ E:\\BMX-BACKUP).\n2. Ổ đĩa sao lưu bị đầy, bị rút ra hoặc tác vụ sao lưu tự động bị gián đoạn quá 48 giờ.',
    steps: [
      'Kiểm tra USB / ổ cứng sao lưu chuyên dụng đã được cắm chặt vào máy tính/Gateway và nhận đúng phân vùng E:\\BMX-BACKUP chưa.',
      'Kiểm tra dung lượng trống trên ổ đĩa sao lưu và thực hiện sao lưu dữ liệu thủ công (hoặc chờ lịch sao lưu tự động chạy lại).',
      'Nếu đã cắm đúng ổ nhưng vẫn không tạo được bản sao lưu mới -> liên hệ kỹ sư bioMérieux kiểm tra dịch vụ Backup.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 206,
    umViPage: 114,
    smInstPage: 269,
    smSwPage: 206,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 206',
    tags: ['6206', 'backup', 'sao luu', '48 hours', 'bmx-backup']
  }),
  makeVkCode({
    code: 'C301',
    enTitle: 'Module Unavailable (5004) / Clock Unsynchronized (5103)',
    viTitle: 'Mô-đun không khả dụng (5004) hoặc Lệch đồng hồ hệ thống giữa các mô-đun (5103)',
    errorGroup: 'software',
    subsystem: 'Cluster / Network / Clock Sync',
    severity: 'critical',
    symptoms: 'Báo động Alarm nhóm C301: 5004 (INSTRUMENT_UNAVAILABLE_ERROR — Module is unavailable / không gửi được bản tin) hoặc 5103 (CLOCK_UNSYNCHRONIZED — phát hiện sai lệch đồng hồ lớn với mô-đun phụ).',
    causes: '1. Mất kết nối mạng giữa máy tính/Gateway và mô-đun VIDAS® KUBE™ (tuột cáp Ethernet, mất nguồn switch/mô-đun).\n2. Lỗi cấu hình đồng bộ thời gian hoặc treo dịch vụ truyền thông phần mềm.',
    steps: [
      'Kiểm tra nguồn điện và dây cáp mạng Ethernet kết nối giữa máy tính/Gateway, switch và các mô-đun VIDAS® KUBE™.',
      'Thực hiện khởi động lại máy tính (Restart the computer) theo khuyến nghị trong Section 10.2 (khi các lượt chạy hiện tại không bị ảnh hưởng).',
      'Nếu sau khi khởi động lại máy tính vẫn báo C301 (5004 hoặc 5103) -> gọi đại diện kỹ thuật bioMérieux kiểm tra cấu hình mạng và đồng bộ đồng hồ NTP/Gateway.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 269,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Instrument SM tr.269 / Software SM tr.205',
    tags: ['5004', '5103', 'module unavailable', 'clock error', 'unsynchronized']
  }),
  makeVkCode({
    code: 'C302',
    enTitle: 'LIS Request Issue (Sub-codes: 6000, 6001, 6002, 6003, 6004, 6005, 6017)',
    viTitle: 'Lỗi bản tin chỉ định xét nghiệm từ hệ thống LIS (Sai trường dữ liệu / Sai mã test / Sai pha loãng)',
    errorGroup: 'software',
    subsystem: 'LIS / BCI Interface',
    severity: 'warning',
    symptoms: 'Lỗi nhóm C302 (ghi nhận trong Alarms History của menu Supervision kèm thông báo người dùng): 6000 lỗi giải mã chung/trường tùy chọn, 6001 mã xét nghiệm không được hỗ trợ, 6002 thiếu trường bắt buộc, 6003 trường bắt buộc rỗng, 6004 hệ số pha loãng không hợp lệ, 6005 trường bắt buộc sai định dạng, 6017 xét nghiệm không cho phép pha loãng.',
    causes: '1. Hệ thống LIS bệnh viện gửi bản tin chỉ định sai mã ánh xạ (Code Mapper), thiếu trường bắt buộc (Sample ID / Assay code) hoặc gửi hệ số pha loãng không được phép.',
    steps: [
      'Mở menu Supervision -> tab History (Lịch sử) để xem chính xác mã chi tiết (6000–6005 hoặc 6017) và Sample ID bị từ chối.',
      'Với mã 6001 (Assay not supported): kiểm tra lại cấu hình ánh xạ mã xét nghiệm trên LIS / Code Mapper Software (161150-1173-D).',
      'Với mã 6002/6003/6005: phối hợp IT bệnh viện kiểm tra lại định dạng bản tin LIS gửi sang BCI Connect.',
      'Với mã 6004/6017: kiểm tra lại hệ số pha loãng khai báo trên chỉ định LIS. Trong lúc chờ IT sửa, có thể nhập chỉ định thủ công trên VIDAS® KUBE™.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 115,
    smInstPage: 269,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Software SM tr.205 / BCI LIS (063182-06)',
    tags: ['6000', '6001', '6002', '6003', '6004', '6005', '6017', 'lis', 'bci', 'code mapper', 'dilution']
  }),
  makeVkCode({
    code: 'C303',
    enTitle: 'LIS_CONNECTION_FAILED — BCI Connect (Sub-code: 6007)',
    viTitle: 'Mất kết nối gửi bản tin sang LIS / Hệ thống chạy không có LIS nhưng đang bật BCI',
    errorGroup: 'software',
    subsystem: 'LIS / BCI Connect',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C303 (mã chi tiết 6007: Message sending to LIS is not possible / Connection with LIS unavailable) hiển thị trong menu Supervision.',
    causes: '1. Theo Phụ lục B (UM Tiếng Việt tr.136): Hệ thống VIDAS® KUBE™ đang hoạt động KHÔNG có LIS nhưng tính năng BCI vẫn đang được bật trong phần mềm.\n2. Nếu phòng xét nghiệm CÓ dùng LIS: đứt dây mạng LAN, máy chủ LIS/MYLA/MAESTRIA ngừng dịch vụ hoặc sai IP/Port.',
    steps: [
      'TRƯỜNG HỢP PHÒNG XÉT NGHIỆM KHÔNG KẾT NỐI LIS (Phụ lục B tr.136): Liên hệ đại diện bioMérieux tại địa phương để bất hoạt (disable) tính năng BCI trên phần mềm VIDAS® KUBE™.',
      'TRƯỜNG HỢP CÓ KẾT NỐI LIS: Kiểm tra cáp mạng LAN, tình trạng hoạt động của máy chủ LIS / Middleware (MYLA / MAESTRIA) và dịch vụ BCI Connect.',
      'Tham khảo tài liệu kỹ thuật BCI LIS – VIDAS KUBE (063182-06) để kiểm tra cổng kết nối và gửi lại các kết quả đang chờ.'
    ],
    manualId: 'lib-vk-um-vi',
    manualPage: 136,
    umViPage: 136,
    smInstPage: 269,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ UM Tiếng Việt tr.136 / Software SM tr.205 / BCI LIS (063182-06)',
    tags: ['6007', 'lis', 'bci', 'bci connect', 'khong ket noi lis']
  }),
  makeVkCode({
    code: 'C304',
    enTitle: 'LIS_ERROR_STATUS — BCI Connect Status in ERROR or WARNING (Sub-code: 6018)',
    viTitle: 'Lỗi giao tiếp BCI Connect (Trạng thái BCI Connect ở mức ERROR hoặc WARNING)',
    errorGroup: 'software',
    subsystem: 'LIS / BCI Connect',
    severity: 'warning',
    symptoms: 'Cảnh báo Alert nhóm C304 (mã chi tiết 6018: Error detected in communication with the LIS — BCI Connect status different from OK) xuất hiện trong Supervision.',
    causes: '1. Dịch vụ BCI Connect gặp lỗi giao tiếp hoặc cảnh báo hàng đợi truyền nhận bản tin với LIS.',
    steps: [
      'Mở giao diện kiểm tra trạng thái BCI Connect và kết nối mạng tới máy chủ LIS.',
      'Kiểm tra xem máy chủ LIS có đang từ chối bản tin hoặc bị nghẽn kết nối không.',
      'Nếu trạng thái BCI Connect vẫn ở ERROR/WARNING -> liên hệ kỹ sư bioMérieux kiểm tra theo tài liệu BCI LIS – VIDAS KUBE (063182-06).'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 205,
    umViPage: 114,
    smInstPage: 269,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ Software SM tr.205 / BCI LIS (063182-06)',
    tags: ['6018', 'bci connect', 'lis error']
  }),
  makeVkCode({
    code: 'SW-PRINT40',
    enTitle: 'Print preview failed (>40 reports) / Unexpected error on report header (Appendix B)',
    viTitle: 'Lỗi "Print preview failed" khi in nhiều báo cáo & Lỗi "Unexpected error" ở tiêu đề báo cáo',
    errorGroup: 'software',
    subsystem: 'Reporting / Printing',
    severity: 'info',
    symptoms: 'Theo Phụ lục B (UM Tiếng Việt tr.136): (1) Hiện thông báo "Print preview failed" (Không thể xem trước bản in) khi in báo cáo chi tiết; (2) Hiện "Unexpected error" (Lỗi ngoài dự kiến) khi cài đặt tiêu đề báo cáo.',
    causes: '1. Chọn in quá nhiều báo cáo chi tiết cùng một lúc (vượt quá giới hạn 40 báo cáo/lần).\n2. Nhấn phím Enter trực tiếp để xuống dòng trong ô tiêu đề báo cáo (phần mềm không cho phép phím Enter đơn).',
    steps: [
      'LỖI "Print preview failed": Giảm số lượng báo cáo chi tiết chọn in xuống tối đa 40 báo cáo mỗi đợt, sau đó bấm xem trước và in lại.',
      'LỖI "Unexpected error" KHI ĐẶT TIÊU ĐỀ BÁO CÁO: Khi muốn xuống dòng trong ô tiêu đề báo cáo, hãy dùng tổ hợp phím Shift + Enter thay vì phím Enter.'
    ],
    manualId: 'lib-vk-um-vi',
    manualPage: 136,
    umViPage: 136,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ User Manual Tiếng Việt (058677-03) — Phụ lục B trang 136',
    tags: ['print preview failed', '40', 'unexpected error', 'shift enter', 'report header']
  }),
  makeVkCode({
    code: 'SW-CLUSTER',
    enTitle: 'Module name cannot be changed in a cluster without external computer (Appendix B)',
    viTitle: 'Không thể đổi tên mô-đun trong cụm (Cluster) không dùng máy tính ngoài',
    errorGroup: 'software',
    subsystem: 'Cluster Configuration',
    severity: 'info',
    symptoms: 'Theo Phụ lục B (UM Tiếng Việt tr.136): Trong cấu hình cụm VIDAS® KUBE™ không sử dụng máy tính ngoài (External PC), tên của mô-đun không tự cập nhật sau khi đổi.',
    causes: '1. Cơ chế nhận diện tên mô-đun trong cụm không có máy tính ngoài yêu cầu gỡ mô-đun về vùng chưa phân bổ rồi gán lại.',
    steps: [
      'Trong menu Configuration (Cấu hình), nhấp chọn menu CLUSTER (CỤM).',
      'Kéo và thả mô-đun mang tên cũ từ trong cụm ra khu vực Unassigned modules (Mô-đun chưa phân bổ) — chờ vài giây để mô-đun cũ tự động bị xóa.',
      'Kéo và thả mô-đun với tên mới từ khu vực Unassigned modules trở lại đúng vị trí trong cụm (tên mới sẽ thay thế tên cũ).',
      'Đổi lại tên cụm một lần nữa theo mục Cấu hình cụm để lưu hoàn tất.'
    ],
    manualId: 'lib-vk-um-vi',
    manualPage: 136,
    umViPage: 136,
    smInstPage: 268,
    smSwPage: 205,
    manualRef: 'VIDAS® KUBE™ User Manual Tiếng Việt (058677-03) — Phụ lục B trang 136',
    tags: ['cluster', 'module name', 'unassigned modules', 'doi ten']
  }),
  makeVkCode({
    code: 'SW-BOOT',
    enTitle: 'Windows Boot Issue — System boots into EFI Shell (Software SM 12.6)',
    viTitle: 'Lỗi khởi động Windows rơi vào màn hình dòng lệnh EFI Shell (Gateway / PC)',
    errorGroup: 'software',
    subsystem: 'OS / BIOS / Gateway',
    severity: 'critical',
    symptoms: 'Sau khi khôi phục toàn bộ hệ thống (full system restore) hoặc khởi động lại, máy tính/Gateway VIDAS® KUBE™ không vào được Windows mà dừng ở màn hình đen EFI Shell.',
    causes: '1. Thứ tự khởi động BIOS (Boot Option #1) bị đảo sang UEFI Built-in EFI Shell thay vì Windows Boot Manager.',
    steps: [
      'Nhấn tổ hợp phím Alt + Ctrl + Del để khởi động lại máy, đồng thời nhấn liên tục phím Delete hoặc Esc để vào BIOS.',
      'Chuyển sang tab Boot -> đặt Boot Option #1 là "Windows Boot Manager" và Boot Option #2 là "UEFI: Built-in EFI shell".',
      'Trường hợp Gateway MIO-5350 không thấy tùy chọn Windows Boot Manager: tắt nguồn KUBE, tháo tạm ổ SSD 128GB, bật vào EFI SHELL rồi tắt nguồn, gắn lại SSD 128GB rồi vào lại BIOS để chọn Windows Boot Manager.',
      'Nhấn F4 (Save & Exit) để lưu và khởi động lại vào Windows.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 208,
    umViPage: 135,
    smInstPage: 268,
    smSwPage: 208,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.6 trang 208–211',
    tags: ['efi shell', 'bios', 'windows boot', 'ssd', 'mio-5350']
  }),
  makeVkCode({
    code: 'SW-LIQUIBASE',
    enTitle: 'User Software Startup Issue — Liquibase LockException (Software SM 12.7)',
    viTitle: 'Phần mềm VIDAS® KUBE™ không khởi động được do khóa CSDL (Liquibase LockException)',
    errorGroup: 'software',
    subsystem: 'Kube Server / Database',
    severity: 'critical',
    symptoms: 'Khởi động phần mềm người dùng VIDAS® KUBE™ bị treo hoặc không vào được giao diện chính.',
    causes: '1. Tắt máy đột ngột trong lúc phần mềm đang nâng cấp/khởi tạo cơ sở dữ liệu khiến bảng khóa Liquibase (change log lock) chưa được giải phóng.',
    steps: [
      'Mở tệp nhật ký tại đường dẫn: D:\\bioMerieux\\data\\kube\\logs\\kube-server.log.',
      'Tìm kiếm chuỗi lỗi: "liquibase.exception.LockException: Could not acquire change log lock".',
      'Nếu phát hiện đúng chuỗi lỗi LockException này -> liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux để thực hiện quy trình mở khóa cơ sở dữ liệu an toàn.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 211,
    umViPage: 135,
    smInstPage: 268,
    smSwPage: 211,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.7 trang 211',
    tags: ['liquibase', 'lockexception', 'kube-server.log', 'startup']
  }),
  makeVkCode({
    code: 'SW-NET',
    enTitle: 'VIDAS KUBE Instrument Network Configuration Lost (Software SM 12.8)',
    viTitle: 'Mất cấu hình mạng của thiết bị VIDAS® KUBE™ trên Gateway',
    errorGroup: 'software',
    subsystem: 'Gateway / Network Config',
    severity: 'critical',
    symptoms: 'Phần mềm không tìm thấy hoặc không giao tiếp được với các mô-đun VIDAS® KUBE™ do cấu hình card mạng nội bộ trên Gateway bị mất/thay đổi.',
    causes: '1. Cài đặt IP tĩnh nội bộ giữa Gateway và mạng thiết bị KUBE bị reset về mặc định hoặc bị thay đổi ngoài ý muốn.',
    steps: [
      'Kiểm tra trạng thái kết nối mạng vật lý giữa các mô-đun và Gateway.',
      'Thực hiện khôi phục lại cấu hình mạng mặc định trên Gateway theo đúng thông số hướng dẫn chi tiết ở Section 12.8 (Computer & Software Service Manual, trang 211–212).',
      'Khởi động lại phần mềm và kiểm tra kết nối mô-đun trong Supervision.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 211,
    umViPage: 114,
    smInstPage: 269,
    smSwPage: 211,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.8 trang 211–212',
    tags: ['network configuration', 'gateway', 'ip', 'lost']
  }),
  makeVkCode({
    code: 'SW-VAULT',
    enTitle: 'How to Determine if Vault is Sealed (Software SM 12.9)',
    viTitle: 'Kiểm tra tình trạng khóa bảo mật Vault bị niêm phong (Vault is Sealed)',
    errorGroup: 'software',
    subsystem: 'Security / Vault Service',
    severity: 'warning',
    symptoms: 'Dịch vụ phần mềm VIDAS® KUBE™ không thể truy cập thông tin xác thực nội bộ hoặc không khởi chạy bình thường do dịch vụ Vault đang bị khóa (sealed).',
    causes: '1. Dịch vụ HashiCorp Vault nội bộ bị niêm phong (sealed) sau sự cố tắt nguồn đột ngột hoặc lỗi khởi động dịch vụ bảo mật.',
    steps: [
      'Trên máy tính/Gateway VIDAS® KUBE™, mở trình duyệt web và truy cập địa chỉ: http://localhost:15050/.',
      'Quan sát nội dung hiển thị: nếu trang báo "Vault is sealed" thì xác nhận Vault đang bị khóa.',
      'Liên hệ kỹ sư dịch vụ bioMérieux để thực hiện quy trình mở khóa (unseal) hoặc khôi phục dịch vụ bảo mật theo hướng dẫn FSE.'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 212,
    umViPage: 135,
    smInstPage: 268,
    smSwPage: 212,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.9 trang 212',
    tags: ['vault', 'sealed', '15050', 'security']
  }),
  makeVkCode({
    code: 'SW-RESTORE',
    enTitle: 'Data Restore Troubleshooting — kube_db / bciconnect_db / codemapper_db / audittrail_db (Software SM 13.4.3)',
    viTitle: 'Xử lý lỗi trong quá trình khôi phục cơ sở dữ liệu (Data Restore Troubleshooting)',
    errorGroup: 'software',
    subsystem: 'Database Restore',
    severity: 'warning',
    symptoms: 'Khi chạy công cụ khôi phục dữ liệu cho các cơ sở dữ liệu (kube_db, bciconnect_db, codemapper_db, audittrail_db), hộp thoại xuất hiện thông báo lỗi trong tiến trình restore.',
    causes: '1. Xung đột quyền ACL hoặc thứ tự hoàn tất bước khôi phục cơ sở dữ liệu.',
    steps: [
      'Khi hộp thoại thông báo lỗi xuất hiện trong quá trình khôi phục -> nhấn OK để tiếp tục.',
      'Khi hộp thoại báo kết thúc tiến trình hiện lên -> nhấn OK.',
      'Khi hệ thống hỏi áp dụng ACL (ACL application) -> chọn NO.',
      'Khi hệ thống hỏi khởi động lại máy tính (Restart PC) -> chọn NO.',
      'Nhấn một phím bất kỳ theo hướng dẫn trên cửa sổ dòng lệnh để hoàn tất và kiểm tra lại dữ liệu theo Section 13.4.3 (trang 223–224).'
    ],
    manualId: 'lib-vk-sm-sw',
    manualPage: 223,
    umViPage: 135,
    smInstPage: 268,
    smSwPage: 223,
    manualRef: 'VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 13.4.3 trang 223–224',
    tags: ['restore', 'database', 'kube_db', 'bciconnect_db', 'acl']
  })
];
