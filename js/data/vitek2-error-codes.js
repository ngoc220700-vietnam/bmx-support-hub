// Toàn bộ Bảng Mã lỗi chính thức của VITEK® 2 Compact theo:
// VITEK® 2 Compact Instrument User Manual — P/N 040436-04 (en - 2025-08), Appendix B (Table 21, PDF p. 99–132)
// Gồm đầy đủ:
// - Nhóm 1 ('instrument'): Mã lỗi Thiết bị, Kẹt cơ khí (Jam), Chân không/Filler, Hàn ống Sealer, Quang học TX, Tủ ủ, Cửa/Thùng thải, Mạng/Phần mềm (Detail Codes 2–276)
// - Nhóm 2 ('operator'): Lỗi Thẻ/Cassette bị hủy/từ chối & Thông báo Màn hình Can thiệp (Interventions p. 100–104)

const NOW = '2026-12-03T15:38:00Z';

const JAM_CLEARING_STEPS = [
  'Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.',
  'Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.',
  'Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.',
  'Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.',
  'Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.'
];

function makeV2Code({
  code,
  primaryCode,
  enTitle,
  viTitle,
  errorGroup = 'instrument',
  subsystem,
  severity = 'warning',
  symptoms,
  causes,
  steps,
  manualPage = 105,
  tags = []
}) {
  return {
    id: `v2c-code-${code.replace(/[^a-zA-Z0-9]/g, '_')}`,
    productId: 'vitek2',
    code,
    title: `${viTitle} (${enTitle})`,
    viTitle,
    enTitle: primaryCode ? `${enTitle} — [${primaryCode}]` : enTitle,
    errorGroup,
    subsystem,
    severity,
    symptoms,
    causes,
    steps,
    manualId: 'lib-v2-um-inst',
    manualPage,
    manualRef: `VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang ${manualPage}`,
    tags: ['vitek2', 'vitek2-compact', code.toLowerCase(), ...tags],
    images: [],
    updatedAt: NOW
  };
}

export const VITEK2_ERROR_CODES = [
  // =========================================================================
  // PHẦN 1: MÃ LỖI THIẾT BỊ, PHẦN CỨNG, KẸT CƠ KHÍ, QUANG HỌC, FILLER, TỦ Ủ
  // =========================================================================
  makeV2Code({
    code: '2-11',
    primaryCode: '1 Software Failure',
    enTitle: 'Instrument Failure (Software)',
    viTitle: 'Lỗi phần mềm điều khiển thiết bị (Detail Code 2–11)',
    subsystem: 'Software / AES / PC',
    severity: 'critical',
    symptoms: 'Hệ thống báo lỗi Software Failure (Primary Code 1, Detail Code 2–11); quá trình xử lý thẻ có thể bị dừng.',
    causes: '1. Lỗi ngoại lệ phần mềm nhúng trên bo điều khiển chính của máy VITEK 2 Compact.\n2. Xung đột tiến trình hoặc nhiễu nguồn đột ngột.',
    steps: [
      'Ghi lại chính xác chuỗi mã lỗi đầy đủ trong Detailed Error Message Queue (nhấn phím ?).',
      'Thực hiện tắt và bật lại nguồn thiết bị (Cycle Power: tắt công tắc nguồn, chờ tối thiểu 10 giây rồi bật lại).',
      'Báo cáo mã lỗi cho kỹ sư hỗ trợ kỹ thuật bioMérieux / Vietmedical để theo dõi và kiểm tra log máy.'
    ],
    manualPage: 105,
    tags: ['software', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']
  }),
  makeV2Code({
    code: '12',
    primaryCode: '12 Software Warning',
    enTitle: 'Instrument Failure — Internal Software Resource Low',
    viTitle: 'Cảnh báo tài nguyên phần mềm nội bộ xuống thấp',
    subsystem: 'Software / AES / PC',
    severity: 'warning',
    symptoms: 'Màn hình hiển thị cảnh báo Software Warning (Code 12) do tài nguyên bộ nhớ/hệ thống nội bộ dưới ngưỡng tối thiểu, tuy nhiên máy vẫn tiếp tục vận hành.',
    causes: '1. Thiết bị hoạt động liên tục thời gian dài chưa được khởi động lại định kỳ hoặc có rò rỉ tài nguyên phần mềm.',
    steps: [
      'Theo dõi máy tiếp tục hoàn tất các thẻ đang chạy trong Carousel.',
      'Khi máy rảnh (Idle, không còn thẻ trong buồng ủ), thực hiện Cycle Power để giải phóng tài nguyên bộ nhớ.',
      'Ghi nhận mã lỗi và thông báo cho đại diện bioMérieux nếu cảnh báo xuất hiện lặp lại.'
    ],
    manualPage: 105,
    tags: ['12', 'software', 'warning', 'resource']
  }),
  makeV2Code({
    code: '13-14',
    primaryCode: '1 Software / 3 Vacuum-Loader Failure',
    enTitle: 'Bar Code Reader Failure',
    viTitle: 'Lỗi đầu đọc mã vạch bên trong máy (Bar Code Reader Failure)',
    subsystem: 'Barcode Reader',
    severity: 'critical',
    symptoms: 'Đầu đọc mã vạch nội bộ (Internal Bar Code Reader) mất phản hồi hoặc lỗi phần cứng (Code 13 / 14); máy không thể tự quét mã vạch thẻ/cassette khi nạp.',
    causes: '1. Lỗi phần cứng đầu đọc laser/quang nội bộ hoặc đứt/lỏng cáp kết nối đầu đọc.\n2. Bo mạch giao tiếp đầu đọc bị lỗi.',
    steps: [
      'Kiểm tra xem có thẻ/cassette bị kẹt che khuất cửa sổ đầu đọc hay không; vệ sinh nhẹ cửa sổ quang học nếu tiếp cận được.',
      'Thực hiện Cycle Power cho thiết bị (khi không ảnh hưởng thẻ đang chạy hoặc sau khi xử lý xong).',
      'Nếu lỗi 13/14 tiếp tục xuất hiện -> liên hệ kỹ sư Field Service bioMérieux để kiểm tra/thay thế đầu đọc mã vạch nội bộ.'
    ],
    manualPage: 105,
    tags: ['13', '14', 'barcode', 'reader']
  }),
  makeV2Code({
    code: '15',
    primaryCode: '8 Autoloader Jam',
    enTitle: 'Autoloader Motor Failed to Home',
    viTitle: 'Kẹt bộ nạp thẻ tự động — Động cơ Autoloader không về vị trí gốc',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Cơ cấu đẩy thẻ tự động vào Carousel (Autoloader) không tìm được vị trí gốc (Home) và kích hoạt báo kẹt (Jam).',
    causes: '1. Thẻ bị kẹt tại khe nạp giữa trạm Transport và Carousel.\n2. Cảm biến vị trí gốc (Home sensor) bị bụi hoặc động cơ Autoloader bị cản trở cơ khí.',
    steps: JAM_CLEARING_STEPS,
    manualPage: 105,
    tags: ['15', 'autoloader', 'jam', 'home']
  }),
  makeV2Code({
    code: '16-17',
    primaryCode: '7 Transport Jam',
    enTitle: 'Transport Motor Failed to Home (Initialization / Loading)',
    viTitle: 'Kẹt hệ vận chuyển — Động cơ Transport không về gốc khi khởi tạo / nạp cassette',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Động cơ kéo cassette (Transport motor) không thể về vị trí gốc trong quá trình khởi động (Code 16) hoặc ngay sau khi kiểm tra cassette (Code 17).',
    causes: '1. Cassette đặt lệch, không ăn khớp với chốt kéo hoặc ống nghiệm bị nghiêng/vướng trong khoang Load.\n2. Có thẻ rơi hoặc cặn ống hút kẹt trên đường ray trượt Transport.',
    steps: JAM_CLEARING_STEPS,
    manualPage: 106,
    tags: ['16', '17', 'transport', 'jam', 'cassette']
  }),
  makeV2Code({
    code: '18',
    primaryCode: '9 Sealer Jam',
    enTitle: 'Sealer Motor Failed to Home',
    viTitle: 'Kẹt trạm cắt hàn ống — Động cơ Sealer không về vị trí gốc',
    subsystem: 'Sealing / Cutting',
    severity: 'critical',
    symptoms: 'Cụm dao nhiệt cắt hàn ống hút thẻ (Sealer) không thể trở về vị trí gốc (Home), máy dừng ở trạng thái Sealer Jam.',
    causes: '1. Ống hút nhựa (Transfer tube) bị cắt không đứt hẳn, dính nhựa chảy vào dây nhiệt/cụm Sealer làm kẹt hành trình.\n2. Thẻ kẹt ngay trước khe cắt hàn hoặc cảm biến Sealer bẩn.',
    steps: [
      'Tắt nguồn thiết bị và CHỜ dây nhiệt Sealer nguội hoàn toàn để tránh bỏng.',
      ...JAM_CLEARING_STEPS.slice(1)
    ],
    manualPage: 106,
    tags: ['18', 'sealer', 'jam', 'wire']
  }),
  makeV2Code({
    code: '19-22',
    primaryCode: '3 Vacuum/Loader Failure',
    enTitle: 'Sealer Failure (Hardware / Heater)',
    viTitle: 'Lỗi phần cứng trạm cắt hàn Sealer (Detail Code 19–22)',
    subsystem: 'Sealing / Cutting',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện lỗi điện/nhiệt tại cụm Sealer (đứt dây nhiệt, không đạt dòng gia nhiệt hoặc lỗi mạch điều khiển Sealer).',
    causes: '1. Đứt dây nhiệt cắt ống (Sealer wire) hoặc đầu tiếp xúc dây nhiệt bị oxy hóa/lỏng.\n2. Hỏng bo mạch điều khiển Sealer hoặc biến áp cấp nhiệt.',
    steps: [
      'Tắt nguồn và chờ nguội; kiểm tra trực quan xem dây nhiệt Sealer (Sealer wire) có bị đứt, biến dạng hoặc bám cặn nhựa nặng không.',
      'Thay mới dây nhiệt Sealer dự phòng nếu kỹ thuật viên được đào tạo, hoặc vệ sinh điểm tiếp xúc.',
      'Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) nếu lỗi 19–22 vẫn tồn tại sau khi khởi động lại.'
    ],
    manualPage: 107,
    tags: ['19', '20', '21', '22', 'sealer', 'wire', 'heater']
  }),
  makeV2Code({
    code: '23-24',
    primaryCode: '13 Load Door Open',
    enTitle: 'Load Door Open During Initialization / Cassette Load',
    viTitle: 'Cửa buồng nạp (Load Door) đang mở khi khởi tạo hoặc bắt đầu nạp cassette',
    subsystem: 'Vacuum / Filling Station',
    severity: 'warning',
    symptoms: 'Máy không thể khởi tạo (Code 23) hoặc không bắt đầu chu trình nạp cassette (Code 24) do phát hiện cửa Load Door chưa đóng.',
    causes: '1. Người vận hành chưa đóng kín cửa buồng nạp (Load Door).\n2. Vật cản (ống nghiệm nhô cao, cassette đặt lệch) làm cửa không đóng sát cảm biến.',
    steps: [
      'Kiểm tra cassette bên trong khoang nạp đã đặt ngay ngắn và không có vật cản ở mép cửa.',
      'Đóng cửa Load Door dứt khoát tới khi khít hoàn toàn.',
      'Thực hiện Cycle Power nếu lỗi xảy ra lúc khởi tạo (Code 23) và cửa vẫn báo mở.'
    ],
    manualPage: 107,
    tags: ['23', '24', 'load door', 'open']
  }),
  makeV2Code({
    code: '25-26',
    primaryCode: '3 Vacuum/Loader Failure',
    enTitle: 'Load Door Will Not Lock',
    viTitle: 'Cửa buồng nạp (Load Door) không thể khóa chốt (Code 25–26)',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Hệ thống phát lệnh khóa cửa buồng nạp nhưng cảm biến xác nhận khóa không đóng được.',
    causes: '1. Cửa đóng chưa hết hành trình hoặc có dị vật/mảnh nhựa kẹt trong chốt khóa (Latch).\n2. Hỏng cuộn hút khóa điện (Solenoid lock) hoặc cảm biến trạng thái khóa.',
    steps: [
      'Mở cửa Load Door kiểm tra kỹ khu vực chốt khóa (Latch) xem có bụi bẩn, mảnh nhựa ống hút hay vật lạ kẹt không.',
      'Đóng cửa lại thật chắc tay để cửa khớp vào chốt.',
      'Với Code 26: thực hiện Cycle Power; nếu chốt khóa vẫn không hoạt động -> báo kỹ sư bioMérieux.'
    ],
    manualPage: 107,
    tags: ['25', '26', 'load door', 'lock', 'latch']
  }),
  makeV2Code({
    code: '28-29',
    primaryCode: '7 Transport Jam',
    enTitle: 'Cassette Not Hooked / Transport Stalled Counting Cards',
    viTitle: 'Cassette chưa khớp chốt kéo (28) hoặc kẹt motor khi đếm thẻ (29)',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Code 28: Cassette không móc vào chốt khối kéo Transport khi khởi tạo. Code 29: Động cơ Transport bị đứng khựng (Stalled) trong lúc đếm số thẻ trên cassette.',
    causes: '1. Cassette đặt không đúng rãnh dẫn hướng hoặc đẩy chưa hết cỡ vào khối kéo.\n2. Thẻ cắm lệch khe cassette gây cấn vào khung máy khi di chuyển.',
    steps: JAM_CLEARING_STEPS,
    manualPage: 107,
    tags: ['28', '29', 'transport', 'cassette', 'counting', 'jam']
  }),
  makeV2Code({
    code: '31-36',
    primaryCode: '7 Transport Jam',
    enTitle: 'Transport Motor Stalled (Barcode / Sealing / Loading / Unloading)',
    viTitle: 'Kẹt động cơ Transport khi quét mã (31–33), hàn ống (34), nạp Carousel (35) hoặc đẩy cassette ra (36)',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Động cơ di chuyển cassette bị kẹt/quá tải tại một trong các bước: đọc mã vạch thẻ (31), lùi đọc lại (32–33), cắt hàn ống (34), nạp thẻ vào Carousel (35) hoặc trả cassette ra cửa nạp (36).',
    causes: '1. Thẻ bị cong, dính nhựa cắt hàn (Code 34) hoặc kẹt ở cửa đẩy vào Carousel (Code 35).\n2. Thanh trượt Transport bẩn/khô hoặc cảm biến quang bị cản.',
    steps: JAM_CLEARING_STEPS,
    manualPage: 108,
    tags: ['31', '32', '33', '34', '35', '36', 'transport', 'stalled', 'jam']
  }),
  makeV2Code({
    code: '37',
    primaryCode: '8 Autoloader Jam',
    enTitle: 'Autoloader Motor Stalled While Loading Cards Into Carousel',
    viTitle: 'Kẹt động cơ Autoloader khi đẩy thẻ vào vòng quay Carousel',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Cần đẩy thẻ (Autoloader) bị kẹt cứng trong lúc đẩy thẻ từ cassette vào khe trống trên vòng Carousel.',
    causes: '1. Khe Carousel đích bị lệch góc hoặc đã có thẻ kẹt sẵn bên trong.\n2. Ống hút thẻ cắt chưa sát làm cấn vào mép khe Carousel.',
    steps: JAM_CLEARING_STEPS,
    manualPage: 110,
    tags: ['37', 'autoloader', 'stalled', 'carousel', 'jam']
  }),
  makeV2Code({
    code: '38-40',
    primaryCode: '3 Vacuum-Loader / 4 Carousel-Reader Failure',
    enTitle: 'SPN Board Failure (Vacuum 38 / Carousel 39 / Transport 40)',
    viTitle: 'Lỗi bo mạch điều khiển SPN (Vacuum 38 / Carousel 39 / Transport 40)',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Mất kết nối hoặc lỗi phần cứng trên bo mạch phân hệ SPN: Code 38 (Vacuum SPN), Code 39 (Carousel SPN), Code 40 (Transport SPN).',
    causes: '1. Lỏng giắc cáp nguồn/dữ liệu vào bo mạch SPN hoặc hỏng linh kiện trên bo mạch SPN.',
    steps: [
      'Ghi lại chính xác mã Detail Code (38, 39 hoặc 40) để xác định đúng phân hệ lỗi.',
      'Thử Cycle Power một lần nếu máy đang rảnh.',
      'Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) — sự cố bo mạch SPN thường cần kiểm tra phần cứng hoặc thay bo.'
    ],
    manualPage: 110,
    tags: ['38', '39', '40', 'spn', 'board', 'hardware']
  }),
  makeV2Code({
    code: '42-56',
    primaryCode: '10 Host Communication Failure',
    enTitle: 'Bad Command Received (Host Communication Error)',
    viTitle: 'Lỗi truyền thông với máy tính trạm — Nhận lệnh không hợp lệ (Code 42–56)',
    subsystem: 'Software / AES / PC',
    severity: 'warning',
    symptoms: 'Máy VITEK 2 Compact báo lỗi giao tiếp với máy tính chủ (Workstation PC / BCI) do gói lệnh nhận được bị sai cấu trúc hoặc nhiễu.',
    causes: '1. Cáp mạng/cáp kết nối giữa máy VITEK 2 Compact và máy tính chủ bị lỏng hoặc nhiễu tín hiệu.\n2. Xung đột phiên bản phần mềm / dịch vụ truyền thông trên Workstation PC.',
    steps: [
      'Kiểm tra chắc chắn cáp kết nối dữ liệu giữa VITEK 2 Compact và máy tính trạm Workstation PC.',
      'Kiểm tra trạng thái kết nối thiết bị trên phần mềm VITEK 2 Systems PC.',
      'Ghi lại mã lỗi và báo cho hỗ trợ kỹ thuật bioMérieux nếu lỗi truyền thông xuất hiện liên tục.'
    ],
    manualPage: 110,
    tags: ['42', '48', '56', 'host', 'communication', 'pc']
  }),
  makeV2Code({
    code: '57-59',
    primaryCode: '15 Carousel Cover Missing',
    enTitle: 'Carousel Cover Missing (Pre-init / Init / During Move)',
    viTitle: 'Thiếu hoặc lắp lệch nắp đậy vòng Carousel (Code 57–59)',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Cảm biến không nhận diện thấy nắp đậy vòng quay Carousel lúc chuẩn bị khởi tạo (57), lúc khởi tạo (58) hoặc phát hiện mất nắp khi đang quay (59).',
    causes: '1. Quên lắp lại nắp Carousel sau khi vệ sinh định kỳ hoặc nắp đặt lệch khỏi chốt từ/cảm biến.',
    steps: [
      'Mở cửa User Access Door kiểm tra nắp đậy vòng Carousel.',
      'Đặt lại nắp Carousel ngay ngắn, đúng khớp vị trí theo hướng dẫn trên thân máy.',
      'Với Code 59 (xảy ra khi đang quay): kiểm tra xem có thẻ nào vướng kẹt theo 5 bước xử lý Jam trước khi đóng cửa và khởi động lại.'
    ],
    manualPage: 111,
    tags: ['57', '58', '59', 'carousel', 'cover']
  }),
  makeV2Code({
    code: '60-62',
    primaryCode: '14 User Access Door Open / 3 Vacuum-Loader Failure',
    enTitle: 'User Access Door Open (60) / Will Not Lock (61) / Will Not Unlock (62)',
    viTitle: 'Lỗi cửa truy cập người dùng User Access Door (Mở 60 / Không khóa 61 / Không mở khóa 62)',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Code 60: Cửa User Access Door đang mở khi khởi tạo. Code 61: Không khóa được chốt cửa. Code 62: Không nhả khóa được chốt cửa.',
    causes: '1. Cửa đóng chưa sát hoàn toàn hoặc có vật lạ kẹt tại ngàm khóa.\n2. Hỏng chốt khóa điện (Door lock solenoid) hoặc công tắc hành trình cửa.',
    steps: [
      'Code 60 / 61: Kiểm tra mép cửa và chốt khóa không có dị vật, đóng cửa User Access Door thật kín rồi thực hiện Cycle Power.',
      'Code 62 (không nhả khóa): KHÔNG cạy cửa bằng lực mạnh — thực hiện Cycle Power để reset chốt khóa; nếu vẫn không mở được, báo ngay kỹ sư bioMérieux.'
    ],
    manualPage: 111,
    tags: ['60', '61', '62', 'user access door', 'lock', 'unlock']
  }),
  makeV2Code({
    code: '63',
    primaryCode: '18 Carousel Section Missing',
    enTitle: 'Quad Missing During Initialization',
    viTitle: 'Thiếu cung phần tư Carousel (Quad) khi khởi tạo',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Khi khởi tạo vòng quay Carousel, cảm biến phát hiện thiếu ít nhất 1 trong 4 khung cung phần tư chứa thẻ (Quads).',
    causes: '1. Quên lắp lại đủ 4 khung Quad sau khi tháo vệ sinh buồng ủ.\n2. Một khung Quad lắp bị kênh, chưa sập chốt định vị.',
    steps: [
      'Mở User Access Door, tháo nắp Carousel và kiểm tra cả 4 cung phần tư (Quads) đã được lắp đủ và nằm phẳng khớp chốt.',
      'Lắp lại nắp Carousel, đóng cửa và khởi động lại thiết bị.'
    ],
    manualPage: 111,
    tags: ['63', 'quad', 'carousel', 'missing']
  }),
  makeV2Code({
    code: '64',
    primaryCode: '6 Carousel Jam',
    enTitle: 'Carousel Motor Failed to Home During Initialization',
    viTitle: 'Kẹt vòng quay Carousel — Động cơ không về vị trí gốc khi khởi tạo',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Vòng quay Carousel không xoay về được vị trí gốc (Home) trong quá trình khởi động.',
    causes: '1. Thẻ nhô ra ngoài mép Quad làm vướng vào thành buồng ủ hoặc đầu đọc.\n2. Khung Quad hoặc nắp Carousel lắp lệch.',
    steps: JAM_CLEARING_STEPS,
    manualPage: 112,
    tags: ['64', 'carousel', 'jam', 'home']
  }),
  makeV2Code({
    code: '65',
    primaryCode: '4 Carousel/Reader Failure',
    enTitle: 'Incubator Temperature Failure',
    viTitle: 'Lỗi nghiêm trọng nhiệt độ buồng ủ (Incubator Temperature Failure)',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Hệ thống kiểm soát nhiệt độ buồng ủ (35.5°C) gặp sự cố phần cứng nghiêm trọng (có thể kéo theo Code 72 tự động hủy các thẻ đang ủ).',
    causes: '1. Hỏng cảm biến nhiệt buồng ủ, thanh gia nhiệt (Heater) hoặc quạt đối lưu buồng ủ.\n2. Nhiệt độ phòng vượt xa giới hạn vận hành (15–30°C) hoặc tắc lọc bụi.',
    steps: [
      'Kiểm tra nhiệt độ phòng xét nghiệm, kiểm tra quạt và lưới lọc gió không bị bịt kín.',
      'Kiểm tra xem các thẻ đang chạy có bị hủy (Code 72) không để lên kế hoạch chạy lại mẫu bệnh nhân.',
      'Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để kiểm tra hệ thống gia nhiệt & cảm biến nhiệt buồng ủ.'
    ],
    manualPage: 112,
    tags: ['65', 'incubator', 'temperature', 'nhiet do']
  }),
  makeV2Code({
    code: '66-67',
    primaryCode: '5 Reader Jam',
    enTitle: 'Ejector Motor (66) / Cam Motor (67) Failed to Home',
    viTitle: 'Kẹt đầu đọc — Motor đẩy thẻ Ejector (66) hoặc Motor Cam (67) không về gốc',
    subsystem: 'Optics / Transmittance',
    severity: 'critical',
    symptoms: 'Trong quá trình khởi tạo đầu đọc quang học (Reader Head), động cơ đẩy thẻ Ejector (Code 66) hoặc động cơ trục Cam (Code 67) bị kẹt không về được vị trí Home.',
    causes: '1. Còn sót thẻ kẹt bên trong đầu đọc quang học (Read Head) từ chu trình trước.\n2. Kẹt cơ khí trục Cam hoặc cảm biến vị trí bẩn.',
    steps: JAM_CLEARING_STEPS,
    manualPage: 112,
    tags: ['66', '67', 'ejector', 'cam', 'reader', 'jam']
  }),
  makeV2Code({
    code: '74',
    primaryCode: '6 Carousel Jam',
    enTitle: 'Carousel Motor Stalled',
    viTitle: 'Động cơ vòng quay Carousel bị đứng kẹt (Carousel Motor Stalled)',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Vòng quay Carousel bị kẹt dừng đột ngột trong lúc đang vận hành di chuyển thẻ giữa các trạm.',
    causes: '1. Thẻ không tụt hết vào khe Quad nên bị cấn vào thành buồng ủ hoặc khe đầu đọc.\n2. Mảnh nhựa vỡ hoặc thẻ rơi xuống đáy vòng quay.',
    steps: JAM_CLEARING_STEPS,
    manualPage: 113,
    tags: ['74', 'carousel', 'stalled', 'jam']
  }),
  makeV2Code({
    code: '79-102',
    primaryCode: '5 Reader Jam',
    enTitle: 'Reader Head / Optical Mark / Cam Jam (Codes 79, 81, 87, 88, 90, 92, 94, 96, 98–102)',
    viTitle: 'Kẹt thẻ tại đầu đọc quang học — Lỗi biên thẻ / mốc quang học / trục Cam (Code 79–102)',
    subsystem: 'Optics / Transmittance',
    severity: 'critical',
    symptoms: 'Đầu đọc quang học bị kẹt thẻ (JAMMED) khi không tìm thấy mép đầu thẻ (79, 88), không thấy mốc quang học Air/Plastic (81, 90, 92), không thấy mép cuối/thừa hàng giếng (94, 96), không trả được thẻ về Carousel (87), hoặc lỗi trục Cam khi đọc (98–102).',
    causes: '1. Thẻ bị cong vênh, dán nhãn thừa hoặc ống hút cắt dài gây kẹt trong khe đầu đọc (Read Head).\n2. Mặt kính quang học TX bị bám bẩn/bọt dịch tràn.\n3. Lỗi cơ cấu Cam / trục đẩy thẻ trong đầu đọc.',
    steps: [
      ...JAM_CLEARING_STEPS.slice(0, 4),
      'Thực hiện vệ sinh đầu đọc quang học (TX Optics Cleaning) và vệ sinh khe Carousel theo Chương 6 User Manual trước khi khởi động lại.',
      'Nếu các lỗi Cam (98–102) lặp lại liên tục -> liên hệ kỹ sư bioMérieux kiểm tra đầu đọc & dây đai.'
    ],
    manualPage: 114,
    tags: ['79', '81', '87', '88', '90', '92', '94', '96', '98', '99', '100', '101', '102', 'reader', 'cam', 'jam']
  }),
  makeV2Code({
    code: '82-86',
    primaryCode: '19 Waste Bucket Full or Waste Door Open',
    enTitle: 'Waste Bin Full (82) / Door Open (83) / Missing (84) / Chute Clogged (85–86)',
    viTitle: 'Lỗi thùng thải thẻ: Đầy (82) / Cửa mở (83) / Thiếu thùng (84) / Tắc máng thải (85–86)',
    subsystem: 'Carousel / Incubator',
    severity: 'warning',
    symptoms: 'Máy không thể đẩy thẻ đã hoàn thành xuống thùng rác thải sinh học (Waste Bin) do thùng đầy (82), cửa thùng rác mở (83), chưa lắp thùng rác (84), hoặc máng xả bị tắc / thẻ còn kẹt ở đầu đọc (85–86).',
    causes: '1. Thùng chứa thẻ thải đã đầy vượt mức cảm biến.\n2. Cửa ngăn rác đóng chưa chặt hoặc quên đặt khay rác vào vị trí.\n3. Thẻ xếp chồng chéo gây nghẽn miệng máng trượt (Waste chute).',
    steps: [
      'Đeo găng tay bảo hộ sinh học, mở cửa ngăn thùng thải (Waste Door).',
      'Đổ sạch toàn bộ thẻ đã qua sử dụng trong thùng thải vào túi rác y tế nguy hại đúng quy định.',
      'Với Code 85–86: dùng đèn soi kiểm tra máng xả thẻ (Waste chute) phía trên thùng thải và nhẹ nhàng gạt/gỡ các thẻ đang bị chèn ngang miệng máng.',
      'Đặt thùng thải ngay ngắn trở lại đúng khớp và đóng kín cửa Waste Door để máy tiếp tục đẩy thẻ.'
    ],
    manualPage: 114,
    tags: ['82', '83', '84', '85', '86', 'waste', 'thung rac', 'chute']
  }),
  makeV2Code({
    code: '103',
    primaryCode: '4 Carousel/Reader Failure',
    enTitle: 'Head Control Board Failure',
    viTitle: 'Lỗi bo mạch điều khiển đầu đọc (Head Control Board Failure)',
    subsystem: 'Optics / Transmittance',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện lỗi phần cứng tại bo mạch điều khiển cụm đầu đọc quang học (Head Control Board).',
    causes: '1. Lỏng cáp nối hoặc hỏng linh kiện trên Head Control Board.',
    steps: [
      'Ghi lại mã lỗi 103 và trạng thái các thẻ đang chạy.',
      'Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để kiểm tra và thay thế Head Control Board.'
    ],
    manualPage: 119,
    tags: ['103', 'head control board', 'optics', 'hardware']
  }),
  makeV2Code({
    code: '104-109',
    primaryCode: '43 Optics Problem',
    enTitle: 'Transmittance Optics TX1/TX2/TX3 Failed Calibration (104–106) or Position Sensor Fault (107–109)',
    viTitle: 'Lỗi cụm quang học truyền qua TX1/TX2/TX3 — Trượt hiệu chuẩn (104–106) hoặc lỗi cảm biến vị trí (107–109)',
    subsystem: 'Optics / Transmittance',
    severity: 'critical',
    symptoms: 'Cụm quang học truyền qua (TX1: 104/107, TX2: 105/108, TX3: 106/109) không vượt qua bước hiệu chuẩn chuẩn quang học hoặc cảm biến vị trí không hoạt động.',
    causes: '1. Cửa/nắp cụm quang học TX chưa đóng kín hoàn toàn sau khi vệ sinh.\n2. Bụi bẩn, vết tay hoặc dịch mẫu bám trên mặt kính thấu kính TX Optics.\n3. Suy giảm bóng LED/cảm biến quang hoặc hỏng cảm biến vị trí TX.',
    steps: [
      'Mở cửa truy cập, kiểm tra đảm bảo các module quang học TX1, TX2, TX3 đã được đóng chốt kín hoàn toàn.',
      'Thực hiện quy trình vệ sinh quang học TX (TX Optics Cleaning) bằng khăn không xơ chuyên dụng theo Chương 6 User Manual.',
      'Khởi động lại và kiểm tra kết quả tự hiệu chuẩn quang học; nếu lỗi vẫn lặp lại trên cùng module TX -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 119,
    tags: ['104', '105', '106', '107', '108', '109', 'optics', 'tx1', 'tx2', 'tx3', 'calibration']
  }),
  makeV2Code({
    code: '110-112',
    primaryCode: '21 Optics Almost Out of Calibration',
    enTitle: 'Transmittance Optics TX1 (110) / TX2 (111) / TX3 (112) Nearing Calibration Limits',
    viTitle: 'Cảnh báo quang học TX1/TX2/TX3 sắp vượt giới hạn hiệu chuẩn (Code 110–112)',
    subsystem: 'Optics / Transmittance',
    severity: 'warning',
    symptoms: 'Tín hiệu chuẩn quang học của module TX1 (110), TX2 (111) hoặc TX3 (112) đang tiến gần ngưỡng giới hạn; máy hiện vẫn đọc kết quả bình thường nhưng cần vệ sinh sớm.',
    causes: '1. Bụi mịn tích tụ dần trên cửa sổ quang học TX sau thời gian vận hành.\n2. Đèn LED phát sáng bắt đầu suy hao cường độ.',
    steps: [
      'Khi máy chạy xong hết thẻ (trạng thái Idle), tiến hành vệ sinh sạch các mặt kính quang học TX theo quy trình bảo trì định kỳ (Chương 6 User Manual).',
      'Theo dõi xem cảnh báo 110–112 có biến mất sau khi vệ sinh không; nếu vẫn còn cảnh báo -> báo kỹ sư kiểm tra hiệu chuẩn TX trước khi chuyển thành lỗi nặng 104–106.'
    ],
    manualPage: 120,
    tags: ['110', '111', '112', 'optics', 'almost out', 'cleaning']
  }),
  makeV2Code({
    code: '113-118',
    primaryCode: '43 Optics Problem',
    enTitle: 'TX1/TX2/TX3 Not Available (113–115) or Reference Readings Out of Range (116–118)',
    viTitle: 'Cụm quang học TX1/TX2/TX3 không khả dụng (113–115) hoặc giá trị chuẩn ngoài dải (116–118)',
    subsystem: 'Optics / Transmittance',
    severity: 'critical',
    symptoms: 'Cụm quang học TX không sẵn sàng xử lý thẻ (113–115) hoặc giá trị đọc tham chiếu (Reference readings) vượt ngoài dải cho phép (116–118).',
    causes: '1. Mặt kính quang học TX bị bẩn nặng hoặc bị che khuất.\n2. Cụm module quang học đóng chưa khớp.\n3. Lỗi mạch đọc quang học TX.',
    steps: [
      'Kiểm tra các module quang học TX1/TX2/TX3 đã đóng kín khớp hoàn toàn.',
      'Thực hiện vệ sinh quang học TX (TX Optics Cleaning) kỹ lưỡng.',
      'Nếu giá trị tham chiếu vẫn ngoài dải sau khi vệ sinh -> liên hệ kỹ sư Field Service bioMérieux.'
    ],
    manualPage: 120,
    tags: ['113', '114', '115', '116', '117', '118', 'optics', 'reference']
  }),
  makeV2Code({
    code: '119-145',
    primaryCode: '11 Internal Data Error / 12 Software Warning',
    enTitle: 'Internal Memory / Carousel Map / Cassette / WellMap Memory Failure',
    viTitle: 'Lỗi bộ nhớ nội bộ / Bản đồ Carousel / Cassette / WellMap (Code 119–145)',
    subsystem: 'Software / AES / PC',
    severity: 'critical',
    symptoms: 'Hệ thống báo lỗi dữ liệu bộ nhớ nội bộ: Carousel Map (122–124), Cassette memory (125), mất dữ liệu do mất điện/tắt máy sai cách (126), mất kết nối PC (129), lỗi bộ nhớ chung (127–144), hoặc đầy WellMap (145).',
    causes: '1. Mất điện đột ngột không qua UPS hoặc tắt máy sai quy trình khi đang ghi dữ liệu.\n2. Mất kết nối với Workstation PC quá lâu (129).\n3. Lỗi chip nhớ/Flash trên bo mạch chủ.',
    steps: [
      'Ghi nhận chính xác mã Detail Code (đặc biệt 122–125 làm mất dữ liệu các thẻ đang chạy trong Carousel).',
      'Với Code 122–125: thực hiện vệ sinh Carousel (Carousel Cleaning) để loại bỏ toàn bộ thẻ đã mất dữ liệu theo dõi và chạy lại các mẫu bệnh nhân bị ảnh hưởng.',
      'Với Code 129: kiểm tra ngay kết nối giữa VITEK 2 Compact và máy tính chủ Workstation PC.',
      'Báo cáo mã lỗi cho kỹ sư bioMérieux để kiểm tra bộ nhớ và cập nhật phần mềm nếu cần.'
    ],
    manualPage: 121,
    tags: ['119', '122', '125', '126', '129', '145', 'memory', 'wellmap']
  }),
  makeV2Code({
    code: '152',
    primaryCode: '20 Doors Opened While Processing — Emergency Stop',
    enTitle: 'Emergency Stop — Door Open While Locks Engaged',
    viTitle: 'Dừng khẩn cấp (Emergency Stop) — Cửa bị mở trong lúc khóa đang kích hoạt',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Hệ thống lập tức kích hoạt dừng khẩn cấp toàn bộ cơ cấu chuyển động vì phát hiện cửa máy bị mở trong khi đang ở trạng thái khóa vận hành.',
    causes: '1. Cửa bị tác động mở cưỡng bức trong khi máy đang xử lý.\n2. Công tắc cảm biến đóng mở cửa bị lỏng, chập chờn do rung động.',
    steps: [
      'Kiểm tra chắc chắn không có vật cản bên trong khoang nạp/buồng ủ.',
      'Đóng kín tất cả các cửa (Load Door, User Access Door, Fill Door).',
      'Thực hiện tắt và bật lại nguồn máy (Cycle Power). Các cassette đang ở khoang Transport sẽ được hệ thống phục hồi theo quy trình sau khi bật lại.'
    ],
    manualPage: 122,
    tags: ['152', 'emergency stop', 'door', 'lock']
  }),
  makeV2Code({
    code: '154-155',
    primaryCode: '3 Vacuum-Loader / 22 Hardware Failure',
    enTitle: 'Cabinet Temperature High (154) / Power Supply Temperature High (155)',
    viTitle: 'Quá nhiệt khoang máy (154) hoặc quá nhiệt Bộ nguồn (155)',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Cảm biến báo nhiệt độ bên trong thân máy (Code 154) hoặc khu vực bộ nguồn Power Supply (Code 155) vượt ngưỡng an toàn.',
    causes: '1. Nhiệt độ phòng xét nghiệm quá nóng (vượt 30°C) hoặc máy đặt quá sát tường.\n2. Lưới lọc gió (Air filters) bám bụi dày làm nghẽn luồng khí làm mát.\n3. Quạt hút/xả khoang máy yếu hoặc ngừng quay.',
    steps: [
      'Kiểm tra ngay điều hòa và nhiệt độ phòng xét nghiệm (đảm bảo trong dải 15–30°C).',
      'Kiểm tra khoảng thoáng thông gió xung quanh và phía sau máy.',
      'Tháo vệ sinh sạch các tấm lưới lọc gió (Air filters) và kiểm tra trực quan các quạt tản nhiệt xem có đang quay bình thường không.',
      'Nếu nhiệt độ vẫn báo cao sau khi vệ sinh lọc gió và hạ nhiệt phòng -> báo kỹ sư kiểm tra quạt/bộ nguồn.'
    ],
    manualPage: 123,
    tags: ['154', '155', 'temperature', 'cabinet', 'power supply', 'filter', 'fan']
  }),
  makeV2Code({
    code: '156-157',
    primaryCode: '24 UPS Power Failure or Battery Bad',
    enTitle: 'UPS Power Failure (156) / UPS Battery Failed (157)',
    viTitle: 'Mất điện lưới đang chạy bằng UPS (156) hoặc Hỏng ắc quy UPS (157)',
    subsystem: 'Software / AES / PC',
    severity: 'critical',
    symptoms: 'Code 156: Mất điện nguồn chính, máy đang duy trì bằng pin UPS dự phòng. Code 157: Hệ thống kiểm tra phát hiện ắc quy UPS bị hỏng/chai không đủ dung lượng.',
    causes: '1. Mất điện lưới/nhảy cầu dao phòng xét nghiệm hoặc tuột dây nguồn vào UPS (Code 156).\n2. Ắc quy UPS hết tuổi thọ cần thay mới (Code 157).',
    steps: [
      'Code 156: Kiểm tra ngay nguồn điện lưới, aptomat và dây cắm đầu vào UPS; khôi phục điện lưới sớm nhất có thể trước khi UPS cạn pin.',
      'Code 157: Liên hệ kỹ thuật viên bioMérieux / Vietmedical để kiểm tra và thay thế ắc quy UPS nhằm bảo vệ máy và dữ liệu thẻ đang chạy khi mất điện.'
    ],
    manualPage: 123,
    tags: ['156', '157', 'ups', 'battery', 'power']
  }),
  makeV2Code({
    code: '158-161',
    primaryCode: '22 Hardware / 23 Incubator Failure',
    enTitle: 'Cabinet Intake/Exhaust Fan (158–159) or Incubator Heater/Circulation Fan (160–161) Too Slow',
    viTitle: 'Quạt thông gió khoang máy (158–159) hoặc Quạt buồng ủ (160–161) quay quá chậm',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Cảm biến tốc độ vòng quay (Tachometer) báo quạt hút/xả khoang máy (158–159) hoặc quạt gia nhiệt/tuần hoàn buồng ủ (160–161) quay dưới tốc độ chuẩn.',
    causes: '1. Bụi bẩn bám dày kẹt cánh quạt hoặc bạc đạn quạt bị mòn.\n2. Lỗi động cơ quạt hoặc mạch cấp nguồn quạt.',
    steps: [
      'Vệ sinh lưới lọc gió bên ngoài để giảm tải cản khí.',
      'Ghi lại chính xác mã lỗi (158: Intake, 159: Exhaust, 160: Incubator heater fan, 161: Incubator circulation fan).',
      'Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để vệ sinh sâu hoặc thay thế cụm quạt bị lỗi.'
    ],
    manualPage: 123,
    tags: ['158', '159', '160', '161', 'fan', 'quat', 'incubator']
  }),
  makeV2Code({
    code: '162',
    primaryCode: '23 Incubator Failure',
    enTitle: 'Incubator Temperature Out of Specification',
    viTitle: 'Nhiệt độ buồng ủ vượt ngoài dải tiêu chuẩn (Code 162)',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Nhiệt độ buồng ủ VITEK 2 Compact lệch khỏi dải quy định (35.5°C ± 1°C).',
    causes: '1. Nhiệt độ phòng quá nóng/lạnh, tắc lưới lọc gió hoặc cửa User Access Door đóng không kín.\n2. Hỏng quạt tuần hoàn, cảm biến nhiệt hoặc mạch gia nhiệt buồng ủ.',
    steps: [
      'Kiểm tra cửa User Access Door đóng kín hoàn toàn, kiểm tra nhiệt độ phòng (15–30°C), quạt và lưới lọc gió.',
      'Thực hiện Cycle Power khi điều kiện cho phép và theo dõi nhiệt độ hồi phục trên màn hình Status.',
      'Báo cho kỹ sư bioMérieux nếu nhiệt độ vẫn nằm ngoài chuẩn.'
    ],
    manualPage: 123,
    tags: ['162', 'incubator', 'temperature', 'out of spec']
  }),
  makeV2Code({
    code: '163-164',
    primaryCode: '25 Filler Failure',
    enTitle: 'Fill Cycle Failure (Hardware)',
    viTitle: 'Lỗi chu trình hút chân không nạp thẻ (Fill Cycle Failure 163–164)',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Trạm hút chân không (Filler) không hoàn thành được chu trình nạp dịch huyền phù vào thẻ.',
    causes: '1. Lỗi phần cứng bơm chân không, van điện từ xả khí (Vent valve) hoặc cảm biến áp suất chân không.',
    steps: [
      'Loại bỏ các thẻ trong cassette vừa bị lỗi hút (không nạp vào buồng ủ vì giếng không đủ dịch).',
      'Kiểm tra gioăng cửa buồng hút chân không (Vacuum filler door seal) và chạy lại bài kiểm tra Filler Test.',
      'Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) nếu lỗi 163–164 lặp lại.'
    ],
    manualPage: 123,
    tags: ['163', '164', 'filler', 'vacuum']
  }),
  makeV2Code({
    code: '165-167',
    primaryCode: '25 Filler Failure',
    enTitle: 'Insufficient Vacuum (165) / Incorrect Up Slope (166) / Incorrect Down Slope (167)',
    viTitle: 'Lỗi chân không khi hút thẻ: Thiếu chân không (165) / Sai độ dốc hút (166) / Sai độ dốc xả (167)',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Chu trình hút chân không bị hủy do không đạt mức chân không chuẩn (165), tốc độ tạo chân không sai chuẩn (166) hoặc tốc độ xả áp sai chuẩn (167).',
    causes: '1. Gioăng cao su cửa buồng hút (Vacuum filler door seal) bị bẩn, nứt, lệch hoặc đóng cửa chưa khít.\n2. Tắc bộ lọc khí (Inline filter), rò rỉ đường ống chân không hoặc bơm chân không yếu.',
    steps: [
      'Nhập mã Cassette ID theo yêu cầu màn hình và LOẠI BỎ toàn bộ các thẻ vừa chạy hút lỗi (không sử dụng lại).',
      'Mở buồng Filler, lau sạch gioăng cao su cửa buồng chân không và mặt tiếp xúc bằng khăn ẩm không xơ; kiểm tra xem gioăng có bị rách/biến dạng không.',
      'Đảm bảo cassette đặt gọn trong khay, không có vật lạ chèn cửa buồng hút.',
      'Vào menu kiểm tra chạy bài test Filler Test (Vacuum verification) để xác nhận áp suất và độ dốc đạt chuẩn trước khi hút cassette mới.',
      'Nếu Filler Test tiếp tục thất bại -> báo kỹ sư kiểm tra gioăng, bộ lọc khí, van và màng bơm chân không.'
    ],
    manualPage: 124,
    tags: ['165', '166', '167', 'vacuum', 'filler', 'seal', 'slope', 'gasket']
  }),
  makeV2Code({
    code: '168-169',
    primaryCode: '25 Filler Failure',
    enTitle: 'Fill Cycle Failure (168–169)',
    viTitle: 'Lỗi nghiêm trọng trạm nạp chân không Filler (Code 168–169)',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Trạm Filler bị lỗi phần cứng/điều khiển trong lúc thực hiện chu trình hút thẻ.',
    causes: '1. Lỗi cảm biến áp suất, van chân không hoặc bo mạch điều khiển Filler.',
    steps: [
      'Với Code 168: nhập Cassette ID và loại bỏ toàn bộ các thẻ trong cassette bị lỗi hút.',
      'Liên hệ ngay kỹ sư hỗ trợ bioMérieux để kiểm tra cụm Filler.'
    ],
    manualPage: 124,
    tags: ['168', '169', 'filler', 'vacuum']
  }),
  makeV2Code({
    code: '242',
    primaryCode: '49 Fill Stopped — No Vacuum Achieved',
    enTitle: 'A Fill Was Stopped Because No Vacuum Was Achieved (Clean the Seal)',
    viTitle: 'Dừng hút thẻ do không tạo được chân không — Cần vệ sinh gioăng cửa (Code 242)',
    subsystem: 'Vacuum / Filling Station',
    severity: 'warning',
    symptoms: 'Máy dừng chu trình hút chân không ngay từ đầu vì hoàn toàn không tạo được độ chênh áp chân không trong buồng Filler.',
    causes: '1. Gioăng cửa buồng hút chân không bị bẩn/dính bụi hoặc cửa đóng chưa khít.\n2. Miếng đệm hoặc vật lạ làm hở cửa buồng Filler.',
    steps: [
      'Mở cửa buồng Filler, vệ sinh sạch hoàn toàn gioăng cao su (Vacuum filler door seal) và viền khung tiếp xúc.',
      'Kiểm tra xem cửa đóng có khít và phẳng đều không.',
      'Đóng chặt cửa và thử chạy lại chu trình hút (Retry Fill). Nếu vẫn không tạo được chân không -> kiểm tra bơm chân không / ống nối và gọi kỹ sư.'
    ],
    manualPage: 129,
    tags: ['242', 'vacuum', 'clean seal', 'gasket', 'filler']
  }),
  makeV2Code({
    code: '243-248',
    primaryCode: '50 Loose Read Head Belt or Noisy Optical Position Sensor',
    enTitle: 'Position Sensor TX1/TX2/TX3 Tripped During Read Head Belt Test',
    viTitle: 'Dây đai đầu đọc bị chùng hoặc nhiễu cảm biến vị trí quang học TX1/TX2/TX3 (Code 243–248)',
    subsystem: 'Optics / Transmittance',
    severity: 'critical',
    symptoms: 'Bài tự kiểm tra dây đai đầu đọc phát hiện cảm biến vị trí TX1 (243/246), TX2 (244/247) hoặc TX3 (245/248) nhảy tín hiệu bất thường.',
    causes: '1. Dây đai truyền động đầu đọc (Read head belt) bị chùng/mòn.\n2. Cảm biến vị trí quang học bị bụi bẩn hoặc nhiễu điện tử.',
    steps: [
      'Ghi lại chính xác mã lỗi (243–248) để xác định cụm TX tương ứng.',
      'Vệ sinh quang học TX theo quy trình bảo trì nếu thấy bụi bẩn.',
      'Liên hệ kỹ sư dịch vụ bioMérieux để căng chỉnh/thay dây đai đầu đọc và kiểm tra cảm biến vị trí.'
    ],
    manualPage: 130,
    tags: ['243', '244', '245', '246', '247', '248', 'belt', 'sensor', 'tx1', 'tx2', 'tx3']
  }),
  makeV2Code({
    code: '268-269',
    primaryCode: '3 Vacuum/Loader Failure',
    enTitle: 'Sealer Failure (268–269)',
    viTitle: 'Lỗi cụm cắt hàn Sealer (Code 268–269)',
    subsystem: 'Sealing / Cutting',
    severity: 'critical',
    symptoms: 'Cụm cắt hàn ống hút (Sealer) báo lỗi phần cứng/mạch giám sát không thể cắt hàn thẻ.',
    causes: '1. Dây nhiệt đứt, cảm biến/rơ-le mạch Sealer lỗi hoặc bo mạch điều khiển hỏng.',
    steps: [
      'Kiểm tra xem có thẻ/ống nhựa kẹt tại khu vực Sealer hay không (chờ nguội trước khi chạm vào).',
      'Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để kiểm tra và sửa chữa cụm Sealer.'
    ],
    manualPage: 132,
    tags: ['268', '269', 'sealer']
  }),
  makeV2Code({
    code: '272',
    primaryCode: '10 Host Communication Failure',
    enTitle: 'No Response From the Workstation PC for 1 Hour',
    viTitle: 'Mất phản hồi từ máy tính trạm (Workstation PC) quá 1 giờ',
    subsystem: 'Software / AES / PC',
    severity: 'critical',
    symptoms: 'Máy VITEK 2 Compact không nhận được bất kỳ tín hiệu phản hồi nào từ máy tính chủ (Workstation PC) trong suốt 1 giờ liên tục.',
    causes: '1. Máy tính trạm Workstation PC bị tắt nguồn, treo Windows hoặc chế độ ngủ (Sleep/Hibernate).\n2. Cáp mạng/cáp dữ liệu kết nối giữa máy VITEK 2 Compact và PC bị lỏng, đứt hoặc switch mạng mất điện.\n3. Dịch vụ phần mềm VITEK 2 Systems trên PC bị dừng.',
    steps: [
      'Kiểm tra máy tính trạm Workstation PC đang bật nguồn và hoạt động bình thường (không bị treo màn hình hoặc Sleep).',
      'Kiểm tra dây cáp mạng/cáp kết nối phía sau cả máy VITEK 2 Compact lẫn PC (kiểm tra đèn cổng mạng LAN).',
      'Mở phần mềm VITEK 2 Systems / BCI trên PC kiểm tra trạng thái dịch vụ truyền thông (nếu cần, khởi động lại PC hoặc dịch vụ kết nối).',
      'Lưu ý: Các thẻ đang ủ trong VITEK 2 Compact vẫn được máy lưu tạm dữ liệu đọc và sẽ tự đồng bộ lại ngay khi kết nối PC được khôi phục.'
    ],
    manualPage: 132,
    tags: ['272', 'workstation', 'pc', 'communication', 'network', '1 hour']
  }),
  makeV2Code({
    code: '276',
    primaryCode: '22 Hardware Failure',
    enTitle: '1-Wire Serial Number Is Unreadable',
    viTitle: 'Không đọc được số Serial phần cứng 1-Wire (Code 276)',
    subsystem: 'Software / AES / PC',
    severity: 'critical',
    symptoms: 'Hệ thống không thể đọc được chip định danh số Serial phần cứng (1-wire serial number) bên trong máy.',
    causes: '1. Lỗi chip 1-wire ID hoặc lỏng cáp kết nối bo mạch chính.',
    steps: [
      'Ghi lại mã lỗi 276 và số Serial in trên tem thân máy.',
      'Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để kiểm tra phần cứng.'
    ],
    manualPage: 132,
    tags: ['276', 'serial number', '1-wire', 'hardware']
  }),
  makeV2Code({
    code: '146,232-235,249-252',
    primaryCode: '1 Software / 22 Hardware / SPN Board Failure',
    enTitle: 'SPN Board Failure / Reboots Halted Due to Repeating Error',
    viTitle: 'Lỗi bo mạch SPN (146, 233–235, 249–252) hoặc Dừng tự khởi động lại do lỗi lặp (232)',
    subsystem: 'Software / AES / PC',
    severity: 'critical',
    symptoms: 'Lỗi phần cứng các bo mạch SPN phân hệ (Front Panel 235, Carousel/Reader 249, Vacuum/Loader 250–251, Hardware 146/233–234/252) hoặc hệ thống ngừng tự reboot do lỗi lặp lại nhiều lần (232).',
    causes: '1. Hỏng phần cứng bo mạch SPN tương ứng hoặc mất nguồn cấp nội bộ.\n2. Lỗi phần mềm/phần cứng nghiêm trọng lặp liên tiếp.',
    steps: [
      'Ghi lại chính xác mã Detail Code hiển thị trên màn hình (ví dụ 232, 235, 249...).',
      'KHÔNG cố gắng bật/tắt nguồn liên tục nhiều lần nếu gặp Code 232.',
      'Liên hệ ngay kỹ sư Field Service bioMérieux để kiểm tra chẩn đoán phần cứng.'
    ],
    manualPage: 129,
    tags: ['146', '232', '233', '234', '235', '249', '250', '251', '252', 'spn', 'hardware']
  }),

  // =========================================================================
  // PHẦN 2: LỖI THẺ, CASSETTE BỊ HỦY/TỪ CHỐI & MÀN HÌNH CAN THIỆP (INTERVENTIONS)
  // =========================================================================
  makeV2Code({
    code: '72-73,75',
    primaryCode: '17 Card(s) Terminated / 4 Carousel-Reader Failure',
    enTitle: 'All Cards Unloaded (Temp Fault 72 / Wellmap Changed 73 / Carousel Position Lost 75)',
    viTitle: 'Toàn bộ thẻ bị hủy và đẩy ra thùng rác (Lỗi nhiệt 72 / Đổi Wellmap 73 / Mất vị trí Carousel 75)',
    errorGroup: 'operator',
    subsystem: 'Carousel / Incubator',
    severity: 'critical',
    symptoms: 'Hệ thống tự động chấm dứt (Terminate) và xả toàn bộ các thẻ đang chạy trong Carousel xuống thùng rác để tránh trả kết quả sai do lỗi nhiệt độ (72), thay đổi Wellmap (73) hoặc mất đồng bộ vị trí vòng Carousel (75).',
    causes: '1. Nhiệt độ buồng ủ vượt chuẩn kéo dài (Code 72).\n2. Thay đổi định nghĩa thẻ (Wellmap) trên phần mềm (Code 73).\n3. Mất vị trí bước vòng quay Carousel (Code 75).',
    steps: [
      'Kiểm tra danh sách các mẫu bệnh nhân bị hủy thẻ trên phần mềm VITEK 2 Systems để chuẩn bị pha lại huyền phù và chạy thẻ mới.',
      'Kiểm tra thùng thải thẻ (có thể nhanh đầy do xả hàng loạt).',
      'Liên hệ kỹ sư bioMérieux kiểm tra nguyên nhân gốc (nhiệt độ, bộ mã hóa vị trí Carousel) trước khi nạp mẻ thẻ lớn tiếp theo.'
    ],
    manualPage: 113,
    tags: ['72', '73', '75', 'terminated', 'carousel', 'unloaded']
  }),
  makeV2Code({
    code: '76,187',
    primaryCode: '37 Card Rejected — No Appropriate Wellmap',
    enTitle: 'Wellmap Does Not Exist for Card',
    viTitle: 'Từ chối thẻ do thiếu định nghĩa thẻ (Wellmap) trên máy (Code 76 / 187)',
    errorGroup: 'operator',
    subsystem: 'Software / AES / PC',
    severity: 'warning',
    symptoms: 'Thẻ tại vị trí Slot X trong Cassette bị từ chối nạp vì máy VITEK 2 Compact chưa có bản đồ giếng (Wellmap) phù hợp cho loại thẻ đó.',
    causes: '1. Sử dụng loại thẻ ID/AST thế hệ mới (VD: AST-N439, AST-N443...) nhưng chưa cập nhật định nghĩa AST/Wellmap xuống thiết bị.',
    steps: [
      'Loại bỏ thẻ bị từ chối (nếu đã hút dịch và quá thời gian quy định).',
      'Trên phần mềm VITEK 2 Systems Workstation PC, vào mục Configuration -> thực hiện "Maintain AST Definitions" / đồng bộ cập nhật Wellmap mới nhất xuống máy VITEK 2 Compact.',
      'Nếu loại thẻ quá mới so với phiên bản phần mềm hiện tại -> liên hệ chuyên viên ứng dụng bioMérieux cập nhật phiên bản phần mềm/Wellmap.'
    ],
    manualPage: 126,
    tags: ['76', '187', 'wellmap', 'ast definitions', 'rejected']
  }),
  makeV2Code({
    code: '77,227',
    primaryCode: '17 Card(s) Terminated / 46 Cassette Not Transferred in Time',
    enTitle: 'Fill-to-Load Timeout Exceeded (> 10 Minutes)',
    viTitle: 'Hủy thẻ/Cassette do quá thời gian chuyển từ trạm Hút sang trạm Nạp (> 10 phút) (Code 77 / 227)',
    errorGroup: 'operator',
    subsystem: 'Vacuum / Filling Station',
    severity: 'warning',
    symptoms: 'Các thẻ bị hủy (Code 77) hoặc cả Cassette bị từ chối (Code 227) vì khoảng thời gian kể từ lúc hút chân không (Fill) tới khi đưa sang khoang nạp (Load) vượt quá giới hạn 10 phút.',
    causes: '1. Người vận hành để quên cassette sau khi hút chân không quá 10 phút mới chuyển sang khoang Load.\n2. Khoang Load đang bận hoặc bị kẹt khiến cassette phải chờ quá 10 phút.',
    steps: [
      'Loại bỏ toàn bộ các thẻ đã quá thời gian Fill-to-Load (không cố nạp lại vì vi khuẩn đã sinh trưởng làm sai lệch giá trị đọc gốc).',
      'Pha lại huyền phù chuẩn McFarland mới (hoặc dùng lại ống huyền phù nếu vẫn còn trong giới hạn thời gian cho phép của quy trình) và nạp trên thẻ mới.',
      'Luôn chuyển ngay cassette từ khoang Filler sang khoang Load ngay khi chu trình hút kết thúc (trong vòng < 10 phút).'
    ],
    manualPage: 113,
    tags: ['77', '227', 'timeout', '10 minutes', 'fill-to-load']
  }),
  makeV2Code({
    code: '78,80,89,91,93,95,97',
    primaryCode: '17 Card(s) Terminated (Slot Terminated)',
    enTitle: 'Optical Edge / Position Mark (Air/Plastic) / Extra Row Not Detected — Slot Terminated',
    viTitle: 'Hủy 1 khe thẻ do lỗi đọc biên thẻ / mốc quang học Air-Plastic (Code 78, 80, 89, 91, 93, 95, 97)',
    errorGroup: 'operator',
    subsystem: 'Optics / Transmittance',
    severity: 'warning',
    symptoms: 'Một khe thẻ cụ thể trong Carousel bị hủy (Terminated slot) vì đầu đọc không nhận diện đủ mép thẻ, mốc quang học khí/nhựa (Air/Plastic) hoặc phát hiện thừa hàng giếng, nhưng không gây kẹt dừng toàn máy.',
    causes: '1. Thẻ bị lỗi vật lý (xước, bám bụi, nhãn dán lệch che vùng quang học) hoặc bị kẹt nhẹ trong khe Quad.\n2. Khe Carousel hoặc đầu đọc quang học bị bẩn.',
    steps: [
      'Chờ đến khi máy chạy xong hết các thẻ khác (trạng thái Idle).',
      'Thực hiện quy trình vệ sinh Carousel (Carousel Cleaning) để lấy thẻ bị lỗi ra và giải phóng lại khe trống (Slot) trên phần mềm.',
      'Vệ sinh quang học TX (TX Optics Cleaning) nếu lỗi xuất hiện nhiều lần trên nhiều thẻ khác nhau.',
      'Chạy lại mẫu bệnh nhân của thẻ bị hủy bằng thẻ mới.'
    ],
    manualPage: 114,
    tags: ['78', '80', '89', '91', '93', '95', '97', 'terminated', 'slot', 'carousel cleaning']
  }),
  makeV2Code({
    code: '170-175,229,231,258',
    primaryCode: '26–29, 48, 51 Power Failure Card Recovery Errors',
    enTitle: 'Card / Cassette Interrupted During Power Failure (Not Detected / Unreadable / Sealing / Filling)',
    viTitle: 'Thẻ hoặc Cassette bị gián đoạn do mất điện (Code 170–175, 229, 231, 258)',
    errorGroup: 'operator',
    subsystem: 'Vacuum / Filling Station',
    severity: 'warning',
    symptoms: 'Sau khi có điện lại, hệ thống từ chối các thẻ đang xử lý dở lúc mất điện: bị rút ra/đổi vị trí (170–171, 258), không quét lại được mã (172), quá hạn nạp (173–174, 231), đang hàn ống (175) hoặc đang hút chân không (229).',
    causes: '1. Mất điện lưới khi không có UPS bảo vệ đủ thời gian cho chu trình Fill/Load/Seal.',
    steps: [
      'Xác định chính xác vị trí Slot / Cassette bị liệt kê trên thông báo lỗi.',
      'Loại bỏ toàn bộ các thẻ bị ảnh hưởng (Discard identified cards) — không tái sử dụng thẻ đã hút hoặc đã hàn dở.',
      'Thực hiện chạy lại mẫu bằng thẻ mới và kiểm tra lại tình trạng bộ lưu điện UPS.'
    ],
    manualPage: 124,
    tags: ['170', '171', '172', '173', '174', '175', '229', '231', '258', 'power failure']
  }),
  makeV2Code({
    code: '177-178',
    primaryCode: '29 Mechanical Error While Sealing',
    enTitle: 'Transport Mechanical Error During Sealing (Alarm / Jam)',
    viTitle: 'Lỗi cơ khí trong lúc cắt hàn ống hút thẻ (Code 177–178)',
    errorGroup: 'operator',
    subsystem: 'Sealing / Cutting',
    severity: 'warning',
    symptoms: 'Thẻ tại Slot X bị hủy vì phát sinh lỗi cơ khí hoặc kẹt Transport đúng thời điểm cắt hàn ống.',
    causes: '1. Dây nhiệt bám nhựa làm dính kéo ống hút thẻ, hoặc cassette đặt lệch.',
    steps: [
      'Loại bỏ các thẻ bị báo lỗi (do mối hàn có thể không kín gây rò dịch trong buồng ủ).',
      'Kiểm tra tình trạng dây nhiệt Sealer và vệ sinh sạch cặn nhựa bám (sau khi đã tắt máy để nguội).'
    ],
    manualPage: 125,
    tags: ['177', '178', 'sealing', 'mechanical']
  }),
  makeV2Code({
    code: '179',
    primaryCode: '30 Card Expired',
    enTitle: 'Card in Slot (X) Expired',
    viTitle: 'Từ chối thẻ do thẻ đã hết hạn sử dụng (Card Expired)',
    errorGroup: 'operator',
    subsystem: 'Barcode Reader',
    severity: 'warning',
    symptoms: 'Máy quét mã vạch thẻ phát hiện ngày hết hạn (Expiry Date) mã hóa trên thẻ đã quá hạn so với đồng hồ hệ thống.',
    causes: '1. Sử dụng nhầm hộp thẻ ID/AST đã quá hạn sử dụng.\n2. Đồng hồ ngày tháng trên máy tính chủ Workstation PC / VITEK 2 Compact bị chỉnh sai vượt trước thực tế.',
    steps: [
      'Kiểm tra ngày hết hạn (EXP) in trên túi nhôm đựng thẻ.',
      'Nếu thẻ đã thực sự hết hạn -> loại bỏ thẻ và thay bằng lô thẻ còn hạn dùng.',
      'Nếu thẻ vẫn còn hạn -> kiểm tra ngay lại cài đặt Ngày/Giờ (Date/Time) trên Workstation PC và thiết bị.'
    ],
    manualPage: 125,
    tags: ['179', 'expired', 'het han']
  }),
  makeV2Code({
    code: '180',
    primaryCode: '31 Insufficient Carousel Capacity',
    enTitle: 'Card Rejected — Insufficient Carousel Capacity',
    viTitle: 'Không đủ khe trống trong vòng quay Carousel để nạp thẻ (Code 180)',
    errorGroup: 'operator',
    subsystem: 'Carousel / Incubator',
    severity: 'warning',
    symptoms: 'Thẻ trong cassette bị từ chối vì vòng Carousel (30 hoặc 60 vị trí) đã đầy hoặc không đủ số khe trống liên tiếp/khả dụng.',
    causes: '1. Số lượng thẻ trong cassette nhiều hơn số khe trống còn lại trong Carousel.\n2. Có nhiều khe bị khóa (Terminated slot) chưa được dọn sạch bằng Carousel Cleaning.',
    steps: [
      'Loại bỏ các thẻ đã hút dịch nhưng không thể nạp kịp trong vòng 10 phút.',
      'Kiểm tra số khe trống trên màn hình Status trước khi nạp cassette mới; chờ máy hoàn thành và tự xả bớt thẻ cũ xuống thùng rác.',
      'Nếu thấy nhiều khe trống bị đánh dấu đỏ/khóa -> thực hiện Carousel Cleaning khi máy rảnh để khôi phục đủ dung lượng.'
    ],
    manualPage: 125,
    tags: ['180', 'carousel', 'capacity', 'full']
  }),
  makeV2Code({
    code: '181-183',
    primaryCode: '32–33 Card Rejected',
    enTitle: 'Card Introduced After Sealing (181–182) / Missing Required Optics (183)',
    viTitle: 'Thẻ cắm thêm sau khi hàn (181–182) hoặc Máy không có loại quang học yêu cầu (183)',
    errorGroup: 'operator',
    subsystem: 'Optics / Transmittance',
    severity: 'warning',
    symptoms: 'Code 181–182: Phát hiện thẻ mới xuất hiện trong cassette sau bước hàn (lúc mất điện). Code 183: Loại thẻ nạp vào yêu cầu kênh quang học mà cấu hình máy hiện tại không hỗ trợ.',
    causes: '1. Thao tác cắm thêm thẻ sai lúc (181–182).\n2. Nạp nhầm loại thẻ không tương thích cấu hình quang học của máy (183).',
    steps: [
      'Loại bỏ các thẻ bị báo lỗi theo thông báo màn hình.',
      'Với Code 183: kiểm tra đúng loại thẻ tương thích với model VITEK 2 Compact (không dùng thẻ đòi hỏi quang học huỳnh quang của VITEK 2 XL/60 cũ trên máy chỉ có truyền qua TX).'
    ],
    manualPage: 125,
    tags: ['181', '182', '183', 'optics', 'rejected']
  }),
  makeV2Code({
    code: '184-186,228',
    primaryCode: '34–36, 47 Virtual Cassette / Barcode Mismatch',
    enTitle: 'Virtual Card Not Detected (184) / Scanned Card Mismatch (185–186) / Cassette ID Mismatch (228)',
    viTitle: 'Sai khớp giữa Cassette ảo (Virtual Cassette) và thẻ quét thực tế (Code 184–186, 228)',
    errorGroup: 'operator',
    subsystem: 'Barcode Reader',
    severity: 'warning',
    symptoms: 'Hệ thống phát hiện thiếu thẻ đã khai báo trên Virtual Cassette (184), mã vạch thẻ thực tế không khớp với mã khai báo trên phần mềm (185–186), hoặc mã Cassette ID không khớp sau mất điện/kẹt (228).',
    causes: '1. Cắm nhầm vị trí thẻ (Slot) trên giá cassette so với thứ tự đã tạo trên Smart Carrier Station (SCS) / PC.\n2. Chưa truyền (Send) dữ liệu Virtual Cassette sang PC hoặc chọn nhầm cassette.',
    steps: [
      'Đối chiếu cẩn thận thứ tự từng Slot (1–10) trên cassette thực tế với danh sách trên màn hình Virtual Cassette của phần mềm.',
      'Loại bỏ các thẻ bị từ chối và kiểm tra lại xem có mẫu nào bị gán nhầm bệnh nhân không.',
      'Luôn kiểm tra đúng số thứ tự Slot và số Cassette ID trước khi đưa vào buồng Filler/Load.'
    ],
    manualPage: 125,
    tags: ['184', '185', '186', '228', 'virtual cassette', 'mismatch', 'scs']
  }),
  makeV2Code({
    code: '188-193,253-255,263-267,273-275',
    primaryCode: '38–42, 17 Card/Cassette Timeout, Aborted, Duplicate, Misalignment',
    enTitle: 'Biological Timeout (188–189, 253–254, 263–264) / Unreadable Timeout (190, 255, 265) / Aborted (191–193) / Duplicate (266) / Misaligned (267) / Verification Failed (273–275)',
    viTitle: 'Từ chối thẻ do quá hạn sinh học / không đọc được mã vạch / trùng mã / lệch cassette (Code 188–193, 253–275)',
    errorGroup: 'operator',
    subsystem: 'Barcode Reader',
    severity: 'warning',
    symptoms: 'Các thẻ bị từ chối do: quá thời gian chờ sinh học/đọc lần đầu (188–189, 253–254, 263–264), quá hạn can thiệp mã vạch (190, 255, 265), người dùng bỏ qua/hủy cassette (191–193), trùng mã vạch thẻ trong cassette/Carousel (266), lệch vị trí cassette (267), hoặc mất thẻ cùng cặp cassette (273–275).',
    causes: '1. Không xử lý kịp màn hình Can thiệp (Intervention) khiến hết thời gian chờ.\n2. Đặt 2 thẻ trùng số Serial hoặc đặt cassette bị nghiêng lệch.\n3. Bấm Abort/Skip trong quá trình nạp.',
    steps: [
      'Loại bỏ toàn bộ các thẻ/cassette bị liệt kê trên màn hình.',
      'Với Code 266 (trùng mã thẻ): kiểm tra đảm bảo mỗi thẻ là thẻ mới chưa từng nạp vào Carousel.',
      'Với Code 267 (lệch cassette): kiểm tra giá đỡ cassette không bị cong vênh/gãy chốt và đặt ngay ngắn sát khay dẫn hướng.',
      'Chạy lại các mẫu bệnh nhân bị hủy bằng bộ thẻ mới.'
    ],
    manualPage: 126,
    tags: ['188', '190', '191', '192', '193', '253', '266', '267', '273', '274', '275', 'timeout', 'duplicate', 'alignment']
  }),
  makeV2Code({
    code: 'INT-FILL',
    primaryCode: 'Intervention Screen — During Filling',
    enTitle: 'Limited Slots / Incubator Not Ready / Fill Door Open / Fill Failure',
    viTitle: 'Thông báo Can thiệp khi Hút thẻ (Ít khe trống / Tủ ủ chưa sẵn sàng / Cửa Filler mở / Hút lỗi)',
    errorGroup: 'operator',
    subsystem: 'Vacuum / Filling Station',
    severity: 'info',
    symptoms: 'Màn hình hiển thị các thông báo Can thiệp (Intervention) trong lúc hút thẻ: Limited Slots in Carousel (còn ít khe trống), Incubator Not Ready (buồng ủ chưa đạt 35.5°C), Fill Door Open (cửa buồng hút đang mở), hoặc Fill Failure – Discard All Cards.',
    causes: '1. Buồng ủ vừa bật nguồn chưa đủ ấm (Incubator Not Ready).\n2. Số khe trống Carousel ít hơn 10 khe.\n3. Cửa Filler chưa đóng kín hoặc chu trình chân không thất bại.',
    steps: [
      'Incubator Not Ready: Chờ buồng ủ đạt nhiệt độ chuẩn 35.5°C (thường 15–30 phút sau khi bật máy) rồi mới bấm Start Fill.',
      'Limited Slots: Kiểm tra số lượng thẻ trong cassette không vượt quá số khe trống hiện còn trên màn hình.',
      'Fill Door Open: Đóng chặt cửa buồng Filler rồi bấm Start Fill lại.',
      'Fill Failure – Discard All Cards: Bắt buộc loại bỏ toàn bộ thẻ trong cassette, vệ sinh gioăng cửa Filler và kiểm tra áp suất hút.'
    ],
    manualPage: 100,
    tags: ['intervention', 'fill', 'incubator not ready', 'fill door open', 'limited slots']
  }),
  makeV2Code({
    code: 'INT-BARCODE',
    primaryCode: 'Intervention Screen — Bar Code Reading',
    enTitle: 'Cassette / Card Bar Code Unreadable or Mismatch',
    viTitle: 'Thông báo Can thiệp khi đọc mã vạch (Không đọc được mã Cassette / Mã thẻ / Sai khớp)',
    errorGroup: 'operator',
    subsystem: 'Barcode Reader',
    severity: 'info',
    symptoms: 'Trong bước nạp, đầu đọc nội bộ không đọc được mã vạch cassette (Cassette Bar Code Unreadable), không đọc được mã thẻ ở Slot X (Card [X] Bar Code Unreadable) hoặc mã thẻ không khớp với Virtual Cassette (Card [X] Bar Code Mismatch).',
    causes: '1. Nhãn mã vạch trên thẻ/cassette bị xước, mờ, dính giọt nước muối hoặc đặt ngược mặt thẻ.\n2. Khai báo nhầm mã vạch trên Smart Carrier Station (SCS).',
    steps: [
      'Đọc hướng dẫn trên màn hình Can thiệp trước khi hết thời gian đếm ngược (Timeout).',
      'Đối với lỗi không đọc được mã Cassette/Thẻ: nhập chính xác số mã vạch in trên cassette hoặc thẻ vào màn hình (chế độ Setup Post Entry) hoặc chọn Skip để bỏ qua thẻ lỗi đó mà vẫn giữ các thẻ hợp lệ khác trong cassette.',
      'Đối với lỗi Mismatch (Virtual Cassette): kiểm tra đối chiếu kỹ vị trí thẻ thực tế với hồ sơ bệnh nhân để tránh tráo mẫu, sau đó chọn giữ đúng hoặc loại bỏ thẻ sai khớp.'
    ],
    manualPage: 101,
    tags: ['intervention', 'barcode', 'unreadable', 'mismatch', 'virtual cassette']
  })
];
