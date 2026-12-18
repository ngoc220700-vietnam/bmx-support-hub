// Bảng Mã lỗi Chẩn đoán & Xử lý Sự cố CHÍNH HÃNG 100% dành riêng cho BIOFIRE® FILMARRAY® 2.0
// Trích xuất trực tiếp từ các tài liệu gốc bioMérieux (Resource Center & GCS Portal):
// 1. BIOFIRE® FILMARRAY® 2.0 Operator's Manual CE IVD — ITI0025-11 (BFR0000-2517-11, Jul 2026, Bản VI 96tr & EN 88tr — Chương 7 & 8)
// 2. 055852 Rev 06.A (2026-02-25) — BIOFIRE Master Error Codes Procedure (Catalog Profiles CA8 2.0 Module, AA8 Core Software, B46 Reagent)
// 3. CSN 2023-238-1 (Failure Handling & Repair), FLM2-PRT-0251-05 (LIS Checklist), BFR0001-2529 (HL7), CSN 2024-739-2 (VILINK V5), FAQ 16253 (Control Failure)

const NOW = '2026-12-18T04:20:00Z';

function makeFa20Diagnostic({ code, enTitle, viTitle, subsystem, severity = 'critical', causes, extraStep = '', crmCode = '', enPage = 79, viPage = 86, tags = [] }) {
  const steps = [
    `Ghi lại chính xác mã lỗi chẩn đoán ${code}${crmCode ? ` (Mã CRM 055852: ${crmCode})` : ''}, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.`,
    'Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).',
    'Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.',
    ...(extraStep ? [extraStep] : []),
    'Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.'
  ];
  return {
    id: `fa20-diag-${String(code).replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}`,
    code: String(code),
    errorGroup: 'instrument',
    severity,
    subsystem,
    viTitle,
    enTitle: crmCode ? `${enTitle} [055852: ${crmCode}]` : enTitle,
    symptoms: `System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức ${code} (${enTitle}).`,
    causes,
    steps,
    manualId: 'lib-fa20-um-vi',
    manualPage: viPage,
    enManualPage: enPage,
    manualRef: `BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. ${viPage} / Bản EN tr. ${enPage}`,
    tags: ['filmarray 2.0', 'iti0025-11', 'diagnostic', String(code).toLowerCase(), ...(crmCode ? [crmCode.toLowerCase()] : []), ...tags]
  };
}

const RAW_FA20_OFFICIAL = [
  // =========================================================================
  // PHẦN 1A: TOÀN BỘ 21 MÃ LỖI CHẨN ĐOÁN GỐC (ITI0025-11 — EN tr. 79 / VI tr. 86)
  // =========================================================================
  makeFa20Diagnostic({
    code: '1011',
    enTitle: 'Lid not Closed',
    viTitle: 'Nắp thiết bị chưa được đóng kín (1011 — Lid not Closed)',
    subsystem: 'Lid Latch / Interlock',
    severity: 'warning',
    causes: 'Nắp khoang đặt túi chưa đóng khớp hoàn toàn, túi Pouch bị cấn mép nắp hoặc cảm biến vị trí nắp không nhận diện.',
    extraStep: 'Mở nắp kiểm tra túi Pouch đã nằm khớp hoàn toàn trong khoang chưa, sau đó ấn chắc nắp xuống cho đến khi chốt khóa vào khớp.',
    tags: ['lid', 'cover', 'interlock']
  }),
  makeFa20Diagnostic({
    code: '1012',
    enTitle: 'Pouch Not Present',
    viTitle: 'Không phát hiện túi hóa chất trong máy (1012 — Pouch Not Present)',
    subsystem: 'Pouch Sensor',
    crmCode: 'C572',
    causes: 'Túi hóa chất chưa được đẩy vào hết hành trình hoặc cảm biến phát hiện túi (Pouch Sensor — C572) không nhận diện sự hiện diện của túi.',
    extraStep: 'Đẩy nắp máy lùi hết ra phía sau, kiểm tra lắp lại túi đúng khớp rồi khởi động lại thiết bị và máy tính.',
    tags: ['pouch', 'sensor', 'c572']
  }),
  makeFa20Diagnostic({
    code: '1013',
    enTitle: 'Failed To Store Run Data',
    viTitle: 'Lưu dữ liệu chu trình chạy thất bại (1013 — Failed To Store Run Data)',
    subsystem: 'Instrument Memory / Storage',
    causes: 'Bộ nhớ nội bộ thiết bị FilmArray 2.0 hoặc đường truyền ghi dữ liệu gặp lỗi khi lưu kết quả chu trình.',
    tags: ['store', 'run data', 'memory']
  }),
  makeFa20Diagnostic({
    code: '1014',
    enTitle: 'Failed to Find Run Data',
    viTitle: 'Không tìm thấy dữ liệu chu trình chạy (1014 — Failed to Find Run Data)',
    subsystem: 'Instrument Memory / Storage',
    causes: 'Chu trình chạy bị gián đoạn trước khi hoàn tất lưu hoặc phần mềm không truy xuất được gói dữ liệu từ bộ nhớ thiết bị.',
    tags: ['find', 'run data', 'missing']
  }),
  makeFa20Diagnostic({
    code: '1015',
    enTitle: 'Failed to Read Run Data',
    viTitle: 'Đọc dữ liệu chu trình chạy thất bại (1015 — Failed to Read Run Data)',
    subsystem: 'Instrument Memory / Storage',
    causes: 'Gói dữ liệu đọc từ thiết bị FilmArray 2.0 về máy tính bị lỗi truyền thông USB hoặc hỏng bộ nhớ.',
    tags: ['read', 'run data']
  }),
  makeFa20Diagnostic({
    code: '1016',
    enTitle: 'Failed to Erase Run Data',
    viTitle: 'Xóa dữ liệu chu trình cũ trên thiết bị thất bại (1016 — Failed to Erase Run Data)',
    subsystem: 'Instrument Memory / Storage',
    causes: 'Thiết bị không xóa được bộ nhớ đệm của lượt chạy trước để chuẩn bị cho lượt chạy mới.',
    tags: ['erase', 'run data']
  }),
  makeFa20Diagnostic({
    code: '1034',
    enTitle: 'ImageInterface command failure',
    viTitle: 'Lỗi lệnh giao tiếp hình ảnh quang học (1034 — ImageInterface command failure)',
    subsystem: 'Optics / Camera Interface',
    causes: 'Lỗi truyền lệnh giữa bộ điều khiển và giao diện thu nhận hình ảnh Camera huỳnh quang.',
    tags: ['imageinterface', 'camera', 'optics']
  }),
  makeFa20Diagnostic({
    code: '2003',
    enTitle: 'Thermoboard is not present in the instrument',
    viTitle: 'Không phát hiện bo mạch nhiệt trong máy (2003 — Thermoboard Not Present)',
    subsystem: 'Thermocycler Board',
    causes: 'Bo mạch điều khiển nhiệt (Thermoboard) bị mất nguồn, lỏng kết nối nội bộ hoặc hỏng phần cứng.',
    extraStep: 'Nếu sau khi Power Cycle vẫn báo 2003 -> thiết bị cần cấp máy Loaner và gửi về Repair Center (CSN 2023-238-1).',
    tags: ['thermoboard', 'thermal', 'hardware']
  }),
  makeFa20Diagnostic({
    code: '2004',
    enTitle: 'Valve board is not present in the instrument',
    viTitle: 'Không phát hiện bo mạch van khí nén trong máy (2004 — Valve Board Not Present)',
    subsystem: 'Valve Board / Pneumatics',
    causes: 'Bo mạch điều khiển van khí nén (Valve Board) không phản hồi hoặc lỗi phần cứng nội bộ.',
    extraStep: 'Nếu sau khi Power Cycle vẫn báo 2004 -> cấp máy Loaner và gửi về Repair Center (CSN 2023-238-1).',
    tags: ['valve board', 'pneumatic', 'hardware']
  }),
  makeFa20Diagnostic({
    code: '3001 / 3002 / 3003',
    enTitle: 'Valve Board Response Timeout (3001) / Malformed Response (3002) / Command Error Response (3003)',
    viTitle: 'Lỗi giao tiếp / phản hồi bo mạch van khí nén (3001, 3002, 3003 — Valve Board)',
    subsystem: 'Valve Board / Pneumatics',
    causes: 'Bo mạch van (Valve Board) quá thời gian phản hồi (3001), trả phản hồi sai định dạng (3002) hoặc báo lỗi thực thi lệnh (3003).',
    extraStep: 'Kiểm tra cáp nguồn & USB ổn định, khởi động lại nguồn máy. Nếu lặp lại -> xuất Data Bundle và gửi Repair Center (Manifold/Valve service).',
    tags: ['3001', '3002', '3003', 'valve board', 'timeout']
  }),
  makeFa20Diagnostic({
    code: '3004 / 3005 / 3006',
    enTitle: 'Thermocycler Board Response Timeout (3004) / Malformed Response (3005) / Command Error Response (3006)',
    viTitle: 'Lỗi giao tiếp / phản hồi bo mạch chu trình nhiệt PCR (3004, 3005, 3006 — Thermocycler)',
    subsystem: 'Thermocycler Board',
    causes: 'Bo mạch chu trình nhiệt PCR (Thermocycler Board) quá thời gian phản hồi (3004), phản hồi sai định dạng (3005) hoặc báo lỗi lệnh (3006).',
    extraStep: 'Kiểm tra khe tản nhiệt phía sau máy thông thoáng, nhiệt độ phòng 15–30°C; tắt bật lại nguồn máy. Nếu lặp lại -> gửi Repair Center.',
    tags: ['3004', '3005', '3006', 'thermocycler', 'pcr', 'thermal']
  }),
  makeFa20Diagnostic({
    code: '4001',
    enTitle: 'Pressurization failed',
    viTitle: 'Tạo áp suất khí nén thất bại (4001 — Pressurization failed)',
    subsystem: 'Pneumatics / Bladders',
    causes: 'Hệ thống khí nén/bơm/màng Bladder không đạt áp suất chuẩn hoặc túi Pouch rò rỉ/nắp đóng chưa kín.',
    extraStep: 'Kiểm tra túi Pouch có bị rò rỉ hay không và đóng chắc nắp máy. Nếu 4001 lặp lại trên túi mới -> gửi Repair Center kiểm tra Manifold Test.',
    tags: ['4001', 'pressurization', 'pressure', 'bladder', 'manifold']
  }),
  makeFa20Diagnostic({
    code: '6001 / 6002',
    enTitle: 'Seal Seq Failed (6001) / Seal Bar Command Error Response (6002)',
    viTitle: 'Lỗi chuỗi hàn kín / thanh hàn túi Pouch (6001, 6002 — Seal Seq / Seal Bar)',
    subsystem: 'Seal Bar / Pouch Sealing',
    crmCode: 'CA06',
    causes: 'Thanh hàn kín (Seal Bar) không hoàn tất chuỗi hàn các kênh vi lỏng của túi Pouch (6001) hoặc báo lỗi lệnh điều khiển thanh hàn (6002).',
    extraStep: 'Kiểm tra túi lấy ra có bị cong/kẹt không. Nếu 6001/6002 tái diễn -> ngưng dùng máy và gửi Repair Center.',
    tags: ['6001', '6002', 'seal seq', 'seal bar', 'ca06']
  }),
  makeFa20Diagnostic({
    code: '7001 / 7002',
    enTitle: 'Camera Initialization Error (7001) / Failed To Find Mask (7002)',
    viTitle: 'Lỗi khởi tạo Camera (7001) hoặc Không tìm thấy mặt nạ giếng PCR (7002)',
    subsystem: 'Optics / Fluorescence Camera',
    causes: 'Camera huỳnh quang không khởi tạo được (7001) hoặc hệ thống quang học không nhận diện được lưới mặt nạ giếng phản ứng (Mask — 7002) do túi đặt lệch, cửa sổ quang bẩn hoặc lỗi camera.',
    extraStep: 'Kiểm tra khoang quang học sạch sẽ và túi nạp đúng vị trí. Nếu 7001/7002 lặp lại -> gửi Repair Center để căn chỉnh quang học (Optic Test Adjustment).',
    tags: ['7001', '7002', 'camera', 'mask', 'optics']
  }),
  makeFa20Diagnostic({
    code: '7003',
    enTitle: 'Failed Excitation Check',
    viTitle: 'Kiểm tra nguồn sáng kích thích huỳnh quang thất bại (7003 — Failed Excitation Check)',
    subsystem: 'Optics / LED Excitation',
    crmCode: 'CA31',
    causes: 'Đèn LED kích thích huỳnh quang yếu/hỏng, bẩn cửa sổ quang học hoặc lỗi hệ thống quang học trong bước kiểm tra trước PCR.',
    extraStep: 'Tắt bật lại nguồn máy; nếu 7003 (CA31) tái diễn -> xuất Data Bundle và gửi Repair Center hiệu chuẩn/thay cụm quang học.',
    tags: ['7003', 'excitation', 'led', 'optics', 'ca31']
  }),

  // =========================================================================
  // PHẦN 1B: MÃ LỖI KÝ TỰ GỐC CỦA MODULE 2.0 THEO 055852 REV 06.A (CA8 — 2026-02)
  // =========================================================================
  {
    id: 'fa20-055852-t032-t034',
    code: 'T032 / T034',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Thermal Control (CA8)',
    viTitle: 'Lỗi quá thời gian nhiệt độ (T032 — F823) & Điện trở cảm biến nhiệt quá thấp (T034 — F824)',
    enTitle: 'Temperature Timeout Error (T032 / F823) & Temp Sense Resistance Too Low (T034 / F824)',
    symptoms: 'Chuỗi mã lỗi đầy đủ trong System Log chứa mã chữ-số "T032" (quá thời gian gia nhiệt/làm mát — CRM F823) hoặc "T034" (điện trở cảm biến nhiệt quá thấp — CRM F824).',
    causes: '1. Quá nhiệt do khe gió bị bụi, đặt sát tường hoặc nhiệt độ phòng vượt ngưỡng 15–30°C.\n2. Hỏng cảm biến nhiệt độ (thermistor) hoặc cụm gia nhiệt trên bo Thermocycler.',
    steps: [
      'Ghi lại chuỗi mã lỗi đầy đủ (T032 hoặc T034), mã CRM tương ứng (F823 hoặc F824) và số Serial thiết bị FilmArray 2.0.',
      'Kiểm tra nhiệt độ phòng (15–30°C) và vệ sinh thông thoáng khe tản nhiệt; tắt nguồn chờ 15 phút rồi bật lại.',
      'Nếu T032 hoặc T034 tái diễn (đặc biệt T034 lỗi phần cứng cảm biến nhiệt) -> xuất Data Bundle, cấp máy Loaner và gửi Repair Center kiểm tra nhiệt độ (CSN 2023-238-1).'
    ],
    manualId: 'lib-gcs-fa-err-055852',
    manualPage: 1,
    manualRef: '055852 Rev 06.A (2026-02, Catalog Profile CA8 — ERRCA801) & CSN 2023-238-1',
    tags: ['t032', 't034', 'f823', 'f824', 'temperature', 'thermistor', '055852', 'ca8']
  },
  {
    id: 'fa20-055852-v019-v041',
    code: 'V019 / V030 / V039 / V041',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Pneumatics / Pressure (CA8)',
    viTitle: 'Nhóm mã lỗi áp suất khí nén (V019, V030, V039, V041 — CRM CA01)',
    enTitle: 'Pressure Errors: V019, V030, V039, V041 [055852: CA01]',
    symptoms: 'Chuỗi mã lỗi đầy đủ chứa một trong các mã áp suất "V019", "V030", "V039" hoặc "V041" (Catalog Profile CA8 — mã CRM CA01).',
    causes: 'Rò rỉ hệ thống khí nén/van/màng Bladder bên trong thiết bị FilmArray 2.0, lỗi cảm biến áp suất hoặc túi Pouch thủng gây tụt áp.',
    steps: [
      'Kiểm tra túi Pouch vừa lấy ra xem có vết rò dịch hay rách màng không (nếu có phải khử nhiễm ngay theo ITI0025-11 Chương 7).',
      'Khởi động lại thiết bị và chạy thử bằng 1 túi Pouch mới. Ghi lại chính xác mã V019 / V030 / V039 / V041.',
      'Nếu lỗi lặp lại -> mở Case CRM theo Profile CA8 mã CA01, đính kèm Data Bundle, cấp máy Loaner và gửi máy về Repair Center thực hiện Manifold Test.'
    ],
    manualId: 'lib-gcs-fa-err-055852',
    manualPage: 1,
    manualRef: '055852 Rev 06.A (2026-02, CA8 — CA01) & CSN 2023-238-1 (Tr. 3–4)',
    tags: ['v019', 'v030', 'v039', 'v041', 'ca01', 'pressure', 'manifold', '055852']
  },
  {
    id: 'fa20-055852-v033-v043',
    code: 'V033 / V042 / V043',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Seal Bar (CA8)',
    viTitle: 'Nhóm mã lỗi thanh hàn túi Pouch (V033, V042, V043 — CRM CA06)',
    enTitle: 'Seal Bar Errors: V033, V042, V043 [055852: CA06]',
    symptoms: 'Chuỗi mã lỗi đầy đủ chứa "V033", "V042" hoặc "V043" liên quan cụm thanh hàn túi (Seal Bar — CRM CA06).',
    causes: 'Thanh hàn túi Pouch không đạt nhiệt độ/hành trình hàn, túi đặt lệch trong khoang hoặc hỏng cụm Seal Bar.',
    steps: [
      'Kiểm tra túi Pouch không bị kẹt/lệch và tắt bật lại nguồn thiết bị FilmArray 2.0.',
      'Nếu lỗi V033 / V042 / V043 lặp lại -> xuất Data Bundle, lập Case CRM mã CA06 (Profile CA8) và gửi máy về Repair Center.'
    ],
    manualId: 'lib-gcs-fa-err-055852',
    manualPage: 1,
    manualRef: '055852 Rev 06.A (2026-02, CA8 — CA06)',
    tags: ['v033', 'v042', 'v043', 'ca06', 'seal bar', '055852']
  },
  {
    id: 'fa20-055852-v040',
    code: 'V040',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Bead Beater Motor (CA8)',
    viTitle: 'Kẹt động cơ rung phá vỡ tế bào (V040 — Bead Motor Stall / CRM CA04)',
    enTitle: 'V040 Bead Motor Stall [055852: CA04]',
    symptoms: 'Chuỗi mã lỗi đầy đủ chứa "V040" hoặc thông báo kẹt động cơ Bead Motor (động cơ lắc bi phá vỡ màng tế bào vi sinh vật ở bước ly giải mẫu).',
    causes: 'Động cơ Bead Beater bị kẹt cơ khí, lỏng ốc/cụm truyền động (F825) hoặc hỏng motor/mạch điều khiển motor.',
    steps: [
      'Lắng nghe xem máy có tiếng kêu cơ khí bất thường hay không; tắt nguồn máy, lấy túi ra và kiểm tra khoang đặt túi có dị vật không.',
      'Khởi động lại nguồn và thử chạy lại. Nếu V040 tái diễn -> không tự tháo máy tại hiện trường, xuất Data Bundle, mở Case CRM mã CA04 (Profile CA8) và gửi Repair Center.'
    ],
    manualId: 'lib-gcs-fa-err-055852',
    manualPage: 1,
    manualRef: '055852 Rev 06.A (2026-02, CA8 — CA04)',
    tags: ['v040', 'ca04', 'bead motor', 'stall', 'lysis', '055852']
  },
  {
    id: 'fa20-055852-m012-m022-m035',
    code: 'M012 / M022 / M035',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Valve Controller / Lid Lock / Fan (CA8)',
    viTitle: 'Lỗi bộ điều khiển van (M012), Khóa nắp (M022) & Quạt tản nhiệt (M035)',
    enTitle: 'M012 Valve Controller (CA25) / M022 Lid Lock (CA43) / M035 Fan Error (C508)',
    symptoms: 'System Log báo một trong các mã phần cứng chữ M: "M012" (lỗi bộ điều khiển van — CA25), "M022" (lỗi cơ cấu khóa nắp — CA43) hoặc "M035" (lỗi quạt tản nhiệt — C508).',
    causes: '• M012: lỗi mạch/bộ điều khiển van khí nén.\n• M022: cơ cấu chốt khóa nắp bị kẹt hoặc hỏng cảm biến/solenoid khóa nắp.\n• M035: quạt tản nhiệt bị kẹt bụi, ngừng quay hoặc hỏng cảm biến tốc độ quạt.',
    steps: [
      'Với M022 (Lid Lock): ấn chắc nắp xuống rồi thử mở/đóng lại; tắt nguồn máy nếu nắp bị khóa cứng sau khi chạy xong (ITI0025-11 EN tr. 78).',
      'Với M035 (Fan Error): kiểm tra khe thông gió phía sau máy không bị che chắn/bụi bẩn và nghe xem quạt có quay khi bật nguồn không.',
      'Với M012 hoặc khi M022/M035 tái diễn sau khi Power Cycle -> xuất Data Bundle, lập Case CRM đúng mã (CA25 / CA43 / C508) và chuyển máy về Repair Center.'
    ],
    manualId: 'lib-gcs-fa-err-055852',
    manualPage: 1,
    manualRef: '055852 Rev 06.A (2026-02, CA8 — CA25/CA43/C508) & ITI0025-11 (EN tr. 78)',
    tags: ['m012', 'm022', 'm035', 'ca25', 'ca43', 'c508', 'fan', 'lid lock', 'valve', '055852']
  },
  {
    id: 'fa20-055852-1005-lua',
    code: '1005-Lua',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Instrument Clock / Queue (CA8)',
    viTitle: 'Lỗi đồng bộ đồng hồ hệ thống / hàng đợi (1005-Lua Set Clock Failed — CRM CA32)',
    enTitle: 'Lua 1005 Execution Error: Set Clock Failed / Experiment Processing Queue System [055852: CA32]',
    symptoms: 'Chuỗi lỗi đầy đủ chứa "1005-Lua", "Set Clock Failed" hoặc "Experiment Processing Queue System" (CRM CA32).',
    causes: 'Lỗi đồng bộ thời gian giữa máy tính Windows và thiết bị FilmArray 2.0, sai cấu hình ngày giờ/vùng (C570) hoặc lỗi pin đồng hồ/firmware thiết bị.',
    steps: [
      'Kiểm tra ngày giờ, múi giờ và định dạng vùng (Date/Time & Regional Settings — C570) trên máy tính Windows của FilmArray 2.0.',
      'Tắt phần mềm BIOFIRE 2.0, tắt nguồn thiết bị FilmArray 2.0 và khởi động lại cả máy tính lẫn thiết bị.',
      'Nếu 1005-Lua vẫn lặp lại -> xuất Data Bundle + Windows Logs, mở Case CRM mã CA32 (Profile CA8) gửi L2 BIOFIRE Support.'
    ],
    manualId: 'lib-gcs-fa-err-055852',
    manualPage: 1,
    manualRef: '055852 Rev 06.A (2026-02, CA8 — CA32 & AA8 — C570)',
    tags: ['1005-lua', '1005', 'lua', 'set clock', 'ca32', 'c570', '055852']
  },

  // =========================================================================
  // PHẦN 1C: XỬ LÝ SỰ CỐ PHẦN CỨNG, ĐÈN LED & ĐẦU ĐỌC MÃ VẠCH (ITI0025-11 EN tr. 77–78 / VI tr. 83–85)
  // =========================================================================
  {
    id: 'fa20-hw-led',
    code: 'LED (Tắt / Đỏ / Tím)',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Power & Status LEDs',
    viTitle: 'Đèn trạng thái thiết bị không sáng, nhấp nháy Đỏ hoặc nhấp nháy Tím',
    enTitle: 'Instrument Status Lights Off (C004) / Blinking Red / Blinking Purple (ITI0025-11)',
    symptoms: '• Đèn không sáng (C004): máy không lên nguồn.\n• Đèn nhấp nháy Đỏ (Blinking Red): lỗi kết nối/phần cứng thiết bị.\n• Đèn nhấp nháy Tím (Blinking Purple): lỗi nghiêm trọng liên quan lượt chạy/túi.',
    causes: '1. Mất nguồn AC, lỏng dây nguồn/adapter hoặc hỏng ổ cắm.\n2. Lỏng cáp USB/nguồn hoặc lỗi khởi tạo phần cứng (C517) / sự cố trong lượt chạy.',
    steps: [
      'Nếu đèn KHÔNG SÁNG: kiểm tra công tắc nguồn đã bật, kiểm tra dây nguồn/adapter và thử cắm sang ổ điện khác.',
      'Nếu đèn NHẤP NHÁY ĐỎ: tắt nguồn thiết bị → kiểm tra và cắm lại chặt tất cả cáp nguồn/USB → bật nguồn thiết bị lại.',
      'Nếu đèn NHẤP NHÁY TÍM: lấy túi hóa chất ra và thải bỏ (KHÔNG dùng lại) → tắt nguồn thiết bị và bật lại.',
      'Nếu sự cố vẫn tiếp diễn sau các bước trên -> ghi lại S/N máy, xuất Data Bundle và liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-fa20-um-vi',
    manualPage: 83,
    enManualPage: 77,
    manualRef: 'BIOFIRE® FILMARRAY® 2.0 Operator\'s Manual ITI0025-11 — Bản VI tr. 83–84 / EN tr. 77',
    tags: ['led', 'blinking red', 'blinking purple', 'power', 'c004', 'c517']
  },
  {
    id: 'fa20-hw-connect-pouch',
    code: 'HW-CONN / LID / JAM',
    errorGroup: 'instrument',
    severity: 'warning',
    subsystem: 'Connection / Lid / Pouch Bay',
    viTitle: 'Phần mềm không kết nối máy (C019), Kẹt túi / Nắp khóa cứng (CA05 / CA03 / F827)',
    enTitle: 'Software Will Not Connect (C019), Pouch Obstruction (CA05), Lid Locked / Stuck',
    symptoms: 'Phần mềm không kết nối thiết bị (C019), không nhận diện túi khi nạp/lấy (C572), không nhận trạng thái đóng/mở nắp, khó nạp/lấy túi (CA05), túi không giữ cố định (CA03), lỗi Plunger (F827) hoặc nắp vẫn khóa sau khi chạy xong.',
    causes: '1. Cáp kết nối USB/nguồn lỏng hoặc phần mềm/Windows cần khởi động lại.\n2. Nắp thiết bị chưa đẩy hết ra phía sau khi nạp/lấy túi, hoặc cơ cấu giữ túi (ball plunger — CA03) / chốt nắp bị kẹt.',
    steps: [
      'Không kết nối thiết bị (C019): xác nhận máy đã bật → tắt máy và rút toàn bộ cáp → cắm lại chặt tất cả cáp và bật máy → tắt và khởi động lại máy tính.',
      'Khó nạp hoặc khó lấy túi sau khi chạy: đẩy nắp thiết bị lùi HẾT ra phía sau; nếu vẫn khó lấy túi sau chạy -> tắt nguồn máy rồi nhẹ nhàng rút túi ra.',
      'Nắp vẫn mở khóa khi đang chạy: ấn chắc nắp xuống. Nắp vẫn khóa cứng sau khi chạy xong: ấn chắc nắp xuống rồi thử mở lại; nếu vẫn khóa -> tắt nguồn máy rồi thử mở nắp lại.',
      'Nếu túi không nằm cố định sau khi lắp (lỗi Pouch Holder CA03 / Plunger F827) hoặc lỗi tái diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-fa20-um-vi',
    manualPage: 84,
    enManualPage: 78,
    manualRef: 'BIOFIRE® FILMARRAY® 2.0 Operator\'s Manual ITI0025-11 — Bản VI tr. 84–85 / EN tr. 78',
    tags: ['c019', 'ca05', 'ca03', 'f827', 'pouch stuck', 'lid locked', 'connect']
  },
  {
    id: 'fa20-hw-barcode',
    code: 'BARCODE (C293)',
    errorGroup: 'instrument',
    severity: 'info',
    subsystem: 'Barcode Reader (Appendix B)',
    viTitle: 'Đầu đọc mã vạch không quét được & Hiệu chuẩn 9 mã vạch (C293 — Phụ lục B)',
    enTitle: 'Barcode Reader Will Not Scan & Appendix B Calibration [055852: C293]',
    symptoms: 'Đầu đọc mã vạch cầm tay USB đi kèm hệ thống BIOFIRE 2.0 không quét được mã vạch túi Pouch hoặc không điền vào phần mềm.',
    causes: '1. Chưa đặt con trỏ chuột vào ô Lot Number / trường quét mã vạch.\n2. Kính đầu đọc bị bẩn, cáp USB lỏng hoặc đầu đọc bị mất cấu hình giải mã.',
    steps: [
      'Đặt con trỏ chuột trực tiếp vào ô Lot Number trong hộp Pouch rồi thử quét lại; vệ sinh sạch mặt kính đầu đọc bằng khăn lau ống kính (lens cloth & lens cleaner).',
      'Kiểm tra đầu đọc mã vạch đã cắm chắc vào cổng USB của máy tính và phát âm thanh khởi động (start-up sound).',
      'Thực hiện Hiệu chuẩn đầu đọc (Appendix B — ITI0025-11 EN tr. 87): quét lần lượt theo ĐÚNG THỨ TỰ 9 mã vạch cấu hình từ (a) đến (i) — nếu bỏ sót 1 mã phải quét lại từ mã (a) để reset.',
      'Trong lúc chờ thay đầu đọc mới (nếu hỏng phần cứng — CRM C293), có thể nhập tay (Manual Input) Pouch Serial Number và Lot Number để không gián đoạn xét nghiệm.'
    ],
    manualId: 'lib-fa20-um-en',
    manualPage: 87,
    enManualPage: 87,
    manualRef: 'BIOFIRE® FILMARRAY® 2.0 Operator\'s Manual ITI0025-11 — EN tr. 78 & Appendix B tr. 87',
    tags: ['barcode', 'scanner', 'c293', 'calibration', 'appendix b']
  },
  {
    id: 'fa20-repair-pc-swap',
    code: 'REPAIR / PC-SWAP',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Offsite Repair / PC Replacement (CSN 2023-238-1)',
    viTitle: 'Quy trình gửi Repair Center, Máy Loaner & Quy định BẮT BUỘC giữ lại PC/Ổ cứng hỏng',
    enTitle: 'Offsite Repair Workflow, Loaner Pool & Patient Data Protection (CSN 2023-238-1)',
    symptoms: 'Thiết bị FilmArray 2.0 hỏng phần cứng cần đổi máy sửa chữa tập trung, hoặc máy tính Windows 10 gặp lỗi BSOD (F828) / mất nguồn (D253) / hỏng phần cứng (C169).',
    causes: 'Hầu hết sự cố phần cứng trên thiết bị FilmArray 2.0 không sửa chữa trực tiếp tại hiện trường (no field service), và máy tính 2.0 chứa dữ liệu bệnh nhân nhạy cảm.',
    steps: [
      'Gửi sửa thiết bị FilmArray 2.0 (CSN 2023-238-1, tr. 2–4): khu vực East Asia + PAC gửi về Salt Lake City Repair Center (riêng Úc/HK/Hàn/Macau/NZ/Singapore gửi Firenze Ý; Nhật gửi Tokyo). L2 Support: GCS-MOL-BIOFIRE@biomerieux.com.',
      'Cung cấp máy thay thế Loaner cho bệnh viện (khuyến nghị kho dự phòng địa phương = 20% Installed Base; nên chạy thử 1 túi Pouch đạt chuẩn trước khi giao cho khách hàng).',
      'QUY ĐỊNH BẮT BUỘC KHI HỎNG MÁY TÍNH (F828 BSOD / D253 / C169): TUYỆT ĐỐI KHÔNG gửi trả máy tính hoặc ổ cứng cũ ra khỏi bệnh viện để bảo vệ dữ liệu bệnh nhân — để lại PC hỏng tại khách hàng và cấp PC thay thế mới (P/N Win10 PC: 423682; Kit 2.0 mới: 424285; Kit trước 2022: FLM2-ASY-0003).',
      'Lưu ý bảo hành & đặt linh kiện: ASPAC đặt Spare Parts từ BioFire Diagnostics; trong bảo hành hãng chịu chi phí sửa & cước chiều về (cước chiều đi do LCS chịu); hết bảo hành áp dụng đơn giá sửa chữa trọn gói cố định.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 3,
    manualRef: 'CSN 2023-238-1 (Tr. 2–4), 055852 (ERRCA802) & CSN 2024-739-2 (Tr. 6–7)',
    tags: ['repair', 'loaner', 'f828', 'bsod', 'd253', 'c169', '423682', '424285', 'flm2-asy-0003']
  },

  // =========================================================================
  // PHẦN 2: SỰ CỐ TÚI POUCH, CHỨNG NỘI, RÒ RỈ & KHỬ NHIỄM (ITI0025-11 Chương 7 & 8 + FAQ 16253 + 055852 B46)
  // =========================================================================
  {
    id: 'fa20-pouch-vacuum',
    code: 'B230 / B231',
    errorGroup: 'operator',
    severity: 'critical',
    subsystem: 'Pouch Vacuum & Hydration (B46)',
    viTitle: 'Túi mất chân không trong bao (B231) / Không tự hút Hydration hoặc Mẫu (B230)',
    enTitle: 'Loss of Vacuum in Bag (B231) & Failure to Hydrate (B230) — ITI0025-11 p.83',
    symptoms: 'Bao bì nhôm (Mylar bag) không ôm sát chặt hộp túi hoặc không nghe tiếng "xì/woosh" khi xé (B231); hoặc khi cắm lọ vào Pouch Loading Station, túi không tự hút Hydration Solution / Sample Mix (B230).',
    causes: '1. Mất chân không trong bao bì túi (Loss of vacuum in pouch packaging/pouch).\n2. Đóng gói/vận chuyển làm nứt hoặc thủng túi; hoặc thể tích Hydration/Sample Buffer bị bay hơi/rò rỉ (C894 / B366).',
    steps: [
      'Nếu chỉ thấy bao bì ngoài không ôm sát (B231): theo ITI0025-11 (EN tr. 83), có thể thử nạp dung dịch Hydration — nếu túi tự hút Hydration bình thường thì tiếp tục chạy; nếu KHÔNG hút thì thải bỏ ngay và dùng túi mới.',
      'Nếu túi KHÔNG tự hút Hydration Solution hoặc Sample Mix khi cắm vào Pouch Loading Station (B230): THẢI BỎ túi ngay (không cố dùng) và làm lại bằng túi mới.',
      'Nếu lọ Hydration Vial (C894) hoặc ống Sample Buffer (B366) bị thiếu thể tích/rò rỉ/bay hơi -> loại bỏ và lấy bộ mới.',
      'Ghi lại mã Lot túi & Pouch Serial Number để báo khiếu nại / yêu cầu bù túi (Pouch Credit) theo Profile B46 (mã B230 / B231).'
    ],
    manualId: 'lib-fa20-um-en',
    manualPage: 83,
    enManualPage: 83,
    manualRef: 'BIOFIRE® FILMARRAY® 2.0 Operator\'s Manual ITI0025-11 (EN tr. 83) & 055852 (B46)',
    tags: ['b230', 'b231', 'c894', 'b366', 'vacuum', 'hydrate', 'pouch']
  },
  {
    id: 'fa20-pouch-control-fail',
    code: 'B362 / B363 / F826',
    errorGroup: 'operator',
    severity: 'warning',
    subsystem: 'Internal Controls (FAQ 16253)',
    viTitle: 'Thất bại Chứng nội (Control Failure B363 / Shifted Tm B362 / Nghi lỗi máy F826)',
    enTitle: 'Failed Controls: RNA Process Control & PCR2 Control (ITI0025-11 & FAQ 16253)',
    symptoms: 'Lượt chạy hoàn tất nhưng báo cáo Invalid do 1 hoặc cả 2 chứng nội (RNA Process Control và/hoặc PCR2 Control) thất bại (Failed); hoặc dịch chuyển đỉnh nhiệt nóng chảy (Shifted Tm — B362).',
    causes: '1. Chưa nạp hoặc túi không hút đủ Hydration Solution / Sample Mix (ITI0025-11 EN tr. 83).\n2. Bệnh phẩm chứa chất ức chế PCR, mất chân không đơn lẻ, thiếu viên hóa chất trong giếng túi (Missing Chemistry Pellet — B364).\n3. Nếu xảy ra lặp lại trên nhiều túi/nhiều mẫu liên tiếp trên cùng 1 máy -> nghi lỗi nhiệt/quang học thiết bị (F826).',
    steps: [
      'Không trả kết quả bệnh nhân từ lượt chạy Invalid. Kiểm tra lại quy trình pha mẫu & nạp Hydration đúng thứ tự (Xanh trước, Đỏ sau) và chạy lại bệnh phẩm bằng một túi Pouch mới.',
      'Phân biệt lỗi đơn lẻ hay hệ thống theo FAQ 16253: kiểm tra đã xảy ra bao nhiêu ca thất bại, trong bao lâu, trên cùng 1 Lot túi hay nhiều Lot, trên cùng 1 máy hay nhiều máy.',
      'LƯU Ý FAQ 16253 (tr. 5): Khách hàng KHÔNG tự diễn giải đường cong nóng chảy (Melt Curve) — chỉ đại lý/kỹ sư bioMérieux dùng kết hợp phân tích nội bộ.',
      'Nếu chứng nội tiếp tục thất bại trên túi mới -> xuất Data Bundle (`.faz` / Create Data Bundle) và gửi L2 đánh giá (CRM B362 / B363 nếu do túi, hoặc F826 nếu nghi do máy).'
    ],
    manualId: 'lib-gcs-fa-ctrl-faq',
    manualPage: 1,
    manualRef: 'BIOFIRE® Control Failure FAQ 16253 (Tr. 1–5), ITI0025-11 (EN tr. 83) & 055852',
    tags: ['b362', 'b363', 'b364', 'f826', 'control failure', 'shifted tm', 'invalid', 'faq 16253']
  },
  {
    id: 'fa20-pouch-leak-decon',
    code: 'E45 (DECON)',
    errorGroup: 'operator',
    severity: 'critical',
    subsystem: 'Pouch Leakage & Decontamination (Ch. 7)',
    viTitle: 'Rò rỉ / vỡ túi Pouch & Quy trình khử nhiễm chuẩn 3x Bleach 10% + 2x Nước cất + DNAZap',
    enTitle: 'Pouch Leakage (E45) & Instrument / Loading Station Decontamination (ITI0025-11 Ch. 7)',
    symptoms: 'Túi hóa chất bị rò rỉ dịch hoặc thủng/vỡ (đặc biệt sau khi chạy PCR chứa lượng lớn Amplicon dễ gây dương tính giả hàng loạt các mẫu sau — E45).',
    causes: 'Túi bị rách màng nhựa, va chạm hoặc rò rỉ tại khoang ép / Trạm nạp túi (Pouch Loading Station).',
    steps: [
      'Mặc PPE sạch mới (áo choàng, găng tay), phong tỏa tạm khu vực máy; bỏ ngay túi rò rỉ vào thùng rác thải sinh học (thay găng tay & áo choàng nếu nghi dính bẩn).',
      'Khử nhiễm khoang nạp túi & mặt ngoài máy (ITI0025-11 EN tr. 74–75): thấm khăn giấy với dung dịch Bleach 10% mới pha (1 phần Bleach : 9 phần nước) lau khoang trong, mặt dưới nắp & vỏ ngoài — lặp lại ĐỦ 3 LẦN (mỗi lần thay khăn & găng tay mới). Sau đó lau sạch lại bằng nước cất ĐỦ 2 LẦN.',
      'Khử nhiễm Pouch Loading Station (EN tr. 74): ngâm ngập hoàn toàn trong Bleach 10% suốt 15 phút, sau đó xả ngâm ngập lại 2 lần bằng nước cất (vệ sinh thường quy giữa mỗi lượt chạy: 1 lần Bleach 10% + 2 lần nước).',
      'Khử nhiễm mặt bàn: xịt Bleach 10% chờ tối thiểu 3 phút (lặp 3 lần) → lau nước cất → xịt DNAZap™ (hoặc tương đương) → tráng nước cất lau khô. CHẠY KIỂM TRA CHỨC NĂNG: chạy 1 túi Pouch với mẫu là nước cất/vô trùng (Negative Sample) — phải ra toàn bộ Âm tính mới được dùng lại máy!'
    ],
    manualId: 'lib-fa20-um-en',
    manualPage: 74,
    enManualPage: 74,
    manualRef: 'BIOFIRE® FILMARRAY® 2.0 Operator\'s Manual ITI0025-11 — Chapter 7 (EN tr. 73–75 / VI tr. 80–82)',
    tags: ['e45', 'leak', 'bleach', 'dnazap', 'decontamination', 'negative control', 'amplicon']
  },
  {
    id: 'fa20-pouch-fp-fn',
    code: 'C502 / C503 / F890 / F891',
    errorGroup: 'operator',
    severity: 'warning',
    subsystem: 'False Positive / False Negative (B46 / CA8)',
    viTitle: 'Nghi ngờ Dương tính giả (C503 / F890) hoặc Âm tính giả (C502 / F891)',
    enTitle: 'Suspected False Positive / False Negative (Reagent B46 vs Instrument CA8)',
    symptoms: 'Kết quả xét nghiệm bệnh nhân (C502/C503) hoặc mẫu xác nhận/QC (B233/B361) không tương đồng với lâm sàng / phương pháp đối chiếu, hoặc nghi ngờ do lỗi máy (F890/F891).',
    causes: '1. Nhiễm chéo Amplicon trên bàn nạp mẫu / Pouch Loading Station gây dương tính giả.\n2. Mẫu bệnh phẩm kém chất lượng, nồng độ dưới LoD, hoặc lỗi hiệu năng máy/hóa chất.',
    steps: [
      'Không trả kết quả bất thường khi chưa xác minh; kiểm tra kỹ quy trình tách biệt khu vực lấy mẫu – pha túi – chạy máy và kiểm tra khả năng rò rỉ túi ở các lượt chạy trước.',
      'Chạy lại mẫu gốc (nếu còn đủ) hoặc mẫu lấy lại trên túi Pouch mới; chạy thêm mẫu chứng âm nước vô trùng nếu nghi nhiễm chéo.',
      'Xuất Data Bundle (Browse Runs → Create Data Bundle) và gửi FAS bioMérieux phân tích chuyên sâu.',
      'Phân loại mã CRM theo 055852: lỗi hóa chất/mẫu dùng B46 (C502/C503 cho bệnh nhân, B233/B361 cho QC); nếu xác định do máy 2.0 dùng CA8 (F890/F891).'
    ],
    manualId: 'lib-gcs-fa-err-055852',
    manualPage: 1,
    manualRef: '055852 Rev 06.A (2026-02, B46 & CA8) & ITI0025-11 Chapter 7',
    tags: ['c502', 'c503', 'b233', 'b361', 'f890', 'f891', 'false positive', 'false negative']
  },

  // =========================================================================
  // PHẦN 3: PHẦN MỀM, MÃ LỖI CORE SW (AA8), CSDL 8.000 LƯỢT, LIS & VILINK V5
  // =========================================================================
  {
    id: 'fa20-sw-1007-8030-camera',
    code: '1007 / 8030 / 8200 / FC_StartCamera',
    errorGroup: 'software',
    severity: 'critical',
    subsystem: 'Core Software (055852 AA8)',
    viTitle: 'Lỗi Core Software: 1007 Another Protocol (D249), Matlab 8030/8200 (D88), FC_StartCamera (D248)',
    enTitle: '1007 Another Protocol Is Running (D249), Matlab 8030/8200 (D88), FC_StartCamera (D248)',
    symptoms: 'Phần mềm báo mã "1007" (Another Protocol Is Running — D249), "8030"/"8200"/"Matlab"/"Could not create meta-analysis" (D88), hoặc "FC_StartCamera" (D248).',
    causes: '1. Xung đột tiến trình phần mềm lõi BIOFIRE khi mở/chạy giao thức song song (1007).\n2. Lỗi thư viện phân tích Matlab khi tạo phân tích tổng hợp (8030/8200) hoặc lỗi driver khởi động Camera trên Windows (FC_StartCamera).',
    steps: [
      'Ghi lại nguyên văn toàn bộ thông báo lỗi trên màn hình và trong System Log.',
      'Đóng hoàn toàn phần mềm BIOFIRE 2.0 (Exit), tắt nguồn thiết bị FilmArray 2.0 và khởi động lại máy tính Windows.',
      'Kiểm tra RAM/Virtual Memory (C099) và đảm bảo không chạy phần mềm ngoài không được duyệt trên máy tính BIOFIRE (ITI0025-11 Chương 9).',
      'Nếu lỗi lặp lại -> tạo Data Bundle & xuất Windows Logs, mở Case CRM theo Profile AA8 đúng mã (D249 / D88 / D248) gửi hỗ trợ kỹ thuật.'
    ],
    manualId: 'lib-gcs-fa-err-055852',
    manualPage: 1,
    manualRef: '055852 Rev 06.A (2026-02, Catalog Profile AA8 — ERRAA801)',
    tags: ['1007', '8030', '8200', 'matlab', 'fc_startcamera', 'd249', 'd88', 'd248', 'aa8']
  },
  {
    id: 'fa20-sw-db-restart',
    code: 'DB-8000 / RESTART',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'Database Archive & Weekly Restart',
    viTitle: 'Cảnh báo đầy CSDL (giới hạn 8.000 lượt chạy) & Cảnh báo khởi động lại máy tính hàng tuần',
    enTitle: 'Database Nearing Capacity (8,000 runs — G003) & System Restart Warning (ITI0025-11)',
    symptoms: 'Phần mềm hiển thị: "The FilmArray database is nearing capacity. Please use the Archive Selected Runs option..." hoặc "The FilmArray computer has not been restarted for <n> days. Please restart the computer soon."',
    causes: '1. Cơ sở dữ liệu FILMARRAY 2.0 lưu trữ ổn định tối đa 8.000 lượt chạy (ITI0025-11 EN tr. 80) — chưa chạy Archive hàng tháng.\n2. Máy tính vận hành liên tục nhiều ngày chưa được tắt/khởi động lại định kỳ hàng tuần (EN tr. 77).',
    steps: [
      'Khuyến nghị bảo trì phần mềm hàng tuần (ITI0025-11 EN tr. 77): đóng phần mềm bằng Exit → Shutdown và khởi động lại máy tính 1 lần/tuần (khi không có lượt chạy đang thực hiện).',
      'Khuyến nghị lưu trữ hàng tháng (Monthly Archive): vào tab Browse Runs → chọn các lượt chạy cũ → chuột phải chọn "Archive Selected Runs" (chạy ở chế độ nền, không làm gián đoạn việc chạy mẫu mới) và lưu file `.faz` sang vị trí lưu trữ an toàn.',
      'Nếu gặp lỗi khi Archive (CRM G003), lỗi thiếu RAM (C099) hoặc lỗi ánh xạ ổ đĩa mạng (C460) -> kiểm tra dung lượng ổ cứng & quyền truy cập mạng.'
    ],
    manualId: 'lib-fa20-um-en',
    manualPage: 80,
    enManualPage: 80,
    manualRef: 'BIOFIRE® FILMARRAY® 2.0 Operator\'s Manual ITI0025-11 (EN tr. 77, 80–81 / VI tr. 87–89)',
    tags: ['8000', 'database', 'archive', 'g003', 'c099', 'c460', 'restart', 'weekly']
  },
  {
    id: 'fa20-sw-messages',
    code: 'SW-MSG (D250 / CA33)',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'Software Error Messages (ITI0025-11)',
    viTitle: 'Các thông báo lỗi phần mềm chuẩn trên màn hình BIOFIRE 2.0 (Serial đã dùng / Chưa cài Module / Error State)',
    enTitle: 'Standard Software Error Messages: Used Pouch Serial, Missing Pouch Module, Instrument Error State',
    symptoms: '• "Pouch serial number has already been used."\n• "The module for the scanned pouch is not installed." (D250)\n• "Too many instruments with Lids Open and Pouches Inserted."\n• "The FilmArray instrument is in an error state / encountered an error during the run."',
    causes: 'Quét nhầm túi đã chạy trước đó, chưa cài đúng Pouch Module cho Panel mới (D250), mở quá nhiều nắp máy cùng lúc, hoặc thiết bị vào trạng thái lỗi cần Power Cycle.',
    steps: [
      'Pouch serial đã sử dụng: kiểm tra lại đúng túi mới, thải bỏ mọi túi đã chạy trước đó.',
      'Chưa cài Pouch Module (D250): kiểm tra đúng phiên bản phần mềm & cài bổ sung Pouch Module tương ứng (Pouch Management — ITI0025-11 Chương 6).',
      'Quá nhiều máy mở nắp & nạp túi: lấy túi ra hoặc đóng nắp các máy được liệt kê trong ô Next Step của cửa sổ Instrument Configuration.',
      'Instrument Error State / Error during run: nếu đèn Xanh dương nhấp nháy báo lượt chạy đã dừng -> mở nắp lấy & thải bỏ túi (màn hình sẽ tự xóa trắng sẵn sàng cho lượt mới); nếu báo Error State -> tắt nguồn máy chờ 10 giây rồi bật lại và kiểm tra System Log.'
    ],
    manualId: 'lib-fa20-um-en',
    manualPage: 80,
    enManualPage: 80,
    manualRef: 'BIOFIRE® FILMARRAY® 2.0 Operator\'s Manual ITI0025-11 (EN tr. 80–81 / VI tr. 86–88) & 055852',
    tags: ['d250', 'ca33', 'pouch module', 'error state', 'serial used', 'invalid']
  },
  {
    id: 'fa20-sw-lis-hl7-xml',
    code: 'LIS / HL7 / XML (D251)',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'FilmArray Link & LIS (FLM2-PRT-0251)',
    viTitle: 'Thiết lập & xử lý lỗi kết nối LIS: HL7 (MLLP) & XML (SMB/FTP/SFTP/HTTP) — CRM D251',
    enTitle: 'FA Link LIS Error (D251), 5-Step LIS Checklist (FLM2-PRT-0251-05) & HL7 Guide (BFR0001-2529)',
    symptoms: 'Kết quả từ FilmArray 2.0 không tự động đổ sang LIS / MAESTRIA hoặc lỗi cài đặt FilmArray Link (D254).',
    causes: '1. Chưa hoàn tất cấu hình BIOFIRE FILMARRAY Link Software / Electronic Report Modules hoặc sai mã ánh xạ Result Codes.\n2. Tường lửa chặn cổng MLLP (HL7 1 chiều / 2 chiều) hoặc mất quyền ghi thư mục chia sẻ SMB/FTP/SFTP/HTTP(S) (XML).',
    steps: [
      'Đối chiếu đủ 5 bước chuẩn trong FLM2-PRT-0251-05: (1) Discovery chọn HL7 hay XML → (2) Security / MDS2 & mở cổng Firewall → (3) Cài BIOFIRE Link Software & LIS Driver + map Result Codes → (4) Validation gửi nhận mẫu thử theo chuẩn CLIA/ISO → (5) Go Live.',
      'Với HL7 qua MLLP: kiểm tra IP/Port MLLP, chế độ 1 chiều/2 chiều và cấu trúc MSH/PID/OBR/OBX theo BFR0001-2529 Rev 5.',
      'Với XML (SMB / FTP / SFTP / HTTP / HTTPS): kiểm tra quyền truy cập thư mục mạng chia sẻ và thông tin đăng nhập/chứng chỉ.',
      'Ghi nhận sự cố lên CRM theo Profile AA8 — mã D251 (FA Link LIS) hoặc D254 (lỗi cài đặt Link).'
    ],
    manualId: 'lib-gcs-fa-lis-chk',
    manualPage: 1,
    manualRef: 'FLM2-PRT-0251-05 (Tr. 1–3), BFR0001-2529 Rev 5 & 055852 (AA8 — D251/D254)',
    tags: ['d251', 'd254', 'lis', 'hl7', 'mllp', 'xml', 'smb', 'sftp', 'flm2-prt-0251', 'bfr0001-2529']
  },
  {
    id: 'fa20-sw-vilink-bundle',
    code: 'VILINK V5 / BUNDLE',
    errorGroup: 'software',
    severity: 'info',
    subsystem: 'VILINK® V5 & Data Bundle (CSN 2024-739-2)',
    viTitle: 'Cấu hình VILINK® V5 (Poppy Release) & Xuất Data Bundle gửi L2 Support',
    enTitle: 'VILINK® V5 Configuration (CSN 2024-739-2) & Create Data Bundle (ITI0025-11 p.82–83)',
    symptoms: 'Cần kết nối FilmArray 2.0 lên VILINK® V5 (hỗ trợ từ xa, giám sát dữ liệu XML hằng ngày, cập nhật phần mềm từ xa) hoặc cần xuất Data Bundle gửi phân tích sự cố.',
    causes: 'Yêu cầu đúng phiên bản FA 2.0 IVD SW ≥ v2.2.3.0 (FSS 2023 trở lên cho Remote SW Update), khớp Part Number với SAP-CRM và thực hiện bước cài thủ công SIP của Poppy Release.',
    steps: [
      'Điều kiện VILINK® V5 (CSN 2024-739-2, tr. 2–7): FA 2.0 IVD SW ≥ v2.2.3.0 trên Windows 10 64-bit, License 421070 / Connection ref 2303801, khách hàng ký GMRC & mở Firewall tới VILINK EU server + GAS.',
      'Khai báo khớp chính xác Part Number trên VILINK Agent: Kit 2.0 trước 2022 = `FLM2-ASY-0003` (S/N KIT-MXL...); Kit 2.0 mới 2022 = `424285`; PC nâng cấp Win 10 riêng = `423682` (S/N MXL...).',
      'Poppy Release (Action #7, tr. 3 & 5): tải bộ cài VILINK V5 Agent từ GCS Portal ("VILINK installer") và thực hiện bước cấu hình thủ công FILMARRAY (SIP) sau khi cài Agent.',
      'Xuất Data Bundle (ITI0025-11 EN tr. 82–83): bấm 1 chạm "Send Data Bundle To Support" trên giao diện (nếu có VILINK), HOẶC vào Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" lưu file zip gửi GCS-MOL-BIOFIRE@biomerieux.com.'
    ],
    manualId: 'lib-gcs-fa-vilink',
    manualPage: 2,
    manualRef: 'CSN 2024-739-2 (Tr. 2–7) & ITI0025-11 (EN tr. 82–83)',
    tags: ['vilink', 'v5', 'poppy', '421070', '2303801', 'data bundle', 'create data bundle', 'sip']
  }
];

export const FILMARRAY_20_ERROR_CODES = RAW_FA20_OFFICIAL.map((c) => ({
  ...c,
  productId: 'filmarray',
  modelId: 'fa-20',
  title: `${c.viTitle} (${c.enTitle})`,
  images: [],
  updatedAt: NOW
}));
