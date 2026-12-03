// Toàn bộ 46 Mã lỗi Chẩn đoán, Sự cố Phần cứng/LED, Lỗi Túi hóa chất & Lỗi Phần mềm/Mạng của BIOFIRE® FILMARRAY® Torch
// Trích xuất chính xác từ:
// - BIOFIRE® FILMARRAY® Torch Operator's Manual CE IVD (EN — lib-fa-sm-en, 85 trang, Chương 2/5/6/7/8)
// - BIOFIRE® FILMARRAY® Torch Hướng dẫn sử dụng (VN — lib-fa-um-vn, 86 trang, Chương 2/5/6/7/8)
// Gồm đủ 3 nhóm:
// - 'instrument' (28 mục): 14 Mã lỗi chẩn đoán chính thức (1012–7003) + 14 Sự cố Phần cứng, LED trạng thái & Kẹt túi
// - 'operator'   (8 mục):  Sự cố Túi hóa chất (Pouch), Mất chân không, Chứng nội (Failed Controls), Rò rỉ & Khử nhiễm
// - 'software'   (10 mục): Cảnh báo Cơ sở dữ liệu (>5.000 lượt), Khởi động lại Base, Máy in, Pouch Module, Ổ đĩa mạng & Xuất Data Bundle

const NOW = '2026-12-03T21:28:00Z';

function makeFaCode({
  code,
  enTitle,
  viTitle,
  errorGroup, // 'instrument' | 'operator' | 'software'
  subsystem,
  severity = 'warning',
  symptoms,
  causes,
  steps,
  vnPage = 74,
  enPage = 73,
  tags = []
}) {
  return {
    id: `filmarray-code-${String(code).replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}`,
    productId: 'filmarray',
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
    manualId: 'lib-fa-um-vn',
    manualPage: vnPage,
    enManualPage: enPage,
    manualRef: `BIOFIRE FilmArray Torch Manual — Bản VN trang ${vnPage} / Bản EN trang ${enPage}`,
    tags: ['filmarray', 'biofire', 'torch', String(code).toLowerCase(), ...tags],
    images: [],
    updatedAt: NOW
  };
}

export const FILMARRAY_ERROR_CODES = [
  // =========================================================================
  // NHÓM 1A: 14 MÃ LỖI CHẨN ĐOÁN CHÍNH THỨC (DIAGNOSTIC ERRORS — EN p.78 / VN p.80)
  // =========================================================================
  makeFaCode({
    code: '1012',
    enTitle: 'Pouch Not Present',
    viTitle: 'Không phát hiện túi hóa chất trong Module',
    errorGroup: 'instrument',
    subsystem: 'Pouch Loading / Sensor',
    severity: 'critical',
    symptoms: 'System Log hoặc thông báo chẩn đoán báo mã lỗi 1012 (Pouch Not Present) — Module không ghi nhận sự hiện diện của túi hóa chất khi nạp hoặc bắt đầu chạy.',
    causes: '1. Túi hóa chất chưa được đẩy vào hết hành trình hoặc bị lệch khay.\n2. Cảm biến phát hiện túi (Pouch sensor) bị treo trạng thái hoặc lỗi truyền thông nội bộ Module.',
    steps: [
      'Ghi lại chính xác mã lỗi 1012, số Serial của System Base, số Serial của Module bị lỗi và số Lot túi hóa chất.',
      'Mở nắp mặt trước gắn nam châm (magnetic front cover) của Module bị ảnh hưởng.',
      'Nhấn và giữ nút Reset trên mặt Module cho đến khi đèn LED trạng thái tắt hoàn toàn.',
      'Quan sát đèn trắng (White Solid) sáng báo hiệu Module đang khởi tạo — quá trình này có thể mất tối đa 2 phút.',
      'Khi đèn chuyển Xanh dương sáng liên tục (Blue Solid — Available), nạp lại túi hóa chất đúng chiều. Nếu lỗi 1012 vẫn lặp lại, xuất Data Bundle từ System Log và liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'pouch not present', 'sensor', 'reset']
  }),
  makeFaCode({
    code: '1014',
    enTitle: 'Failed to Find Run Data',
    viTitle: 'Không tìm thấy dữ liệu chu trình chạy',
    errorGroup: 'instrument',
    subsystem: 'Module Storage / Data',
    severity: 'critical',
    symptoms: 'Mã lỗi chẩn đoán 1014 (Failed to Find Run Data) xuất hiện trong System Log khi phần mềm cố gắng truy xuất dữ liệu lượt chạy từ Module.',
    causes: '1. Chu trình chạy bị gián đoạn bất thường trước khi lưu xong gói dữ liệu trên Module.\n2. Bộ nhớ đệm/truyền thông giữa Module và System Base gặp lỗi đồng bộ.',
    steps: [
      'Ghi nhận mã lỗi 1014 cùng Serial System Base, Serial Module và số Lot túi hóa chất.',
      'Tháo nắp từ tính mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn tắt hoàn toàn.',
      'Chờ tối đa 2 phút trong khi đèn Trắng sáng liên tục để Module khởi tạo lại.',
      'Nếu không có dữ liệu hợp lệ cho mẫu bệnh nhân, cần chuẩn bị túi hóa chất mới để chạy lại mẫu (không bao giờ chạy lại túi đã sử dụng).',
      'Nếu lỗi 1014 tái diễn, xuất System Log / Data Bundle và gửi cho kỹ sư bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'run data', 'failed to find']
  }),
  makeFaCode({
    code: '1015',
    enTitle: 'Failed to Read Run Data',
    viTitle: 'Đọc dữ liệu chu trình chạy thất bại',
    errorGroup: 'instrument',
    subsystem: 'Module Storage / Data',
    severity: 'critical',
    symptoms: 'Mã lỗi chẩn đoán 1015 (Failed to Read Run Data) — System Base tìm thấy tệp nhưng không thể đọc nội dung dữ liệu chu trình từ Module.',
    causes: '1. Dữ liệu chu trình lưu trên Module bị hỏng hoặc đứt gói trong quá trình truyền về System Base.\n2. Lỗi phần cứng bộ nhớ trong Module hoặc cáp kết nối Module – Base.',
    steps: [
      'Ghi lại mã lỗi 1015, số Serial System Base, số Serial Module và Lot túi.',
      'Tháo nắp từ tính mặt trước của Module và nhấn giữ nút Reset đến khi đèn LED tắt.',
      'Chờ đèn Trắng sáng khởi tạo hoàn tất (tối đa 2 phút) đến khi Module chuyển về trạng thái Available.',
      'Kiểm tra lại kết nối cáp giữa Module và System Base nếu lỗi xuất hiện nhiều lần.',
      'Xuất Data Bundle gửi hỗ trợ kỹ thuật bioMérieux nếu lỗi 1015 vẫn tiếp diễn.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'run data', 'failed to read']
  }),
  makeFaCode({
    code: '2003',
    enTitle: 'Thermoboard is not present',
    viTitle: 'Không phát hiện bo mạch luân nhiệt (Thermoboard)',
    errorGroup: 'instrument',
    subsystem: 'Thermocycler / PCR',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 2003 (Thermoboard is not present) — Module tự kiểm tra không nhận diện được bo mạch điều khiển nhiệt PCR (Thermocycler/Thermoboard).',
    causes: '1. Bo mạch Thermoboard bị treo nguồn hoặc mất giao tiếp nội bộ sau một chu trình chạy.\n2. Hỏng phần cứng bo mạch Thermoboard hoặc lỏng dây nguồn/tín hiệu bên trong Module.',
    steps: [
      'Ghi lại mã lỗi 2003, Serial System Base, Serial Module và Lot túi hóa chất.',
      'Tháo nắp nam châm mặt trước của Module bị lỗi, nhấn giữ nút Reset đến khi đèn LED tắt.',
      'Chờ tối đa 2 phút (đèn Trắng sáng liên tục) để Module tự kiểm tra lại phần cứng.',
      'Nếu đèn vẫn báo Đỏ hoặc lỗi 2003 lặp lại: ngừng sử dụng Module đó (đánh dấu tạm ngưng), không tự tháo vỏ máy bên trong.',
      'Xuất Data Bundle và liên hệ kỹ sư bioMérieux để kiểm tra/đổi Module theo quy trình hoàn trả (Appendix A).'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'thermoboard', 'thermocycler', 'pcr']
  }),
  makeFaCode({
    code: '2004',
    enTitle: 'Valve board is not present',
    viTitle: 'Không phát hiện bo mạch điều khiển van (Valve Board)',
    errorGroup: 'instrument',
    subsystem: 'Pneumatics / Valve Board',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 2004 (Valve board is not present) — Module không phát hiện được bo mạch điều khiển hệ thống van khí nén bơm dịch trong túi.',
    causes: '1. Treo mạch điều khiển van khí nén trong Module.\n2. Hỏng bo mạch Valve Board hoặc đứt kết nối nội bộ.',
    steps: [
      'Ghi lại mã lỗi 2004, Serial System Base, Serial Module và Lot túi.',
      'Tháo nắp nam châm mặt trước của Module và nhấn giữ nút Reset cho đến khi đèn LED tắt.',
      'Chờ tối đa 2 phút để đèn Trắng hoàn tất chu trình khởi tạo.',
      'Nếu lỗi 2004 vẫn tiếp diễn sau khi Reset -> ngừng chạy mẫu trên Module này, xuất Data Bundle và liên hệ kỹ sư bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'valve board', 'pneumatics']
  }),
  makeFaCode({
    code: '3001',
    enTitle: 'Valve Board Response Timeout',
    viTitle: 'Hết thời gian phản hồi từ bo mạch van (Valve Board Timeout)',
    errorGroup: 'instrument',
    subsystem: 'Pneumatics / Valve Board',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 3001 (Valve Board Response Timeout) — Bộ điều khiển Module gửi lệnh đến Valve Board nhưng quá thời gian chờ không nhận được phản hồi.',
    causes: '1. Bo mạch van khí bị treo firmware hoặc nhiễu tín hiệu tạm thời.\n2. Lỗi giao tiếp nội bộ hoặc hỏng Valve Board.',
    steps: [
      'Ghi nhận mã lỗi 3001, Serial System Base, Serial Module và Lot túi (hủy bỏ túi đã chạy lỗi, không chạy lại).',
      'Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn tắt.',
      'Chờ đèn Trắng sáng liên tục hoàn tất khởi tạo (tối đa 2 phút).',
      'Nếu lỗi 3001 lặp lại ở lần chạy kế tiếp -> xuất Data Bundle và báo kỹ sư bioMérieux kiểm tra Module.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'valve board', 'timeout']
  }),
  makeFaCode({
    code: '3002',
    enTitle: 'Valve Board Malformed Response',
    viTitle: 'Phản hồi sai cấu trúc từ bo mạch van (Valve Board)',
    errorGroup: 'instrument',
    subsystem: 'Pneumatics / Valve Board',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 3002 (Valve Board Malformed Response) — Gói tín hiệu phản hồi từ Valve Board bị sai định dạng/lỗi truyền thông.',
    causes: '1. Nhiễu điện từ hoặc lỗi tạm thời trên bus giao tiếp của Valve Board.\n2. Hỏng mạch điện tử trên Valve Board.',
    steps: [
      'Ghi nhận mã lỗi 3002, Serial System Base, Serial Module và Lot túi.',
      'Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn tắt hẳn.',
      'Chờ tối đa 2 phút (đèn Trắng sáng liên tục) để khởi tạo lại Module.',
      'Nếu lỗi 3002 tiếp diễn -> xuất Data Bundle và liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'valve board', 'malformed']
  }),
  makeFaCode({
    code: '3003',
    enTitle: 'Valve Board Command Error Response',
    viTitle: 'Bo mạch van trả về lỗi thực thi lệnh',
    errorGroup: 'instrument',
    subsystem: 'Pneumatics / Valve Board',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 3003 (Valve Board Command Error Response) — Valve Board báo không thể thực thi lệnh điều khiển van khí/bơm dịch.',
    causes: '1. Trạng thái lệnh van không đồng bộ do sự cố trong chu trình chạy.\n2. Lỗi van điện từ hoặc hỏng bo mạch Valve Board.',
    steps: [
      'Ghi lại mã lỗi 3003, Serial System Base, Serial Module và Lot túi hóa chất.',
      'Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset đến khi đèn tắt.',
      'Chờ đèn Trắng hoàn tất khởi tạo (tối đa 2 phút).',
      'Nếu lỗi 3003 vẫn tiếp tục xảy ra -> tạm ngưng Module, xuất Data Bundle và liên hệ kỹ sư bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'valve board', 'command error']
  }),
  makeFaCode({
    code: '3004',
    enTitle: 'Thermocycler Board Response Timeout',
    viTitle: 'Hết thời gian phản hồi từ bo mạch luân nhiệt PCR',
    errorGroup: 'instrument',
    subsystem: 'Thermocycler / PCR',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 3004 (Thermocycler Board Response Timeout) — Bộ điều khiển không nhận được phản hồi đúng hạn từ bo mạch luân nhiệt PCR.',
    causes: '1. Bo mạch luân nhiệt bị treo hoặc quá nhiệt do tắc lọc gió làm mát Module.\n2. Hỏng phần cứng Thermocycler Board.',
    steps: [
      'Ghi nhận mã lỗi 3004, Serial System Base, Serial Module và Lot túi.',
      'Kiểm tra và vệ sinh/thay thế lưới lọc khí (air filter) của Module để đảm bảo tản nhiệt tốt (xem Chương 8).',
      'Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn LED tắt.',
      'Chờ đèn Trắng sáng khởi tạo xong (tối đa 2 phút). Nếu lỗi 3004 lặp lại -> xuất Data Bundle và liên hệ bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'thermocycler', 'timeout', 'pcr']
  }),
  makeFaCode({
    code: '3005',
    enTitle: 'Thermocycler Board Malformed Response',
    viTitle: 'Phản hồi sai cấu trúc từ bo mạch luân nhiệt PCR',
    errorGroup: 'instrument',
    subsystem: 'Thermocycler / PCR',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 3005 (Thermocycler Board Malformed Response) — Dữ liệu trả về từ bo mạch luân nhiệt PCR bị lỗi khung truyền.',
    causes: '1. Nhiễu giao tiếp nội bộ hoặc lỗi tạm thời trên Thermocycler Board.\n2. Hỏng phần cứng bo mạch luân nhiệt.',
    steps: [
      'Ghi nhận mã lỗi 3005, Serial System Base, Serial Module và Lot túi.',
      'Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset đến khi đèn tắt.',
      'Chờ đèn Trắng sáng liên tục tối đa 2 phút để khởi tạo lại.',
      'Nếu lỗi 3005 tái diễn -> tạm ngưng sử dụng Module, xuất Data Bundle và liên hệ kỹ sư bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'thermocycler', 'malformed', 'pcr']
  }),
  makeFaCode({
    code: '3006',
    enTitle: 'Thermocycler Board Command Error Response',
    viTitle: 'Bo mạch luân nhiệt PCR trả về lỗi thực thi lệnh',
    errorGroup: 'instrument',
    subsystem: 'Thermocycler / PCR',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 3006 (Thermocycler Board Command Error Response) — Bo mạch luân nhiệt báo lỗi khi thực hiện lệnh gia nhiệt/làm lạnh.',
    causes: '1. Lỗi điều khiển khối nhiệt Peltier hoặc cảm biến nhiệt trong chu trình PCR.\n2. Hỏng bo mạch Thermocycler.',
    steps: [
      'Ghi lại mã lỗi 3006, Serial System Base, Serial Module và Lot túi.',
      'Kiểm tra khe thông gió và lưới lọc khí (air filter) của Module có bị bụi bẩn gây nóng máy hay không.',
      'Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn LED tắt.',
      'Chờ tối đa 2 phút (đèn Trắng) hoàn tất khởi tạo. Nếu lỗi 3006 vẫn tiếp diễn -> xuất Data Bundle và liên hệ bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'thermocycler', 'command error', 'pcr']
  }),
  makeFaCode({
    code: '4001',
    enTitle: 'Pressurization failed',
    viTitle: 'Tăng áp hệ thống khí nén thất bại (Pressurization Failed)',
    errorGroup: 'instrument',
    subsystem: 'Pneumatics / Bladder',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 4001 (Pressurization failed) — Module không đạt được áp suất khí nén yêu cầu để ép dịch qua các buồng phản ứng của túi hóa chất.',
    causes: '1. Túi hóa chất bị rò rỉ hoặc đặt lệch trong buồng ép khí.\n2. Hệ thống bơm khí nén, túi khí (bladder), gioăng kín hoặc cảm biến áp suất trong Module bị rò rỉ/hỏng.',
    steps: [
      'Ghi lại mã lỗi 4001, Serial System Base, Serial Module và Lot túi hóa chất.',
      'Kiểm tra kỹ túi hóa chất sau khi tháo ra xem có dấu hiệu rò rỉ dịch hay không — nếu có rò rỉ, PHẢI thực hiện ngay quy trình khử nhiễm Bleach 10% (Chương 7).',
      'Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn LED tắt.',
      'Chờ tối đa 2 phút (đèn Trắng) cho Module khởi tạo lại.',
      'Nếu lỗi 4001 lặp lại với túi mới -> ngưng dùng Module (khả năng rò khí/hỏng bơm áp suất), xuất Data Bundle và liên hệ kỹ sư bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'pressurization', 'pneumatics', 'bladder', 'leak']
  }),
  makeFaCode({
    code: '7001',
    enTitle: 'Camera Initialization Error',
    viTitle: 'Lỗi khởi tạo Camera quang học (Camera Initialization Error)',
    errorGroup: 'instrument',
    subsystem: 'Optics / Camera',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 7001 (Camera Initialization Error) — Module không thể khởi tạo cảm biến Camera đọc tín hiệu huỳnh quang mảng PCR2.',
    causes: '1. Camera bị treo kết nối nội bộ trong Module.\n2. Hỏng mô-đun Camera hoặc cáp kết nối quang học bên trong Module.',
    steps: [
      'Ghi lại mã lỗi 7001, Serial System Base, Serial Module và Lot túi.',
      'Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn tắt hoàn toàn.',
      'Chờ tối đa 2 phút (đèn Trắng sáng liên tục) để hệ thống khởi tạo lại Camera.',
      'Nếu lỗi 7001 vẫn tiếp diễn sau khi Reset -> ngừng sử dụng Module, xuất Data Bundle và liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'camera', 'optics', 'fluorescence']
  }),
  makeFaCode({
    code: '7003',
    enTitle: 'Failed Excitation Check',
    viTitle: 'Kiểm tra nguồn sáng kích thích huỳnh quang thất bại',
    errorGroup: 'instrument',
    subsystem: 'Optics / LED Excitation',
    severity: 'critical',
    symptoms: 'Lỗi chẩn đoán 7003 (Failed Excitation Check) — Tự kiểm tra cường độ nguồn đèn LED kích thích huỳnh quang (đọc đường cong nóng chảy LC Green Plus) không đạt.',
    causes: '1. Nguồn sáng LED kích thích huỳnh quang suy giảm/hỏng hoặc mạch điều khiển quang học gặp sự cố.\n2. Bẩn/vật cản ở cửa sổ quang học hoặc lỗi khởi tạo tạm thời của Module.',
    steps: [
      'Ghi nhận mã lỗi 7003, Serial System Base, Serial Module và Lot túi.',
      'Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn LED tắt.',
      'Chờ tối đa 2 phút (đèn Trắng sáng liên tục) để Module khởi tạo và tự kiểm tra lại.',
      'Nếu lỗi 7003 tái diễn -> ngừng chạy mẫu trên Module đó, xuất Data Bundle gửi kỹ sư bioMérieux kiểm tra khối quang học.'
    ],
    vnPage: 80,
    enPage: 78,
    tags: ['diagnostic', 'excitation', 'optics', 'led', 'fluorescence']
  }),

  // =========================================================================
  // NHÓM 1B: SỰ CỐ PHẦN CỨNG, ĐÈN LED TRẠNG THÁI & KẸT TÚI (EN pp.27–28, 38, 44, 75–76)
  // =========================================================================
  makeFaCode({
    code: 'LED-OFF',
    enTitle: 'BioFire Torch Module status lights are not on',
    viTitle: 'Đèn trạng thái trên Module Torch không sáng',
    errorGroup: 'instrument',
    subsystem: 'Power / Module Hardware',
    severity: 'critical',
    symptoms: 'Đèn LED trạng thái ở mặt trước của Module BioFire Torch tắt tối hoàn toàn, không hiển thị bất kỳ màu nào.',
    causes: '1. Công tắc nguồn của Module đang tắt.\n2. Dây nguồn bị lỏng, tuột khỏi ổ cắm hoặc ổ điện mất nguồn.\n3. Lỗi bộ nguồn bên trong Module hoặc System Base.',
    steps: [
      'Kiểm tra và bật công tắc nguồn của Module BioFire Torch.',
      'Kiểm tra chặt lại dây nguồn cắm vào Module và ổ cắm tường/UPS.',
      'Thử cắm sang một ổ điện khác đang hoạt động tốt.',
      'Nếu đèn vẫn không sáng -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    vnPage: 76,
    enPage: 75,
    tags: ['led', 'power', 'no light', 'hardware']
  }),
  makeFaCode({
    code: 'LED-RED',
    enTitle: 'BioFire Torch Module status light is Red (Solid)',
    viTitle: 'Đèn trạng thái Module sáng Đỏ liên tục (Solid Red)',
    errorGroup: 'instrument',
    subsystem: 'Module LED / System Base',
    severity: 'critical',
    symptoms: 'Đèn LED mặt trước Module sáng Đỏ liên tục (Red Solid) — báo lỗi nghiêm trọng yêu cầu can thiệp bảo trì hoặc reset hệ thống.',
    causes: '1. Module gặp lỗi phần cứng nội bộ hoặc mất đồng bộ nghiêm trọng với System Base.\n2. Dây cáp kết nối giữa Module và System Base bị lỏng.',
    steps: [
      'Nếu chỉ riêng 1 Module bị đỏ: tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset đến khi đèn tắt, hoặc tắt rồi bật lại nguồn Module đó.',
      'Theo bảng Hardware Troubleshooting: nhấn nút Reset ở mặt sau cụm System Base để khởi động lại hệ thống (lưu ý không thực hiện khi các Module khác đang chạy mẫu quan trọng).',
      'Kiểm tra và cắm chặt lại toàn bộ dây cáp kết nối giữa các Module và System Base.',
      'Chờ đèn Trắng khởi tạo (tối đa 2 phút) chuyển về Xanh dương. Nếu đèn vẫn Đỏ -> ghi lại System Log và liên hệ kỹ sư bioMérieux.'
    ],
    vnPage: 76,
    enPage: 75,
    tags: ['led', 'red', 'solid red', 'reset', 'hardware']
  }),
  makeFaCode({
    code: 'LED-PURPLE',
    enTitle: 'BioFire Torch Module status light is blinking Purple',
    viTitle: 'Đèn trạng thái Module nhấp nháy Tím (Blinking Purple)',
    errorGroup: 'instrument',
    subsystem: 'Module LED / Hardware',
    severity: 'critical',
    symptoms: 'Đèn LED mặt trước Module nhấp nháy màu Tím (Purple Blink) — báo lỗi cần người vận hành can thiệp và reset Module.',
    causes: '1. Xảy ra sự cố cơ khí/phần cứng trên Module trong quá trình vận hành hoặc kết thúc lượt chạy.',
    steps: [
      'Lấy túi hóa chất ra khỏi Module và hủy bỏ túi vào thùng rác thải sinh học (không sử dụng lại túi này).',
      'Tháo nắp nam châm mặt trước (magnetic front cover) của Module bị ảnh hưởng.',
      'Nhấn và giữ nút Reset trên Module cho đến khi đèn LED tắt (hoặc tắt nguồn rồi bật lại Module).',
      'Chờ tối đa 2 phút đèn Trắng khởi tạo chuyển sang Xanh dương (Available). Nếu đèn Tím vẫn nhấp nháy -> liên hệ kỹ sư bioMérieux.'
    ],
    vnPage: 76,
    enPage: 75,
    tags: ['led', 'purple', 'blinking purple', 'reset']
  }),
  makeFaCode({
    code: 'LED-YELLOW',
    enTitle: 'Module LED Yellow Solid or Yellow Blink (Warning)',
    viTitle: 'Đèn Module Vàng liên tục hoặc Nhấp nháy Vàng (Cảnh báo)',
    errorGroup: 'instrument',
    subsystem: 'Module LED / Status',
    severity: 'warning',
    symptoms: 'Đèn LED mặt trước Module sáng Vàng liên tục (Yellow Solid: Module chưa kết nối) hoặc Nhấp nháy Vàng (Yellow Blink: yêu cầu thao tác ngay như nạp túi lạ, nạp đúp 2 lần, hoặc kẹt túi).',
    causes: '1. Yellow Solid: Module chưa kết nối với phần mềm System Base hoặc đang mất cáp.\n2. Yellow Blink: Nạp túi chưa quét barcode (unknown insertion), nạp đúp (double insertion), hoặc kẹt túi (pouch jam).',
    steps: [
      'Nhìn lên màn hình cảm ứng System Base (Dashboard) và bấm vào ô Module có biểu tượng tam giác vàng (Attention) để đọc hướng dẫn cụ thể.',
      'Nếu là Yellow Solid (chưa kết nối): kiểm tra nguồn Module và dây cáp kết nối với System Base.',
      'Nếu là Yellow Blink (unknown/double insertion hoặc pouch jam): làm chính xác theo hướng dẫn hiển thị trên màn hình để đẩy/lấy túi ra (tuyệt đối không dùng vật sắc nhọn chọc vào khe túi).',
      'Sau khi xử lý, kiểm tra đèn chuyển Xanh dương (Blue Solid) mới bắt đầu quy trình quét mã vạch nạp mẫu lại.'
    ],
    vnPage: 28,
    enPage: 28,
    tags: ['led', 'yellow', 'warning', 'unknown insertion', 'double insertion']
  }),
  makeFaCode({
    code: 'HW-NOCONN',
    enTitle: 'Software will not connect to BioFire Torch Module',
    viTitle: 'Phần mềm không kết nối được với Module BioFire Torch',
    errorGroup: 'instrument',
    subsystem: 'Communication / Cables',
    severity: 'critical',
    symptoms: 'Trên Dashboard phần mềm báo biểu tượng Attention ("Module is initializing or is not connected") hoặc không nhận diện được Module.',
    causes: '1. Cáp kết nối (USB/dữ liệu/nguồn) giữa Module và System Base bị lỏng hoặc tiếp xúc kém.\n2. Cổng kết nối trên System Base hoặc Module bị treo sau thời gian dài chạy liên tục.',
    steps: [
      'Kiểm tra tất cả các đầu cắm cáp kết nối giữa Module và cụm System Base.',
      'Đợi các Module khác hoàn tất lượt chạy (nếu có), sau đó tắt nguồn toàn hệ thống.',
      'Rút toàn bộ cáp kết nối ra rồi cắm chặt lại đúng vị trí.',
      'Bật nguồn hệ thống lại và chờ phần mềm tự khởi động kết nối với các Module (đèn Trắng -> Xanh dương).',
      'Lưu ý: Nếu mất kết nối giữa chừng KHI ĐANG CHẠY mẫu, Module vẫn tự hoàn thành chu trình và tự động tải dữ liệu lên lại khi kết nối phục hồi. Nếu vẫn không kết nối được -> liên hệ bioMérieux.'
    ],
    vnPage: 76,
    enPage: 75,
    tags: ['connection', 'module', 'cable', 'dashboard', 'attention']
  }),
  makeFaCode({
    code: 'HW-UNREC',
    enTitle: 'Pouch is not recognized when inserted into or removed from Module',
    viTitle: 'Module không nhận diện khi nạp hoặc rút túi hóa chất',
    errorGroup: 'instrument',
    subsystem: 'Pouch Loading / Sensor',
    severity: 'warning',
    symptoms: 'Đã đẩy túi hóa chất vào khe Module (hoặc đã rút túi ra) nhưng màn hình phần mềm không cập nhật trạng thái nhận/trả túi.',
    causes: '1. Cảm biến khe nạp túi bị treo trạng thái logic.\n2. Túi nạp chưa khớp chốt cơ khí của Module.',
    steps: [
      'Kiểm tra trên màn hình xem đèn Module có đang nhấp nháy Xanh dương (chờ nạp túi) đúng ô Module vừa chọn trên Dashboard không.',
      'Nếu túi vẫn không được nhận diện: tháo nắp nam châm mặt trước của Module bị ảnh hưởng.',
      'Nhấn giữ nút Reset trên Module cho đến khi đèn LED tắt, sau đó chờ tối đa 2 phút (đèn Trắng) để khởi tạo lại.',
      'Nếu lỗi vẫn tiếp diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    vnPage: 76,
    enPage: 75,
    tags: ['pouch not recognized', 'insertion', 'sensor', 'reset']
  }),
  makeFaCode({
    code: 'HW-JAM',
    enTitle: 'Pouch jam in BioFire Torch Module',
    viTitle: 'Kẹt túi hóa chất bên trong khe nạp Module (Pouch Jam)',
    errorGroup: 'instrument',
    subsystem: 'Pouch Loading / Mechanics',
    severity: 'critical',
    symptoms: 'Túi hóa chất bị kẹt trong khe Module, đèn LED nhấp nháy Vàng hoặc Đỏ, màn hình báo không nhận túi do kẹt (Pouch jam) và hiển thị biểu tượng Attention.',
    causes: '1. Túi hóa chất bị cong vênh, nhãn barcode bong tróc/vướng hoặc đẩy lệch hướng vào khe nạp.\n2. Kẹt cơ cấu kẹp/đẩy túi (ejector) bên trong Module.',
    steps: [
      'CẢNH BÁO AN TOÀN (CHƯƠNG 5): TUYỆT ĐỐI KHÔNG đưa bất kỳ vật sắc nhọn nào (kéo, panh, tua-vít...) vào khe nạp để cạy túi bị kẹt vì sẽ làm rách túi gây nhiễm chéo PCR nặng và hỏng Module!',
      'Làm chính xác theo các bước khôi phục (recovery) hiển thị trên màn hình phần mềm BioFire Torch.',
      'Nếu phần mềm yêu cầu reset Module: tháo nắp nam châm mặt trước và nhấn giữ nút Reset đến khi đèn tắt để cơ cấu tự nhả túi.',
      'Nếu túi vẫn bị kẹt cứng không lấy ra được -> ngừng tác động lực mạnh và liên hệ ngay kỹ sư bioMérieux.'
    ],
    vnPage: 76,
    enPage: 75,
    tags: ['pouch jam', 'ket tui', 'jammed', 'sharp object', 'mechanics']
  }),
  makeFaCode({
    code: 'HW-EJECT-IMM',
    enTitle: 'Pouch is ejected immediately after insertion',
    viTitle: 'Túi hóa chất bị đẩy ngược ra ngay lập tức sau khi nạp',
    errorGroup: 'instrument',
    subsystem: 'Pouch Loading / Mechanics',
    severity: 'warning',
    symptoms: 'Vừa đẩy túi vào khe nạp thì Module lập tức tự động nhả túi ra, không giữ túi để chạy.',
    causes: '1. Chưa thực hiện bước quét mã vạch khởi tạo lượt chạy trên phần mềm (hoặc nạp nhầm sang Module khác không đang nhấp nháy Xanh dương).\n2. Lỗi trạng thái cơ cấu nạp hoặc lỏng cáp kết nối Module.',
    steps: [
      'Kiểm tra xem bạn đã quét mã vạch túi và nạp vào đúng Module đang nhấp nháy đèn Xanh dương (Blue Blink) hay chưa.',
      'Tháo nắp nam châm mặt trước của Module bị ảnh hưởng và nhấn giữ nút Reset cho đến khi đèn tắt.',
      'Kiểm tra và cắm chặt lại dây cáp kết nối giữa Module và System Base.',
      'Nếu túi vẫn liên tục bị đẩy ra ngay khi nạp -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    vnPage: 76,
    enPage: 75,
    tags: ['ejected immediately', 'pouch eject', 'insertion']
  }),
  makeFaCode({
    code: 'HW-HARD-INS',
    enTitle: 'Pouch is difficult to insert into BioFire Torch Module',
    viTitle: 'Khó đẩy túi hóa chất vào khe nạp Module',
    errorGroup: 'instrument',
    subsystem: 'Pouch Loading / Mechanics',
    severity: 'warning',
    symptoms: 'Cảm giác vướng nặng, không đẩy mượt túi hóa chất vào khe nạp của Module.',
    causes: '1. Cơ cấu kẹp bên trong Module đang ở vị trí đóng/chưa về vị trí mở chờ nạp.\n2. Đặt ngược chiều túi hóa chất hoặc nhãn dán bị bong cộm.',
    steps: [
      'KHÔNG cố dùng sức ép mạnh túi vào khe để tránh làm rách hoặc kẹt túi.',
      'Kiểm tra đúng chiều nạp của túi hóa chất theo hình minh họa trên màn hình và mặt trước Module.',
      'Tháo nắp nam châm mặt trước của Module bị ảnh hưởng và nhấn giữ nút Reset đến khi đèn LED tắt để đưa cơ cấu về vị trí chờ mở.',
      'Chờ đèn Trắng -> Xanh dương rồi thử nạp lại nhẹ nhàng. Nếu vẫn vướng -> liên hệ bioMérieux.'
    ],
    vnPage: 76,
    enPage: 75,
    tags: ['difficult to insert', 'pouch loading', 'mechanics']
  }),
  makeFaCode({
    code: 'HW-NO-EJECT',
    enTitle: 'Pouch does not eject from Module after run',
    viTitle: 'Túi hóa chất không tự nhả ra sau khi chạy xong',
    errorGroup: 'instrument',
    subsystem: 'Pouch Loading / Ejector',
    severity: 'warning',
    symptoms: 'Chu trình xét nghiệm đã báo hoàn tất (Finished) nhưng túi hóa chất vẫn bị giữ bên trong Module, không tự đẩy ra ngoài.',
    causes: '1. Cơ cấu nhả túi (ejector) bị treo lệnh sau khi kết thúc chu trình.\n2. Module cần khởi động lại để đưa chốt kẹp về vị trí mở.',
    steps: [
      'Kiểm tra trên màn hình xác nhận chu trình đã thực sự kết thúc (không còn đang chạy hay đang ở trạng thái Abort — lưu ý Abort mất tới 5 phút).',
      'Tháo nắp nam châm mặt trước của Module bị ảnh hưởng.',
      'Nhấn và giữ nút Reset cho đến khi đèn LED tắt, sau đó chờ Module khởi tạo (đèn Trắng tối đa 2 phút) để tự nhả túi ra.',
      'KHÔNG dùng vật sắc nhọn kéo túi. Nếu túi vẫn không nhả ra -> liên hệ ngay hỗ trợ kỹ thuật bioMérieux.'
    ],
    vnPage: 76,
    enPage: 75,
    tags: ['does not eject', 'after run', 'ejector', 'reset']
  }),
  makeFaCode({
    code: 'HW-CRASH',
    enTitle: 'Software on the System Base crashes',
    viTitle: 'Phần mềm trên cụm điều khiển System Base bị treo/sập',
    errorGroup: 'instrument',
    subsystem: 'System Base / Software',
    severity: 'critical',
    symptoms: 'Màn hình cảm ứng System Base bị đơ, đứng hình hoặc phần mềm BioFire Torch tự thoát/sập đột ngột.',
    causes: '1. System Base chạy liên tục quá lâu không khởi động lại hàng tuần.\n2. Cơ sở dữ liệu quá đầy (>5.000 lượt chưa Archive) hoặc lỗi phần mềm hệ điều hành.',
    steps: [
      'Lưu ý quan trọng: Các Module đang chạy mẫu sẽ TIẾP TỤC hoàn thành chu trình độc lập và tự tải dữ liệu về khi System Base khởi động lại xong.',
      'Nhấn nút Reset nằm ở mặt sau của cụm System Base (System Base Reset button) để khởi động lại hệ thống.',
      'Chờ màn hình tắt rồi bật nguồn lại (nếu thực hiện Shutdown hoàn toàn: nhấn nút Reset mặt sau -> chờ màn hình tối hẳn -> gạt công tắc nguồn Off rồi On).',
      'Sau khi lên lại, kiểm tra thực hiện Archive Runs định kỳ và khởi động lại Base mỗi tuần 1 lần. Nếu hay bị treo -> liên hệ bioMérieux.'
    ],
    vnPage: 77,
    enPage: 75,
    tags: ['crash', 'freeze', 'system base', 'reset button']
  }),
  makeFaCode({
    code: 'HW-OVERTIME',
    enTitle: 'Dashboard Status: Overtime (Run exceeded expected time)',
    viTitle: 'Chu trình chạy vượt thời gian dự kiến (Overtime)',
    errorGroup: 'instrument',
    subsystem: 'Dashboard / Run Execution',
    severity: 'warning',
    symptoms: 'Trên Dashboard, ô Module hiển thị trạng thái "Overtime" thay vì đếm ngược thời gian còn lại (Time Remaining).',
    causes: '1. Chu trình nhiệt PCR hoặc bước phân tích kéo dài hơn thời gian tiêu chuẩn dự kiến của túi.\n2. Module có thể đang xử lý chậm hoặc sắp bị treo (Stalled).',
    steps: [
      'Bấm vào ô Module trên Dashboard để xem chi tiết trạng thái tiến trình.',
      'Chờ thêm một khoảng thời gian ngắn xem chu trình có tự chuyển sang Finished hay báo lỗi cụ thể không.',
      'Nếu Module treo kéo dài (Stalled) và không thể tự hoàn tất: chọn Abort để dừng chu trình (lưu ý quá trình Abort có thể mất tới 5 phút; túi đã Abort phải hủy bỏ, không chạy lại).',
      'Reset Module sau khi lấy túi ra và kiểm tra System Log để xem có mã lỗi chẩn đoán (1012–7003) kèm theo không.'
    ],
    vnPage: 44,
    enPage: 44,
    tags: ['overtime', 'stalled', 'dashboard', 'run time']
  }),
  makeFaCode({
    code: 'HW-RESET',
    enTitle: 'Remove the magnetic front cover from the Module and press the Reset button',
    viTitle: 'Yêu cầu tháo nắp mặt trước & nhấn nút Reset Module',
    errorGroup: 'instrument',
    subsystem: 'Module Hardware / Recovery',
    severity: 'warning',
    symptoms: 'Màn hình hiển thị hộp thoại lỗi: "Remove the magnetic front cover from the Module and press the Reset button. A white light on the Module indicates initialization which may take up to 2 minutes."',
    causes: '1. Module tự chẩn đoán phát hiện trạng thái lỗi cần đặt lại phần cứng về ban đầu.',
    steps: [
      'Xác định đúng Module đang báo lỗi trên Dashboard.',
      'Dùng tay kéo tháo nhẹ nắp mặt trước gắn nam châm (magnetic front cover) của Module đó.',
      'Nhấn và giữ nút Reset nằm ngay phía sau nắp cho đến khi đèn LED trạng thái tắt hoàn toàn.',
      'Đậy lại nắp nam châm và chờ tối đa 2 phút trong khi đèn Trắng sáng liên tục (khởi tạo) cho tới khi chuyển Xanh dương (Available).',
      'Nếu thông báo vẫn xuất hiện lặp lại -> ghi nhận nội dung System Log và liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    vnPage: 77,
    enPage: 76,
    tags: ['magnetic front cover', 'reset button', 'white light', '2 minutes']
  }),
  makeFaCode({
    code: 'HW-RUN-ERR',
    enTitle: 'The FilmArray Torch encountered an error during the run. The test results are invalid.',
    viTitle: 'Lỗi phát sinh trong chu trình chạy — Kết quả không hợp lệ (Invalid)',
    errorGroup: 'instrument',
    subsystem: 'Run Execution / Self-Diagnostic',
    severity: 'critical',
    symptoms: 'Màn hình báo: "The FilmArray Torch encountered an error during the run. The test results are invalid. Please see the System Log for details." Kèm đèn LED trên Module nhấp nháy Xanh lá nhanh (fast blinking green).',
    causes: '1. Hệ thống tự chẩn đoán phát hiện lỗi phần cứng (van khí, áp suất, luân nhiệt, quang học) hoặc lỗi túi giữa chu trình.',
    steps: [
      'Khi đèn Module nhấp nháy Xanh lá nhanh, lấy túi hóa chất ra khỏi Module và hủy bỏ vào thùng rác thải sinh học (KHÔNG chạy lại túi này).',
      'Sau khi rút túi ra, Module sẽ tự chuyển về trạng thái Available.',
      'Vào Settings -> System Log -> bấm dấu cộng (+) tại dòng lỗi để xem mã lỗi chẩn đoán cụ thể (1012–7003) và tra cứu trong mục này.',
      'Chuẩn bị túi hóa chất mới để chạy lại mẫu bệnh phẩm trên Module đang ổn định.',
      'Nếu lỗi tiếp diễn -> xuất Data Bundle (Browse Runs -> View Report -> Actions -> Export Data Bundle) và gửi kỹ sư bioMérieux.'
    ],
    vnPage: 77,
    enPage: 76,
    tags: ['error during the run', 'invalid', 'system log', 'fast blinking green']
  }),

  // =========================================================================
  // NHÓM 2: TÚI HÓA CHẤT (POUCH), CHỨNG NỘI & KHỬ NHIỄM (8 MỤC — EN pp.40, 69–74)
  // =========================================================================
  makeFaCode({
    code: 'POUCH-PACK',
    enTitle: 'Pouch packaging is not sealed tightly around pouch canister',
    viTitle: 'Bao bì bọc ngoài hộp túi hóa chất không ôm kín (mất chân không vỏ)',
    errorGroup: 'operator',
    subsystem: 'Pouch / Vacuum Packaging',
    severity: 'warning',
    symptoms: 'Khi lấy hộp túi hóa chất BioFire ra khỏi hộp kit, màng bọc chân không bên ngoài không bó sát vào hộp đựng túi (canister).',
    causes: '1. Bao bì bảo vệ bên ngoài bị mất chân không trong quá trình vận chuyển hoặc bảo quản.',
    steps: [
      'Vẫn có thể thử nạp dung dịch hoàn nguyên (Hydration Solution) vào túi theo quy trình chuẩn.',
      'Quan sát xem túi có tự động hút sạch dung dịch hoàn nguyên vào bên trong không.',
      'Nếu bước hoàn nguyên (hydration) diễn ra thành công bình thường -> tiếp tục nạp mẫu và chạy xét nghiệm như bình thường.',
      'Nếu túi KHÔNG tự hút dung dịch hoàn nguyên -> hủy bỏ ngay túi đó và lấy một túi mới để chạy mẫu.'
    ],
    vnPage: 74,
    enPage: 73,
    tags: ['pouch packaging', 'canister', 'vacuum', 'hydration']
  }),
  makeFaCode({
    code: 'POUCH-NOVAC',
    enTitle: 'Pouch does not automatically draw Hydration Solution or sample mix into pouch when loading',
    viTitle: 'Túi hóa chất không tự hút dung dịch hoàn nguyên hoặc hỗn hợp mẫu',
    errorGroup: 'operator',
    subsystem: 'Pouch / Vacuum Loading',
    severity: 'critical',
    symptoms: 'Khi cắm ống tiêm Hydration Solution (cổng xanh dương) hoặc Sample Injection Vial (cổng đỏ) vào trạm nạp Pouch Loading Station, chất lỏng không được hút tự động vào túi.',
    causes: '1. Túi hóa chất đã bị mất chân không bên trong (Loss of vacuum in pouch).\n2. Thao tác ấn ống tiêm chưa nghe tiếng "tách" thủng màng niêm phong (seal).',
    steps: [
      'Kiểm tra xem ống tiêm/vial đã được ấn thẳng xuống dứt khoát hết hành trình để xuyên thủng màng seal cổng nạp chưa.',
      'Lưu ý: Tuyệt đối không dùng lực ép piston mạnh nếu túi thực sự đã mất chân không.',
      'Nếu túi đã mất chân không và không tự hút dung dịch -> HỦY BỎ ngay túi hóa chất này và sử dụng một túi hoàn toàn mới (kèm bộ Sample Buffer & Hydration mới) để xét nghiệm mẫu.',
      'Ghi lại số Lot túi bị mất chân không để phản hồi bioMérieux nếu xảy ra nhiều túi trong cùng hộp.'
    ],
    vnPage: 74,
    enPage: 73,
    tags: ['loss of vacuum', 'hydration solution', 'sample mix', 'loading station']
  }),
  makeFaCode({
    code: 'POUCH-CTRL',
    enTitle: 'Failed Controls (RNA Process Control / PCR2 Control Failed)',
    viTitle: 'Lỗi chứng nội trong túi (Failed Controls — Kết quả Invalid)',
    errorGroup: 'operator',
    subsystem: 'Internal Controls / QC',
    severity: 'critical',
    symptoms: 'Báo cáo kết quả hiển thị Controls: "Failed" (RNA Process Control hoặc PCR2 Control không đạt) khiến toàn bộ kết quả tác nhân bị báo "Invalid".',
    causes: '1. Dung dịch Hydration Solution chưa được nạp vào hoặc không được hút vào túi.\n2. Hỗn hợp mẫu bệnh phẩm (Sample mix) chưa được nạp vào hoặc không được hút vào túi.\n3. Chất ức chế PCR quá mạnh trong mẫu (máu đông, đờm quá đặc/nhầy không đúng hướng dẫn IFU Panel).\n4. Lỗi túi hóa chất hoặc lỗi Module BioFire Torch.',
    steps: [
      'Kiểm tra lại thao tác nạp mẫu & đúng loại bệnh phẩm/thể tích theo IFU của từng Panel (RP2.1plus, BCID2, GI, ME, JI, Pneumonia plus — mở nhanh ở nút IFU Hóa chất).',
      'Xác nhận đã nạp đủ cả Hydration Solution (cổng xanh dương) VÀ hỗn hợp Sample Buffer + bệnh phẩm (cổng đỏ), và nạp túi vào máy trong vòng 30 phút sau khi chuẩn bị.',
      'Sử dụng một túi hóa chất MỚI hoàn toàn để chạy lại mẫu bệnh phẩm.',
      'Vào View Control Results trên phần mềm để kiểm tra xu hướng Tm/Control của Module đó.',
      'Nếu chứng nội TIẾP TỤC thất bại ở lần chạy lại (đặc biệt trên cùng 1 Module) -> xuất Data Bundle và liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    vnPage: 75,
    enPage: 74,
    tags: ['failed controls', 'rna process control', 'pcr2 control', 'invalid', 'qc']
  }),
  makeFaCode({
    code: 'POUCH-VOL',
    enTitle: 'Inadequate volume in Hydration Solution or Sample Buffer vials/ampoules',
    viTitle: 'Thiếu thể tích trong ống Hydration Solution hoặc ống Sample Buffer',
    errorGroup: 'operator',
    subsystem: 'Reagents / Buffer Vials',
    severity: 'warning',
    symptoms: 'Quan sát trước khi nạp thấy lượng dung dịch trong ống tiêm Hydration Solution hoặc ống Sample Buffer ít hơn bình thường rõ rệt hoặc gần cạn.',
    causes: '1. Ống dung dịch bị bay hơi hoặc rò rỉ trong quá trình vận chuyển/lưu kho (bảo quản sai nhiệt độ phòng 15–25°C hoặc nứt ống).',
    steps: [
      'KHÔNG sử dụng ống Hydration Solution hoặc ống Sample Buffer bị thiếu thể tích để tránh gây lỗi Failed Controls.',
      'Hủy bỏ ngay các ống bị thiếu thể tích/rò rỉ.',
      'Lấy bộ ống mới nguyên vẹn (kiểm tra hạn dùng và điều kiện bảo quản 15–25°C) để chuẩn bị mẫu.'
    ],
    vnPage: 75,
    enPage: 74,
    tags: ['inadequate volume', 'hydration', 'sample buffer', 'evaporation', 'leakage']
  }),
  makeFaCode({
    code: 'POUCH-USED',
    enTitle: 'The pouch has already been run - a pouch can only be used once',
    viTitle: 'Túi hóa chất này đã từng được chạy trước đó (chỉ dùng 1 lần)',
    errorGroup: 'operator',
    subsystem: 'Pouch / Barcode Tracking',
    severity: 'warning',
    symptoms: 'Khi quét mã vạch túi hóa chất, phần mềm hiện cảnh báo: "The pouch has already been run - a pouch can only be used once."',
    causes: '1. Nhầm lẫn lấy lại túi hóa chất đã chạy xong hoặc túi đã bị Abort trước đó.\n2. Số Serial trên mã vạch túi đã tồn tại trong cơ sở dữ liệu hệ thống.',
    steps: [
      'Hủy bỏ ngay túi hóa chất đã sử dụng vào thùng rác thải sinh học nguy hại.',
      'Lấy một túi hóa chất hoàn toàn mới chưa bóc tem, quét lại mã vạch và chuẩn bị lại mẫu.'
    ],
    vnPage: 75,
    enPage: 74,
    tags: ['already been run', 'single use', 'barcode']
  }),
  makeFaCode({
    code: 'POUCH-LEAK',
    enTitle: 'Pouch Leakage Decontamination & Negative Control Verification',
    viTitle: 'Sự cố rò rỉ túi hóa chất & Quy trình khử nhiễm Bleach 10% + Kiểm tra mẫu âm',
    errorGroup: 'operator',
    subsystem: 'Biosafety / Decontamination',
    severity: 'critical',
    symptoms: 'Phát hiện chất lỏng/hóa chất rò rỉ ra ngoài túi trong lúc nạp trên Pouch Loading Station hoặc bên trong/ngoài Module BioFire Torch (nguy cơ nhiễm chéo amplicon PCR dương tính giả cực cao!).',
    causes: '1. Túi hóa chất bị rách, thủng, biến dạng hoặc vỡ niêm phong khi ép áp suất trong Module.',
    steps: [
      'Đeo đồ bảo hộ (PPE) sạch gồm áo choàng phòng lab và găng tay mới; lập tức ngăn không cho ai sử dụng Module và khu vực nghi nhiễm cho đến khi khử nhiễm xong.',
      'Hủy bỏ túi bị rò rỉ vào thùng rác thải sinh học; tháo bỏ găng tay & áo choàng có nguy cơ nhiễm và thay bộ PPE sạch hoàn toàn mới.',
      'CHỈ sử dụng dung dịch thuốc tẩy Bleach 10% mới pha (1 phần thuốc tẩy : 9 phần nước), nước cất và/hoặc DNAZap để khử nhiễm Module và trạm nạp Pouch Loading Station (Chương 7 — chỉ tháo nắp mặt trước để vệ sinh bên dưới khi có sự cố nhiễm bẩn/rò rỉ). Lau lại bằng nước cất sạch.',
      'KIỂM TRA CHỨC NĂNG SAU KHỬ NHIỄM (BẮT BUỘC): Chuẩn bị 1 túi mới sử dụng nước vô trùng / nước cấp phân tử (molecular grade water) làm mẫu âm tính để chạy kiểm tra trên Module vừa khử nhiễm.',
      'Nếu lượt chạy mẫu nước thành công và TẤT CẢ kết quả đều Âm tính -> được phép đưa Module vào sử dụng lại bình thường. Nếu xuất hiện dương tính bất thường hoặc chạy lỗi -> ngừng sử dụng và liên hệ ngay bioMérieux.'
    ],
    vnPage: 70,
    enPage: 69,
    tags: ['pouch leakage', 'ro ri', 'decontamination', 'bleach 10%', 'dnazap', 'negative check', 'contamination']
  }),
  makeFaCode({
    code: 'POUCH-SCAN',
    enTitle: 'Barcode will not scan',
    viTitle: 'Máy quét mã vạch không đọc được barcode trên túi hóa chất',
    errorGroup: 'operator',
    subsystem: 'Barcode Scanner / Input',
    severity: 'info',
    symptoms: 'Đưa mã vạch túi hóa chất hoặc nhãn Sample ID vào máy quét nhưng hệ thống không nhận hoặc không kêu bíp.',
    causes: '1. Nhãn mã vạch bị nhòe, rách, lóa sáng hoặc quét quá gần/quá xa.\n2. Cáp máy quét mã vạch (USB) bị lỏng.',
    steps: [
      'Thử điều chỉnh khoảng cách/góc quét hoặc kiểm tra đầu cắm cáp máy quét mã vạch vào System Base.',
      'Nhập thủ công (Manually input) số Serial túi (Pouch Serial Number) và số Lô (Lot Number) in trên nhãn túi hóa chất trực tiếp trên màn hình cảm ứng.',
      'Nếu máy quét hoàn toàn không hoạt động với mọi mã vạch -> liên hệ kỹ thuật kiểm tra thay thế đầu đọc barcode.'
    ],
    vnPage: 77,
    enPage: 75,
    tags: ['barcode', 'scanner', 'manual input', 'serial', 'lot']
  }),
  makeFaCode({
    code: 'POUCH-ABORT',
    enTitle: 'Abort Run / Attempt to leave workflow warning',
    viTitle: 'Hủy chu trình đang chạy (Abort) hoặc thoát quy trình nạp túi giữa chừng',
    errorGroup: 'operator',
    subsystem: 'Workflow / Run Control',
    severity: 'info',
    symptoms: 'Người vận hành cần dừng một lượt chạy đang thực hiện (Abort Run) hoặc màn hình cảnh báo: "An attempt to leave the workflow has been made. If a pouch has been inserted the pouch will be ejected..."',
    causes: '1. Nhập nhầm Sample ID / phát hiện sai mẫu cần dừng khẩn cấp.\n2. Chạm nút rời khỏi màn hình Run Setup trước khi bắt đầu chu trình chạy.',
    steps: [
      'THOÁT TRƯỚC KHI BẮT ĐẦU CHẠY (Run Setup): Bấm Yes để thoát workflow; nếu túi đã đẩy vào Module nhưng CHƯA bắt đầu chạy, Module sẽ nhả túi ra và túi đó VẪN CÓ THỂ dùng lại để bắt đầu quy trình nạp mới.',
      'HỦY CHU TRÌNH ĐANG CHẠY (Abort Run): Chọn Module trên Dashboard -> bấm Abort. Lưu ý quá trình Abort có thể mất tới 5 phút mới hoàn tất.',
      'QUAN TRỌNG: Mọi dữ liệu của lượt chạy bị Abort sẽ không thể phân tích, lượt chạy bị Abort KHÔNG THỂ khởi động lại và túi hóa chất đã bị Abort PHẢI hủy bỏ hoàn toàn (không bao giờ chạy lại).'
    ],
    vnPage: 41,
    enPage: 40,
    tags: ['abort', 'leave workflow', 'cancel run', '5 minutes']
  }),

  // =========================================================================
  // NHÓM 3: PHẦN MỀM, CƠ SỞ DỮ LIỆU, MÁY IN & Ổ ĐĨA MẠNG (10 MỤC — EN pp.60–61, 74, 77–80)
  // =========================================================================
  makeFaCode({
    code: 'SW-DB5000',
    enTitle: 'FilmArray Torch database has more than 5,000 runs on it',
    viTitle: 'Cơ sở dữ liệu vượt quá 5.000 lượt chạy — cần lưu trữ Archive',
    errorGroup: 'software',
    subsystem: 'Database / Archive',
    severity: 'warning',
    symptoms: 'Màn hình hiển thị cảnh báo: "FilmArray Torch database has more than 5,000 runs on it. Please use the Archive feature within Settings to remove runs from the database..."',
    causes: '1. Không thực hiện thao tác lưu trữ dữ liệu định kỳ hàng tháng (monthly archives) khiến cơ sở dữ liệu vượt ngưỡng 5.000 lượt chạy, làm chậm hoặc dễ treo phần mềm.',
    steps: [
      'Kết nối USB / ổ cứng ngoài hoặc kiểm tra đường dẫn thư mục mạng lưu trữ theo chính sách lưu hồ sơ của phòng xét nghiệm.',
      'Vào mục Settings trên thanh công cụ -> chọn tính năng Archive Runs.',
      'Chọn khoảng thời gian các lượt chạy cũ cần lưu trữ và thực hiện Archive (tính năng Archive chạy nền nên KHÔNG làm gián đoạn khả năng chạy mẫu trên các Module).',
      'Duy trì thói quen Archive định kỳ mỗi tháng 1 lần. Nếu cần hỗ trợ -> liên hệ kỹ sư bioMérieux.'
    ],
    vnPage: 75,
    enPage: 74,
    tags: ['database', '5000 runs', 'archive', 'settings']
  }),
  makeFaCode({
    code: 'SW-RESTART',
    enTitle: 'The FilmArray Torch Base has not been restarted for <n> days',
    viTitle: 'Cảnh báo cụm System Base chưa khởi động lại quá 15 ngày',
    errorGroup: 'software',
    subsystem: 'System Base / Maintenance',
    severity: 'info',
    symptoms: 'Cảnh báo định kỳ: "The FilmArray Torch Base has not been restarted for <n> days. Please restart the base soon." (xuất hiện từ ngày thứ 15 và lặp lại mỗi ngày cho đến khi khởi động lại).',
    causes: '1. Hệ thống BioFire Torch chạy liên tục quá 15 ngày mà chưa thực hiện bảo trì khởi động lại hàng tuần theo khuyến cáo của hãng.',
    steps: [
      'Nhấn nút OK để đóng tạm hộp thoại cảnh báo.',
      'Khi các Module hoàn tất lượt chạy (trạng thái rảnh Available), thực hiện khởi động lại System Base (khuyến cáo định kỳ mỗi tuần 1 lần).',
      'Cách khởi động lại chuẩn: nhấn nút Reset ở mặt sau System Base (hoặc chờ màn hình tắt hẳn rồi gạt công tắc nguồn Off -> On).'
    ],
    vnPage: 76,
    enPage: 74,
    tags: ['restart', '15 days', 'weekly maintenance', 'system base']
  }),
  makeFaCode({
    code: 'SW-PRINT',
    enTitle: 'Auto Print Error / Printer Error. The report could not be printed',
    viTitle: 'Lỗi in tự động hoặc không thể in phiếu kết quả xét nghiệm',
    errorGroup: 'software',
    subsystem: 'Printer / Reporting',
    severity: 'warning',
    symptoms: 'Xuất hiện thông báo "Auto Print Error. There is an error auto printing reports. See the System Log for details of affected runs." hoặc "Printer Error. The report could not be printed."',
    causes: '1. Phần mềm BioFire Torch không tìm thấy máy in mặc định (default printer).\n2. Máy in mất nguồn, hết giấy, kẹt giấy, tuột cáp USB hoặc mất kết nối mạng LAN.',
    steps: [
      'Kiểm tra nguồn điện, giấy in và cáp kết nối USB/mạng LAN của máy in.',
      'Vào Settings -> Print Options trên thanh công cụ để chọn lại đúng máy in mặc định (default printer).',
      'Nếu máy in mới chưa được cài đặt: vào chế độ Admin Mode để thêm và thiết lập lại máy in mặc định.',
      'Mở System Log để xem danh sách các lượt chạy bị lỗi in tự động và tiến hành in lại báo cáo từ mục Browse Runs.'
    ],
    vnPage: 75,
    enPage: 74,
    tags: ['printer', 'auto print', 'print options', 'report']
  }),
  makeFaCode({
    code: 'SW-RECOVER',
    enTitle: 'Data Recovered. Data has been recovered from a FilmArray Torch Module that could not be processed.',
    viTitle: 'Dữ liệu khôi phục từ Module nhưng không thể xử lý',
    errorGroup: 'software',
    subsystem: 'Data Recovery / System Log',
    severity: 'critical',
    symptoms: 'Màn hình thông báo: "Data Recovered. Data has been recovered from a FilmArray Torch Module that could not be processed. Please see the System Log for details."',
    causes: '1. Module từng mất kết nối với System Base giữa chu trình chạy và khi kết nối lại, tệp dữ liệu thu hồi bị lỗi cấu trúc/không tương thích để phân tích.',
    steps: [
      'Vào Settings -> System Log -> nhấn dấu cộng (+) để xem chi tiết lỗi kỹ thuật kèm theo.',
      'Làm theo chỉ dẫn hiển thị trong thông báo lỗi trên màn hình.',
      'Xuất Data Bundle (nếu lượt chạy xuất hiện trong Browse Runs) và liên hệ hỗ trợ kỹ thuật bioMérieux để kiểm tra khả năng đọc dữ liệu.',
      'Chuẩn bị túi mới để chạy lại mẫu nếu cần trả kết quả lâm sàng kịp thời.'
    ],
    vnPage: 78,
    enPage: 77,
    tags: ['data recovered', 'could not be processed', 'system log']
  }),
  makeFaCode({
    code: 'SW-NOPOUCHMOD',
    enTitle: 'Run data was retrieved but cannot be analyzed because the <pouch type> pouch module was not installed',
    viTitle: 'Chưa cài đặt hoặc đang tắt Pouch Module cho loại túi hóa chất vừa chạy',
    errorGroup: 'software',
    subsystem: 'Pouch Modules / Software',
    severity: 'warning',
    symptoms: 'Màn hình báo: "Run data was retrieved but cannot be analyzed because the <pouch type> pouch module was not installed in the software."',
    causes: '1. Gói phần mềm định nghĩa Panel (Pouch Module — VD: RP2.1plus, BCID2, GI, ME, JI, Pneumonia plus) chưa được cài trên System Base hoặc đang bị chuyển sang trạng thái Inactive.\n2. Quét nhầm mã vạch của loại túi khác.',
    steps: [
      'Xác nhận lại đúng loại túi hóa chất (Panel) đang sử dụng và kiểm tra xem mã vạch vừa quét có chính xác không.',
      'Vào Settings -> Pouch Modules trên thanh công cụ để kiểm tra danh sách các Pouch Module đã cài.',
      'Nếu Pouch Module đã có trong danh sách nhưng đang tắt (Inactive) -> gạt công tắc trượt (Active slider) sang trạng thái Active.',
      'Nếu chưa được cài đặt -> cắm USB chứa bộ cài Pouch Module chính hãng từ bioMérieux vào cổng USB trên System Base -> chọn Install New Pouch -> bấm Install.',
      'Liên hệ kỹ sư bioMérieux nếu bạn chưa có file cài đặt Pouch Module tương ứng.'
    ],
    vnPage: 78,
    enPage: 77,
    tags: ['pouch module', 'not installed', 'inactive', 'usb', 'panel']
  }),
  makeFaCode({
    code: 'NET-CRED',
    enTitle: 'Map Network Drive Error: Credentials could not be validated',
    viTitle: 'Lỗi ánh xạ ổ đĩa mạng — Sai tài khoản/mật khẩu miền (Credentials Invalid)',
    errorGroup: 'software',
    subsystem: 'Network / Shared Drive',
    severity: 'warning',
    symptoms: 'Hộp thoại Map Network Drive Error báo: "Credentials could not be validated. Please verify path and credentials are valid."',
    causes: '1. Nhập sai tên đăng nhập (domain username), mật khẩu (password) hoặc sai tên miền (domain) của thư mục chia sẻ mạng.\n2. Tài khoản mạng đã hết hạn hoặc bị khóa bởi IT bệnh viện.',
    steps: [
      'Kiểm tra lại chính xác đường dẫn mạng (UNC path), định dạng domain\\username và mật khẩu (chú ý chữ hoa/thường).',
      'Nhập lại thông tin xác thực hợp lệ.',
      'Nếu vẫn từ chối đăng nhập -> liên hệ bộ phận IT bệnh viện xác minh quyền truy cập thư mục chia sẻ của tài khoản.'
    ],
    vnPage: 78,
    enPage: 77,
    tags: ['network drive', 'credentials', 'map drive', 'password']
  }),
  makeFaCode({
    code: 'NET-PATH',
    enTitle: 'Map Network Drive Error: One or more directories in the path do not exist',
    viTitle: 'Lỗi ánh xạ ổ đĩa mạng — Đường dẫn máy chủ hoặc thư mục không tồn tại',
    errorGroup: 'software',
    subsystem: 'Network / Shared Drive',
    severity: 'warning',
    symptoms: 'Hộp thoại báo: "Unable to map to the specified network path as one or more directories in the path do not exist. Please verify the network path is valid."',
    causes: '1. Nhập sai tên máy chủ (server name/IP) hoặc sai tên thư mục gốc chia sẻ.\n2. Thư mục chia sẻ trên máy chủ đã bị đổi tên hoặc xóa.',
    steps: [
      'Kiểm tra lại chính xác tên máy chủ/IP và tên thư mục chia sẻ còn tồn tại trên mạng LAN bệnh viện.',
      'Nhập lại đường dẫn hợp lệ (VD: \\\\ServerName\\SharedFolder) cùng tài khoản/mật khẩu.'
    ],
    vnPage: 78,
    enPage: 77,
    tags: ['network path', 'directory does not exist', 'map drive', 'server']
  }),
  makeFaCode({
    code: 'NET-FW',
    enTitle: 'Map Network Drive Error: Verify that your firewall allows shared folder access',
    viTitle: 'Lỗi ánh xạ ổ đĩa mạng — Tường lửa (Firewall) chặn truy cập thư mục chia sẻ',
    errorGroup: 'software',
    subsystem: 'Network / Firewall',
    severity: 'warning',
    symptoms: 'Hộp thoại Map Network Drive Error báo: "Unable to map to the specified network path. Please verify that your firewall allows shared folder access."',
    causes: '1. Tường lửa (Firewall) trên máy chủ hoặc hệ thống mạng bệnh viện đang chặn giao thức chia sẻ tệp (SMB).',
    steps: [
      'Phối hợp với bộ phận IT bệnh viện kiểm tra và mở quyền truy cập thư mục chia sẻ (SMB/File Sharing) qua tường lửa cho địa chỉ IP của BioFire Torch.',
      'Sau khi tường lửa cho phép truy cập, thực hiện nhập lại thông tin ánh xạ ổ đĩa mạng.'
    ],
    vnPage: 79,
    enPage: 77,
    tags: ['firewall', 'network drive', 'smb', 'shared folder']
  }),
  makeFaCode({
    code: 'NET-MAPPED',
    enTitle: 'Network Drive / Target server is already mapped with different credentials',
    viTitle: 'Ổ đĩa mạng hoặc máy chủ đích đã được ánh xạ bằng tài khoản khác',
    errorGroup: 'software',
    subsystem: 'Network / Shared Drive',
    severity: 'warning',
    symptoms: 'Thông báo: "The Network Drive is already mapped with different credentials. Remove the following mapped network drive(s)..." hoặc hộp thoại xác nhận "The target server is already mapped using different credentials. Do you want to replace the existing credentials?"',
    causes: '1. Hệ điều hành Windows nhúng của System Base không cho phép đồng thời hai phiên đăng nhập khác nhau vào cùng một máy chủ chia sẻ mạng.',
    steps: [
      'Chọn một ổ đĩa mạng khác chưa được ánh xạ bằng tài khoản khác, HOẶC gỡ bỏ kết nối ổ đĩa mạng cũ đang liệt kê trong thông báo.',
      'Nếu hộp thoại Confirm hỏi có thay thế thông tin đăng nhập hiện có không: xác nhận cập nhật lại ổ đĩa hiện tại bằng bộ tài khoản thống nhất.'
    ],
    vnPage: 79,
    enPage: 77,
    tags: ['already mapped', 'different credentials', 'target server', 'network drive']
  }),
  makeFaCode({
    code: 'SW-BUNDLE',
    enTitle: 'Error Reporting Tools: View System Log & Export Data Bundle',
    viTitle: 'Hướng dẫn xem System Log & Xuất gói Data Bundle gửi kỹ sư bioMérieux',
    errorGroup: 'software',
    subsystem: 'Diagnostics / Support Export',
    severity: 'info',
    symptoms: 'Cần thu thập tệp nhật ký lỗi (System Log) và gói dữ liệu thô nén (Data Bundle) của một lượt chạy lỗi để gửi chuyên viên kỹ thuật bioMérieux phân tích nguyên nhân sâu.',
    causes: '1. Các sự cố mã lỗi chẩn đoán (1012–7003), Failed Controls lặp lại hoặc Run Error cần phân tích đường cong nhiệt/áp suất/huỳnh quang trong Data Bundle.',
    steps: [
      'XEM SYSTEM LOG: Vào Settings -> chọn System Log -> nhấn vào biểu tượng dấu cộng (+) bên cạnh dòng sự kiện để xem mã lỗi chi tiết và thời điểm xảy ra.',
      'GHI THÔNG TIN BẮT BUỘC: Ghi lại đầy đủ (1) Thông báo/Mã lỗi, (2) Serial của System Base, (3) Serial của Module bị lỗi, và (4) Số Lot túi hóa chất.',
      'XUẤT DATA BUNDLE: Cắm USB vào System Base -> chọn Browse Runs trên thanh công cụ -> chọn lượt chạy bị lỗi -> bấm View Report.',
      'Trong trang báo cáo, bấm Actions -> chọn Export Data Bundle -> chọn ổ đĩa USB/thư mục mạng đích -> bấm Save.',
      'Chờ thông báo xác nhận tạo gói nén (zipped error bundle) hoàn tất, sau đó gửi tệp zip này qua email cho kỹ sư/ứng dụng bioMérieux.'
    ],
    vnPage: 80,
    enPage: 79,
    tags: ['system log', 'data bundle', 'export', 'browse runs', 'support']
  })
];
