// Toàn bộ 66 Mã lỗi chính thức của BACT/ALERT® 3D theo Quick Reference Card P/N 420145 (2015/10),
// BACT/ALERT® 3D User Manual (B.50 - 514818-1EN1) và Service Manual (452501-2EN1).
// Chia làm 2 nhóm chuẩn bioMérieux:
// - Nhóm 1: Instrument Fault & Status Codes (39 mã: 1 -> 820)
// - Nhóm 2: Operator Error Codes (27 mã: 901 -> 967)

const NOW = '2026-12-03T15:25:00Z';

function makeBtaCode({
  code,
  enTitle,
  viTitle,
  errorGroup, // 'instrument' | 'operator'
  subsystem,
  severity,
  symptoms,
  causes,
  steps,
  manualId = 'lib-bta-err',
  manualPage = 2,
  manualRef = 'Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual',
  tags = []
}) {
  return {
    id: `bta3d-code-${code.replace(/[^a-zA-Z0-9]/g, '_')}`,
    productId: 'bactalert3d',
    code,
    title: `${viTitle} (${enTitle})`,
    enTitle,
    viTitle,
    errorGroup,
    subsystem,
    severity,
    symptoms,
    causes,
    steps,
    manualId,
    manualPage,
    manualRef,
    tags: ['bactalert3d', errorGroup === 'instrument' ? 'instrument-fault' : 'operator-error', code.toLowerCase(), ...tags],
    images: [],
    updatedAt: NOW
  };
}

export const BTA3D_ERROR_CODES = [
  // =========================================================================
  // PHẦN 1: INSTRUMENT FAULT AND STATUS CODES (Quick Reference Card - Trang 2)
  // =========================================================================
  makeBtaCode({
    code: '1',
    enTitle: 'POWER FAULT IN INCUBATION MODULE',
    viTitle: 'Lỗi mất nguồn tại Module ủ (Incubation Module)',
    errorGroup: 'instrument',
    subsystem: 'Incubator / Thermal',
    severity: 'critical',
    symptoms: 'Module ủ bị mất nguồn điện đột ngột hoặc không được cấp nguồn; màn hình Control Module báo Fault Code 1 và các ngăn ủ thuộc module đó ngừng đọc/lắc.',
    causes: '1. Dây nguồn phía sau Module ủ bị lỏng, tuột hoặc chưa cắm chắc.\n2. Công tắc nguồn ở góc trên bên trái mặt sau Module ủ đang tắt (OFF).\n3. Mất điện lưới/ổ cắm không có điện, nhảy CB hoặc đứt cầu chì nguồn bên trong Module ủ.',
    steps: [
      'Kiểm tra dây cáp nguồn phía sau Module ủ bị lỗi, đảm bảo cắm chặt vào cả máy và ổ cắm/UPS.',
      'Kiểm tra công tắc nguồn mặt sau Module ủ đang ở vị trí BẬT (ON).',
      'Kiểm tra ổ cắm điện và aptomat (CB) phòng xét nghiệm; thử cắm nguồn dự phòng/UPS nếu cần.',
      'Nếu không thể khôi phục nguồn nhanh trong vòng 1 giờ, thực hiện chuyển toàn bộ chai đang ủ sang Module hoạt động khác (chế độ Relocation: Ctrl + F10) hoặc cấy chuyển kiểm tra (subculture) các chai gián đoạn đọc > 1 giờ.',
      'Nếu đã có điện vào nhưng Module vẫn không khởi động -> kiểm tra cầu chì/bộ nguồn Power Supply theo Service Manual (Chapter 6) và báo kỹ sư bảo trì.'
    ],
    tags: ['power', 'nguon', 'incubation', 'fuse']
  }),
  makeBtaCode({
    code: '2',
    enTitle: 'COMMUNICATION LOST WITH INCUBATION MODULE',
    viTitle: 'Mất kết nối giao tiếp với Module ủ',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'critical',
    symptoms: 'Control Module không nhận được phản hồi dữ liệu từ một hoặc nhiều Incubation Module; các ngăn thuộc module đó chuyển trạng thái mất kết nối.',
    causes: '1. Cáp giao tiếp RS-485 / cáp liên kết giữa Control Module và Incubation Module bị lỏng, gãy chân hoặc tiếp xúc kém.\n2. Module ủ bị mất nguồn hoặc treo vi điều khiển.\n3. Lỗi đầu nối kết thúc mạng (Terminator) hoặc bo mạch giao tiếp (Comm board).',
    steps: [
      'Kiểm tra đèn nguồn của Incubation Module bị mất kết nối (đảm bảo Module vẫn đang bật nguồn bình thường).',
      'Kiểm tra toàn bộ dây cáp liên kết (Interconnect cable) và đầu nối Terminator phía sau Control Module và các Incubation Module; rút ra cắm lại chắc chắn.',
      'Thực hiện tắt và khởi động lại (Power cycle) Incubation Module bị lỗi nếu cáp kết nối bình thường.',
      'Nếu mất kết nối kéo dài > 1 giờ, dùng chế độ Relocation (Ctrl + F10) chuyển các chai sang Module khác đang hoạt động.',
      'Liên hệ kỹ thuật viên kiểm tra cáp liên kết, địa chỉ ID module và bo mạch giao tiếp theo Service Manual.'
    ],
    tags: ['communication', 'cable', 'rs485', 'ket noi']
  }),
  makeBtaCode({
    code: '3',
    enTitle: 'INCUBATION MODULE TEMPERATURE IS TOO HIGH',
    viTitle: 'Nhiệt độ Module ủ quá cao',
    errorGroup: 'instrument',
    subsystem: 'Incubator / Thermal',
    severity: 'critical',
    symptoms: 'Nhiệt độ buồng ủ của Incubation Module vượt ngưỡng trên cho phép (chuẩn 36.0°C ± 1.5°C). Có nguy cơ làm chết vi sinh vật nhạy nhiệt trong chai cấy máu.',
    causes: '1. Nhiệt độ phòng xét nghiệm quá nóng (> 30°C) hoặc máy đặt sát tường/nguồn nhiệt làm bí khí tản nhiệt.\n2. Lưới lọc bụi hoặc quạt tản nhiệt/quạt đối lưu bên trong Module ủ bị bám bụi dày hoặc ngừng quay.\n3. Hỏng cảm biến nhiệt độ (Thermistor) hoặc mạch điều khiển gia nhiệt (Heater relay kẹt đóng).',
    steps: [
      'Kiểm tra ngay nhiệt độ môi trường phòng xét nghiệm (điều hòa hoạt động ổn định, khuyến nghị 15–30°C).',
      'Kiểm tra khoảng thoáng phía sau máy (tối thiểu 10–15 cm) và vệ sinh sạch lưới lọc bụi quạt gió.',
      'Vào màn hình Temperature Status theo dõi xem nhiệt độ có giảm dần về 36.0°C trong 15–30 phút không.',
      'Nếu nhiệt độ tiếp tục cao bất thường (> 38°C) -> nhanh chóng chuyển các chai cấy máu sang Module khác an toàn (Ctrl + F10) để bảo vệ mẫu bệnh nhân.',
      'Kiểm tra quạt đối lưu, cảm biến nhiệt và bo điều khiển nhiệt (Heater/Thermal PCB) theo Service Manual.'
    ],
    tags: ['temperature', 'high', 'nhiet do', 'overheat', 'fan']
  }),
  makeBtaCode({
    code: '4',
    enTitle: 'INCUBATION MODULE TEMPERATURE IS TOO LOW',
    viTitle: 'Nhiệt độ Module ủ quá thấp',
    errorGroup: 'instrument',
    subsystem: 'Incubator / Thermal',
    severity: 'warning',
    symptoms: 'Nhiệt độ bên trong Incubation Module giảm xuống dưới ngưỡng cho phép (dưới ~34.5°C), có thể làm chậm thời gian phát hiện dương tính (TTD).',
    causes: '1. Ngăn kéo (Drawer) bị mở quá lâu hoặc đóng không khít hoàn toàn.\n2. Máy vừa mới bật nguồn sau thời gian tắt dài nên chưa đủ thời gian làm ấm (warm-up).\n3. Nhiệt độ phòng quá lạnh hoặc gió điều hòa thổi trực tiếp vào mặt trước máy.\n4. Lỗi thanh gia nhiệt (Heater), cầu chì nhiệt hoặc quạt tuần hoàn khí nóng.',
    steps: [
      'Kiểm tra tất cả các ngăn kéo (Drawer) của Module đã được đóng kín hoàn toàn chưa.',
      'Nếu máy vừa bật nguồn hoặc vừa mở ngăn lâu, chờ 30–45 phút để nhiệt độ tự hồi phục về 36.0°C và kiểm tra lại Temperature Log.',
      'Kiểm tra xem luồng gió lạnh từ máy lạnh có thổi trực tiếp vào thân máy không.',
      'Nếu nhiệt độ vẫn không tăng sau 45 phút -> chuyển các chai sang Module khác đang ổn định nhiệt và kiểm tra điện trở bộ gia nhiệt (Heater assembly) & mạch điều khiển nhiệt.'
    ],
    tags: ['temperature', 'low', 'nhiet do', 'heater', 'drawer']
  }),
  makeBtaCode({
    code: '5',
    enTitle: 'INCORRECT INCUBATION MODULE CONNECTION',
    viTitle: 'Đấu nối cáp Module ủ không đúng cấu hình',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện thứ tự hoặc địa chỉ đấu nối vật lý của các Incubation Module không khớp với cấu hình đã khai báo trên Control Module.',
    causes: '1. Cáp liên kết giữa các Module bị cắm nhầm cổng (In/Out) hoặc đổi thứ tự module sau khi di chuyển/bảo trì.\n2. Công tắc cài đặt địa chỉ Module (DIP switch / Module ID) bị đặt trùng hoặc sai.\n3. Thiếu hoặc sai vị trí đầu nối Terminator cuối chuỗi.',
    steps: [
      'Tắt nguồn hệ thống an toàn trước khi kiểm tra cáp kết nối phía sau.',
      'Kiểm tra sơ đồ đi dây nối tiếp (daisy-chain) từ Control Module sang từng Incubation Module theo đúng thứ tự A, B, C... và đảm bảo đầu Terminator nằm ở Module cuối cùng.',
      'Kiểm tra lại mã địa chỉ (Address switch) trên từng Incubation Module không bị trùng lặp.',
      'Bật nguồn lại theo đúng trình tự (Incubation Modules trước, Control Module sau) và xác nhận lỗi đã xóa.'
    ],
    tags: ['connection', 'module', 'address', 'terminator']
  }),
  makeBtaCode({
    code: '6',
    enTitle: 'INCUBATION MODULE STEPPER MOTOR FAULT',
    viTitle: 'Lỗi động cơ bước (Stepper Motor) tại Module ủ',
    errorGroup: 'instrument',
    subsystem: 'Agitation / Rocking',
    severity: 'critical',
    symptoms: 'Cơ cấu truyền động lắc (Agitation/Rocking) của Incubation Module báo lỗi động cơ bước; các khay chai không lắc đúng nhịp hoặc dừng lắc.',
    causes: '1. Vật cản cơ học (chai rơi, nhãn dán bong, dị vật) làm kẹt hành trình lắc của khay ngăn kéo.\n2. Dây đai truyền động (Belt), khớp nối trục hoặc cảm biến vị trí (Home/Opto sensor) bị trượt/bẩn.\n3. Hỏng động cơ bước (Stepper motor) hoặc mạch lái động cơ (Motor driver PCB).',
    steps: [
      'Mở từng ngăn kéo thuộc Module báo lỗi, kiểm tra kỹ có chai đặt lệch, nắp chai kẹt hoặc dị vật rơi xuống đáy khoang lắc không.',
      'Đóng kín tất cả ngăn kéo, quan sát xem cơ cấu lắc có hoạt động trơn tru và phát ra tiếng kêu bất thường (kẹt cơ khí) không.',
      'Vào Menu Diagnostics kiểm tra cảm biến vị trí lắc và lệnh chạy thử Motor.',
      'Nếu lỗi vẫn lặp lại -> di chuyển các chai cấy máu sang Module khác để đảm bảo điều kiện lắc liên tục (đặc biệt quan trọng cho vi khuẩn hiếu khí) và liên hệ kỹ sư kiểm tra motor/dây đai/bo điều khiển.'
    ],
    tags: ['stepper', 'motor', 'agitation', 'lac', 'mechanical']
  }),
  makeBtaCode({
    code: '10',
    enTitle: 'CONTROLLER MODULE POWER FAULT',
    viTitle: 'Lỗi nguồn điện tại Control Module (Bộ điều khiển)',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'critical',
    symptoms: 'Bộ điều khiển trung tâm (Control Module) ghi nhận sự cố mất điện nguồn chính hoặc sụt áp bất thường (chuyển sang nguồn UPS dự phòng).',
    causes: '1. Mất điện lưới phòng xét nghiệm hoặc phích cắm nguồn Control Module bị lỏng.\n2. Ổ cắm điện/UPS cấp nguồn cho Control Module bị ngắt hoặc quá tải.\n3. Bộ nguồn nội bộ (Power Supply) của Control Module không ổn định.',
    steps: [
      'Kiểm tra nguồn điện lưới phòng xét nghiệm và kiểm tra dây nguồn cắm vào mặt sau Control Module & UPS.',
      'Kiểm tra đèn trạng thái trên bộ lưu điện UPS (xem đang chạy điện lưới hay chạy ắc quy).',
      'Đảm bảo các dây nối không bị lỏng và không cắm chung thiết bị công suất lớn gây sụt áp.',
      'Sau khi nguồn ổn định, kiểm tra lại đồng hồ hệ thống và trạng thái đọc dữ liệu của tất cả chai đang ủ.'
    ],
    tags: ['controller', 'power', 'ups', 'nguon']
  }),
  makeBtaCode({
    code: '11',
    enTitle: 'INSUFFICIENT CHARGE IN UPS',
    viTitle: 'Dung lượng ắc quy UPS không đủ (Pin UPS yếu)',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Hệ thống cảnh báo bộ lưu điện UPS tích hợp/kết nối có mức sạc quá thấp, không đủ duy trì bảo vệ dữ liệu nếu xảy ra mất điện.',
    causes: '1. Hệ thống vừa trải qua sự cố mất điện nên ắc quy UPS chưa kịp sạc đầy lại.\n2. Ắc quy bên trong UPS đã chai/lão hóa (thường sau 2–3 năm sử dụng) không còn giữ điện.\n3. Dây tín hiệu giao tiếp UPS hoặc mạch sạc UPS bị lỗi.',
    steps: [
      'Kiểm tra đảm bảo UPS đang được cắm vào nguồn điện lưới ổn định và nút nguồn UPS đang bật.',
      'Nếu vừa mới mất điện, để máy cắm điện sạc liên tục ít nhất 8–12 giờ rồi kiểm tra xem cảnh báo có tự hết không.',
      'Thực hiện sao lưu cơ sở dữ liệu (Backup) ngay để đề phòng mất điện đột ngột.',
      'Nếu cảnh báo kéo dài sau khi đã sạc đầy -> lên kế hoạch thay thế ắc quy UPS mới theo Service Manual.'
    ],
    tags: ['ups', 'battery', 'ac quy', 'power']
  }),
  makeBtaCode({
    code: '12',
    enTitle: 'LIS COMMUNICATION FAULT',
    viTitle: 'Lỗi kết nối truyền thông với hệ thống LIS / Middleware',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'BACT/ALERT 3D không gửi được kết quả dương tính/âm tính sang LIS (hoặc MYLA / MAESTRIA / BCI) hoặc không nhận được dữ liệu chỉ định.',
    causes: '1. Cáp mạng/cáp RS-232 nối giữa Control Module và máy tính LIS/BCI bị lỏng hoặc đứt.\n2. Phần mềm giao tiếp phía LIS / BCI / MYLA bị dừng dịch vụ hoặc treo.\n3. Sai cấu hình thông số cổng truyền (Baud rate, Port, IP, giao thức).',
    steps: [
      'Kiểm tra cáp kết nối vật lý (RS-232 hoặc Ethernet) ở cả hai đầu BACT/ALERT 3D và máy chủ LIS / BCI / MAESTRIA.',
      'Kiểm tra phần mềm trung gian (BCI / MYLA / MAESTRIA) hoặc phía IT bệnh viện xem dịch vụ LIS Interface có đang chạy không.',
      'Vào mục LIS Setup / Communications trên Control Module kiểm tra trạng thái kết nối và thử gửi lại bản tin (Retry / Resend).',
      'Lưu ý: Máy cấy máu vẫn tiếp tục ủ và phát hiện dương tính bình thường tại chỗ — theo dõi trực tiếp đèn báo dương tính trên máy trong thời gian chờ khôi phục LIS.'
    ],
    tags: ['lis', 'communication', 'bci', 'myla', 'maestria', 'network']
  }),
  makeBtaCode({
    code: '14',
    enTitle: 'SYSTEM AUTOMATICALLY REBOOTED',
    viTitle: 'Hệ thống đã tự động khởi động lại (Auto Reboot)',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Control Module ghi nhận sự kiện tự khởi động lại do mất điện thoáng qua, nhiễu điện hoặc phần mềm gặp ngoại lệ cần tự phục hồi.',
    causes: '1. Sụt áp / mất điện ngắn khi không có UPS hoặc ắc quy UPS yếu.\n2. Lỗi phần mềm tạm thời (Watchdog timer kích hoạt khởi động lại).\n3. Quá nhiệt bo mạch điều khiển hoặc lỗi ổ lưu trữ/RAM trên Control Module.',
    steps: [
      'Xác nhận thông báo trên màn hình và kiểm tra ngày giờ hệ thống (Date/Time) có còn chính xác không.',
      'Kiểm tra trạng thái toàn bộ các Incubation Module đã kết nối lại đầy đủ và đang ở trạng thái hoạt động (Operational).',
      'Kiểm tra xem có chai nào bị cảnh báo Reading Gap (Code 80) do thời gian khởi động lại kéo dài hay không.',
      'Nếu hiện tượng tự reboot lặp lại nhiều lần -> kiểm tra nguồn UPS, thực hiện sao lưu dữ liệu (Backup) và liên hệ kỹ sư kiểm tra phần cứng Control Module.'
    ],
    tags: ['reboot', 'restart', 'watchdog', 'software']
  }),
  makeBtaCode({
    code: '15',
    enTitle: 'UNAUTHENTICATED BOTTLE COUNT LIMIT EXCEEDED',
    viTitle: 'Vượt quá giới hạn số lượng chai chưa xác thực (Unauthenticated)',
    errorGroup: 'instrument',
    subsystem: 'Barcode Scanner',
    severity: 'critical',
    symptoms: 'Hệ thống kích hoạt cảnh báo/khóa kết quả do số lượng chai nạp không quét mã vạch xác thực 2D vượt quá ngưỡng cho phép (40% công suất máy khi bật tính năng Bottle Authentication).',
    causes: '1. Người vận hành nạp nhiều chai mà bỏ qua bước quét mã vạch 2D xác thực hoặc dùng chai không tương thích.\n2. Đầu đọc mã vạch 2D bị bẩn, hỏng hoặc cấu hình sai khiến không quét được mã xác thực.',
    steps: [
      'Ghi lại mã Lock Code hiển thị trên màn hình (nếu có kèm Error 963).',
      'Kiểm tra đầu đọc mã vạch 2D (vệ sinh mắt kính đọc, kiểm tra cáp nối và test quét trên nhãn chai bioMérieux chuẩn).',
      'Liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux / Vietmedical cung cấp Lock Code và số Serial máy để nhận mã mở khóa (Unlock Code).',
      'Nhập Unlock Code vào màn hình và hướng dẫn nhân viên phòng xét nghiệm luôn quét đúng mã vạch xác thực khi nạp chai mới.'
    ],
    tags: ['unauthenticated', 'authentication', 'lock code', '963', 'barcode']
  }),
  makeBtaCode({
    code: '19',
    enTitle: 'SOFTWARE EXCEPTION',
    viTitle: 'Lỗi ngoại lệ phần mềm hệ thống (Software Exception)',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'critical',
    symptoms: 'Phần mềm điều khiển trên Control Module phát sinh lỗi ngoại lệ nội bộ; màn hình có thể bị chậm, treo hoặc yêu cầu khởi động lại.',
    causes: '1. Lỗi xung đột tiến trình phần mềm tạm thời hoặc hỏng bản ghi dữ liệu trong cơ sở dữ liệu.\n2. Bộ nhớ lưu trữ bị lỗi sector hoặc thiếu dung lượng.',
    steps: [
      'Chụp ảnh lại màn hình thông báo lỗi (ghi nhận chính xác thời điểm, thao tác vừa thực hiện và mã chi tiết nếu có).',
      'Thực hiện sao lưu dữ liệu (Database Backup) nếu giao diện vẫn còn thao tác được.',
      'Khởi động lại (Reboot) Control Module theo quy trình chuẩn (giữ nguyên nguồn Incubation Modules nếu được để không gián đoạn nhiệt độ ủ).',
      'Nếu lỗi Software Exception tái diễn sau khi khởi động lại -> xuất file log hệ thống và báo kỹ sư hỗ trợ kiểm tra/cài lại phần mềm.'
    ],
    tags: ['software', 'exception', 'crash', 'phan mem']
  }),
  makeBtaCode({
    code: '20',
    enTitle: 'DRAWER OPEN FOR TOO LONG',
    viTitle: 'Ngăn kéo ủ (Drawer) mở quá lâu',
    errorGroup: 'instrument',
    subsystem: 'Incubator / Thermal',
    severity: 'warning',
    symptoms: 'Còi báo động kêu và màn hình báo Code 20 do một ngăn kéo cấy máu bị kéo mở vượt quá thời gian cho phép (gây thất thoát nhiệt và dừng đọc/lắc tạm thời).',
    causes: '1. Nhân viên quên đóng ngăn kéo sau khi nạp/lấy chai hoặc đóng chưa đẩy hết khớp khóa.\n2. Công tắc cảm biến đóng mở ngăn kéo (Drawer switch) bị kẹt, lệch hoặc hỏng.',
    steps: [
      'Kiểm tra toàn bộ các ngăn kéo của Incubation Module và đẩy đóng dứt khoát tới khi khớp chặt.',
      'Nếu ngăn kéo đã đóng kín nhưng máy vẫn báo Code 20 -> mở ra kiểm tra xem có chai bị nhô cao hoặc vật cản ở mép ngăn làm công tắc không tiếp xúc không.',
      'Nếu vẫn báo lỗi khi ngăn đã đóng kín hoàn toàn -> kiểm tra công tắc hành trình ngăn kéo (Drawer sensor switch) và dây nối theo Service Manual.'
    ],
    tags: ['drawer', 'open', 'ngan keo', 'switch']
  }),
  makeBtaCode({
    code: '21',
    enTitle: 'DRAWER AGITATION FAILURE',
    viTitle: 'Lỗi mất chuyển động lắc tại ngăn kéo (Drawer Agitation Failure)',
    errorGroup: 'instrument',
    subsystem: 'Agitation / Rocking',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện ngăn kéo không thực hiện chuyển động lắc theo chu kỳ cài đặt trong khi ngăn đã đóng.',
    causes: '1. Vật cản cơ học bên trong khoang ngăn kéo làm kẹt khay lắc.\n2. Cảm biến chuyển động lắc (Agitation sensor / Opto interrupter) bị bẩn hoặc hỏng.\n3. Trượt dây đai, lỏng khớp cơ khí hoặc hỏng động cơ lắc.',
    steps: [
      'Mở ngăn kéo báo lỗi, kiểm tra kỹ không có chai rơi, nắp vỡ hay mảnh nhãn kẹt vào cơ cấu lắc.',
      'Đóng lại ngăn kéo chắc chắn và quan sát xem máy có tự khôi phục trạng thái lắc không.',
      'Chạy bài test kiểm tra Agitation trong Menu Diagnostics.',
      'Nếu lỗi không khắc phục được -> chuyển toàn bộ chai sang ngăn kéo/Module khác bằng chế độ Relocation (Ctrl + F10) và liên hệ kỹ sư bảo trì kiểm tra cơ cấu lắc & cảm biến.'
    ],
    tags: ['agitation', 'drawer', 'lac', 'sensor', 'motor']
  }),
  makeBtaCode({
    code: '22',
    enTitle: 'UNEXPECTED DRAWER AGITATION',
    viTitle: 'Phát hiện chuyển động lắc bất thường ở ngăn kéo',
    errorGroup: 'instrument',
    subsystem: 'Agitation / Rocking',
    severity: 'warning',
    symptoms: 'Cảm biến báo có tín hiệu lắc tại thời điểm hệ thống không phát lệnh lắc (hoặc khi ngăn kéo đang mở/dừng).',
    causes: '1. Rung động mạnh tác động bên ngoài vào thân máy hoặc kéo/đẩy ngăn kéo đột ngột.\n2. Nhiễu tín hiệu hoặc lỗi cảm biến vị trí lắc (Agitation opto sensor) / mạch điều khiển động cơ.',
    steps: [
      'Đảm bảo máy đặt trên bề mặt vững chắc, không bị va đập hoặc rung lắc từ thiết bị kế bên (máy ly tâm...).',
      'Đóng mở lại ngăn kéo nhẹ nhàng và xác nhận lỗi trên màn hình.',
      'Nếu lỗi 22 xuất hiện lặp lại liên tục dù không có tác động ngoài -> liên hệ kỹ sư kiểm tra cảm biến Agitation và bo điều khiển động cơ.'
    ],
    tags: ['agitation', 'unexpected', 'sensor', 'rung']
  }),
  makeBtaCode({
    code: '39',
    enTitle: 'RACK TEMPERATURE FAULT',
    viTitle: 'Lỗi nhiệt độ tại khay/giá đỡ (Rack Temperature Fault)',
    errorGroup: 'instrument',
    subsystem: 'Incubator / Thermal',
    severity: 'critical',
    symptoms: 'Cảm biến nhiệt độ trên bo mạch Rack (khay giữ hốc đo) báo giá trị vượt ngưỡng an toàn hoặc lỗi đọc cảm biến nhiệt của Rack.',
    causes: '1. Cửa ngăn kéo hở lâu hoặc luồng khí tuần hoàn bên trong ngăn bị tắc nghẽn.\n2. Cảm biến nhiệt tích hợp trên bo mạch Rack bị sai lệch hoặc hỏng.\n3. Hệ thống gia nhiệt/quạt đối lưu trong Incubation Module gặp sự cố.',
    steps: [
      'Kiểm tra ngăn kéo đóng kín hoàn toàn và kiểm tra nhiệt độ tổng của Incubation Module.',
      'Chờ 15–20 phút xem nhiệt độ Rack có ổn định lại không; kiểm tra lưới lọc gió phía sau máy.',
      'Nếu nhiệt độ Rack vẫn báo lỗi kéo dài -> dùng chế độ Relocation (Ctrl + F10) di chuyển các chai trong Rack bị lỗi sang Rack khác đang hoạt động tốt.',
      'Liên hệ kỹ sư kiểm tra bo mạch Rack và hệ thống cảm biến nhiệt theo Service Manual.'
    ],
    tags: ['rack', 'temperature', 'nhiet do', 'pcb']
  }),
  makeBtaCode({
    code: '41-47',
    enTitle: 'RACK(S) X NOT RESPONDING',
    viTitle: 'Khay/Giá đỡ (Rack X) không phản hồi (Mã 41–47)',
    errorGroup: 'instrument',
    subsystem: 'Optical Cell / Photodetector',
    severity: 'critical',
    symptoms: 'Bộ điều khiển không nhận được tín hiệu phản hồi từ Rack số X tương ứng (41 = Rack 1 ... 47 = Rack 7); toàn bộ các hốc đo trên Rack đó tạm ngừng cập nhật.',
    causes: '1. Cáp dẹt (Ribbon cable) nối từ bo mạch chính Module sang bo mạch Rack bị lỏng, đứt gãy do quá trình đóng mở ngăn kéo lâu ngày.\n2. Bo mạch Rack PCB bị treo hoặc lỗi nguồn cấp 5V/12V xuống Rack.',
    steps: [
      'Xác định chính xác số Rack bị lỗi dựa theo mã (41 ứng với Rack 1, 42 = Rack 2 ... 47 = Rack 7).',
      'Mở và đóng lại ngăn kéo nhẹ nhàng; theo dõi xem Rack có kết nối lại không.',
      'Nếu Rack vẫn không phản hồi -> sử dụng ngay chế độ Bottle Relocation (Ctrl + F10) để chuyển toàn bộ chai đang ủ ở Rack đó sang các hốc trống trên Rack/Module khác (trong vòng 1 giờ để tránh gián đoạn đọc).',
      'Báo kỹ sư kiểm tra cáp nối Ribbon cable ngăn kéo và bo mạch Rack PCB tương ứng.'
    ],
    tags: ['rack', '41', '42', '43', '44', '45', '46', '47', 'not responding', 'ribbon']
  }),
  makeBtaCode({
    code: '51-57',
    enTitle: 'RACK HARDWARE FAILURE',
    viTitle: 'Lỗi phần cứng tại Khay/Giá đỡ Rack X (Mã 51–57)',
    errorGroup: 'instrument',
    subsystem: 'Optical Cell / Photodetector',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện hỏng hóc phần cứng bên trong bo mạch của Rack số X (51 = Rack 1 ... 57 = Rack 7). Toàn bộ các hốc trên Rack đó không còn đủ tin cậy để đọc quang học.',
    causes: '1. Hỏng linh kiện điện tử trên bo mạch Rack PCB (bộ chuyển đổi A/D, vi điều khiển Rack, mạch LED/Photodetector).\n2. Đứt/chập cáp kết nối nguồn hoặc dữ liệu của Rack.',
    steps: [
      'Bảo vệ mẫu bệnh nhân ngay lập tức: Từ màn hình chính nhấn <CTRL> + <F10> để vào chế độ di chuyển chai (Bottle Relocation Mode).',
      'Rút toàn bộ các chai cấy máu đang ủ trong Rack bị lỗi (51 = Rack 1 ... 57 = Rack 7) và nạp lại vào các hốc hoạt động bình thường trên Rack/Module khác theo quy trình chuẩn (hoàn thành trong vòng < 1 giờ để không bị gián đoạn dữ liệu đọc).',
      'Đánh dấu ngừng sử dụng (Disable) Rack lỗi hoặc cắm nút bịt màu cam để tránh nhân viên nạp nhầm chai mới.',
      'Liên hệ kỹ sư dịch vụ bioMérieux/Vietmedical để kiểm tra và thay thế bo mạch Rack PCB theo Service Manual.'
    ],
    tags: ['rack', 'hardware', '51', '52', '53', '54', '55', '56', '57', 'pcb', 'ctrl+f10']
  }),
  makeBtaCode({
    code: '60',
    enTitle: 'CELL FAILED QC',
    viTitle: 'Hốc đo quang học không đạt kiểm soát chất lượng (Cell Failed QC)',
    errorGroup: 'instrument',
    subsystem: 'Optical Cell / Photodetector',
    severity: 'warning',
    symptoms: 'Một hoặc nhiều hốc đo (Cell) tự kiểm tra quang học/điện tử nội bộ bị trượt và chuyển sang trạng thái Out-of-QC (có sọc chéo trên màn hình View Cell Status).',
    causes: '1. Bụi bẩn, hơi ẩm ngưng tụ, mảnh nhãn hoặc vết rò rỉ môi trường bám trên mắt đọc quang học (LED / Photodetector) ở đáy hốc.\n2. Hốc đo bị trôi hiệu chuẩn quang học (Calibration drift).\n3. Đèn LED hoặc cảm biến quang tại hốc bị suy giảm/hỏng.',
    steps: [
      'Vào màn hình View Cell Status để xác định chính xác vị trí hốc (Cell) đang báo lỗi QC.',
      'Nếu đang có chai trong hốc đó, chuyển chai sang hốc khác hoạt động tốt.',
      'Soi đèn kiểm tra đáy hốc đo; dùng tăm bông không xơ thấm cồn isopropyl 70% vệ sinh sạch mắt đọc quang học và để khô hoàn toàn.',
      'Thực hiện hiệu chuẩn lại hốc (Cell Calibration) bằng bộ thanh chuẩn Reflectance Standards (kiểm tra hạn chuẩn còn hiệu lực) theo User Manual.',
      'Nếu hiệu chuẩn vẫn thất bại -> khóa (Disable) hốc đó trong phần mềm, cắm nút bịt màu cam (orange cell plug) vào hốc để tránh nạp nhầm và báo kỹ sư kiểm tra bo Cell/LED.'
    ],
    tags: ['cell', 'qc', 'optical', 'reflectance', 'calibration', '60']
  }),
  makeBtaCode({
    code: '62',
    enTitle: 'ERRONEOUS CELL LOAD STATUS REPORTED',
    viTitle: 'Báo sai trạng thái nạp chai tại hốc đo',
    errorGroup: 'instrument',
    subsystem: 'Optical Cell / Photodetector',
    severity: 'warning',
    symptoms: 'Hệ thống phát hiện mâu thuẫn giữa cảm biến hiện diện chai (Presence sensor) trong hốc đo với trạng thái phần mềm đang ghi nhận (ví dụ hốc trống nhưng cảm biến báo có chai hoặc ngược lại).',
    causes: '1. Chai không được đẩy sát hoàn toàn xuống đáy hốc đo hoặc bị kẹt hờ.\n2. Cảm biến phát hiện chai (Cell presence switch/flag) bị kẹt, bẩn hoặc hỏng.\n3. Có dị vật rơi vào đáy hốc đo.',
    steps: [
      'Mở ngăn kéo kiểm tra trực quan tại hốc báo lỗi: kiểm tra xem có chai đang cắm lệch, nhãn chai bị cấn hay dị vật ở đáy hốc không.',
      'Nếu đang có chai hợp lệ, rút ra kiểm tra đáy chai rồi nạp lại chắc chắn (hoặc chuyển sang hốc khác nếu hốc bị kẹt cảm biến).',
      'Vệ sinh nhẹ nhàng hốc đo; nếu hốc trống nhưng vẫn báo có chai -> khóa (Disable) hốc, cắm nút bịt cam và báo kỹ sư kiểm tra cảm biến hốc.'
    ],
    tags: ['cell', 'load status', 'sensor', 'presence']
  }),
  makeBtaCode({
    code: '71',
    enTitle: 'INVALID TIME STAMP',
    viTitle: 'Dấu thời gian (Time Stamp) không hợp lệ',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Dữ liệu đọc của chai cấy máu có mốc thời gian bất thường (nhảy lùi hoặc sai lệch lớn so với đồng hồ hệ thống).',
    causes: '1. Đồng hồ hệ thống (Date/Time) bị chỉnh sai hoặc pin CMOS trên bo mạch Control Module yếu.\n2. Lỗi đồng bộ thời gian sau khi mất điện hoặc khởi động lại.',
    steps: [
      'Kiểm tra ngay ngày và giờ hiện tại trên màn hình Control Module (Date/Time Setup) và chỉnh lại cho chính xác.',
      'Kiểm tra biểu đồ phát triển (Growth Curve) của chai bị ảnh hưởng xem có dấu hiệu dương tính bị bỏ sót không.',
      'Nếu đồng hồ liên tục bị sai lại sau mỗi lần tắt/bật máy -> báo kỹ sư kiểm tra thay pin CMOS trên bo mạch điều khiển.'
    ],
    tags: ['timestamp', 'clock', 'cmos', 'date', 'time']
  }),
  makeBtaCode({
    code: '72',
    enTitle: 'INVALID CALCULATION DATA',
    viTitle: 'Dữ liệu tính toán thuật toán không hợp lệ',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Hệ thống phát hiện dữ liệu đầu vào cho thuật toán phân tích đường cong tăng trưởng của chai bị lỗi/không hợp lệ.',
    causes: '1. Nhiễu tín hiệu đọc quang học bất thường hoặc lỗi bộ nhớ tạm khi ghi dữ liệu chai.\n2. Chai bị lấy ra lắp lại sai quy trình làm đứt gãy dữ liệu tính toán.',
    steps: [
      'Vào màn hình Bottle Detail xem biểu đồ tăng trưởng (Reflectance Curve) và tình trạng màu đáy chai thực tế (cảm biến LES đáy chai đã chuyển vàng chưa).',
      'Kiểm tra các chai liên quan: nếu nghi ngờ tăng trưởng hoặc đường cong bất thường -> tiến hành nhuộm Gram và cấy chuyển (subculture) kiểm tra để đảm bảo không bỏ sót dương tính giả âm.',
      'Nếu lỗi 72 xảy ra trên nhiều chai trong cùng 1 hốc/Rack -> kiểm tra QC hốc (Cell QC) và báo kỹ sư kiểm tra cơ sở dữ liệu.'
    ],
    tags: ['calculation', 'algorithm', 'data', 'curve']
  }),
  makeBtaCode({
    code: '73',
    enTitle: 'INVALID METHOD DATA',
    viTitle: 'Dữ liệu phương pháp/loại chai (Method Data) không hợp lệ',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Thông tin phương pháp phát hiện (Method) gắn với chai cấy máu không khớp hoặc bị thiếu trong cấu hình hệ thống.',
    causes: '1. Chọn sai loại chai (Bottle Type) hoặc nạp loại chai mới chưa được cập nhật bảng phương pháp (Method/Algorithm) trong phần mềm BACT/ALERT 3D.\n2. Hỏng file cấu hình phương pháp.',
    steps: [
      'Kiểm tra đúng mã loại chai (FA Plus, FN Plus, PF Plus...) trên nhãn chai và đối chiếu trong màn hình Bottle Detail.',
      'Kiểm tra phiên bản phần mềm BACT/ALERT 3D (VD: B.50) đã hỗ trợ loại chai này chưa.',
      'Nếu chọn nhầm loại chai khi nhập tay -> chỉnh sửa lại đúng loại chai (Edit Bottle Detail). Nếu lỗi do dữ liệu hệ thống -> báo kỹ sư kiểm tra/cập nhật phần mềm.'
    ],
    tags: ['method', 'bottle type', 'software', 'configuration']
  }),
  makeBtaCode({
    code: '74',
    enTitle: 'ALGORITHM CHANGE',
    viTitle: 'Thay đổi thuật toán phát hiện trên chai đang ủ',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'info',
    symptoms: 'Ghi nhận trạng thái thuật toán phát hiện (Detection Algorithm) áp dụng cho chai đã bị thay đổi trong quá trình ủ.',
    causes: '1. Người vận hành sửa đổi loại chai (Bottle Type) sau khi đã nạp chai vào máy.\n2. Hệ thống cập nhật phần mềm hoặc thay đổi cấu hình thuật toán.',
    steps: [
      'Kiểm tra lại trong Bottle Detail xem loại chai hiện tại có khớp đúng với chai thực tế đang đặt trong hốc không.',
      'Theo dõi hệ thống tự động tính toán lại kết quả (Algorithm Recalculation) và xem xét lại trạng thái Âm/Dương tính cuối cùng trước khi trả kết quả bệnh nhân.'
    ],
    tags: ['algorithm', 'change', 'bottle type']
  }),
  makeBtaCode({
    code: '75',
    enTitle: 'BOTTLE DATA CORRUPTED',
    viTitle: 'Dữ liệu bản ghi của chai cấy máu bị hỏng',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'critical',
    symptoms: 'Bản ghi lưu trữ đường cong đọc quang học hoặc thông tin của chai bị lỗi cấu trúc trong cơ sở dữ liệu.',
    causes: '1. Mất điện đột ngột trong lúc hệ thống đang ghi dữ liệu vào ổ lưu trữ.\n2. Lỗi phần mềm hoặc lỗi phương tiện lưu trữ trên Control Module.',
    steps: [
      'Lấy chai ra kiểm tra trực quan cảm biến màu đáy chai (LES): màu xanh đậm = âm tính, chuyển vàng = dương tính.',
      'Thực hiện nhuộm Gram và cấy chuyển (subculture) mẫu trong chai theo quy trình phòng xét nghiệm để không bỏ sót vi khuẩn gây bệnh.',
      'Nếu tình trạng hỏng dữ liệu lặp lại trên nhiều chai -> sao lưu dữ liệu và báo kỹ sư kiểm tra ổ đĩa/bộ nhớ Control Module.'
    ],
    tags: ['corrupted', 'bottle data', 'database', 'les']
  }),
  makeBtaCode({
    code: '77',
    enTitle: 'READING POLYNOMIAL CHANGE',
    viTitle: 'Thay đổi đa thức chuẩn đọc quang học (Reading Polynomial)',
    errorGroup: 'instrument',
    subsystem: 'Cell Calibration / Standards',
    severity: 'info',
    symptoms: 'Hệ thống ghi nhận chai được chuyển sang ngăn kéo/loại đa thức đọc quang học khác hoặc sau khi thay đổi hiệu chuẩn.',
    causes: '1. Chai được di chuyển sang loại ngăn kéo/khay có đường cong hiệu chuẩn quang học (Polynomial) khác.\n2. Thay đổi loại chai (Bottle Type) trong quá trình ủ dẫn đến đổi hệ số đọc.',
    steps: [
      'Kiểm tra xem chai đã được nạp vào đúng loại ngăn kéo/module phù hợp (VD: ngăn cấy máu thường vs ngăn cấy lao MB/BacT) chưa.',
      'Kiểm tra đồ thị phản xạ của chai trong Bottle Detail để chắc chắn không có bước nhảy bất thường gây dương tính giả hoặc âm tính giả.'
    ],
    tags: ['polynomial', 'calibration', 'drawer type']
  }),
  makeBtaCode({
    code: '78',
    enTitle: 'INCOMPLETE TEST DATA',
    viTitle: 'Dữ liệu xét nghiệm của chai chưa đầy đủ',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Chai bị thiếu một phần dữ liệu đọc quang học cần thiết để thuật toán đưa ra kết luận đầy đủ theo chuẩn thời gian ủ.',
    causes: '1. Chai bị rút ra ngoài quá lâu, mất điện kéo dài hoặc máy ngừng hoạt động giữa chu kỳ ủ.\n2. Chai bị xuất khỏi máy sớm trước khi kết thúc thời gian ủ tiêu chuẩn.',
    steps: [
      'Kiểm tra lịch sử đọc (Reading History) và thời gian gián đoạn của chai trong Bottle Detail.',
      'Kiểm tra trực quan cảm biến màu đáy chai (nếu chuyển vàng => xử lý như chai dương tính).',
      'Áp dụng quy trình phòng xét nghiệm: cấy chuyển (terminal subculture) và/hoặc nhuộm Gram đối với chai có dữ liệu không đầy đủ trước khi kết luận âm tính.'
    ],
    tags: ['incomplete', 'test data', 'subculture']
  }),
  makeBtaCode({
    code: '79',
    enTitle: 'BOTTLE RELOADED VIA WRONG CONTROLLER',
    viTitle: 'Nạp lại chai sang sai Bộ điều khiển (Control Module khác)',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Chai đã từng được nạp và có dữ liệu ở một Control Module khác nhưng lại được rút ra và nạp vào Control Module hiện tại.',
    causes: '1. Phòng xét nghiệm có từ 2 hệ thống BACT/ALERT 3D trở lên và nhân viên chuyển nhầm chai giữa hai hệ thống độc lập.',
    steps: [
      'Rút chai khỏi máy hiện tại và trả lại đúng hệ thống Control Module ban đầu đã nạp chai (trong vòng < 1 giờ để tiếp nối dữ liệu đường cong cũ).',
      'Nếu không thể trả về máy cũ (VD: máy cũ đang hỏng), tiếp tục ủ ở máy mới nhưng lưu ý đường cong đọc sẽ bắt đầu lại từ thời điểm nạp mới — cần kiểm tra cảm biến đáy chai và cân nhắc cấy chuyển cuối kỳ để tránh âm tính giả do chai đã chuyển màu sẵn.'
    ],
    tags: ['wrong controller', 'reload', 'chuyen may']
  }),
  makeBtaCode({
    code: '80',
    enTitle: 'READING GAP DETECTED',
    viTitle: 'Phát hiện khoảng trống gián đoạn đọc dữ liệu (Reading Gap)',
    errorGroup: 'instrument',
    subsystem: 'Incubator / Thermal',
    severity: 'warning',
    symptoms: 'Hệ thống phát hiện chai cấy máu bị mất liên tục một khoảng thời gian đọc quang học (thường cảnh báo khi gián đoạn > 1 giờ).',
    causes: '1. Mất điện kéo dài, tắt máy bảo trì hoặc ngăn kéo bị mở quá lâu.\n2. Chai bị lấy ra khỏi máy quá 1 giờ rồi mới nạp lại.\n3. Rack/Module tạm mất kết nối.',
    steps: [
      'Kiểm tra độ dài khoảng gián đoạn đọc (Reading Gap) và biểu đồ tăng trưởng trong Bottle Detail.',
      'Quan sát màu cảm biến đáy chai (LES) bằng mắt thường.',
      'Theo khuyến cáo bioMérieux: nếu chai bị gián đoạn đọc liên tục trên 1 giờ (đặc biệt ở giai đoạn đầu ủ), cần kiểm tra cẩn thận và xem xét cấy chuyển (subculture) để chắc chắn không bỏ lỡ pha tăng trưởng log của vi khuẩn.'
    ],
    tags: ['reading gap', 'gian doan', 'subculture', '80']
  }),
  makeBtaCode({
    code: '81',
    enTitle: 'BOTTLE LOADED IN CELL DURING QC',
    viTitle: 'Nạp chai vào hốc đang thực hiện kiểm tra QC',
    errorGroup: 'instrument',
    subsystem: 'Cell Calibration / Standards',
    severity: 'warning',
    symptoms: 'Chai cấy máu bị cắm vào đúng vị trí hốc đo khi hốc đó đang chạy quy trình tự kiểm tra chất lượng quang học (Cell QC).',
    causes: '1. Người vận hành mở ngăn kéo và cắm chai vào hốc khi hệ thống chưa hoàn tất bước QC hốc (liên quan lỗi thao tác 909).',
    steps: [
      'Rút chai ra khỏi hốc đang chạy QC.',
      'Sử dụng nút Load Bottle đúng quy trình, quét mã vạch chai và nạp vào một hốc trống sẵn sàng (đèn xanh/trạng thái Available).',
      'Chờ hốc cũ hoàn tất kiểm tra QC (hoặc chạy lại Cell QC cho hốc trống đó) trước khi sử dụng lại.'
    ],
    tags: ['cell qc', 'load', '81', '909']
  }),
  makeBtaCode({
    code: '82',
    enTitle: 'BOTTLE LOADED IN CELL THAT IS OUT OF QC',
    viTitle: 'Nạp chai vào hốc đo không đạt chuẩn QC (Out of QC)',
    errorGroup: 'instrument',
    subsystem: 'Cell Calibration / Standards',
    severity: 'critical',
    symptoms: 'Chai bị nạp vào hốc đo đang ở trạng thái trượt QC (Out of QC), dẫn đến kết quả đo quang học tại hốc đó không đáng tin cậy.',
    causes: '1. Hốc đo bị lỗi QC nhưng chưa được cắm nút bịt màu cam để ngăn nạp nhầm.\n2. Nhân viên bỏ qua cảnh báo trên màn hình khi nạp chai.',
    steps: [
      'Rút ngay chai ra khỏi hốc Out of QC và chuyển sang nạp vào một hốc trống đạt chuẩn (Available).',
      'Kiểm tra và vệ sinh mắt đọc quang học của hốc lỗi, sau đó chạy hiệu chuẩn lại (Cell Calibration).',
      'Nếu hốc vẫn không đạt QC -> khóa (Disable) hốc và cắm nút bịt màu cam (orange cell plug) ngay lập tức.'
    ],
    tags: ['out of qc', 'cell', '82', 'orange plug']
  }),
  makeBtaCode({
    code: '83',
    enTitle: 'ANONYMOUS BOTTLE IDENTIFIED AND RELOADED INTO DIFFERENT CELL',
    viTitle: 'Chai vô danh (Anonymous) đã định danh và nạp sang hốc khác',
    errorGroup: 'instrument',
    subsystem: 'Barcode Scanner',
    severity: 'info',
    symptoms: 'Một chai trước đó được nạp theo dạng vô danh (không quét mã vạch) nay đã được quét định danh và đặt sang vị trí hốc khác.',
    causes: '1. Nhân viên xử lý định danh bổ sung cho chai Anonymous rồi cắm lại sang một hốc mới thay vì hốc cũ.',
    steps: [
      'Kiểm tra trong Bottle Detail để xác nhận Mã chai (Bottle ID), thông tin bệnh nhân (Accession) và dữ liệu đọc trước đó đã được nối liền chính xác.',
      'Xác nhận thông báo trạng thái và tiếp tục theo dõi ủ bình thường.'
    ],
    tags: ['anonymous', 'reloaded', '83']
  }),
  makeBtaCode({
    code: '97',
    enTitle: 'UNAUTHENTICATED BOTTLE RESULT WITHHELD',
    viTitle: 'Kết quả của chai chưa xác thực bị tạm giữ (Withheld)',
    errorGroup: 'instrument',
    subsystem: 'Barcode Scanner',
    severity: 'critical',
    symptoms: 'Hệ thống không hiển thị/không trả kết quả cho chai cấy máu vì chai ở trạng thái Unauthenticated và hệ thống đang bị giới hạn xác thực chai.',
    causes: '1. Tính năng Bottle Authentication đang bật, chai bị nạp mà không quét mã vạch 2D xác thực và tổng số chai chưa xác thực đã vượt ngưỡng 40% (liên quan mã 15 / 963).',
    steps: [
      'Kiểm tra trực quan chai bị giữ kết quả (quan sát màu cảm biến LES đáy chai và độ đục dịch canh thang).',
      'Nếu hệ thống đang khóa do quá ngưỡng Unauthenticated -> lấy Lock Code và liên hệ hỗ trợ bioMérieux/Vietmedical nhận Unlock Code để giải phóng kết quả.',
      'Đảm bảo các chai tiếp theo được quét mã vạch 2D đầy đủ khi nạp.'
    ],
    tags: ['withheld', 'unauthenticated', '97', 'authentication']
  }),
  makeBtaCode({
    code: '99',
    enTitle: 'BOTTLE LOADED IN A NON-OPERATIONAL CELL, RACK OR DRAWER',
    viTitle: 'Chai được nạp vào Hốc, Rack hoặc Ngăn kéo không hoạt động',
    errorGroup: 'instrument',
    subsystem: 'Optical Cell / Photodetector',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện chai bị cắm vào vị trí đang bị khóa (Disabled), hỏng phần cứng hoặc chưa sẵn sàng vận hành.',
    causes: '1. Vị trí hốc/Rack đang bị lỗi hoặc Disable nhưng chưa cắm nút bịt cam nên nhân viên vô tình cắm chai vào.',
    steps: [
      'Rút ngay chai ra khỏi hốc/Rack không hoạt động.',
      'Chuyển chai sang một hốc trống đang hoạt động bình thường (đèn báo sẵn sàng trên màn hình Load Bottle).',
      'Kiểm tra màn hình View Cell Status để xem nguyên nhân hốc/Rack bị Non-operational và cắm nút bịt màu cam vào các hốc lỗi.'
    ],
    tags: ['non-operational', 'disabled', 'cell', '99']
  }),
  makeBtaCode({
    code: '710',
    enTitle: 'INCUBATION MODULE TEMPORARILY UNAVAILABLE WHILE POWER UP INITIALIZATION TAKES PLACE',
    viTitle: 'Module ủ tạm thời chưa sẵn sàng (Đang khởi tạo sau khi bật nguồn)',
    errorGroup: 'instrument',
    subsystem: 'Incubator / Thermal',
    severity: 'info',
    symptoms: 'Màn hình thông báo Incubation Module đang trong quá trình tự kiểm tra khởi động (Power-up Initialization) và tạm khóa nạp/xuất chai.',
    causes: '1. Module ủ vừa mới được bật nguồn hoặc vừa khôi phục sau sự cố mất điện.',
    steps: [
      'Không mở ngăn kéo và không thao tác nạp/rút chai trong lúc Module đang khởi tạo.',
      'Chờ vài phút để hệ thống hoàn tất quá trình tự kiểm tra khởi động (Power-up self-test); thông báo 710 sẽ tự động biến mất khi Module sẵn sàng.',
      'Nếu trạng thái 710 treo quá 10–15 phút không hết -> kiểm tra lại cáp giao tiếp và khởi động lại Module.'
    ],
    tags: ['initialization', 'power up', '710']
  }),
  makeBtaCode({
    code: '711',
    enTitle: 'INSTRUMENT TEMPORARILY UNAVAILABLE ALGORITHM RECALCULATION TAKES PLACE',
    viTitle: 'Hệ thống tạm bận do đang tính toán lại thuật toán',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'info',
    symptoms: 'Màn hình thông báo thiết bị tạm thời không khả dụng vì đang chạy tiến trình tính toán lại thuật toán phát hiện (Algorithm Recalculation) cho các chai.',
    causes: '1. Vừa có thay đổi cấu hình thuật toán, loại chai, hoặc cập nhật phần mềm khiến hệ thống cần tính lại đường cong dữ liệu.',
    steps: [
      'Chờ đợi hệ thống hoàn tất quá trình tính toán lại (KHÔNG tắt nguồn giữa chừng để tránh lỗi hỏng dữ liệu chai).',
      'Sau khi hoàn tất, kiểm tra lại các thông báo thay đổi kết quả (nếu có mã 964, 965, 966 hoặc 967 xuất hiện).'
    ],
    tags: ['recalculation', 'algorithm', '711']
  }),
  makeBtaCode({
    code: '800',
    enTitle: 'PRINTER FAULT',
    viTitle: 'Lỗi máy in (Printer Fault)',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Hệ thống không thể in báo cáo hoặc nhãn; màn hình báo Fault Code 800.',
    causes: '1. Máy in hết giấy, kẹt giấy, nắp máy in chưa đóng kín hoặc máy in đang tắt nguồn/Offline.\n2. Cáp kết nối máy in với Control Module bị lỏng hoặc hỏng.',
    steps: [
      'Kiểm tra nguồn điện máy in, đèn báo trạng thái (Online/Ready), khay giấy và kiểm tra xem có bị kẹt giấy không.',
      'Kiểm tra cáp kết nối giữa máy in và mặt sau Control Module.',
      'Tắt và bật lại máy in, sau đó thử in lại báo cáo (Reprint) từ Menu Reports.'
    ],
    tags: ['printer', 'may in', '800']
  }),
  makeBtaCode({
    code: '810',
    enTitle: 'BACKUP FAILED',
    viTitle: 'Sao lưu cơ sở dữ liệu thất bại (Backup Failed)',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Quá trình sao lưu dữ liệu định kỳ hoặc thủ công trên Control Module không hoàn tất thành công.',
    causes: '1. USB/Đĩa sao lưu bị đầy dung lượng, bị khóa chống ghi (Write-protected) hoặc hỏng bộ nhớ.\n2. Rút thiết bị sao lưu ra giữa chừng khi hệ thống đang ghi dữ liệu.',
    steps: [
      'Kiểm tra thiết bị sao lưu (USB/Media) đã cắm chắc vào cổng chưa và không bị gạt khóa chống ghi.',
      'Thử thay một USB/Backup Media mới đúng chuẩn bioMérieux khuyến cáo.',
      'Chạy lại thao tác sao lưu thủ công (Manual Backup) và xác nhận báo thành công.',
      'Nếu vẫn báo 810 với nhiều USB tốt khác nhau -> kiểm tra cổng USB/ổ đọc và báo kỹ sư bảo trì.'
    ],
    tags: ['backup', 'sao luu', 'usb', '810']
  }),
  makeBtaCode({
    code: '820',
    enTitle: 'BACKUP MEDIA MISSING OR BACKUP DRIVE FAULT OR INSTALLATION FAILURE',
    viTitle: 'Thiếu thiết bị sao lưu hoặc lỗi ổ sao lưu / lỗi cài đặt',
    errorGroup: 'instrument',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Hệ thống không tìm thấy thiết bị sao lưu (USB/đĩa) khi đến lịch backup, hoặc ổ đĩa/cổng sao lưu bị lỗi phần cứng.',
    causes: '1. Chưa cắm USB/thiết bị sao lưu vào Control Module.\n2. USB bị hỏng định dạng, chưa format đúng chuẩn hoặc cổng kết nối/ổ đĩa bị lỗi.',
    steps: [
      'Kiểm tra và cắm lại thiết bị sao lưu (Backup Media/USB) vào đúng cổng trên Control Module.',
      'Thử đổi sang thiết bị sao lưu dự phòng đã được kiểm tra hoạt động tốt.',
      'Thực hiện chạy lại Backup; nếu máy vẫn không nhận thiết bị -> liên hệ kỹ sư kiểm tra cổng kết nối/ổ đĩa Control Module.'
    ],
    tags: ['backup', 'media missing', 'drive', '820']
  }),

  // =========================================================================
  // PHẦN 2: OPERATOR ERROR CODES (Quick Reference Card - Trang 1)
  // =========================================================================
  makeBtaCode({
    code: '901',
    enTitle: 'CORRUPTED BOTTLE RECORD HAS BEEN SELECTED',
    viTitle: 'Đã chọn bản ghi chai bị hỏng dữ liệu',
    errorGroup: 'operator',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Khi người vận hành chọn xem hoặc thao tác trên một bản ghi chai cụ thể, màn hình báo lỗi 901 không thể mở/xử lý bản ghi bị lỗi.',
    causes: '1. Bản ghi chai trong cơ sở dữ liệu bị hỏng (thường đi kèm hoặc sau sự cố mất điện/lỗi 75).',
    steps: [
      'Xác nhận thông báo lỗi và ghi nhận vị trí hốc cùng mã vạch thực tế in trên nhãn chai.',
      'Kiểm tra trực quan chai cấy máu (màu cảm biến LES đáy chai) và tiến hành cấy chuyển/nhuộm Gram theo quy trình phòng xét nghiệm.',
      'Nếu lỗi xảy ra nhiều lần -> sao lưu dữ liệu và báo kỹ sư kiểm tra cơ sở dữ liệu.'
    ],
    manualPage: 1,
    tags: ['901', 'corrupted', 'record']
  }),
  makeBtaCode({
    code: '902',
    enTitle: 'REQUIRED DATA MISSING',
    viTitle: 'Thiếu thông tin bắt buộc khi nhập liệu',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'info',
    symptoms: 'Hệ thống không cho lưu hoặc tiếp tục thao tác vì còn bỏ trống một hoặc nhiều trường dữ liệu bắt buộc.',
    causes: '1. Người vận hành chưa nhập/quét đầy đủ các trường bắt buộc (VD: Bottle ID, Accession ID, Bottle Type...) theo cấu hình phòng xét nghiệm.',
    steps: [
      'Quan sát các trường dữ liệu đang trống hoặc được tô sáng trên màn hình nhập liệu.',
      'Quét hoặc nhập đầy đủ các thông tin bắt buộc (Mã chai, Mã bệnh phẩm Accession ID, Loại chai).',
      'Nhấn nút xác nhận (Check/Save) để hoàn tất thao tác.'
    ],
    manualPage: 1,
    tags: ['902', 'missing data', 'nhap lieu']
  }),
  makeBtaCode({
    code: '909',
    enTitle: 'INVALID CELL LOAD – CELL QC IN PROCESS',
    viTitle: 'Nạp chai không hợp lệ — Hốc đo đang chạy QC',
    errorGroup: 'operator',
    subsystem: 'Cell Calibration / Standards',
    severity: 'warning',
    symptoms: 'Người vận hành đặt chai vào hốc đo khi hốc đó đang trong tiến trình kiểm tra chất lượng tự động (Cell QC in process).',
    causes: '1. Cắm chai vào hốc chưa hoàn tất chu trình tự kiểm tra QC hoặc bỏ qua bước nhấn nút Load Bottle chuẩn.',
    steps: [
      'Lấy chai ra khỏi hốc đang báo lỗi 909.',
      'Nhấn nút Load Bottle trên màn hình chính, quét mã vạch chai và đặt chai vào một hốc trống đã sẵn sàng (Available).',
      'Để trống hốc cũ cho máy hoàn tất quy trình QC.'
    ],
    manualPage: 1,
    tags: ['909', 'invalid load', 'cell qc']
  }),
  makeBtaCode({
    code: '910',
    enTitle: 'INVALID CELL LOAD',
    viTitle: 'Thao tác nạp chai vào hốc không hợp lệ (Invalid Cell Load)',
    errorGroup: 'operator',
    subsystem: 'Optical Cell / Photodetector',
    severity: 'warning',
    symptoms: 'Hệ thống báo lỗi 910 khi chai được cắm vào một hốc không được phép nạp.',
    causes: '1. Nạp chai khi chưa vào chế độ Load Bottle hoặc nạp nhầm vào hốc đang bị khóa (Disabled), hốc lỗi QC, hốc sai loại (VD: nạp chai máu vào ngăn cấy lao).\n2. Cảm biến hốc nhận tín hiệu sai.',
    steps: [
      'Rút chai ra khỏi hốc vừa cắm.',
      'Kiểm tra màn hình View Cell Status để đảm bảo hốc dự định nạp đang ở trạng thái sẵn sàng (không có sọc chéo xám/đỏ).',
      'Vào đúng màn hình Load Bottle, quét mã vạch chai rồi nạp vào hốc trống hợp lệ (đèn báo sẵn sàng).'
    ],
    manualPage: 1,
    tags: ['910', 'invalid load', 'nap chai']
  }),
  makeBtaCode({
    code: '911',
    enTitle: 'INVALID CELL UNLOAD',
    viTitle: 'Rút chai khỏi hốc không hợp lệ (Invalid Cell Unload)',
    errorGroup: 'operator',
    subsystem: 'Optical Cell / Photodetector',
    severity: 'warning',
    symptoms: 'Còi cảnh báo và màn hình báo 911 khi một chai bị rút khỏi hốc trong lúc máy không ở chế độ xuất chai (Unload) hoặc rút nhầm chai khác loại yêu cầu.',
    causes: '1. Người vận hành kéo ngăn kéo và rút chai ra trực tiếp mà không chọn chức năng Unload Positive / Unload Negative trước.\n2. Rút nhầm chai ở hốc kế bên chai cần lấy.',
    steps: [
      'Nếu bạn RÚT NHẦM và muốn đặt chai lại ủ tiếp: KHÔNG bấm nút xác nhận (Check) trên thông báo lỗi — hãy cắm ngay chai đó trở lại đúng hốc đang nhấp nháy đèn!',
      'Nếu bạn THỰC SỰ MUỐN xuất chai này ra: nhấn nút xác nhận (Check) để hệ thống ghi nhận ngày giờ xuất chai.',
      'Lưu ý quan trọng: Nếu là chai vô danh (Anonymous) mà bấm xác nhận 911, dữ liệu đọc trước đó của chai có thể bị mất.'
    ],
    manualPage: 1,
    tags: ['911', 'invalid unload', 'rut nham chai']
  }),
  makeBtaCode({
    code: '912',
    enTitle: 'INVALID CELL RELOAD',
    viTitle: 'Nạp lại chai vào hốc không hợp lệ (Invalid Cell Reload)',
    errorGroup: 'operator',
    subsystem: 'Optical Cell / Photodetector',
    severity: 'warning',
    symptoms: 'Lỗi xuất hiện khi nạp lại một chai đã rút ra vào hốc không đúng yêu cầu (hốc hỏng, sai loại ngăn hoặc sai quy trình Reload).',
    causes: '1. Cắm lại chai vào hốc bị khóa/lỗi QC hoặc khác loại ngăn kéo yêu cầu.\n2. Thực hiện Reload không đúng chế độ trên màn hình.',
    steps: [
      'Rút chai ra khỏi hốc báo lỗi.',
      'Sử dụng đúng chức năng Load/Reload trên màn hình, quét mã vạch chai và nạp vào một hốc trống hợp lệ cùng loại ngăn kéo (trong vòng < 1 giờ từ lúc rút chai).'
    ],
    manualPage: 1,
    tags: ['912', 'invalid reload', 'nap lai']
  }),
  makeBtaCode({
    code: '913',
    enTitle: 'BOTTLE ID JUST SCANNED MATCHES THAT OF A CURRENTLY LOADED BOTTLE',
    viTitle: 'Mã vạch chai vừa quét trùng với một chai đang ủ trong máy',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'warning',
    symptoms: 'Hệ thống từ chối nạp vì mã Bottle ID vừa quét đã tồn tại trên một chai khác hiện đang nằm trong buồng ủ.',
    causes: '1. Nhân viên vô tình quét nhầm mã vạch của chai đã nạp trước đó hoặc dùng trùng nhãn mã vạch phụ.\n2. Chai cũ thực tế đã được lấy ra nhưng chưa được xuất (Unload) khỏi phần mềm.',
    steps: [
      'Kiểm tra nhãn mã vạch trên chai đang cầm trên tay, đảm bảo đang quét đúng mã vạch gốc bioMérieux (Bottle ID) chứ không quét nhầm nhãn Accession trùng nhau.',
      'Tra cứu mã Bottle ID đó trên máy xem chai đang ghi nhận nằm ở hốc nào; mở ngăn kéo kiểm tra thực tế hốc đó.',
      'Nếu chai cũ đã lấy ra quên xuất -> hoàn tất xuất chai cũ đúng quy trình rồi mới nạp chai mới.'
    ],
    manualPage: 1,
    tags: ['913', 'duplicate', 'bottle id', 'trung ma']
  }),
  makeBtaCode({
    code: '921',
    enTitle: 'BARCODE SCAN NOT ALLOWED IN THIS MODE',
    viTitle: 'Không cho phép quét mã vạch ở màn hình/chế độ hiện tại',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'info',
    symptoms: 'Máy phát tiếng bíp báo lỗi 921 khi người dùng bóp cò máy quét mã vạch.',
    causes: '1. Đang đứng ở màn hình không hỗ trợ nhập bằng máy quét (VD: màn hình chính, màn hình cấu hình hoặc hộp thoại đang chờ xác nhận).',
    steps: [
      'Xác nhận/đóng thông báo lỗi 921.',
      'Chuyển vào đúng màn hình chức năng cho phép quét mã vạch (như Load Bottle, Unload Bottle hoặc Edit Bottle Detail) rồi quét lại.'
    ],
    manualPage: 1,
    tags: ['921', 'barcode', 'mode']
  }),
  makeBtaCode({
    code: '923',
    enTitle: 'INVALID BARCODE ENTRY',
    viTitle: 'Mã vạch quét hoặc nhập không hợp lệ',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'warning',
    symptoms: 'Hệ thống không chấp nhận chuỗi mã vạch vừa quét hoặc gõ tay.',
    causes: '1. Quét nhầm mã vạch không đúng định dạng (quét mã Lot, mã bệnh viện vào ô Bottle ID hoặc ngược lại).\n2. Nhãn mã vạch bị mờ, nhăn, rách, dính máu hoặc ống kính máy quét bị bẩn.\n3. Định dạng mã vạch vượt quá độ dài hoặc chứa ký tự không được hỗ trợ.',
    steps: [
      'Kiểm tra đúng loại mã vạch cần quét ở bước hiện tại (Bottle ID 8 ký tự bioMérieux vs Accession ID bệnh nhân).',
      'Lau sạch nhãn chai và mặt kính máy quét mã vạch, quét lại ở khoảng cách chuẩn (10–15 cm).',
      'Nếu nhãn bị rách không thể quét -> kiểm tra kỹ mã in số bên dưới vạch để nhập tay chính xác (nếu quy trình phòng XN cho phép).'
    ],
    manualPage: 1,
    tags: ['923', 'invalid barcode', 'scanner']
  }),
  makeBtaCode({
    code: '930',
    enTitle: 'INCORRECT OR UNEXPECTED BARCODE SCANNED AFTER UNLOADING A BOTTLE',
    viTitle: 'Quét sai hoặc quét nhầm mã vạch sau khi rút chai khỏi máy',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'warning',
    symptoms: 'Sau khi rút một chai khỏi hốc trong quy trình Unload, mã vạch người dùng quét để xác nhận không khớp với mã của chai vừa rút.',
    causes: '1. Quét nhầm sang mã của chai khác hoặc quét nhầm mã Accession thay vì mã Bottle ID.\n2. Rút nhầm hốc so với chai đang cầm trên tay.',
    steps: [
      'Đối chiếu kỹ mã chai (Bottle ID) in trên chai vừa rút với mã chai hiển thị trên màn hình Unload.',
      'Quét lại đúng mã Bottle ID của chính chai vừa rút ra khỏi hốc.',
      'Nếu phát hiện rút nhầm chai khác -> đặt chai đó trở lại đúng hốc cũ trước khi lấy đúng chai cần xuất.'
    ],
    manualPage: 1,
    tags: ['930', 'unload', 'barcode', 'mismatch']
  }),
  makeBtaCode({
    code: '931',
    enTitle: 'DETECTION ALGORITHM HAS BEEN CHANGED',
    viTitle: 'Thuật toán phát hiện đã được thay đổi',
    errorGroup: 'operator',
    subsystem: 'Control Module / Display',
    severity: 'info',
    symptoms: 'Thông báo xác nhận cho người vận hành biết thuật toán phát hiện (Detection Algorithm) của chai/hệ thống vừa thay đổi.',
    causes: '1. Thay đổi loại chai (Bottle Type) hoặc thay đổi thiết lập phương pháp.',
    steps: [
      'Kiểm tra lại thông tin Bottle Type của chai đã chính xác chưa.',
      'Nhấn xác nhận (Check) để hệ thống lưu thay đổi và tính toán lại kết quả nếu cần.'
    ],
    manualPage: 1,
    tags: ['931', 'algorithm', 'changed']
  }),
  makeBtaCode({
    code: '932',
    enTitle: 'BOTTLE ID SCANNED MATCHES THAT OF A PREVIOUSLY UNLOADED BOTTLE',
    viTitle: 'Mã vạch chai vừa quét trùng với một chai đã từng xuất khỏi máy trước đây',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'warning',
    symptoms: 'Khi quét nạp chai mới, hệ thống cảnh báo Bottle ID này đã tồn tại trong lịch sử các chai đã Unload trước đó.',
    causes: '1. Nạp lại (Reload) một chai đã từng rút ra (VD: rút ra cấy chuyền rồi nạp ủ tiếp).\n2. Dán nhầm nhãn mã vạch cũ hoặc quét lại chai cũ đã hoàn tất.',
    steps: [
      'Kiểm tra trực quan chai trên tay: nếu đây là chai vừa rút ra cần ủ lại -> xác nhận Reload nếu thời gian rút ra chưa quá 1 giờ và phù hợp quy trình phòng XN.',
      'Nếu đây là chai mới nhưng trùng mã với chai cũ đã bỏ -> kiểm tra lại nhãn mã vạch tránh dùng lại mã cũ gây lẫn lộn kết quả bệnh nhân.'
    ],
    manualPage: 1,
    tags: ['932', 'previously unloaded', 'duplicate', 'reload']
  }),
  makeBtaCode({
    code: '933',
    enTitle: 'POLYNOMIAL OR DRAWER TYPE HAS BEEN CHANGED',
    viTitle: 'Đa thức chuẩn đọc hoặc loại ngăn kéo đã được thay đổi',
    errorGroup: 'operator',
    subsystem: 'Cell Calibration / Standards',
    severity: 'info',
    symptoms: 'Hệ thống thông báo đã cập nhật hệ số đa thức quang học (Polynomial) hoặc cấu hình loại ngăn kéo (Drawer Type).',
    causes: '1. Chuyển đổi cấu hình ngăn kéo (VD: giữa cấy máu và cấy lao) hoặc sau thao tác bảo trì/hiệu chuẩn.',
    steps: [
      'Xác nhận thay đổi đúng với mục đích sử dụng của ngăn kéo đó.',
      'Chạy kiểm tra chuẩn quang học (Cell Calibration/Standards) nếu vừa thay đổi cấu hình phần cứng ngăn kéo.'
    ],
    manualPage: 1,
    tags: ['933', 'polynomial', 'drawer type']
  }),
  makeBtaCode({
    code: '940',
    enTitle: 'BOTTLE DETAIL NOT FOUND',
    viTitle: 'Không tìm thấy thông tin chi tiết của chai (Bottle Detail Not Found)',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'info',
    symptoms: 'Tra cứu mã chai hoặc mã bệnh phẩm nhưng không có bản ghi khớp trong cơ sở dữ liệu hiện tại của máy.',
    causes: '1. Gõ/quét sai ký tự mã chai hoặc Accession ID.\n2. Chai thuộc một hệ thống BACT/ALERT 3D khác hoặc dữ liệu cũ quá hạn lưu trữ đã tự động xóa vòng lặp (purged).',
    steps: [
      'Kiểm tra lại chính xác từng ký tự mã Bottle ID / Accession ID và thử quét lại bằng máy quét.',
      'Kiểm tra xem mẫu có đang được ủ ở máy BACT/ALERT 3D khác trong phòng xét nghiệm không.',
      'Nếu cần tra cứu kết quả cũ đã lưu trữ lâu -> kiểm tra trên hệ thống LIS / MYLA / MAESTRIA.'
    ],
    manualPage: 1,
    tags: ['940', 'not found', 'search']
  }),
  makeBtaCode({
    code: '941',
    enTitle: 'BOTTLE ID ENTERED MATCHES THAT OF A BOTTLE THAT IS CURRENTLY LOADED IN A DIFFERENT CELL',
    viTitle: 'Mã chai vừa nhập trùng với chai đang ủ tại một hốc khác',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'warning',
    symptoms: 'Khi sửa thông tin (Edit) hoặc nhập tay Bottle ID, hệ thống phát hiện mã đó đang gắn với một chai khác ở hốc khác.',
    causes: '1. Gõ nhầm 1–2 chữ số khi nhập tay Bottle ID.\n2. Gắn nhầm nhãn trùng nhau cho 2 chai khác nhau.',
    steps: [
      'Kiểm tra lại trực tiếp mã vạch in trên thân chai đang chỉnh sửa (ưu tiên quét lại bằng máy quét thay vì gõ tay).',
      'Kiểm tra hốc đang giữ mã chai trùng lặp để loại trừ khả năng dán nhầm nhãn giữa 2 mẫu bệnh phẩm.'
    ],
    manualPage: 1,
    tags: ['941', 'duplicate', 'different cell']
  }),
  makeBtaCode({
    code: '942',
    enTitle: 'BOTTLE TYPE CHANGE REQUIRES DIFFERENT POLYNOMIAL OR DRAWER TYPE',
    viTitle: 'Thay đổi loại chai yêu cầu loại ngăn kéo / đa thức đọc khác',
    errorGroup: 'operator',
    subsystem: 'Incubator / Thermal',
    severity: 'warning',
    symptoms: 'Hệ thống từ chối thay đổi loại chai (Bottle Type) vì loại chai mới chọn không tương thích với loại ngăn kéo mà chai đang nằm.',
    causes: '1. Chọn nhầm loại chai (VD: chọn loại chai Mycobacteria cho chai đang đặt trong ngăn cấy máu thường hoặc ngược lại).',
    steps: [
      'Kiểm tra chính xác loại chai thực tế (FA Plus, FN Plus, PF Plus, MP...).',
      'Nếu thực sự cần chuyển sang loại chai thuộc nhóm ngăn kéo khác -> rút chai ra khỏi ngăn hiện tại và nạp đúng vào ngăn kéo tương thích.'
    ],
    manualPage: 1,
    tags: ['942', 'bottle type', 'drawer type', 'polynomial']
  }),
  makeBtaCode({
    code: '943',
    enTitle: 'IDENTIFIED BOTTLE CHANGED TO ANONYMOUS',
    viTitle: 'Chai đã định danh bị chuyển sang trạng thái vô danh (Anonymous)',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'warning',
    symptoms: 'Cảnh báo khi người dùng xóa mã định danh (Bottle ID) của một chai đã nhập trước đó khiến chai chuyển thành Anonymous.',
    causes: '1. Người vận hành xóa trắng trường Bottle ID trong màn hình Edit Bottle Detail.',
    steps: [
      'Nếu thao tác xóa là ngoài ý muốn -> hủy bỏ (Cancel) và giữ nguyên mã định danh gốc.',
      'Nếu cần sửa mã định danh sai -> nhập/quét lại đúng mã Bottle ID mới thay vì để trống thành Anonymous.'
    ],
    manualPage: 1,
    tags: ['943', 'anonymous', 'edit']
  }),
  makeBtaCode({
    code: '944',
    enTitle: 'MANUAL UNLOAD OF ANONYMOUS BOTTLE',
    viTitle: 'Xuất thủ công chai vô danh (Manual Unload of Anonymous Bottle)',
    errorGroup: 'operator',
    subsystem: 'Control Module / Display',
    severity: 'info',
    symptoms: 'Thông báo xác nhận thao tác xuất thủ công một chai không có mã định danh khỏi hệ thống.',
    causes: '1. Chai được nạp trước đó ở chế độ vô danh (Anonymous) nay được xuất thủ công.',
    steps: [
      'Kiểm tra chắc chắn chai rút ra khớp với mẫu bệnh nhân cần xử lý (đối chiếu nhãn giấy dán trên thân chai).',
      'Nhấn xác nhận để hoàn tất Unload và ghi chép đầy đủ kết quả vào sổ/LIS vì chai Anonymous không tự đồng bộ định danh lên LIS.'
    ],
    manualPage: 1,
    tags: ['944', 'manual unload', 'anonymous']
  }),
  makeBtaCode({
    code: '945',
    enTitle: 'BOTTLE ID ENTERED MATCHES THAT OF A PREVIOUSLY UNLOADED BOTTLE',
    viTitle: 'Mã chai vừa nhập tay trùng với một chai đã từng xuất trước đó',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'warning',
    symptoms: 'Khi gõ tay hoặc sửa Bottle ID, hệ thống phát hiện mã này trùng với bản ghi của chai đã từng Unload.',
    causes: '1. Nhập sai số khi gõ tay mã Bottle ID.\n2. Tái nhập mã của chai cũ đã xử lý trước đây.',
    steps: [
      'Kiểm tra lại từng ký tự mã Bottle ID trên thân chai (ưu tiên dùng máy quét để tránh nhầm lẫn).',
      'Chỉ xác nhận tiếp tục nếu đúng là đang thực hiện quy trình nối lại dữ liệu cho chai vừa rút ra.'
    ],
    manualPage: 1,
    tags: ['945', 'previously unloaded', 'manual entry']
  }),
  makeBtaCode({
    code: '960',
    enTitle: 'DUPLICATE ENTRIES',
    viTitle: 'Dữ liệu nhập bị trùng lặp (Duplicate Entries)',
    errorGroup: 'operator',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Hệ thống từ chối lưu vì thông tin vừa tạo/nhập trùng với một mục đã tồn tại trong danh sách.',
    causes: '1. Nhập trùng mã người dùng, mã cấu hình, mã chai hoặc trường dữ liệu yêu cầu duy nhất.',
    steps: [
      'Kiểm tra lại danh sách hiện có để xem mục cần tạo đã tồn tại chưa.',
      'Sửa lại mã/tên khác không trùng lặp hoặc chỉnh sửa trực tiếp bản ghi đã có sẵn.'
    ],
    manualPage: 1,
    tags: ['960', 'duplicate']
  }),
  makeBtaCode({
    code: '961',
    enTitle: 'INVALID BLANK FIELD',
    viTitle: 'Trường dữ liệu để trống không hợp lệ (Invalid Blank Field)',
    errorGroup: 'operator',
    subsystem: 'Control Module / Display',
    severity: 'info',
    symptoms: 'Không thể lưu biểu mẫu vì có trường dữ liệu không được phép để trống.',
    causes: '1. Người vận hành nhấn Save/OK khi chưa điền nội dung vào ô bắt buộc.',
    steps: [
      'Kiểm tra các ô nhập liệu còn bỏ trống trên màn hình.',
      'Điền đầy đủ giá trị hợp lệ rồi nhấn xác nhận lại.'
    ],
    manualPage: 1,
    tags: ['961', 'blank field']
  }),
  makeBtaCode({
    code: '962',
    enTitle: 'UNAUTHENTICATED BOTTLE COUNT APPROACHING LIMIT',
    viTitle: 'Số lượng chai chưa xác thực đang tiệm cận giới hạn',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'warning',
    symptoms: 'Cảnh báo sớm khi tỷ lệ chai nạp không quét mã xác thực 2D sắp chạm ngưỡng khóa 40% công suất máy.',
    causes: '1. Nhân viên thường xuyên nạp chai bỏ qua bước quét mã 2D xác thực hoặc đầu đọc mã vạch 2D hoạt động chập chờn.',
    steps: [
      'Nhắc nhở ngay toàn bộ kỹ thuật viên luôn quét mã vạch 2D bioMérieux khi nạp chai mới để tránh kích hoạt khóa hệ thống (Error 963 / 15).',
      'Kiểm tra, vệ sinh mắt đọc đầu quét mã vạch 2D và kiểm tra độ nhạy khi quét nhãn chai.',
      'Nếu đầu đọc 2D bị hỏng không quét được -> liên hệ kỹ sư thay thế/sửa chữa sớm.'
    ],
    manualPage: 1,
    tags: ['962', 'unauthenticated', 'approaching limit', 'authentication']
  }),
  makeBtaCode({
    code: '963',
    enTitle: 'UNAUTHENTICATED BOTTLE COUNT LIMIT EXCEEDED',
    viTitle: 'Đã vượt giới hạn số lượng chai chưa xác thực — Kích hoạt khóa (Lock Code)',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner',
    severity: 'critical',
    symptoms: 'Màn hình bật hộp thoại cảnh báo vượt ngưỡng chai chưa xác thực (40% công suất) kèm mã khóa (Lock Code); nếu chỉ nhấn bỏ qua mà không mở khóa, cảnh báo sẽ lặp lại mỗi 10 phút và kết quả chai chưa xác thực có thể bị giữ (Code 97).',
    causes: '1. Tổng số chai nạp chưa xác thực vượt giới hạn cho phép khi tính năng Bottle Authentication được bật.',
    steps: [
      'Ghi lại chính xác dãy mã Lock Code hiển thị trên hộp thoại màn hình và số Serial máy BACT/ALERT 3D.',
      'Liên hệ ngay đại diện kỹ thuật bioMérieux / Vietmedical (hoặc cổng GCS) cung cấp Lock Code để nhận mã mở khóa (Unlock Code).',
      'Nhập chính xác Unlock Code vào ô yêu cầu trên màn hình và nhấn nút Check để mở khóa.',
      'Kiểm tra lại máy quét mã vạch 2D và đảm bảo mọi chai nạp tiếp theo đều được quét xác thực đầy đủ.'
    ],
    manualPage: 1,
    tags: ['963', 'unauthenticated', 'lock code', 'unlock code', 'limit exceeded']
  }),
  makeBtaCode({
    code: '964',
    enTitle: 'ALGORITHM RECALCULATION CHANGED BOTTLE TEST RESULT TO NEGATIVE',
    viTitle: 'Tính toán lại thuật toán làm đổi kết quả chai sang ÂM TÍNH (Negative)',
    errorGroup: 'operator',
    subsystem: 'Control Module / Display',
    severity: 'warning',
    symptoms: 'Sau khi hệ thống chạy Algorithm Recalculation, trạng thái kết quả của một chai đã thay đổi thành Negative (Âm tính).',
    causes: '1. Thay đổi loại chai, thuật toán hoặc hiệu chuẩn khiến đường cong cũ được phân loại lại thành Âm tính.',
    steps: [
      'Mở Bottle Detail kiểm tra kỹ biểu đồ tăng trưởng (Growth Curve) và đối chiếu màu cảm biến đáy chai (LES) thực tế.',
      'Nếu trước đó đã báo sơ bộ dương tính cho lâm sàng -> đối chiếu với kết quả nhuộm Gram / cấy phân lập đĩa thạch trước khi hiệu đính báo cáo trên LIS.'
    ],
    manualPage: 1,
    tags: ['964', 'recalculation', 'negative']
  }),
  makeBtaCode({
    code: '965',
    enTitle: 'ALGORITHM RECALCULATION CHANGED BOTTLE TEST RESULT TO POSITIVE',
    viTitle: 'Tính toán lại thuật toán làm đổi kết quả chai sang DƯƠNG TÍNH (Positive)',
    errorGroup: 'operator',
    subsystem: 'Control Module / Display',
    severity: 'critical',
    symptoms: 'Sau khi hệ thống chạy Algorithm Recalculation, một chai trước đó chưa báo dương nay được chuyển thành POSITIVE (Dương tính)!',
    causes: '1. Thay đổi loại chai/thuật toán làm ngưỡng đánh giá phát hiện ra dấu hiệu tăng trưởng vi sinh vật trong dữ liệu đọc.',
    steps: [
      'Xử lý ưu tiên ngay như một chai cấy máu DƯƠNG TÍNH: lấy chai kiểm tra cảm biến đáy chai, tiến hành nhuộm Gram và cấy phân lập lên các đĩa thạch ngay lập tức.',
      'Thông báo kết quả nhuộm Gram sơ bộ cho bác sĩ lâm sàng theo quy trình giá trị báo động (Critical Value) nếu phát hiện vi sinh vật.'
    ],
    manualPage: 1,
    tags: ['965', 'recalculation', 'positive', 'critical']
  }),
  makeBtaCode({
    code: '966',
    enTitle: 'ALGORITHM RECALCULATION CHANGED BOTTLE TEST RESULT TO NEGATIVE-TO-DATE',
    viTitle: 'Tính toán lại thuật toán đổi trạng thái chai sang ÂM TÍNH TỚI HIỆN TẠI (Negative-to-Date)',
    errorGroup: 'operator',
    subsystem: 'Control Module / Display',
    severity: 'info',
    symptoms: 'Sau khi tính toán lại thuật toán, chai chuyển về trạng thái đang tiếp tục ủ và chưa ghi nhận tăng trưởng cho đến thời điểm hiện tại (Negative-to-Date).',
    causes: '1. Cập nhật loại chai/thuật toán cho chai vẫn đang nằm trong thời gian ủ chuẩn.',
    steps: [
      'Kiểm tra xem chai vẫn đang nằm đúng trong hốc ủ và biểu đồ đọc có bình thường không.',
      'Tiếp tục để máy ủ đủ thời gian chuẩn (thường 5 ngày) và theo dõi bình thường.'
    ],
    manualPage: 1,
    tags: ['966', 'recalculation', 'negative-to-date']
  }),
  makeBtaCode({
    code: '967',
    enTitle: 'ALGORITHM RECALCULATION ERROR',
    viTitle: 'Lỗi trong quá trình tính toán lại thuật toán (Algorithm Recalculation Error)',
    errorGroup: 'operator',
    subsystem: 'Control Module / Display',
    severity: 'critical',
    symptoms: 'Hệ thống không thể hoàn tất quá trình tính toán lại thuật toán cho một hoặc nhiều chai.',
    causes: '1. Dữ liệu đọc gốc của chai bị thiếu/hỏng hoặc lỗi xung đột phần mềm trong quá trình tính lại.',
    steps: [
      'Xác định chính xác các chai bị ảnh hưởng bởi lỗi 967 trên màn hình chi tiết.',
      'Kiểm tra trực quan màu cảm biến đáy chai (LES) và thực hiện nhuộm Gram + cấy chuyển kiểm tra (subculture) để đảm bảo an toàn kết quả bệnh nhân.',
      'Ghi lại thông tin sự cố và báo kỹ sư kiểm tra phần mềm/cơ sở dữ liệu Control Module.'
    ],
    manualPage: 1,
    tags: ['967', 'recalculation', 'error']
  })
];
