// Bộ 22 Mã lỗi & Quy trình Chẩn đoán, Sửa chữa, LIS & VILINK chính thức dành riêng cho BIOFIRE® FILMARRAY® 2.0
// Nguồn chính hãng trong thư viện:
// - CSN 2023-238-1 (Rev. 1, 23-MAR-2025): BIOFIRE® & FILMARRAY® — Instrument Failure Handling Process & Troubleshooting (lib-gcs-fa-ts-238)
// - FLM2-PRT-0251-05: BIOFIRE® FILMARRAY® 2.0 / TORCH LIS Interface Checklist (lib-gcs-fa-lis-chk)
// - BFR0001-2529 (Rev. 5): BIOFIRE® FILMARRAY® HL7 Interface Driver Development Guide (lib-gcs-fa-hl7)
// - CSN 2024-739-2 (Rev. 2, 12-JUN-2026): VILINK® V5 Configuration (Poppy Release) for BIOFIRE® Systems (lib-gcs-fa-vilink)

const NOW = '2026-12-18T03:20:00Z';

const RAW_FA20_CODES = [
  // =========================================================================
  // NHÓM 1: PHẦN CỨNG, CHẨN ĐOÁN, SỬA CHỮA OFFSITE & MÁY TÍNH (10 MỤC)
  // =========================================================================
  {
    id: 'fa20-code-comm',
    code: 'FA20-COMM',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'USB / PC Communication',
    viTitle: 'Mất kết nối giữa máy tính điều khiển và thiết bị FilmArray 2.0',
    enTitle: 'Instrument Disconnected / USB Communication Lost (FilmArray 2.0)',
    symptoms: 'Phần mềm BIOFIRE FILMARRAY 2.0 không hiển thị thiết bị (Offline / Not Connected) hoặc đột ngột mất kết nối trong quá trình khởi tạo/chạy mẫu.',
    causes: '1. Cáp USB nối giữa thiết bị FilmArray 2.0 và máy tính bị lỏng, cắm nhầm cổng hoặc hư hỏng.\n2. Nguồn cấp cho thiết bị bị tắt/gián đoạn hoặc cổng USB của Windows vào chế độ tiết kiệm điện (USB Selective Suspend).\n3. Dịch vụ phần mềm điều khiển trên máy tính bị treo hoặc hỏng bộ điều khiển USB trên thiết bị.',
    steps: [
      'Kiểm tra nguồn điện thiết bị FilmArray 2.0 (đèn nguồn sáng ổn định) và kiểm tra 2 đầu cáp USB nối từ sau máy FilmArray 2.0 vào máy tính.',
      'Thử rút cáp USB ra chờ 10 giây rồi cắm lại chắc chắn (tránh dùng hub USB không cấp nguồn ngoài nếu hệ thống chạy nhiều máy).',
      'Khởi động lại công tắc nguồn thiết bị FilmArray 2.0 (tắt -> chờ 15 giây -> bật lại) và khởi động lại phần mềm BIOFIRE 2.0 (hoặc khởi động lại Windows).',
      'Kiểm tra Windows Device Manager xem thiết bị có nhận đúng driver không; xuất Windows Logs & Data Bundle gửi hỗ trợ kỹ thuật (CSN 2023-238-1) nếu vẫn không kết nối.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 2,
    manualRef: 'CSN 2023-238-1 — BIOFIRE® & FILMARRAY® Failure Handling & Troubleshooting (Trang 2)',
    tags: ['usb', 'disconnected', 'communication', 'offline', '2.0', 'flm2']
  },
  {
    id: 'fa20-code-pwr',
    code: 'FA20-PWR',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Power Supply / LED',
    viTitle: 'Thiết bị FilmArray 2.0 không lên nguồn hoặc đèn trạng thái báo Đỏ / Vàng',
    enTitle: 'No Power / Instrument Status LED Red or Amber Fault',
    symptoms: 'Bật công tắc nguồn phía sau nhưng máy không khởi động, quạt không quay, hoặc đèn trạng thái trên mặt trước nhấp nháy Đỏ/Vàng liên tục báo lỗi tự kiểm tra (POST Failure).',
    causes: '1. Lỏng dây nguồn AC, hỏng bộ đổi nguồn (Power Supply Brick) hoặc ổ cắm/UPS mất điện.\n2. Lỗi phần cứng nội bộ (bo mạch nguồn, cảm biến nhiệt, motor khí nén) khi tự kiểm tra khởi động.',
    steps: [
      'Kiểm tra nguồn điện lưới/UPS, thử đổi sang ổ cắm khác và kiểm tra đèn xanh trên bộ nguồn Adapter (Power Brick) của FilmArray 2.0.',
      'Tắt công tắc nguồn, rút dây nguồn và cáp USB chờ 30 giây rồi cắm lại và bật nguồn kiểm tra lại quá trình khởi động.',
      'Ghi lại chính xác màu sắc/nhịp nháy đèn LED, số Serial của máy FilmArray 2.0 (tem mặt sau) và số lượt chạy kể từ lần bảo dưỡng gần nhất.',
      'Theo CSN 2023-238-1: hầu hết lỗi phần cứng nội bộ trên máy FilmArray 2.0 không sửa chữa trực tiếp tại hiện trường (no field service) — cần xuất Data Bundle, cấp máy dự phòng (Loaner) và gửi máy về Trung tâm sửa chữa (Repair Center).'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 3,
    manualRef: 'CSN 2023-238-1 — Instrument Failure Handling & Repair Center (Trang 2–3)',
    tags: ['power', 'led', 'red', 'amber', 'no power', 'adapter', '2.0']
  },
  {
    id: 'fa20-code-lid',
    code: 'FA20-LID',
    errorGroup: 'instrument',
    severity: 'warning',
    subsystem: 'Lid Latch / Pouch Bay',
    viTitle: 'Không đóng kín hoặc không mở được nắp khoang đặt túi (Lid Latch / Interlock)',
    enTitle: 'Lid Open Error / Lid Latch Stuck / Pouch Fitment Issue',
    symptoms: 'Phần mềm báo nắp máy chưa đóng (Lid Open) khi bấm Start, hoặc sau khi chạy xong nắp bị kẹt khó mở do túi hóa chất đặt lệch.',
    causes: '1. Túi Pouch chưa đặt khớp các chốt định vị (fitment pins) hoặc phần thanh nhựa cứng (fitment) bị cấn mép nắp.\n2. Cảm biến khóa nắp (Lid interlock switch) bị kẹt hoặc cơ cấu khóa chốt nắp bị mòn.',
    steps: [
      'Kiểm tra đảm bảo máy đã dừng hoàn toàn trước khi mở nắp (KHÔNG cạy mạnh khi máy đang chạy PCR hoặc còn áp suất khí nén).',
      'Mở nắp và kiểm tra xem túi Pouch đã đặt đúng chiều, khớp hoàn toàn vào rãnh định vị (không để ống hoặc bao nhựa kẹt dưới mép nắp).',
      'Đóng nắp dứt khoát cho đến khi nghe tiếng "tách" của khóa chốt; kiểm tra trạng thái nắp trên phần mềm BIOFIRE 2.0.',
      'Nếu nắp đã đóng khít nhưng phần mềm vẫn báo Lid Open lặp lại -> xuất Data Bundle và lập phiếu thay máy Loaner gửi Repair Center theo CSN 2023-238-1.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 2,
    manualRef: 'CSN 2023-238-1 — BIOFIRE® & FILMARRAY® Troubleshooting (Trang 2–3)',
    tags: ['lid', 'latch', 'interlock', 'pouch', 'jam', '2.0']
  },
  {
    id: 'fa20-code-pneu',
    code: 'FA20-PNEU',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Pneumatics / Bladders',
    viTitle: 'Lỗi áp suất khí nén / Rò rỉ màng bơm Bladder hoặc hệ thống van (Manifold)',
    enTitle: 'Pneumatic / Bladder Pressure / Valve Manifold Failure',
    symptoms: 'Chu trình chạy bị dừng sớm kèm cảnh báo lỗi áp suất khí nén, lỗi bơm dịch (Bladder/Plunger) hoặc kết quả không di chuyển được dịch qua các buồng phản ứng của túi Pouch.',
    causes: '1. Rò rỉ hệ thống khí nén (Manifold / Seal / Bladder) bên trong khoang ép của thiết bị FilmArray 2.0.\n2. Túi Pouch bị thủng/rò rỉ hoặc đặt lệch làm cảm biến áp suất không đạt ngưỡng.',
    steps: [
      'Quan sát túi Pouch sau khi lấy ra xem có vết rách, rò rỉ dịch hoặc buồng phản ứng chưa được bơm dịch không (nếu rò rỉ dịch phải khử nhiễm ngay theo quy trình).',
      'Nếu chỉ lỗi đơn lẻ 1 lần với 1 túi -> chạy lại bằng túi Pouch mới (kiểm tra còn chân không tốt trước khi pha).',
      'Nếu lỗi áp suất khí nén lặp lại trên ≥ 2 túi mới khác nhau -> thiết bị bị rò Manifold/Bladder nội bộ, cần ngưng sử dụng máy này.',
      'Xuất Run File & Data Bundle gửi L2 (GCS-MOL-BIOFIRE@biomerieux.com) và chuyển thiết bị về Repair Center để chạy kiểm tra Manifold Test & thay cụm khí nén (CSN 2023-238-1, tr. 3–4).'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 4,
    manualRef: 'CSN 2023-238-1 — Repair Center Manifold Test & Troubleshooting (Trang 3–4)',
    tags: ['pneumatic', 'bladder', 'manifold', 'pressure', 'leak', '2.0']
  },
  {
    id: 'fa20-code-therm',
    code: 'FA20-THERM',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Thermal Cycling / Cooling',
    viTitle: 'Lỗi gia nhiệt / Chu trình nhiệt PCR hoặc quá nhiệt thiết bị',
    enTitle: 'Thermal Cycling Error / Heater Block / Over-Temperature Fault',
    symptoms: 'Chu trình PCR dừng báo lỗi nhiệt độ (Thermal Error / Over-Temp) hoặc thời gian gia nhiệt/làm mát vượt giới hạn.',
    causes: '1. Khe thông gió và quạt tản nhiệt phía sau/dưới máy bị bám bụi hoặc đặt sát tường/nguồn nhiệt làm tản nhiệt kém.\n2. Nhiệt độ phòng xét nghiệm vượt ngưỡng quy định (15°C – 30°C).\n3. Hỏng khối gia nhiệt (Peltier/Heater) hoặc cảm biến nhiệt độ bên trong thiết bị.',
    steps: [
      'Kiểm tra nhiệt độ môi trường phòng xét nghiệm (đảm bảo trong dải 15°C – 30°C) và chừa khoảng thoáng tối thiểu 10–15 cm quanh khe tản nhiệt của máy.',
      'Tắt máy, kiểm tra và vệ sinh sạch bụi ở khe hút/thổi gió phía sau máy (không xịt khí nén mạnh trực tiếp vào bên trong khoang quang học).',
      'Để máy nguội 10–15 phút, bật nguồn lại và thử chạy 1 lượt kiểm tra.',
      'Nếu lỗi nhiệt tái diễn -> thu thập Data Bundle + Run File và gửi máy về Repair Center để thực hiện hiệu chuẩn & xác minh nhiệt độ (Temperature Verification, CSN 2023-238-1 tr. 4).'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 4,
    manualRef: 'CSN 2023-238-1 — Temperature Verification & Repair Process (Trang 2–4)',
    tags: ['thermal', 'temperature', 'heater', 'fan', 'overheat', 'pcr', '2.0']
  },
  {
    id: 'fa20-code-optic',
    code: 'FA20-OPTIC',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Optics / Fluorescence Camera',
    viTitle: 'Lỗi hệ thống quang học / Camera huỳnh quang hoặc đường cong nóng chảy bất thường',
    enTitle: 'Optics / Fluorescence Camera / Melt Curve Acquisition Fault',
    symptoms: 'Lượt chạy báo lỗi thu nhận tín hiệu quang học (Optics Error / Camera Failure) hoặc hàng loạt giếng PCR mất tín hiệu huỳnh quang / chứng nội thất bại liên tiếp.',
    causes: '1. Cửa sổ quang học trong khoang máy bị bẩn do rò dịch hoặc bụi.\n2. Lỏng cáp truyền hình ảnh, suy giảm đèn LED kích thích huỳnh quang hoặc lệch hiệu chuẩn Camera bên trong thiết bị.',
    steps: [
      'Mở nắp kiểm tra trực quan bề mặt khoang đặt túi xem có vết bẩn, giọt dịch hay vật cản tại vùng cửa sổ quang học không.',
      'Thực hiện tắt nguồn máy và khởi động lại cả thiết bị FilmArray 2.0 lẫn máy tính điều khiển.',
      'Nếu lỗi quang học hoặc Failed Controls lặp lại trên nhiều túi mới -> ngưng dùng máy, xuất Run File (.farun) và Data Bundle.',
      'Lập hồ sơ gửi thiết bị về Repair Center để căn chỉnh và kiểm tra quang học (Optic Test Adjustment & Final QC Pouch, CSN 2023-238-1 tr. 4).'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 4,
    manualRef: 'CSN 2023-238-1 — Optics Adjustment & Final QC (Trang 3–4)',
    tags: ['optics', 'camera', 'fluorescence', 'melt curve', 'led', '2.0']
  },
  {
    id: 'fa20-code-1012-7003',
    code: '1012 – 7003',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Diagnostic Codes / System Log',
    viTitle: 'Mã lỗi chẩn đoán phần cứng / phần mềm hệ thống (Diagnostic Errors 1012 – 7003)',
    enTitle: 'FILMARRAY 2.0 Diagnostic & Instrument Error Codes (1012–7003)',
    symptoms: 'Phần mềm hoặc System Log ghi nhận các mã lỗi chẩn đoán (VD: 1012 Pouch Not Present, 1014 Failed to Find Run Data, nhóm 2xxx/3xxx/5xxx/7xxx lỗi cơ cấu/nhiệt/quang học/truyền thông).',
    causes: '1. Lỗi tức thời do gián đoạn truyền thông USB/phần mềm hoặc túi hóa chất nạp chưa đúng.\n2. Hỏng hóc phần cứng bên trong máy FilmArray 2.0 cần đánh giá bởi tuyến trên (L2 BIOFIRE Support).',
    steps: [
      'Ghi lại đầy đủ: Mã lỗi chính xác, Số Serial thiết bị FilmArray 2.0, Phiên bản phần mềm (FA 2.0 IVD SW), Số Lot túi Pouch và tổng số lượt chạy kể từ lần sửa gần nhất.',
      'Xuất ngay gói dữ liệu chẩn đoán (Run Files, Error & Data Bundles, Windows Logs) theo hướng dẫn BIOFIRE 2.0 Operator Manual (CSN 2023-238-1, tr. 2).',
      'Khởi động lại thiết bị FilmArray 2.0 và máy tính điều khiển; thử chạy lại với 1 túi Pouch mới (KHÔNG dùng lại túi đã lỗi).',
      'Nếu lỗi lặp lại -> gửi Data Bundle lên tuyến L2 (GCS-MOL-BIOFIRE@biomerieux.com hoặc CRM case) để xác định đổi máy Loaner / gửi Repair Center.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 2,
    manualRef: 'CSN 2023-238-1 — Troubleshoot a BIOFIRE® System (Trang 2)',
    tags: ['1012', '1014', '7003', 'diagnostic', 'data bundle', 'error code', '2.0']
  },
  {
    id: 'fa20-code-repair',
    code: 'FA20-REPAIR',
    errorGroup: 'instrument',
    severity: 'info',
    subsystem: 'Repair Offsite / Loaner',
    viTitle: 'Quy trình gửi sửa chữa Offsite (Repair Center) & cấp máy thay thế Loaner',
    enTitle: 'BIOFIRE® 2.0 Offsite Repair Workflow & Local Loaner Pool (CSN 2023-238-1)',
    symptoms: 'Thiết bị FilmArray 2.0 gặp lỗi phần cứng không thể khắc phục tại chỗ cần đổi máy cho bệnh viện và gửi đi sửa chữa tập trung.',
    causes: 'Thiết kế kín chuẩn IVD của BIOFIRE FilmArray 2.0 không cho phép tháo sửa phần cứng cốt lõi tại hiện trường (no field service for most instrument issues).',
    steps: [
      'Xác định trung tâm sửa chữa khu vực (East Asia + PAC: Salt Lake City Repair Center — 415 West Bearcat Drive, UT 84115-2519; riêng Úc/HK/Hàn/Macau/NZ/Singapore gửi Firenze Ý; Nhật gửi Tokyo; L2 Email: GCS-MOL-BIOFIRE@biomerieux.com).',
      'Cung cấp máy thay thế (Loaner) cho khách hàng từ kho dự phòng địa phương (khuyến nghị duy trì kho Loaner bằng 20% lượng máy lắp đặt — Installed Base).',
      'KHUYẾN CÁO QUAN TRỌNG: Nên chạy thử 1 túi Pouch kiểm tra đạt chuẩn trên máy Loaner trước khi giao đến phòng xét nghiệm khách hàng.',
      'Chỉ gửi phần thân máy FilmArray 2.0 lỗi về trung tâm sửa chữa (đã khử nhiễm sạch). Tại Repair Center, máy sẽ qua đủ 6 bước: Initial Test (Manifold & Temp) → Duplicate Problem & Repair → Final Test (Manifold/Temp/Optics) → Final QC Pouch → Decontamination → Đóng gói trả về.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 3,
    manualRef: 'CSN 2023-238-1 — Managing a BIOFIRE® System Repair (Trang 2–4)',
    tags: ['repair', 'loaner', 'salt lake city', 'firenze', 'inspire', 'offsite', '2.0']
  },
  {
    id: 'fa20-code-pc-swap',
    code: 'FA20-PC-SWAP',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Computer / Patient Data Protection',
    viTitle: 'Hỏng máy tính FilmArray 2.0 — Quy định BẮT BUỘC giữ lại máy tính/ổ cứng tại bệnh viện',
    enTitle: 'BIOFIRE® 2.0 Computer Replacement & Patient Data Protection Rule',
    symptoms: 'Máy tính điều khiển (Laptop / PC Windows 10) của hệ thống FilmArray 2.0 bị hỏng phần cứng, lỗi ổ cứng hoặc không khởi động được Windows.',
    causes: 'Lỗi phần cứng PC/ổ cứng sau thời gian dài vận hành liên tục.',
    steps: [
      'QUY ĐỊNH BẮT BUỘC (CSN 2023-238-1, tr. 3–4): Máy tính BIOFIRE 2.0 chứa dữ liệu bệnh nhân nhạy cảm — KHÔNG sửa chữa hiện trường (no field service) và TUYỆT ĐỐI KHÔNG gửi trả máy tính hoặc ổ cứng cũ ra khỏi bệnh viện.',
      'Để lại máy tính/ổ cứng hỏng tại đơn vị khách hàng theo quy định bảo vệ dữ liệu bệnh nhân; cấp máy tính thay thế mới (P/N máy tính Windows 10 nâng cấp: 423682; bộ Kit 2.0 mới: 424285; bộ Kit trước 2022: FLM2-ASY-0003).',
      'Nếu còn truy cập được dữ liệu, thực hiện sao lưu cơ sở dữ liệu (Database Backup), cấu hình LIS và cài đặt lại BIOFIRE FILMARRAY 2.0 IVD Software + các Panel Pouch Modules.',
      'Cập nhật lại cấu hình VILINK V5 (khớp đúng Part Number trên server VILINK) và kiểm tra lại kết nối LIS trước khi bàn giao.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 4,
    manualRef: 'CSN 2023-238-1 (Trang 3–4) & CSN 2024-739-2 (Trang 6–7)',
    tags: ['computer', 'hard drive', 'patient data', '423682', '424285', 'flm2-asy-0003', '2.0']
  },
  {
    id: 'fa20-code-warranty',
    code: 'FA20-WARRANTY',
    errorGroup: 'instrument',
    severity: 'info',
    subsystem: 'Warranty / Spare Parts',
    viTitle: 'Chính sách bảo hành, đặt linh kiện (Spare Parts) & kiểm tra sau bảo trì',
    enTitle: 'Warranty, Spare Parts Ordering & Post-Service Verification (CSN 2023-238-1)',
    symptoms: 'Cần xác định phạm vi bảo hành sửa chữa, đầu mối đặt linh kiện thay thế tại khu vực ASPAC và hồ sơ cần gửi lên tuyến L2.',
    causes: 'Phân luồng đặt hàng linh kiện và chi phí vận chuyển/sửa chữa giữa hãng và chi nhánh/nhà phân phối (LCS).',
    steps: [
      'Đặt linh kiện thay thế (Spare Parts): khu vực ASPAC / LATAM / NORAM đặt từ BioFire Diagnostics (EME & Africa đặt từ RDC); tra danh mục linh kiện trên GCS Portal.',
      'Trong thời hạn bảo hành sản xuất (Under Warranty): hãng chi trả chi phí sửa chữa và cước chiều về; lưu ý chi phí gửi chiều đi ban đầu tới Service Center thuộc trách nhiệm của LCS.',
      'Hết bảo hành (Out of Warranty): áp dụng đơn giá sửa chữa trọn gói cố định (unique repair price) tại Repair Center.',
      'Sau khi nhận lại máy sửa chữa / thay máy mới, chạy kiểm tra xác nhận tối thiểu 1 mẫu chứng hoặc QC Pouch đạt chuẩn trước khi đưa vào chạy bệnh nhân.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 4,
    manualRef: 'CSN 2023-238-1 — Field Services, Warranty & Pricing (Trang 3–4)',
    tags: ['warranty', 'spare parts', 'aspac', 'pricing', '2.0']
  },

  // =========================================================================
  // NHÓM 2: TÚI POUCH, CHỨNG NỘI, RÒ RỈ & VẬN HÀNH (6 MỤC)
  // =========================================================================
  {
    id: 'fa20-code-vac',
    code: 'FA20-VAC',
    errorGroup: 'operator',
    severity: 'critical',
    subsystem: 'Pouch Hydration / Vacuum',
    viTitle: 'Túi Pouch mất chân không / Không tự hút dung dịch Hydration hoặc dịch mẫu',
    enTitle: 'Pouch Vacuum Loss / Hydration Injection Failure (FilmArray 2.0)',
    symptoms: 'Khi cắm ống Hydration Injection Vial (cổng xanh) hoặc Sample Injection Vial (cổng đỏ) vào Pouch Loading Station, dung dịch không tự hút vào túi hoặc hút rất chậm/không hết.',
    causes: '1. Túi Pouch đã bị mất chân không (thủng bao bì, nứt thanh nhựa hoặc bảo quản không đạt).\n2. Người thao tác chưa ấn thẳng và đủ lực để kim xuyên qua màng cao su trên cổng xanh/đỏ.\n3. Cắm nhầm thứ tự (bắt buộc bơm Hydration cổng Xanh TRƯỚC, bơm Mẫu cổng Đỏ SAU).',
    steps: [
      'TUYỆT ĐỐI KHÔNG tái sử dụng hoặc cố ép bơm vào túi Pouch đã mất chân không. Kiểm tra bao bì túi mới trước khi mở: túi đạt chuẩn phải ôm chặt chân không quanh màng nhựa.',
      'Đặt túi Pouch ngay ngắn vào Pouch Loading Station đúng màu cổng (Xanh bên trái, Đỏ bên phải).',
      'Bơm Hydration Vial vào cổng Xanh trước: nhấn thẳng, dứt khoát cho đến khi nghe tiếng "bụp" nhẹ và thấy dung dịch tự hút hết vào túi.',
      'Pha mẫu đúng thể tích với Sample Buffer, đảo nhẹ 3 lần, gắn vào cổng Đỏ và nhấn dứt khoát. Ghi lại Lot# túi bị mất chân không để báo khiếu nại chất lượng (Complaint) nếu xảy ra nhiều túi cùng Lot.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 2,
    manualRef: 'BIOFIRE® FILMARRAY® 2.0 Quick Guides & CSN 2023-238-1',
    tags: ['pouch', 'vacuum', 'hydration', 'loading station', 'sample vial', '2.0']
  },
  {
    id: 'fa20-code-ctrl',
    code: 'FA20-CTRL',
    errorGroup: 'operator',
    severity: 'warning',
    subsystem: 'Internal Controls (RNA / PCR2)',
    viTitle: 'Thất bại Chứng nội (RNA Process Control / PCR2 Control Failed — Invalid)',
    enTitle: 'Internal Control Failure — Run Result Invalid',
    symptoms: 'Lượt chạy hoàn tất nhưng báo cáo hiển thị "Invalid" do 1 hoặc cả 2 chứng nội (RNA Process Control và/hoặc PCR2 Control) không đạt ("Failed").',
    causes: '1. Bệnh phẩm chứa chất ức chế PCR mạnh (máu đông cục, đờm quá đặc/nhầy, hóa chất bảo quản sai loại, tăm bông cán gỗ/canxi alginate).\n2. Túi hóa chất quá hạn, bảo quản sai nhiệt độ hoặc không đủ dung dịch Hydration/Sample.\n3. Lỗi nhiệt độ/khí nén/quang học của máy FilmArray 2.0 nếu xảy ra liên tiếp trên nhiều mẫu khác nhau.',
    steps: [
      'Không trả kết quả bệnh nhân từ lượt chạy Invalid. Kiểm tra loại mẫu, môi trường vận chuyển và hạn sử dụng / Lot túi Pouch.',
      'Chạy lại mẫu bệnh phẩm bằng một túi Pouch mới đúng theo IFU của Panel tương ứng (BCID2, RP2.1plus, GI, ME, Pneumonia, JI).',
      'Nếu mẫu quá đặc/nhầy (đờm, phân), đảm bảo lấy đúng lượng quy định trong IFU để tránh quá tải chất ức chế PCR.',
      'Nếu Failed Controls xảy ra liên tiếp trên ≥ 2 mẫu khác nhau trên cùng máy FilmArray 2.0 -> kiểm tra máy, xuất Data Bundle & gửi hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-fa-ifu-rp21',
    manualPage: 1,
    manualRef: 'IFU Các Panel BIOFIRE® (BCID2 / RP2.1plus / GI / ME / Pneumonia / JI)',
    tags: ['control', 'invalid', 'rna process control', 'pcr2', 'inhibition', '2.0']
  },
  {
    id: 'fa20-code-leak',
    code: 'FA20-LEAK',
    errorGroup: 'operator',
    severity: 'critical',
    subsystem: 'Biohazard / Decontamination',
    viTitle: 'Rò rỉ dịch từ túi Pouch & Quy trình khử nhiễm máy FilmArray 2.0',
    enTitle: 'Pouch Leak / Spillage & Decontamination Procedure',
    symptoms: 'Phát hiện ẩm ướt, giọt dịch hoặc vết nứt trên túi Pouch khi lấy ra khỏi máy FilmArray 2.0 (nguy cơ nhiễm chéo Amplicon cực cao gây dương tính giả các mẫu sau!).',
    causes: '1. Túi Pouch bị rách màng nhựa do va chạm hoặc lỗi ép.\n2. Rò rỉ dịch mẫu tại cổng nạp hoặc kẹt nắp máy làm rách túi.',
    steps: [
      'Đeo găng tay bảo hộ mới, cho ngay túi bị rò rỉ vào túi rác thải sinh học buộc kín và KHÔNG mở túi Pouch trong phòng xét nghiệm.',
      'Tắt nguồn thiết bị; dùng khăn không xơ thấm dung dịch thuốc tẩy Bleach 10% (natri hypoclorit ~0.5%) lau kỹ bề mặt khoang đặt túi, nắp máy và khu vực bàn thao tác (để tiếp xúc ít nhất 1–2 phút để phá hủy DNA/RNA amplicon).',
      'Lau lại bằng khăn thấm nước cất sạch để loại bỏ cặn muối Bleach tránh ăn mòn linh kiện kim loại/quang học, sau đó lau khô bằng cồn 70% và để khô hoàn toàn.',
      'Thay găng tay mới, chạy 1 lượt kiểm tra sạch (hoặc theo dõi mẫu âm tính/chứng ngoại) để đảm bảo không còn nhiễm chéo Amplicon. Nếu dịch chảy sâu vào trong máy -> ngưng sử dụng và liên hệ kỹ sư.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 4,
    manualRef: 'BIOFIRE® Decontamination Guidelines & CSN 2023-238-1',
    tags: ['leak', 'bleach', 'decontamination', 'amplicon', 'contamination', '2.0']
  },
  {
    id: 'fa20-code-barcode',
    code: 'FA20-BARCODE',
    errorGroup: 'operator',
    severity: 'info',
    subsystem: 'Barcode Scanner',
    viTitle: 'Đầu đọc mã vạch cầm tay không quét được mã túi Pouch hoặc Sample ID',
    enTitle: 'USB Barcode Scanner Not Reading Pouch / Sample Barcode',
    symptoms: 'Quét mã vạch trên nhãn túi Pouch hoặc ống bệnh phẩm nhưng phần mềm FilmArray 2.0 không tự điền thông tin.',
    causes: '1. Cáp USB đầu đọc mã vạch bị lỏng hoặc chưa trỏ chuột vào đúng ô nhập liệu.\n2. Tem mã vạch 2D DataMatrix trên túi bị mờ, nhăn, chói đèn hoặc khoảng cách quét chưa đúng.',
    steps: [
      'Kiểm tra đầu đọc mã vạch đã cắm chắc vào cổng USB của máy tính FilmArray 2.0 và phát tiếng bíp/tia sáng khi bấm nút quét.',
      'Đặt đầu đọc cách mã vạch khoảng 10–15 cm, nghiêng nhẹ góc để tránh lóa ánh sáng đèn phòng lên lớp nilon bóng của túi Pouch.',
      'Nếu vẫn không quét được, dùng tùy chọn nhập tay (Manual Entry) đúng mã Pouch Serial Number và Pouch Lot Number in trên nhãn túi.',
      'Thử quét mã vạch ra Notepad trên Windows để kiểm tra đầu đọc có gửi ký tự không (nếu không -> đổi cổng USB hoặc thay đầu đọc).'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 2,
    manualRef: 'BIOFIRE® FILMARRAY® 2.0 Operator Workflow',
    tags: ['barcode', 'scanner', 'datamatrix', 'manual entry', '2.0']
  },
  {
    id: 'fa20-code-equiv',
    code: 'FA20-EQUIV',
    errorGroup: 'operator',
    severity: 'warning',
    subsystem: 'Result Interpretation / QC',
    viTitle: 'Kết quả Equivocal (Không xác định) hoặc nghi ngờ dương tính giả nhiều tác nhân',
    enTitle: 'Equivocal Result / Suspected Amplicon Contamination',
    symptoms: 'Báo cáo hiển thị "Equivocal" cho một tác nhân (thường gặp trên một số đích đặc thù) hoặc đột ngột xuất hiện nhiều mẫu bệnh nhân liên tiếp dương tính giống hệt nhau với tác nhân hiếm.',
    causes: '1. Nồng độ tác nhân ở sát ngưỡng phát hiện (LoD) hoặc biến thể trình tự đích.\n2. Nhiễm chéo từ môi trường bàn nạp túi (Pouch Loading Station) hoặc găng tay bị dính dịch bệnh phẩm trước đó.',
    steps: [
      'Với kết quả "Equivocal": kiểm tra hướng dẫn xử lý riêng trong IFU của đúng Panel (thường yêu cầu chạy lại 1 lần bằng túi Pouch mới với cùng mẫu gốc; nếu vẫn Equivocal thì đối chiếu lâm sàng / phương pháp khác).',
      'Nếu nghi ngờ nhiễm chéo nhiều mẫu liên tiếp: khử nhiễm toàn bộ Pouch Loading Station, bàn nạp mẫu và máy bằng Bleach 10% → Nước sạch → Cồn 70%; luôn thay găng tay giữa mỗi lần pha mẫu.',
      'Chạy mẫu chứng âm (Negative Control / nước vô trùng không nuclease) để xác nhận môi trường nạp mẫu đã hoàn toàn sạch.',
      'Xuất Run File (.farun) của các ca nghi ngờ gửi FAS bioMérieux để phân tích đường cong nóng chảy (Melt Curve).'
    ],
    manualId: 'lib-fa-ifu-bcid2',
    manualPage: 1,
    manualRef: 'IFU Các Panel BIOFIRE® (Giải thích kết quả Equivocal & Kiểm soát nhiễm)',
    tags: ['equivocal', 'false positive', 'contamination', 'melt curve', 'qc', '2.0']
  },
  {
    id: 'fa20-code-abort',
    code: 'FA20-ABORT',
    errorGroup: 'operator',
    severity: 'warning',
    subsystem: 'Run Execution',
    viTitle: 'Lượt chạy bị hủy giữa chừng (Aborted / Instrument Error / Software Error)',
    enTitle: 'Incomplete / Aborted Run on FilmArray 2.0',
    symptoms: 'Lượt chạy chưa kết thúc đã dừng lại với trạng thái Aborted, Instrument Error hoặc Software Error và không có kết quả vi sinh.',
    causes: '1. Mất điện đột ngột, máy tính tự động Sleep/Update Windows giữa lúc đang chạy.\n2. Người dùng bấm nút Abort hoặc cáp USB bị ngắt kết nối đột ngột.\n3. Lỗi phần cứng phát sinh trong quá trình chạy.',
    steps: [
      'Kiểm tra nguyên nhân dừng trong màn hình Run Summary / System Log (mất điện, lỗi USB hay mã lỗi phần cứng cụ thể).',
      'Đảm bảo máy tính FilmArray 2.0 đã cắm UPS và TẮT chế độ Sleep / Hibernate / Windows Auto-Restart.',
      'Thải bỏ túi Pouch bị hủy (KHÔNG chạy lại túi cũ) và chuẩn bị túi mới để xét nghiệm lại bệnh phẩm.',
      'Nếu lỗi Aborted / Instrument Error lặp lại -> xuất Data Bundle & Windows Logs theo CSN 2023-238-1 để gửi hỗ trợ kỹ thuật.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 2,
    manualRef: 'CSN 2023-238-1 — Instrument Failure Handling (Trang 2)',
    tags: ['abort', 'incomplete', 'sleep', 'ups', 'software error', '2.0']
  },

  // =========================================================================
  // NHÓM 3: PHẦN MỀM, LIS (HL7/XML), VILINK V5 & DATA BUNDLE (6 MỤC)
  // =========================================================================
  {
    id: 'fa20-code-db',
    code: 'FA20-SW-DB',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'Software / Database',
    viTitle: 'Phần mềm FilmArray 2.0 khởi động chậm hoặc cảnh báo đầy Cơ sở dữ liệu',
    enTitle: 'FilmArray 2.0 Software Slow / Database Size Warning',
    symptoms: 'Phần mềm phản hồi chậm khi mở lịch sử lượt chạy, xuất báo cáo hoặc hiển thị cảnh báo kích thước cơ sở dữ liệu lớn.',
    causes: '1. Số lượng lượt chạy tích lũy quá nhiều chưa được lưu trữ định kỳ (Archive).\n2. Dung lượng ổ cứng trống trên máy tính Windows xuống thấp.',
    steps: [
      'Kiểm tra dung lượng trống ổ C: trên máy tính FilmArray 2.0 (đảm bảo còn tối thiểu vài GB trống).',
      'Thực hiện lưu trữ (Archive) các lượt chạy cũ ra ổ cứng/mạng lưu trữ bảo mật theo hướng dẫn trong BIOFIRE 2.0 Operator Manual.',
      'Khởi động lại máy tính định kỳ sau khi hoàn tất ca xét nghiệm (không khởi động lại khi đang chạy mẫu).',
      'Nếu phần mềm vẫn treo hoặc báo lỗi cơ sở dữ liệu -> xuất Data Bundle & Windows Logs liên hệ hỗ trợ IT/bioMérieux.'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 2,
    manualRef: 'CSN 2023-238-1 — Gather Useful Information (Trang 2)',
    tags: ['database', 'archive', 'slow', 'storage', 'software', '2.0']
  },
  {
    id: 'fa20-code-lis-chk',
    code: 'FA20-LIS-CHK',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'LIS Interface (FLM2-PRT-0251)',
    viTitle: 'Quy trình 5 bước thiết lập & kiểm tra sự cố kết nối LIS trên FilmArray 2.0',
    enTitle: 'BIOFIRE® FILMARRAY® 2.0 LIS Interface 5-Step Checklist (FLM2-PRT-0251-05)',
    symptoms: 'Cần triển khai mới kết nối LIS hoặc kết quả xét nghiệm trên FilmArray 2.0 không truyền tự động sang phần mềm LIS / Middleware bệnh viện.',
    causes: '1. Chưa cài đặt/cấu hình đúng BIOFIRE FILMARRAY Link Software hoặc Electronic Report Modules.\n2. Thiếu LIS Driver tương thích, tường lửa chặn cổng hoặc chưa map đúng mã xét nghiệm (Result Codes).',
    steps: [
      'Bước 1 (Discovery): Xác định chuẩn giao tiếp LIS sử dụng là HL7 (qua MLLP) hay XML (qua SMB/FTP/SFTP/HTTP/HTTPS), và có LIS Driver hay cần đi qua Middleware (VD: MAESTRIA).',
      'Bước 2 (Security & Network): Hoàn tất đánh giá an ninh mạng (MDS2 form nếu BV yêu cầu), mở cổng tường lửa đúng giao thức đã chọn và kiểm tra kết nối mạng LAN của máy FilmArray 2.0.',
      'Bước 3 (Software): Kiểm tra cài đặt BIOFIRE FILMARRAY Link Software, Electronic Report Modules và đối chiếu bảng mã kết quả (Result Codes) map vào LIS.',
      'Bước 4 & 5 (Validation & Go Live): Chạy thử gửi bản tin kiểm tra (1 chiều hoặc 2 chiều MLLP), xác nhận LIS nhận đúng toàn bộ tác nhân + chứng nội (CLIA/ISO validation) rồi mới bật Go Live chính thức.'
    ],
    manualId: 'lib-gcs-fa-lis-chk',
    manualPage: 1,
    manualRef: 'FLM2-PRT-0251-05 — BIOFIRE® FILMARRAY® 2.0/TORCH LIS Interface Checklist (Trang 1–3)',
    tags: ['lis', 'flm2-prt-0251', 'link software', 'hl7', 'xml', 'mds2', '2.0']
  },
  {
    id: 'fa20-code-hl7-mllp',
    code: 'FA20-HL7-MLLP',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'HL7 / MLLP Interface',
    viTitle: 'Lỗi truyền bản tin HL7 qua giao thức MLLP (1 chiều / 2 chiều) với LIS / MAESTRIA',
    enTitle: 'HL7 over MLLP Communication Failure / Mapping Error (BFR0001-2529)',
    symptoms: 'Kết quả hoàn tất trên FilmArray 2.0 không đổ về LIS hoặc LIS báo lỗi phân tích bản tin HL7 / sai tên tác nhân.',
    causes: '1. Sai địa chỉ IP, cổng TCP (Port) hoặc tường lửa chặn kết nối MLLP giữa BIOFIRE Link và LIS/MAESTRIA.\n2. Chế độ giao tiếp (Unidirectional vs Bidirectional) cấu hình lệch giữa 2 đầu.\n3. Sai mã ánh xạ (OBX Result Code / Panel Code) khi bệnh viện nâng cấp Panel mới (VD: RP2.1plus, BCID2).',
    steps: [
      'Kiểm tra trạng thái dịch vụ BIOFIRE FILMARRAY Link trên máy tính FilmArray 2.0 và kiểm tra ping/telnet tới IP & Port MLLP của LIS/Middleware.',
      'Xác nhận chế độ 1 chiều (chỉ gửi kết quả ORU) hay 2 chiều (nhận chỉ định ORM/Query + trả kết quả ORU) đã thống nhất với nhà cung cấp LIS.',
      'Đối chiếu cấu trúc bản tin HL7 (MSH/PID/OBR/OBX) và mã xét nghiệm theo tài liệu BFR0001-2529 Rev 5 (HL7 Interface Driver Development Guide).',
      'Kiểm tra nhật ký truyền bản tin (Link Logs) và gửi mẫu bản tin lỗi cho bộ phận IT LIS / FIT bioMérieux để hiệu chỉnh driver.'
    ],
    manualId: 'lib-gcs-fa-hl7',
    manualPage: 1,
    manualRef: 'BFR0001-2529 Rev 5 — HL7 Interface Driver Development Guide & FLM2-PRT-0251-05 (Tr. 2)',
    tags: ['hl7', 'mllp', 'bfr0001-2529', 'bidirectional', 'oru', 'obx', 'maestria', '2.0']
  },
  {
    id: 'fa20-code-xml',
    code: 'FA20-XML-SHARE',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'XML / SMB / SFTP Export',
    viTitle: 'Lỗi xuất file kết quả XML qua thư mục chia sẻ SMB / FTP / SFTP / HTTP(S)',
    enTitle: 'XML Interface Transfer Failure (SMB / FTP / SFTP / HTTP / HTTPS)',
    symptoms: 'Hệ thống FilmArray 2.0 dùng chuẩn xuất XML nhưng không ghi được file kết quả vào thư mục mạng hoặc máy chủ LIS không nhận được file.',
    causes: '1. Tài khoản Windows/SMB hoặc mật khẩu truy cập thư mục mạng bị hết hạn/đổi quyền ghi.\n2. Mất kết nối ổ đĩa mạng chia sẻ (Network Shared Folder) hoặc chứng chỉ/cổng FTP/SFTP/HTTPS bị chặn.',
    steps: [
      'Xác định giao thức XML đang cấu hình theo FLM2-PRT-0251-05 (tr. 2): Local Folder (SMB), Network Shared Folder (SMB), LIS Shared Folder (SMB), FTP, SFTP, HTTP hoặc HTTPS.',
      'Kiểm tra từ Windows Explorer trên máy FilmArray 2.0 xem còn truy cập & tạo file thử trong thư mục chia sẻ đích được không.',
      'Kiểm tra lại thông tin đăng nhập (Username/Password/Domain) hoặc chứng chỉ bảo mật SFTP/HTTPS với bộ phận IT bệnh viện.',
      'Sau khi khôi phục quyền ghi, thử gửi lại 1 kết quả mẫu (Re-send) và xác nhận LIS đọc thành công file XML.'
    ],
    manualId: 'lib-gcs-fa-lis-chk',
    manualPage: 2,
    manualRef: 'FLM2-PRT-0251-05 — Step 2: Security & XML Protocols (Trang 2)',
    tags: ['xml', 'smb', 'ftp', 'sftp', 'http', 'https', 'shared folder', '2.0']
  },
  {
    id: 'fa20-code-vilink',
    code: 'FA20-VILINK',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'VILINK® V5 Remote Support',
    viTitle: 'Cài đặt & xử lý lỗi kết nối VILINK® V5 cho FilmArray 2.0 (Poppy Release — CSN 2024-739-2)',
    enTitle: 'VILINK® V5 Configuration & Connection Troubleshooting (CSN 2024-739-2)',
    symptoms: 'Máy FilmArray 2.0 không hiển thị "Connected" trên VILINK® V5, không tải được file dữ liệu hệ thống XML hằng ngày hoặc lỗi đồng bộ tài sản với SAP-CRM.',
    causes: '1. Phiên bản phần mềm FilmArray 2.0 thấp hơn mức yêu cầu (cần FA 2.0 IVD SW ≥ v2.2.3.0 trên Windows 10 64-bit).\n2. Chưa thực hiện bước cấu hình thủ công mới của bản VILINK Poppy Release (Action #7, CSN 2024-739-2).\n3. Sai Part Number khai báo trên VILINK Agent so với SAP-CRM hoặc Firewall bệnh viện chưa mở IP cho VILINK EU/US server & GAS.',
    steps: [
      'Kiểm tra điều kiện tiên quyết (CSN 2024-739-2, tr. 2): FA 2.0 IVD SW ≥ v2.2.3.0 (cần FSS 2023 trở lên nếu muốn dùng Remote Software Updates), Windows 10 64-bit, License VILINK 421070 / Connection ref 2303801, khách hàng đã ký GMRC và mở Firewall cho máy chủ VILINK EU (khu vực ngoài Châu Mỹ & Trung Quốc) + GAS.',
      'Kiểm tra KHỚP CHÍNH XÁC Part Number giữa VILINK Agent và VILINK V5 Server (tr. 6–7): Bộ Kit trước 2022 = `FLM2-ASY-0003` (S/N dạng KIT-MXL...); Bộ Kit mới 2022 = `424285`; Máy tính nâng cấp Win 10 riêng = `423682` (S/N dạng MXL...).',
      'LƯU Ý POPPY RELEASE (tr. 3 & 5): Tải bộ cài VILINK V5 Agent từ GCS Portal (tìm "VILINK installer" — không còn tải từ trang công khai VILINK) hoặc dùng agent tích hợp sẵn (máy SX sau 09/2021) + BẮT BUỘC thực hiện bước triển khai thủ công cấu hình FILMARRAY (SIP) ở Action #7.',
      'Kiểm tra nghiệm thu (Action #8, tr. 4): xác nhận trạng thái "Connected", test Remote Session (Thingworx RAC / UVNC), kiểm tra file XML lên VILINK Uploaded File và thử bấm tính năng 1 chạm "Send Data Bundle To Support" từ giao diện người dùng.'
    ],
    manualId: 'lib-gcs-fa-vilink',
    manualPage: 2,
    manualRef: 'CSN 2024-739-2 (Rev. 2, 12-JUN-2026) — VILINK® V5 Configuration (Trang 2–7)',
    tags: ['vilink', 'v5', 'poppy', '421070', '2303801', 'flm2-asy-0003', '424285', '423682', 'sip', 'csn 2024-739-2', '2.0']
  },
  {
    id: 'fa20-code-bundle',
    code: 'FA20-BUNDLE',
    errorGroup: 'software',
    severity: 'info',
    subsystem: 'Data Bundle / Escalation',
    viTitle: 'Hướng dẫn thu thập Run File, Data Bundle & Windows Logs gửi L2 BIOFIRE Support',
    enTitle: 'Exporting Run Files, Error/Data Bundles & Windows Logs (CSN 2023-238-1)',
    symptoms: 'Cần xuất gói dữ liệu kỹ thuật đầy đủ để gửi phân tích sự cố lên tuyến trên (L2 GCS-MOL-BIOFIRE@biomerieux.com) hoặc mở Case CRM.',
    causes: 'Tuyến trên L2 bắt buộc cần đủ Run Files, Error/Data Bundles và Windows Logs để chẩn đoán chính xác lỗi phần cứng/phần mềm và phê duyệt đổi máy hoặc bảo hành.',
    steps: [
      'Cách nhanh nhất (nếu máy đã kết nối VILINK® V5): bấm trực tiếp nút "Send Data Bundle To Support" ngay trên giao diện phần mềm BIOFIRE FILMARRAY 2.0 (CSN 2024-739-2, tr. 4–5).',
      'Cách xuất thủ công ra USB: mở phần mềm BIOFIRE 2.0 → xuất Run File (`.farun`) của lượt chạy lỗi + xuất Error / Data Bundle theo hướng dẫn Operator Manual.',
      'Thu thập bổ sung Windows Event Logs (Application & System logs) và ghi lại số Serial thiết bị, số Serial máy tính, phiên bản phần mềm IVD, tổng số lượt chạy từ lần bảo trì gần nhất và số Lot túi Pouch.',
      'Đính kèm đầy đủ gói dữ liệu vào Case CRM (hoặc email về GCS-MOL-BIOFIRE@biomerieux.com kèm biểu mẫu Escalation CSN 2023-333-4).'
    ],
    manualId: 'lib-gcs-fa-ts-238',
    manualPage: 2,
    manualRef: 'CSN 2023-238-1 (Trang 2) & CSN 2024-739-2 (Trang 4–5)',
    tags: ['data bundle', 'run file', 'farun', 'windows logs', 'escalation', 'gcs-mol-biofire', '2.0']
  }
];

export const FILMARRAY_20_ERROR_CODES = RAW_FA20_CODES.map((c) => ({
  ...c,
  productId: 'filmarray',
  modelId: 'fa-20',
  title: `${c.viTitle} (${c.enTitle})`,
  images: [],
  updatedAt: NOW
}));
