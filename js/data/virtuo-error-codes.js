// Toàn bộ 101 Mã lỗi & Cảnh báo chính thức của BACT/ALERT® VIRTUO® (Release 3.1)
// Trích xuất chính xác từ: BACT/ALERT® VIRTUO® System User Manual (050574-02, 2022-08), Chapter 8 (Tables 19, 20, 21 — PDF trang 173–193)
// Gồm đủ 3 nhóm chính thức:
// - 'instrument' (Table 20 — 47 mã): Lỗi Thiết bị, Robot, Băng chuyền, Nhiệt độ, Thùng rác, Quang học
// - 'operator'   (Table 19 — 33 mã): Lỗi Chai cấy máu, Mã vạch, Thể tích máu, Nạp/Xuất chai
// - 'software'   (Table 21 — 21 mã): Lỗi Phần mềm, Sao lưu, Kết nối PC / MYLA / BCI CONNECT / MAESTRIA

const NOW = '2026-12-03T16:05:00Z';

function makeVirCode({
  code,
  enTitle,
  viTitle,
  errorGroup, // 'instrument' | 'operator' | 'software'
  subsystem,
  severity = 'warning',
  symptoms,
  causes,
  steps,
  manualPage = 173,
  tags = []
}) {
  return {
    id: `virtuo-code-${String(code).replace(/[^a-zA-Z0-9]/g, '_')}`,
    productId: 'virtuo',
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
    manualId: 'lib-vir-um-31',
    manualPage,
    manualRef: `BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang ${manualPage}`,
    tags: ['virtuo', 'bactalert-virtuo', String(code).toLowerCase(), ...tags],
    images: [],
    updatedAt: NOW
  };
}

export const VIRTUO_ERROR_CODES = [
  // =========================================================================
  // PHẦN 1: INSTRUMENT ALARMS & ALERTS (Table 20 — PDF trang 180–189, 47 mã)
  // =========================================================================
  makeVirCode({
    code: 2,
    enTitle: 'An agitation malfunction has occurred in the listed instrument',
    viTitle: 'Lỗi chức năng lắc (Agitation) trên thiết bị',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện lỗi cơ cấu lắc khay ủ (RDA) tại máy VIRTUO được liệt kê; kết quả ủ chai trong khay có thể bị ảnh hưởng.',
    causes: '1. Vật cản cơ học (chai rơi, lệch khay) cản trở chuyển động lắc của Rack/RDA.\n2. Lỗi động cơ lắc, dây đai hoặc cảm biến lắc.',
    steps: [
      'Mở cửa thiết bị VIRTUO an toàn.',
      'Kiểm tra kỹ toàn bộ các khay (Racks) xem có chai rơi hoặc vật lạ cản trở chuyển động lắc không; nếu có, thực hiện quy trình gỡ kẹt Robot (Unjamming the Robot).',
      'Nếu không có vật cản, đóng kín cửa và chờ khoảng 15 phút để hệ thống tự khởi tạo lại.',
      'Nếu lỗi [2] vẫn tái diễn -> liên hệ kỹ sư bảo trì bioMérieux.'
    ],
    manualPage: 180,
    tags: ['agitation', 'rda', 'lac']
  }),
  makeVirCode({
    code: 4,
    enTitle: 'Bank is almost full',
    viTitle: 'Cụm máy (Bank) sắp đầy công suất',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'info',
    symptoms: 'Số lượng chai đang ủ trong cụm Bank (máy A + các máy B nối tiếp) đã đạt ngưỡng cảnh báo sắp đầy đã cấu hình.',
    causes: '1. Công suất các hốc trống còn lại trong Bank xuống dưới ngưỡng cảnh báo.',
    steps: [
      'Nhấn Dismiss để tắt cảnh báo.',
      'Kiểm tra và lấy ra các chai dương tính / âm tính đã hoàn thành (nếu bật chế độ giữ) để giải phóng thêm hốc trống.'
    ],
    manualPage: 181,
    tags: ['bank', 'full', 'capacity']
  }),
  makeVirCode({
    code: 5,
    enTitle: 'Bottle(s) on the conveyor cannot be loaded due to lack of bank capacity or a malfunction/jam',
    viTitle: 'Không thể nạp chai trên băng chuyền do đầy công suất hoặc kẹt/lỗi thiết bị',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'warning',
    symptoms: 'Chai đặt trên băng chuyền nạp (Conveyor) không được máy kéo vào buồng ủ.',
    causes: '1. Toàn bộ cụm Bank (hoặc các máy B phía sau) đã hết hốc trống.\n2. Có cảnh báo lỗi/kẹt (Jam) đang hoạt động trên máy.\n3. Bộ nạp (Loader) bị treo trạng thái dù vẫn còn hốc trống.',
    steps: [
      'Kiểm tra xem có cảnh báo kẹt/lỗi nào khác kèm theo trên màn hình không và xử lý trước.',
      'Đảm bảo nắp băng chuyền (Conveyor cover) đã đậy trên tất cả máy B và kiểm tra số hốc trống; lấy bớt chai dương tính/âm tính nếu đầy.',
      'Nếu còn hốc trống và không có lỗi khác: mở rồi đóng lại nắp xanh (blue flap) ở cửa nạp để máy khởi tạo lại bộ nạp, sau đó đặt chai lên băng chuyền nạp lại.'
    ],
    manualPage: 181,
    tags: ['conveyor', 'load', 'bank', 'blue flap']
  }),
  makeVirCode({
    code: 7,
    enTitle: 'Bottle(s) dropped inside the instrument',
    viTitle: 'Rơi chai bên trong khoang máy (Bottle Dropped)',
    errorGroup: 'instrument',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Hệ thống không phát hiện thấy chai tại vị trí đích khi đang nạp, xả rác, trả về khay lấy chai hoặc quét lại (rescan).',
    causes: '1. Chai bị tuột khỏi kẹp Robot (Gripper) rơi xuống đáy máy, máng xả hoặc chưa cắm sát vào hốc.\n2. Thanh chuẩn hiệu chuẩn (Calibration Standard P24–P27) bị tụt ra khỏi vị trí.',
    steps: [
      'Trên màn hình lớn (Large Display), chọn Details để xem vị trí hốc liên quan (nếu ghi P24 = chai rơi trước khi nạp).',
      'Mở cửa máy, kiểm tra kỹ: đáy buồng máy, kẹp Robot, máng lấy chai (Retrieval chute), máng rác (Waste chute), trạm quét lại (Rescan) và hốc được báo.',
      'Nếu thấy chai bị rơi hoặc cắm hờ -> lấy chai ra; nếu là thanh chuẩn Calibration Standard -> đẩy sát lại đúng hốc dự phòng (mặc định Rack P: CAL1=P24, CAL2=P25, CAL3=P26, CAL4=P27).',
      'Đóng kín cửa máy và đặt lại chai lên băng chuyền để nạp lại.'
    ],
    manualPage: 181,
    tags: ['dropped', 'robot', 'gripper', 'p24', 'roi chai']
  }),
  makeVirCode({
    code: 10,
    enTitle: 'A bottle was placed in a cell that has become non-operational',
    viTitle: 'Lỗi đặt chai vào hốc đo (Chai cắm chưa sát hoặc hốc ngừng hoạt động)',
    errorGroup: 'instrument',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Báo động Bottle Placement Failure [10]: chai không được đặt sát hoàn toàn vào hốc hoặc hốc đo chuyển sang trạng thái không hoạt động khi đang ủ.',
    causes: '1. Chai bị cấn nhãn hoặc kẹp Robot đặt chưa hết độ sâu hốc.\n2. Hốc đo bị lỗi phần cứng/nhiễu cơ-điện trong lúc đang chạy.',
    steps: [
      'Mở Bottle Status Information để xem chính xác mã hốc (Cell location).',
      'Nếu chai đã tự đẩy ra máng trả chai (Return chute) -> đặt lên băng chuyền nạp lại.',
      'Nếu chai vẫn kẹt trong hốc -> chọn Unload hoặc mở cửa máy rút chai ra khỏi hốc đó, đóng cửa rồi đặt chai lên băng chuyền nạp vào hốc khác.',
      'Nếu xuất hiện cảnh báo Subculture [47] sau khi nạp lại -> tiến hành cấy chuyển kiểm tra. Nếu lặp lại trên cùng 1 hốc -> báo kỹ sư bioMérieux.'
    ],
    manualPage: 182,
    tags: ['cell', 'non-operational', 'placement', '10']
  }),
  makeVirCode({
    code: 13,
    enTitle: 'Bottle(s) not properly seated in the cell and the instrument was not able to reposition',
    viTitle: 'Chai cắm chưa khít hốc và máy không thể tự đẩy chỉnh lại',
    errorGroup: 'instrument',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Cảm biến phát hiện chai đặt lệch/nhô ra khỏi hốc và Robot đã thử chỉnh lại nhưng không thành công.',
    causes: '1. Nhãn dán trên chai quá dày/nhăn/bong mép gây kẹt cấn trong hốc.\n2. Dị vật trong hốc đo.',
    steps: [
      'Nhấn Unload trên màn hình để máy tự rút chai.',
      'Nếu máy không tự rút được: kiểm tra mã hốc trong Bottle Status Information, mở cửa máy lấy chai trực tiếp ra khỏi hốc.',
      'Kiểm tra gọn gàng nhãn dán trên chai, đóng cửa và đặt chai lên băng chuyền nạp lại.'
    ],
    manualPage: 182,
    tags: ['seated', 'reposition', 'cell', '13']
  }),
  makeVirCode({
    code: 15,
    enTitle: 'Cell calibration failed and the cell was removed from service',
    viTitle: 'Hiệu chuẩn hốc đo thất bại — Hốc đã tự động bị loại khỏi vận hành',
    errorGroup: 'instrument',
    subsystem: 'Smart Scanning / Vision',
    severity: 'warning',
    symptoms: 'Một hốc đo tự động chạy hiệu chuẩn quang học bị trượt và hệ thống tự khóa (Remove from service) hốc đó.',
    causes: '1. Bụi bẩn hoặc hơi ẩm bám trên mắt đọc quang học của hốc.\n2. Suy giảm đèn LED/Photodetector tại hốc đo.',
    steps: [
      'Ghi nhận vị trí hốc bị loại khỏi vận hành (máy vẫn tiếp tục hoạt động bình thường với các hốc còn lại).',
      'Nếu có nhiều hốc bị báo lỗi [15] và loại khỏi vận hành -> liên hệ kỹ sư dịch vụ bioMérieux để vệ sinh & kiểm tra quang học.'
    ],
    manualPage: 182,
    tags: ['cell calibration', 'removed', 'optical', '15']
  }),
  makeVirCode({
    code: 16,
    enTitle: 'One or more of the calibration standards is missing or located in the wrong reserved cells',
    viTitle: 'Thiếu hoặc đặt sai vị trí thanh chuẩn hiệu chuẩn (Calibration Standards)',
    errorGroup: 'instrument',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Hệ thống không tìm thấy đủ 4 thanh chuẩn quang học (CAL 1–4) tại đúng các hốc dự phòng.',
    causes: '1. Thanh chuẩn bị lấy nhầm ra ngoài hoặc cắm sai thứ tự hốc P24–P27.',
    steps: [
      'Mở cửa thiết bị VIRTUO.',
      'Kiểm tra đủ 4 thanh chuẩn hiệu chuẩn nằm đúng vị trí mặc định trên Rack P: CAL 1 = P24, CAL 2 = P25, CAL 3 = P26, CAL 4 = P27 (đẩy sát vào hốc).',
      'Đóng kín cửa thiết bị để hệ thống xác nhận lại.'
    ],
    manualPage: 182,
    tags: ['calibration standards', 'p24', 'p25', 'p26', 'p27', '16']
  }),
  makeVirCode({
    code: 17,
    enTitle: 'Conveyor is not functioning properly',
    viTitle: 'Băng chuyền nạp chai (Conveyor) hoạt động bất thường',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'critical',
    symptoms: 'Băng chuyền nạp chai không chạy, chạy gián đoạn hoặc không đưa được chai vào bộ phân chia (Indexer).',
    causes: '1. Vật cản rơi xuống rãnh băng chuyền hoặc kẹt bánh xe Indexer.\n2. Hỏng dây đai băng chuyền hoặc động cơ băng chuyền.',
    steps: [
      'Tháo nắp đậy bộ phân chia (Indexer cover) và lấy tất cả chai đang nằm trên băng chuyền & bộ Indexer ra ngoài.',
      'Kiểm tra kỹ băng chuyền xem có dị vật, mảnh nhãn hay hư hại vật lý nào không.',
      'Nếu không thấy hư hại -> lắp lại nắp Indexer cover và đặt chai nạp lại.',
      'Nếu lỗi [17] vẫn tiếp diễn -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 182,
    tags: ['conveyor', 'bang chuyen', '17']
  }),
  makeVirCode({
    code: 18,
    enTitle: 'Instrument door open too long',
    viTitle: 'Cửa thiết bị mở quá lâu (> 2 phút)',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Còi báo động và màn hình báo [18] do cửa chính hoặc nắp chốt cửa mở quá 2 phút, gây thất thoát nhiệt và gián đoạn đọc chai.',
    causes: '1. Quên đóng cửa máy sau khi thao tác xử lý kẹt/bảo trì hoặc đóng chưa sập hết chốt.',
    steps: [
      'Đóng kín cửa thiết bị ngay lập tức và kiểm tra chốt cửa đã khớp hoàn toàn.',
      'Theo dõi nhiệt độ buồng ủ hồi phục về ngưỡng cài đặt (37°C / setpoint). Lưu ý: để cửa mở kéo dài có thể gây mất điểm đọc và phải cấy chuyển (subculture) chai.'
    ],
    manualPage: 183,
    tags: ['door', 'open', '2 minutes', '18']
  }),
  makeVirCode({
    code: 20,
    enTitle: 'A message from the PC failed validation and was rejected by the instrument',
    viTitle: 'Bản tin từ PC không vượt qua kiểm tra hợp lệ và bị máy từ chối',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Phần cứng VIRTUO từ chối một gói tin lệnh gửi từ máy tính nhúng (Embedded PC).',
    causes: '1. Lỗi đồng bộ gói tin tạm thời giữa PC nhúng và bo mạch MCB.',
    steps: [
      'Nhấn Dismiss để tắt cảnh báo.',
      'Nếu có chai bị đẩy trả ra máng lấy chai -> đặt lên băng chuyền nạp lại (và cấy chuyển nếu xuất hiện cảnh báo Subculture).',
      'Báo cho đại diện kỹ thuật bioMérieux nếu lỗi [20] xuất hiện lặp lại.'
    ],
    manualPage: 183,
    tags: ['validation', 'pc', 'message', '20']
  }),
  makeVirCode({
    code: 21,
    enTitle: 'The Bottle Imager is not functioning',
    viTitle: 'Camera quét ảnh thông minh (Bottle Imager) không hoạt động',
    errorGroup: 'instrument',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Hệ thống Smart Scanning / Camera chụp ảnh 360° & đo mức máu không hoạt động; mọi chai nạp tự động lúc này sẽ biến thành chai vô danh (Anonymous).',
    causes: '1. Lỗi phần cứng cụm Camera Imager, đèn chiếu sáng hoặc cáp kết nối dữ liệu ảnh.',
    steps: [
      'KHÔNG nạp lại hoặc nạp thêm chai mới vào băng chuyền trong khi báo động [21] đang hiển thị.',
      'Liên hệ ngay kỹ sư dịch vụ bioMérieux để kiểm tra và khắc phục cụm Bottle Imager.'
    ],
    manualPage: 183,
    tags: ['imager', 'camera', 'smart scanning', 'blood level', '21']
  }),
  makeVirCode({
    code: 22,
    enTitle: 'The Bottle Indexer is jammed on the listed instrument(s)',
    viTitle: 'Kẹt bánh xe phân chia chai (Bottle Indexer Jammed)',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'critical',
    symptoms: 'Cụm bánh xe chia chai (Bottle Indexer) tại cửa nạp bị kẹt cứng không quay được.',
    causes: '1. Chai bị đổ nghiêng hoặc chèn kẹt giữa băng chuyền và bánh xe Indexer.\n2. Nắp Indexer cover bị vênh/hỏng.',
    steps: [
      'Kiểm tra tất cả các chai trên băng chuyền đang đứng thẳng.',
      'Tháo nắp Indexer cover và kiểm tra không có chai nào bị chèn kẹt giữa băng chuyền với Indexer.',
      'Lắp lại nắp Indexer cover chắc chắn (KHÔNG dùng nắp bị nứt/hỏng) và kiểm tra cảnh báo đã xóa chưa.',
      'Nếu chưa hết -> kiểm tra biểu tượng Robot Activity trên màn hình nhỏ (Small Display); nếu không hiện Robot Activity thì mở rồi đóng nắp xanh (blue flap).',
      'Nếu vẫn kẹt -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 183,
    tags: ['indexer', 'jam', 'conveyor', '22']
  }),
  makeVirCode({
    code: 23,
    enTitle: 'The Bottle Indexer is not functioning on the listed instrument(s)',
    viTitle: 'Bộ phân chia chai (Bottle Indexer) không hoạt động',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'critical',
    symptoms: 'Động cơ hoặc cảm biến của cụm Bottle Indexer ngừng hoạt động dù không thấy kẹt rõ ràng.',
    causes: '1. Kẹt nhẹ ở cơ cấu Indexer hoặc nắp Indexer cover đóng chưa khớp cảm biến.\n2. Hỏng motor/cảm biến Indexer.',
    steps: [
      'Kiểm tra chai đứng thẳng trên băng chuyền, tháo nắp Indexer cover kiểm tra vật cản giữa băng chuyền và Indexer.',
      'Lắp lại nắp Indexer cover chắc chắn.',
      'Kiểm tra biểu tượng Robot Activity trên Small Display; nếu không hiển thị thì mở và đóng lại nắp xanh (blue flap).',
      'Nếu lỗi [23] vẫn còn -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 183,
    tags: ['indexer', 'malfunction', '23']
  }),
  makeVirCode({
    code: 37,
    enTitle: 'Power was lost in the listed instrument(s)',
    viTitle: 'Mất điện nguồn chính — Đang chạy bằng UPS (Code 37)',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Thiết bị mất nguồn điện lưới AC và đang chuyển sang sử dụng bộ lưu điện UPS.',
    causes: '1. Mất điện phòng xét nghiệm, nhảy cầu dao hoặc lỏng phích cắm dây nguồn chính.',
    steps: [
      'Kiểm tra ngay dây nguồn và ổ cắm cấp điện AC cho VIRTUO và UPS.',
      'Khôi phục nguồn điện lưới nhanh nhất có thể. CẢNH BÁO: Nếu mất nguồn quá 2 giờ có nguy cơ gây kết quả ÂM TÍNH GIẢ (False Negative) và cần xem xét cấy chuyển.',
      'Nếu điện lưới bình thường nhưng máy vẫn báo [37] -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 184,
    tags: ['power', 'ups', 'nguon', '37']
  }),
  makeVirCode({
    code: 39,
    enTitle: 'Bottle retrieval area is full for listed instrument(s)',
    viTitle: 'Khay lấy chai (Bottle Retrieval Area) đã đầy',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Khu vực khay trả chai dương tính/cần lấy ra đã đầy; máy tạm dừng xuất thêm chai mới cho đến khi được dọn.',
    causes: '1. Chưa lấy hết các chai dương tính hoặc chai bị trả lại khỏi khay Retrieval area.',
    steps: [
      'Lấy toàn bộ các chai đang nằm trong khay lấy chai (Bottle Retrieval Area) ra xử lý theo quy trình phòng xét nghiệm.',
      'Xác nhận báo động [39] tự động tắt để máy tiếp tục đẩy các chai còn lại.'
    ],
    manualPage: 184,
    tags: ['retrieval area', 'full', 'unload', '39']
  }),
  makeVirCode({
    code: 40,
    enTitle: 'A robot calibration failure has occurred in the listed instrument(s)',
    viTitle: 'Lỗi hiệu chuẩn cánh tay Robot (Robot Calibration Failure)',
    errorGroup: 'instrument',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Cánh tay Robot bên trong buồng ủ không vượt qua chu trình tự hiệu chuẩn tọa độ trục.',
    causes: '1. Vật cản/chai rơi làm lệch hành trình tìm điểm gốc của Robot.\n2. Lỏng dây đai trục X/Y/Z hoặc hỏng cảm biến quang học Robot.',
    steps: [
      'Mở cửa thiết bị VIRTUO.',
      'Thực hiện quy trình gỡ kẹt Robot (Unjamming the Robot: kiểm tra đáy máy, kẹp Robot, đảm bảo ngàm kẹp nằm ngang ở vị trí an toàn).',
      'Đóng cửa thiết bị và chờ khoảng 15 phút để Robot tự hiệu chuẩn lại tới khi biểu tượng Robot Activity biến mất khỏi Small Display.',
      'Nếu lỗi [40] vẫn lặp lại -> liên hệ kỹ sư dịch vụ bioMérieux.'
    ],
    manualPage: 184,
    tags: ['robot', 'calibration', '40']
  }),
  makeVirCode({
    code: 41,
    enTitle: 'A robot jam has occurred in the listed instrument(s)',
    viTitle: 'Kẹt cánh tay Robot bên trong máy (Robot Jam — Code 41)',
    errorGroup: 'instrument',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Cánh tay Robot bị kẹt dừng giữa chu trình di chuyển chai bên trong buồng VIRTUO.',
    causes: '1. Chai rơi xuống sàn máy, chai nhô ra khỏi hốc Rack hoặc kẹp Robot đang giữ chai bị vướng.',
    steps: [
      'Mở cửa thiết bị VIRTUO (KHÔNG dùng lực ép mạnh lên trục Robot khi máy đang bật).',
      'Thực hiện quy trình gỡ kẹt Robot (Unjamming the Robot): kiểm tra kỹ sàn buồng máy tìm chai rơi, gỡ chai khỏi kẹp Robot nếu có, đưa ngàm kẹp về tư thế nằm ngang gọn trong khung.',
      'Kiểm tra không còn chai nào nhô lệch khỏi các Rack rồi đóng kín cửa máy.',
      'Nếu không thể xử lý hết kẹt -> liên hệ ngay kỹ sư bioMérieux.'
    ],
    manualPage: 184,
    tags: ['robot', 'jam', '41', 'ket robot']
  }),
  makeVirCode({
    code: 42,
    enTitle: 'A robot malfunction has occurred in the listed instrument(s)',
    viTitle: 'Lỗi chức năng cánh tay Robot (Robot Malfunction)',
    errorGroup: 'instrument',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện lỗi điều khiển hoặc sai lệch bước trên cánh tay Robot.',
    causes: '1. Cản trở cơ khí hoặc lỗi động cơ/cảm biến trục Robot.',
    steps: [
      'Mở cửa thiết bị và thực hiện quy trình kiểm tra/gỡ kẹt Robot (Unjamming the Robot).',
      'Đóng kín cửa để Robot tự khởi tạo lại.',
      'Nếu báo động [42] vẫn tồn tại -> liên hệ kỹ sư dịch vụ bioMérieux.'
    ],
    manualPage: 184,
    tags: ['robot', 'malfunction', '42']
  }),
  makeVirCode({
    code: 48,
    enTitle: 'Temperature is out of range for the listed instrument(s)',
    viTitle: 'Nhiệt độ buồng ủ lệch khỏi dải chuẩn (> 1°C trong hơn 20 phút)',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Nhiệt độ bên trong VIRTUO lệch hơn 1°C so với điểm cài đặt liên tục trên 20 phút (máy có thể ngừng đọc chai nếu kéo dài — xem thêm [80]).',
    causes: '1. Cửa máy đóng không kín (nếu nhiệt độ thấp).\n2. Nhiệt độ phòng xét nghiệm quá nóng vượt thông số môi trường (nếu nhiệt độ cao).\n3. Lỗi bộ gia nhiệt/quạt đối lưu hoặc cảm biến nhiệt.',
    steps: [
      'Nếu nhiệt độ THẤP: kiểm tra cửa máy đã đóng kín chốt hoàn toàn chưa và theo dõi nhiệt độ tăng dần trở lại.',
      'Nếu nhiệt độ CAO: kiểm tra điều hòa nhiệt độ phòng xét nghiệm nằm đúng dải môi trường khuyến cáo và kiểm tra lưới lọc gió.',
      'Nếu nhiệt độ không tự ổn định về chuẩn -> liên hệ ngay bioMérieux Customer Service.'
    ],
    manualPage: 184,
    tags: ['temperature', 'out of range', 'nhiet do', '48']
  }),
  makeVirCode({
    code: 50,
    enTitle: 'The UPS battery is bad in the listed instrument(s)',
    viTitle: 'Ắc quy bộ lưu điện UPS bị hỏng (UPS Battery Bad)',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Hệ thống chẩn đoán phát hiện ắc quy của bộ lưu điện UPS đã hỏng/chai và không còn khả năng dự phòng điện.',
    causes: '1. Ắc quy UPS hết tuổi thọ hoặc lỗi cell pin bên trong UPS.',
    steps: [
      'Liên hệ kỹ sư dịch vụ bioMérieux / Vietmedical để thay thế ắc quy UPS sớm nhất nhằm đảm bảo an toàn khi mất điện.'
    ],
    manualPage: 185,
    tags: ['ups', 'battery', 'bad', '50']
  }),
  makeVirCode({
    code: 51,
    enTitle: 'The UPS battery is low in the listed instrument(s)',
    viTitle: 'Mức pin ắc quy UPS thấp (UPS Battery Low)',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Dung lượng ắc quy UPS xuống mức thấp, nguy cơ tắt máy nếu mất điện.',
    causes: '1. UPS chưa cắm chắc vào nguồn điện lưới AC hoặc vừa trải qua mất điện dài.\n2. Mạch sạc UPS hoặc ắc quy bị lỗi.',
    steps: [
      'Kiểm tra phích cắm nguồn AC của UPS đã cắm chắc vào ổ điện có điện.',
      'Nếu không có sự cố mất điện và dây cắm bình thường nhưng vẫn báo [51] -> liên hệ kỹ sư bioMérieux. CẢNH BÁO: Mất điện quá 2 giờ có nguy cơ âm tính giả.'
    ],
    manualPage: 185,
    tags: ['ups', 'battery', 'low', '51']
  }),
  makeVirCode({
    code: 52,
    enTitle: 'Waste container door is open or the waste container is missing in the listed instrument(s)',
    viTitle: 'Cửa thùng thải mở hoặc thiếu thùng đựng chai thải (Waste Container)',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Cảm biến báo cửa thùng rác đang mở hoặc chưa lắp thùng đựng chai âm tính; máy sẽ ngừng tự động xả chai âm tính.',
    causes: '1. Quên đặt lại thùng thải sau khi đổ rác hoặc đóng cửa thùng rác chưa sát.',
    steps: [
      'Đặt thùng chứa chai thải (Waste Container) đúng khớp bên trong khoang rác và đóng kín cửa thùng rác.',
      'Nếu cảnh báo vẫn còn -> liên hệ kỹ sư bioMérieux kiểm tra cảm biến cửa/thùng rác.'
    ],
    manualPage: 185,
    tags: ['waste', 'door', 'missing', '52']
  }),
  makeVirCode({
    code: 53,
    enTitle: 'Waste container is full in instrument(s)',
    viTitle: 'Thùng đựng chai âm tính đã đầy (Waste Container Full)',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'Cảm biến trọng lượng/mức đầy báo thùng rác đã đầy; máy không thể tự xả thêm chai âm tính cho tới khi đổ rác.',
    causes: '1. Số lượng chai âm tính xả vào thùng rác đã đạt mức tối đa.',
    steps: [
      'Đeo đồ bảo hộ, mở ngăn rác và đổ sạch thùng chứa chai thải theo quy trình chất thải lây nhiễm (Emptying the Waste Container).',
      'Lắp lại túi rác mới, đặt thùng rác đúng vị trí cảm biến cân và đóng cửa.',
      'Nếu đã đổ sạch mà vẫn báo [53] -> liên hệ kỹ sư kiểm tra cảm biến cân thùng rác.'
    ],
    manualPage: 185,
    tags: ['waste', 'full', 'thung rac', '53']
  }),
  makeVirCode({
    code: 54,
    enTitle: 'Waste container is near full in the listed instrument(s)',
    viTitle: 'Thùng đựng chai thải sắp đầy (Waste Container Near Full)',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Cảnh báo sớm thùng chứa chai âm tính sắp đầy.',
    causes: '1. Lượng chai xả trong thùng rác sắp chạm ngưỡng tối đa.',
    steps: [
      'Chủ động đổ thùng chứa chai thải sớm nhất có thể để tránh gián đoạn chu trình tự xả chai âm tính (Alarm 53).'
    ],
    manualPage: 185,
    tags: ['waste', 'near full', '54']
  }),
  makeVirCode({
    code: 59,
    enTitle: 'Problem with a bottle(s) on the conveyor of the listed instrument(s)',
    viTitle: 'Sự cố chai bị đổ/nghiêng trên băng chuyền nạp',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'warning',
    symptoms: 'Cảm biến phát hiện chai đặt không đúng tư thế hoặc bị đổ nằm trên băng chuyền nạp.',
    causes: '1. Chai đặt nghiêng, đổ ngã hoặc va vào nhau trên băng chuyền nạp.',
    steps: [
      'Dựng thẳng lại chai bị đổ hoặc lấy bớt chai ra khỏi khu vực băng chuyền nạp.',
      'Nếu báo động [59] chưa tự xóa -> mở rồi đóng lại nắp cửa nạp (door flap).',
      'Nếu vẫn lỗi -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 185,
    tags: ['conveyor', 'fallen bottle', '59']
  }),
  makeVirCode({
    code: 60,
    enTitle: 'A general hardware fault has occurred on the listed instrument(s)',
    viTitle: 'Lỗi phần cứng chung của thiết bị (General Hardware Fault)',
    errorGroup: 'instrument',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện một lỗi phần cứng nội bộ ảnh hưởng đến quá trình vận hành.',
    causes: '1. Lỗi linh kiện điện tử/bo mạch hoặc cảm biến nội bộ.',
    steps: [
      'Ghi lại chính xác thời điểm và chi tiết lỗi trên màn hình.',
      'Liên hệ ngay kỹ sư dịch vụ bioMérieux (KHÔNG trì hoãn vì có thể gây chậm kết quả hoặc âm tính giả và buộc phải cấy chuyển mẫu).'
    ],
    manualPage: 186,
    tags: ['hardware', 'general fault', '60']
  }),
  makeVirCode({
    code: 62,
    enTitle: 'The bottle retrieval area is jammed on the listed instrument(s)',
    viTitle: 'Kẹt chai tại máng lấy chai (Bottle Retrieval Area Jammed)',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'Khu vực máng trả chai ra ngoài bị tắc nghẽn khiến Robot không đẩy thêm chai ra được.',
    causes: '1. Chai bị kẹt chéo bên trong máng trượt trả chai (Bottle return chute).',
    steps: [
      'Lấy hết các chai có thể tiếp cận từ bên ngoài khay Retrieval area.',
      'Mở cửa chính thiết bị và lấy thủ công các chai đang kẹt bên trong máng trượt trả chai (Bottle return chute).',
      'Đóng kín cửa máy; nếu không khắc phục được -> gọi kỹ sư bioMérieux.'
    ],
    manualPage: 186,
    tags: ['retrieval area', 'chute', 'jam', '62']
  }),
  makeVirCode({
    code: 63,
    enTitle: 'An instrument rack fault has occurred on the listed instrument rack(s)',
    viTitle: 'Lỗi phần cứng tại khay/giá đỡ Rack (Instrument Rack Fault)',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Một Rack cụ thể bên trong VIRTUO gặp lỗi phần cứng/giao tiếp.',
    causes: '1. Lỗi bo mạch Rack hoặc mất kết nối tín hiệu tới Rack đó.',
    steps: [
      'Thực hiện rút thủ công (Manual Unload) toàn bộ các chai đang nằm trên Rack bị báo lỗi.',
      'Đặt các chai vừa rút lên băng chuyền để máy nạp lại vào các Rack khác đang hoạt động bình thường.',
      'Liên hệ kỹ sư bioMérieux để kiểm tra/thay thế Rack lỗi (không bỏ qua lỗi để tránh âm tính giả).'
    ],
    manualPage: 186,
    tags: ['rack fault', 'rack', '63']
  }),
  makeVirCode({
    code: 65,
    enTitle: 'The embedded software has rebooted on the listed instrument(s)',
    viTitle: 'Phần mềm nhúng (Firmware) của máy đã khởi động lại',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'info',
    symptoms: 'Thông báo xuất hiện sau khi người dùng khởi động lại Firmware qua Small Display hoặc sau khi mất điện.',
    causes: '1. Thao tác Reboot chủ động hoặc sụt áp/mất điện thoáng qua.',
    steps: [
      'Nhấn Dismiss để tắt cảnh báo.',
      'Nếu Firmware tự ý khởi động lại nhiều lần bất thường -> liên hệ kỹ sư bioMérieux kiểm tra nguồn và bo MCB.'
    ],
    manualPage: 186,
    tags: ['reboot', 'firmware', 'embedded', '65']
  }),
  makeVirCode({
    code: 67,
    enTitle: 'A spinner malfunction has occurred on the listed instrument(s)',
    viTitle: 'Lỗi cơ cấu xoay chai 360° (Spinner Malfunction)',
    errorGroup: 'instrument',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Cụm xoay chai tại trạm quét ảnh thông minh (Spinner) bị lỗi hoạt động.',
    causes: '1. Chai kẹt giữa băng chuyền và Indexer hoặc lỗi motor/cảm biến Spinner.',
    steps: [
      'Kiểm tra các chai đứng thẳng trên băng chuyền, tháo nắp Indexer cover kiểm tra không có chai kẹt giữa băng chuyền và Indexer.',
      'Lắp lại nắp Indexer cover chắc chắn và xem cảnh báo đã hết chưa.',
      'Nếu còn lỗi -> kiểm tra biểu tượng Robot Activity trên Small Display; nếu không có thì mở rồi đóng lại nắp xanh (blue flap).',
      'Nếu vẫn lỗi -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 187,
    tags: ['spinner', 'malfunction', '67']
  }),
  makeVirCode({
    code: 68,
    enTitle: 'A spinner jam has occurred on the listed instrument(s)',
    viTitle: 'Kẹt cơ cấu xoay chai 360° (Spinner Jam)',
    errorGroup: 'instrument',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Cụm Spinner xoay chai để chụp nhãn và đo thể tích máu bị kẹt cơ khí.',
    causes: '1. Nhãn chai bong rách cuốn vào trục xoay hoặc chai đặt lệch kẹt ở vùng Indexer/Spinner.',
    steps: [
      'Kiểm tra chai đứng thẳng, tháo nắp Indexer cover, gỡ chai/nhãn kẹt giữa băng chuyền và Indexer.',
      'Lắp lại nắp Indexer cover, kiểm tra biểu tượng Robot Activity trên Small Display; nếu không thấy thì mở và đóng nắp xanh (blue flap).',
      'Nếu lỗi [68] vẫn tiếp diễn -> gọi kỹ sư bioMérieux.'
    ],
    manualPage: 187,
    tags: ['spinner', 'jam', '68']
  }),
  makeVirCode({
    code: 69,
    enTitle: 'The conveyor is jammed on the listed instrument(s)',
    viTitle: 'Kẹt băng chuyền nạp chai (Conveyor Jammed)',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'critical',
    symptoms: 'Băng chuyền nạp chai bị kẹt dừng khi kéo chai vào máy.',
    causes: '1. Chai kẹt ngang, nắp chai hoặc vật lạ chèn vào dây đai băng chuyền.',
    steps: [
      'Tháo nắp Indexer cover và lấy toàn bộ chai trên băng chuyền & Indexer ra ngoài.',
      'Kiểm tra kỹ mặt băng chuyền loại bỏ dị vật và kiểm tra hư hỏng dây đai.',
      'Lắp lại nắp Indexer cover và thử nạp lại chai; nếu tái diễn -> gọi kỹ sư bioMérieux.'
    ],
    manualPage: 187,
    tags: ['conveyor', 'jam', '69']
  }),
  makeVirCode({
    code: 70,
    enTitle: 'The instrument transfer mechanism inside the indexer cover has malfunctioned',
    viTitle: 'Lỗi cơ cấu chuyển chai liên máy (Transfer Mechanism Malfunction)',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'critical',
    symptoms: 'Cơ cấu đẩy chuyển chai nối giữa các máy A/B bên trong nắp Indexer gặp sự cố.',
    causes: '1. Chai đổ hoặc vật cản nằm ở vùng chuyển giao giữa 2 máy liền kề trong Bank.',
    steps: [
      'Tháo nắp Indexer cover của máy báo lỗi, gỡ vật cản, dựng thẳng chai rồi lắp lại nắp.',
      'Nếu không thấy chai ở đó -> tháo nắp băng chuyền (Conveyor cover) của máy liền kề bên phải, gỡ vật cản và lắp lại nắp.',
      'Đặt lại chai lên băng chuyền để nạp; nếu lỗi tiếp diễn -> gọi kỹ sư bioMérieux.'
    ],
    manualPage: 187,
    tags: ['transfer mechanism', 'bank', '70']
  }),
  makeVirCode({
    code: 71,
    enTitle: 'The instrument transfer mechanism inside the indexer cover has jammed',
    viTitle: 'Kẹt cơ cấu chuyển chai liên máy bên trong nắp Indexer',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'critical',
    symptoms: 'Cần gạt chuyển chai (Transfer arm) giữa các máy trong cụm Bank bị kẹt cứng.',
    causes: '1. Chai bị vướng vào cần gạt chuyển chai giữa máy trái và máy phải.',
    steps: [
      'Tháo nắp Indexer cover của máy báo lỗi và kiểm tra khu vực cần gạt Transfer arm.',
      'Gỡ bỏ vật cản/chai kẹt, dựng thẳng chai và lắp lại nắp Indexer cover.',
      'Nếu không thấy chai kẹt -> tháo nắp Conveyor cover của máy bên phải để kiểm tra và gỡ kẹt, sau đó nạp lại chai.'
    ],
    manualPage: 187,
    tags: ['transfer mechanism', 'jam', '71']
  }),
  makeVirCode({
    code: 79,
    enTitle: 'The ambient temperature is above the recommended specifications',
    viTitle: 'Nhiệt độ môi trường phòng vượt quá giới hạn cho phép',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Cảm biến phát hiện nhiệt độ phòng xét nghiệm cao hơn thông số môi trường khuyến cáo cho VIRTUO.',
    causes: '1. Điều hòa phòng xét nghiệm hỏng/tắt hoặc máy đặt gần nguồn tỏa nhiệt.',
    steps: [
      'Hạ ngay nhiệt độ phòng xét nghiệm về đúng dải quy định (Environmental Characteristics).',
      'CẢNH BÁO: Nếu nhiệt độ nội bộ máy lệch > 1°C quá 20 phút, máy sẽ TỰ NGỪNG ĐỌC CHAI (Code 80) và chỉ đọc lại sau khi về < 0.5°C trong 30 phút.',
      'Liên hệ kỹ sư bioMérieux nếu nhiệt độ phòng bình thường nhưng máy vẫn báo [79].'
    ],
    manualPage: 188,
    tags: ['ambient temperature', 'nhiet do phong', '79']
  }),
  makeVirCode({
    code: 80,
    enTitle: 'Bottle readings are not being taken because the temperature within the instrument is out of range',
    viTitle: 'Máy ngừng đọc chai do nhiệt độ bên trong lệch chuẩn (Code 80)',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Hệ thống tạm ngừng ghi nhận điểm đọc quang học cho toàn bộ chai vì nhiệt độ buồng ủ lệch > 1°C quá 20 phút.',
    causes: '1. Cửa máy hở lâu, phòng quá nóng hoặc sự cố hệ thống điều nhiệt của máy.',
    steps: [
      'Kiểm tra cửa thiết bị đã đóng kín hoàn toàn và nhiệt độ phòng ổn định.',
      'Theo dõi nhiệt độ trên màn hình có đang tiến về Setpoint không (máy tự đọc lại khi đạt trong khoảng ±0.5°C liên tục 30 phút); nếu không -> gọi ngay kỹ sư bioMérieux.',
      'Nếu tình trạng ngừng đọc kéo dài hơn 4 giờ -> tiến hành cấy chuyển (subculture) các chai theo chỉ định.'
    ],
    manualPage: 188,
    tags: ['readings stopped', 'temperature', 'subculture', '80']
  }),
  makeVirCode({
    code: 81,
    enTitle: 'Update of instrument firmware has failed',
    viTitle: 'Cập nhật Firmware thiết bị thất bại',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Tiến trình nâng cấp Firmware cho VIRTUO không hoàn tất thành công.',
    causes: '1. Mất kết nối giữa PC và bo mạch trong lúc nâng cấp hoặc gói file Firmware lỗi.',
    steps: [
      'Nhấn Dismiss để xác nhận thông báo.',
      'Liên hệ kỹ sư hỗ trợ bioMérieux để kiểm tra phiên bản Firmware và thực hiện cập nhật lại đúng quy trình.'
    ],
    manualPage: 188,
    tags: ['firmware', 'update', '81']
  }),
  makeVirCode({
    code: 82,
    enTitle: 'An excessive temperature gradient was detected across the instrument',
    viTitle: 'Phát hiện chênh lệch nhiệt độ quá lớn giữa các vùng trong buồng ủ',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Sự chênh lệch nhiệt độ giữa các cảm biến ở các khu vực khác nhau bên trong VIRTUO vượt giới hạn cho phép.',
    causes: '1. Cửa máy đóng không kín gây lọt khí lạnh cục bộ.\n2. Quạt đối lưu không khí trong buồng ủ suy yếu hoặc ngừng quay.',
    steps: [
      'Kiểm tra chắc chắn cửa chính thiết bị đã đóng khít hoàn toàn.',
      'Liên hệ kỹ sư dịch vụ bioMérieux để kiểm tra hệ thống quạt tuần hoàn và các cảm biến nhiệt độ.'
    ],
    manualPage: 188,
    tags: ['temperature gradient', 'nhiet do', 'fan', '82']
  }),
  makeVirCode({
    code: 85,
    enTitle: 'The light source for the imager is not working',
    viTitle: 'Nguồn đèn chiếu sáng của Camera quét ảnh (Imager) không hoạt động',
    errorGroup: 'instrument',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Đèn chiếu sáng cho trạm quét hình ảnh 360° & đo mức máu bị hỏng/tắt.',
    causes: '1. Cháy cụm đèn LED chiếu sáng Imager hoặc lỏng cáp nguồn đèn.',
    steps: [
      'Hạn chế nạp chai tự động (do không chụp rõ mã vạch & thể tích máu) và liên hệ ngay kỹ sư dịch vụ bioMérieux thay thế nguồn sáng Imager.'
    ],
    manualPage: 188,
    tags: ['light source', 'imager', 'led', '85']
  }),
  makeVirCode({
    code: 87,
    enTitle: 'The handheld scanner was left inside the instrument',
    viTitle: 'Đầu đọc mã vạch cầm tay còn để quên bên trong máy',
    errorGroup: 'instrument',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện máy quét cầm tay (dùng cho chế độ nạp thủ công khẩn cấp) vẫn đang cắm/để bên trong buồng máy.',
    causes: '1. Quên rút và lấy đầu đọc cầm tay ra ngoài sau khi thực hiện Emergency Manual Loading.',
    steps: [
      'Mở cửa thiết bị VIRTUO.',
      'Rút cáp kết nối và lấy đầu đọc mã vạch cầm tay ra khỏi khoang máy.',
      'Đóng kín cửa thiết bị để Robot hoạt động an toàn.'
    ],
    manualPage: 188,
    tags: ['handheld scanner', 'manual loading', '87']
  }),
  makeVirCode({
    code: 91,
    enTitle: 'The bottle indexer cover is missing or not seated properly',
    viTitle: 'Nắp đậy bộ chia chai (Indexer Cover) bị thiếu hoặc lắp chưa khít',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'critical',
    symptoms: 'Cảm biến liên động báo nắp Indexer Cover chưa được lắp đúng khớp.',
    causes: '1. Quên lắp lại nắp sau khi gỡ kẹt hoặc nắp đặt lệch khớp nam châm/cảm biến.',
    steps: [
      'Đặt lại nắp Bottle Indexer Cover đúng khớp hoàn toàn (cảnh báo: bỏ qua lỗi có thể gây sai lệch kết quả hoặc kẹt cơ khí).'
    ],
    manualPage: 188,
    tags: ['indexer cover', 'missing', '91']
  }),
  makeVirCode({
    code: 93,
    enTitle: 'The instrument could not confirm that the bottle was successfully transferred to the next instrument',
    viTitle: 'Không xác nhận được chai đã chuyển sang máy kế tiếp trong Bank',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'critical',
    symptoms: 'Khi chuyển chai từ máy A sang máy B (hoặc giữa các máy B), máy gửi không nhận được tín hiệu xác nhận chai đã qua cổng nối.',
    causes: '1. Chai bị đổ/kẹt tại đường hầm chuyển chai giữa 2 máy liền kề.',
    steps: [
      'Tháo nắp Conveyor cover của máy nhận đang báo lỗi, gỡ vật cản và dựng thẳng chai.',
      'Nếu không thấy chai -> tháo nắp Indexer cover của máy chuyển ở bên trái, gỡ vật cản rồi lắp lại nắp.',
      'Nếu không khắc phục được -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 189,
    tags: ['transfer', 'bank', 'conveyor', '93']
  }),
  makeVirCode({
    code: 94,
    enTitle: 'The conveyor cover is missing',
    viTitle: 'Thiếu nắp đậy băng chuyền (Conveyor Cover Missing)',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'warning',
    symptoms: 'Cảm biến phát hiện nắp bảo vệ băng chuyền của máy B chưa được đậy.',
    causes: '1. Chưa lắp lại nắp băng chuyền sau khi nạp thủ công trên máy B hoặc gỡ kẹt.',
    steps: [
      'Lắp lại nắp Conveyor Cover đúng vị trí chốt cảm biến.'
    ],
    manualPage: 189,
    tags: ['conveyor cover', 'missing', '94']
  }),
  makeVirCode({
    code: 95,
    enTitle: 'One of the instruments in the Bank has been configured incorrectly',
    viTitle: 'Cấu hình một máy trong cụm Bank không chính xác',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện xung đột hoặc sai lệch cấu hình liên kết giữa các máy A/B trong cùng một cụm Bank.',
    causes: '1. Sai thứ tự/địa chỉ cấu hình Bank sau khi lắp đặt, bảo trì hoặc nâng cấp phần mềm.',
    steps: [
      'Liên hệ kỹ sư dịch vụ bioMérieux để kiểm tra và cấu hình lại tham số cụm Bank.'
    ],
    manualPage: 189,
    tags: ['bank', 'configuration', '95']
  }),
  makeVirCode({
    code: 96,
    enTitle: 'The transfer gate is open and must be closed to continue',
    viTitle: 'Cổng chuyển chai liên máy (Transfer Gate) đang mở',
    errorGroup: 'instrument',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'critical',
    symptoms: 'Cổng chuyển giữa các máy trong cụm Bank bị kẹt mở, cần đóng lại để hệ thống vận hành tiếp.',
    causes: '1. Chai hoặc vật lạ chèn kẹt làm cánh cổng Transfer Gate không đóng kín được.',
    steps: [
      'Tháo nắp Conveyor Cover của máy đang báo động.',
      'Kiểm tra và gỡ sạch vật cản tại vị trí cổng chuyển, đảm bảo cổng Transfer Gate đã đóng kín rồi lắp lại nắp.'
    ],
    manualPage: 189,
    tags: ['transfer gate', 'open', '96']
  }),
  makeVirCode({
    code: 97,
    enTitle: 'An unexpected bottle has been discovered and unloaded by the instrument',
    viTitle: 'Phát hiện chai lạ không có trong phần mềm PC — Máy đã tự đẩy chai ra',
    errorGroup: 'instrument',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'Phần cứng phát hiện một chai nằm trong hốc nhưng không có bản ghi tương ứng trên phần mềm PC (hoặc trùng mã với máy khác — đi kèm [99]) và đã tự động xả ra khay trả chai.',
    causes: '1. Khôi phục máy tính bằng System Image mà chưa phục hồi bản sao lưu dữ liệu gần nhất.\n2. Chai trùng Bottle ID giữa hai máy khác nhau.',
    steps: [
      'Lấy chai vừa bị đẩy ra và nạp lại (Reload) sớm nhất có thể sau khi kiểm tra không bị trùng ID.',
      'Nếu lỗi xảy ra ngay sau khi khôi phục ảnh hệ thống (System Image) -> liên hệ ngay kỹ sư bioMérieux.'
    ],
    manualPage: 189,
    tags: ['unexpected bottle', 'system image', '97', '99']
  }),

  // =========================================================================
  // PHẦN 2: BOTTLE ALARMS & ALERTS (Table 19 — PDF trang 173–180, 33 mã)
  // =========================================================================
  makeVirCode({
    code: 3,
    enTitle: 'Anonymous bottle found',
    viTitle: 'Phát hiện chai vô danh (Anonymous Bottle Found)',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'warning',
    symptoms: 'Camera quét ảnh thông minh không đọc được mã Bottle ID, loại chai (Bottle Type) hoặc không khớp mẫu Alternate Bottle ID đã cấu hình.',
    causes: '1. Nhãn mã vạch bioMérieux bị che khuất bởi nhãn bệnh viện, bị mờ/nhăn hoặc dính máu.\n2. Ở chế độ Alternate Bottle Mode: thiếu nhãn Alternate ID, dán sai chiều, không khớp mẫu Regex cấu hình hoặc có nhiều hơn 1 nhãn trùng mẫu.',
    steps: [
      'Vào màn hình PC tìm chai vô danh và xem ảnh chụp 360° (Bottle Image) cùng danh sách các mã vạch đã quét được.',
      'Nếu nhìn rõ mã vạch bioMérieux trên ảnh -> nhập bổ sung Bottle ID & Bottle Type trực tiếp trên màn hình (Identifying an Anonymous Bottle).',
      'Nếu nhãn bị che khuất hoàn toàn không đọc được -> rút chai (Unload), dán lại nhãn đúng vị trí không che mã gốc rồi nạp lại.',
      'Nếu dùng Alternate Bottle Mode và nhiều nhãn khớp mẫu -> cập nhật quy tắc định dạng Alternate ID cụ thể hơn.'
    ],
    manualPage: 173,
    tags: ['anonymous', 'vo danh', 'barcode', '3']
  }),
  makeVirCode({
    code: 6,
    enTitle: 'Bottle data changed on the listed bottle(s)',
    viTitle: 'Thông tin mã vạch trên chai đã thay đổi trước khi nạp lại',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'info',
    symptoms: 'Khi nạp lại một chai, máy phát hiện một hoặc nhiều mã vạch dán trên thân chai đã bị thay đổi so với lần nạp trước.',
    causes: '1. Dán thêm hoặc thay đổi nhãn Accession ID trên thân chai trước khi nạp lại.',
    steps: [
      'Mở màn hình Bottle Status Information để đối chiếu các thay đổi dữ liệu.',
      'Chỉnh sửa lại nếu sai thông tin (hoặc rút chai ra kiểm tra nếu nghi ngờ nhầm mẫu), sau đó nhấn Dismiss.'
    ],
    manualPage: 173,
    tags: ['bottle data changed', 'barcode', '6']
  }),
  makeVirCode({
    code: 8,
    enTitle: 'A currently expired bottle has been loaded',
    viTitle: 'Chai cấy máu đã hết hạn sử dụng được nạp vào máy',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Máy phát hiện chai vừa nạp đã quá hạn sử dụng (Expiry Date) in trên mã vạch 2D; kết quả xét nghiệm có thể không đáng tin cậy.',
    causes: '1. Lấy nhầm chai cấy máu hết hạn trong kho/khoa lâm sàng.',
    steps: [
      'Quyền LabSuper đánh giá lâm sàng: chọn Cancel Test để hủy và tự động xuất chai hết hạn ra ngoài (khuyến nghị), HOẶC chọn Continue Test nếu bắt buộc phải cứu mẫu máu quý của bệnh nhân (lưu ý bioMérieux không đảm bảo chất lượng trên chai hết hạn).',
      'Kiểm tra rà soát hạn dùng các hộp chai cấy máu tồn kho tại khoa lâm sàng.'
    ],
    manualPage: 174,
    tags: ['expired', 'het han', '8']
  }),
  makeVirCode({
    code: 9,
    enTitle: 'Bottle(s) left in the bottle retrieval area beyond the configured time period',
    viTitle: 'Chai để quên quá lâu trong khay lấy chai (Retrieval Area)',
    errorGroup: 'operator',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Có chai dương tính hoặc chai bị trả lại nằm quá thời gian cấu hình trong khay lấy chai, gây tắc nghẽn không xả thêm chai khác được.',
    causes: '1. Chưa lấy chai khỏi khay Retrieval Area kịp thời.',
    steps: [
      'Lấy ngay các chai ra khỏi khay Bottle Retrieval Area để máy tiếp tục xả các chai khác đang chờ.'
    ],
    manualPage: 174,
    tags: ['retrieval area', 'left', '9']
  }),
  makeVirCode({
    code: 11,
    enTitle: 'Bottle(s) placed in a cell with the incorrect agitation',
    viTitle: 'Chai đặt vào hốc có chế độ lắc (Agitation) không phù hợp',
    errorGroup: 'operator',
    subsystem: 'Thermal / Agitation',
    severity: 'warning',
    symptoms: 'Chai được đặt vào một hốc đang chạy chế độ lắc không khớp với yêu cầu của loại chai đó.',
    causes: '1. Chai nạp thủ công vào sai khay/khu vực cấu hình lắc.',
    steps: [
      'Chọn Unload trên màn hình để xuất chai ra.',
      'Đặt chai lên băng chuyền (Conveyor) để máy tự động xếp vào hốc có chế độ lắc phù hợp.'
    ],
    manualPage: 174,
    tags: ['agitation', 'incorrect', '11']
  }),
  makeVirCode({
    code: 12,
    enTitle: 'The barcode(s) on the listed bottle(s) match the Bottle ID of other bottle(s) in the system',
    viTitle: 'Mã vạch chai trùng với Bottle ID của chai khác đang có trong hệ thống',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Mã vạch quét được trên chai trùng khớp với một hoặc nhiều Bottle ID khác đang tồn tại trong cơ sở dữ liệu (Xem thêm CSN 4777-1).',
    causes: '1. Dán nhãn trùng lặp hoặc dùng mã Alternate Bottle ID trùng nhau giữa 2 chai.',
    steps: [
      'Xuất chai (Unload) khỏi hệ thống.',
      'Kiểm tra cơ sở dữ liệu đảm bảo Bottle ID không trùng với chai khác; dán lại nhãn mã vạch duy nhất (Relabel) trước khi nạp lại.',
      'Tham khảo thêm tài liệu CSN 4777-1 (Handling Duplicate Bottle IDs) trong mục FSCA & CSN.'
    ],
    manualPage: 174,
    tags: ['duplicate', 'barcode', 'csn 4777', '12']
  }),
  makeVirCode({
    code: 14,
    enTitle: 'Canceled bottle(s) could not be unloaded automatically',
    viTitle: 'Chai đã hủy (Canceled) không thể tự động xả ra ngoài',
    errorGroup: 'operator',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Chai bị hủy xét nghiệm đúng lúc mất giao tiếp giữa bo điều khiển MCB và PC nhúng nên chưa tự động xả ra.',
    causes: '1. Mất kết nối tạm thời giữa MCB và Embedded PC đúng lúc hủy chai.',
    steps: [
      'Khôi phục kết nối giao tiếp giữa MCB và Embedded PC.',
      'Chọn Details -> Search để mở Bottle Details -> bấm Unload để xuất chai.',
      'Nếu không xả được -> liên hệ đại diện bioMérieux.'
    ],
    manualPage: 174,
    tags: ['canceled', 'unload', 'mcb', '14']
  }),
  makeVirCode({
    code: 19,
    enTitle: 'The Bottle ID for a recently loaded bottle matches the Bottle ID of a bottle previously known to the instrument',
    viTitle: 'Bottle ID của chai mới nạp trùng với chai đã từng lưu trên máy (hoặc nạp lại sau > 10 ngày)',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Chai vừa nạp có Bottle ID trùng với chai trước đó đã lưu trong hệ thống, hoặc là chai cũ được nạp lại sau khi xuất quá 10 ngày.',
    causes: '1. Trùng mã Bottle ID với chai cũ vẫn còn trong thời hạn lưu giữ dữ liệu.\n2. Nạp lại một chai đã Unload quá 10 ngày.',
    steps: [
      'Mở Bottle Status Information cho chai vừa nạp để xác định nguyên nhân.',
      'Thực hiện Unload chai ra khỏi máy (nếu nạp lại sau > 10 ngày, cảnh báo sẽ tự xóa sau khi rút chai).',
      'Nếu là chai mới bị trùng ID -> cấp mã Bottle ID mới, dán nhãn mới rồi mới nạp lại (CẢNH BÁO: không xử lý trùng ID sẽ dẫn tới gộp dữ liệu và sai kết quả!).'
    ],
    manualPage: 175,
    tags: ['duplicate', 'previously known', '10 days', '19']
  }),
  makeVirCode({
    code: 32,
    enTitle: 'Negative bottle(s) was reloaded',
    viTitle: 'Nạp lại chai đã kết thúc ÂM TÍNH (Negative Bottle Reloaded)',
    errorGroup: 'operator',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Một chai đã hoàn tất đủ thời gian ủ âm tính (Final Negative) được nạp trở lại vào máy.',
    causes: '1. Nhân viên muốn kéo dài thời gian ủ (VD: nghi ngờ vi khuẩn mọc chậm HACEK/Brucella) nhưng chưa tăng thời gian ủ tối đa.',
    steps: [
      'Vào chỉnh sửa tăng thời gian ủ tối đa (Changing the Maximum Test Time) ngay trong vòng < 15 phút — nếu chậm quá 15 phút máy sẽ tự động xả chai xuống thùng rác!',
      'Nhấn Dismiss để tắt cảnh báo.'
    ],
    manualPage: 175,
    tags: ['negative', 'reloaded', 'extend', '32']
  }),
  makeVirCode({
    code: 33,
    enTitle: 'No accession ID assigned for the bottle',
    viTitle: 'Chưa có mã bệnh phẩm (Accession ID) gắn cho chai',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'warning',
    symptoms: 'Chai đã nạp vào máy nhưng không đọc hoặc không gắn được mã Accession ID bệnh nhân.',
    causes: '1. Chai chưa dán mã vạch Accession ID.\n2. Mã vạch Accession ID dán nằm ngang (BẮT BUỘC phải dán theo chiều DỌC để Camera Imager đọc được!).\n3. Nhãn không khớp mẫu định dạng Accession ID hoặc có >1 nhãn cùng khớp mẫu.',
    steps: [
      'Mở màn hình Bottle Edit trên PC để nhập bổ sung mã Accession ID còn thiếu (hoặc xem ảnh chụp 360° kiểm tra danh sách mã vạch quét được).',
      'Nếu cần dán lại nhãn: rút chai, dán nhãn Accession ID theo CHIỀU DỌC (vertical orientation) không đè lên mã bioMérieux rồi nạp lại.',
      'Nếu nhiều nhãn khớp hoặc sai mẫu -> cập nhật cấu hình định dạng Accession ID Pattern.'
    ],
    manualPage: 175,
    tags: ['accession id', 'barcode', 'vertical', '33']
  }),
  makeVirCode({
    code: 35,
    enTitle: 'Positive bottle(s) have been reloaded',
    viTitle: 'Nạp lại chai đã báo DƯƠNG TÍNH (Positive Bottle Reloaded)',
    errorGroup: 'operator',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Chai đã có kết quả Positive được nạp trở lại máy (VD: nhuộm Gram âm tính, muốn ủ tiếp kiểm chứng).',
    causes: '1. Người vận hành chủ động nạp lại chai dương tính hoặc nạp nhầm chai dương tính.',
    steps: [
      'Chọn OK nếu muốn tiếp tục nạp ủ lại (LƯU Ý: trạng thái có thể đổi sang Negative-to-Date và gắn cờ Unconfirmed Positive).',
      'Chọn Cancel nếu nạp nhầm — chai sẽ giữ nguyên trạng thái Positive và tự động đẩy ra khay lấy chai.'
    ],
    manualPage: 176,
    tags: ['positive', 'reloaded', '35']
  }),
  makeVirCode({
    code: 36,
    enTitle: 'Unmatched reloaded bottle has resulted in a duplicate bottle record',
    viTitle: 'Nạp lại chai không khớp gây tạo bản ghi trùng lặp (Duplicate Bottle Record)',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Chai được nạp thủ công không quét (Anonymous) khi quét lại tạo ra 2 bản ghi trùng cho cùng 1 chai làm chia cắt đường cong dữ liệu.',
    causes: '1. Nạp thủ công chai vô danh rồi cho máy quét lại (rescan) tạo bản ghi trùng.',
    steps: [
      'Ghi lại mã hốc (Cell ID) và xuất chai (Unload) khỏi máy.',
      'Tiến hành cấy chuyển (Subculture) chai ngay vì dữ liệu đọc đã bị tách làm 2 bản ghi.',
      'Trên báo cáo Anonymous Bottle (cấu hình Site), tìm đúng Cell ID và bấm biểu tượng thùng rác để xóa bản ghi thừa; liên hệ bioMérieux nếu cần hỗ trợ.'
    ],
    manualPage: 176,
    tags: ['duplicate record', 'anonymous', 'subculture', '36']
  }),
  makeVirCode({
    code: 43,
    enTitle: 'Sample volume is out of the configured range for the listed bottle(s)',
    viTitle: 'Thể tích máu trong chai vượt ngoài dải chuẩn (Blood Level Out of Range)',
    errorGroup: 'operator',
    subsystem: 'Blood Level Sensing',
    severity: 'warning',
    symptoms: 'Cảm biến đo thể tích máu thông minh (Blood Level Sensing) phát hiện thể tích máu hút vào chai quá ít hoặc quá nhiều so với dải cấu hình (thường 8–10 mL cho người lớn).',
    causes: '1. Lấy máu chưa đủ thể tích chuẩn hoặc quá nhiều máu tại khoa lâm sàng.\n2. Nhãn dán che khuất vùng quan sát mức chất lỏng của chai.',
    steps: [
      'Kiểm tra hình ảnh chai và thể tích đo được trên màn hình để ghi nhận/phản hồi chất lượng lấy mẫu cho khoa lâm sàng (Sample Volume Variation).',
      'Nhấn Dismiss để tắt cảnh báo (chai vẫn tiếp tục được ủ và theo dõi bình thường).'
    ],
    manualPage: 176,
    tags: ['sample volume', 'blood level', 'the tich mau', '43']
  }),
  makeVirCode({
    code: 47,
    enTitle: 'bioMérieux recommends subculture of the bottle(s)',
    viTitle: 'Khuyến cáo CẤY CHUYỂN (Subculture) chai do gián đoạn đọc >= 2–4 giờ',
    errorGroup: 'operator',
    subsystem: 'Thermal / Agitation',
    severity: 'critical',
    symptoms: 'Hệ thống cảnh báo chai có khoảng trống gián đoạn đọc ít nhất 4 giờ (hoặc 2 giờ nếu biên độ thay đổi lớn), có nguy cơ bỏ lỡ pha tăng trưởng dương tính.',
    causes: '1. Chai bị lấy ra ngoài quá lâu, mất điện kéo dài hoặc máy dừng đọc do lệch nhiệt độ.',
    steps: [
      'Thực hiện Unload (xuất) các chai được liệt kê.',
      'Tiến hành cấy chuyển (Subculture) lên đĩa thạch và nhuộm Gram theo quy trình phòng xét nghiệm.',
      'Nạp lại chai vào máy (Reload) để tiếp tục theo dõi nếu cần (CẢNH BÁO: bắt buộc cấy chuyển trước khi kết luận âm tính để tránh âm tính giả).'
    ],
    manualPage: 177,
    tags: ['subculture', 'cay chuyen', 'gap', '47']
  }),
  makeVirCode({
    code: 56,
    enTitle: 'The Alternate Bottle ID for a recently loaded bottle matches one previously known',
    viTitle: 'Mã Alternate Bottle ID vừa nạp trùng với mã đã từng lưu trên máy',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Chai mới nạp có mã Alternate Bottle ID trùng với một chai trước đó trong khoảng thời gian lưu giữ dữ liệu.',
    causes: '1. In/dán trùng mã vạch Alternate Bottle ID giữa 2 chai khác nhau.',
    steps: [
      'Xuất chai (Unload) khỏi máy.',
      'Cấp và dán một mã Alternate Bottle ID mới duy nhất cho chai rồi nạp lại.'
    ],
    manualPage: 177,
    tags: ['alternate bottle id', 'duplicate', '56']
  }),
  makeVirCode({
    code: 57,
    enTitle: 'Bottle(s) reloaded based on non-bioMérieux bottle label',
    viTitle: 'Chai được nạp lại dựa trên nhãn không phải của bioMérieux',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'warning',
    symptoms: 'Chai nạp lại được nhận diện thông qua nhãn phụ không phải nhãn chuẩn bioMérieux.',
    causes: '1. Sử dụng nhãn tự in/Alternate label khi nạp lại chai.',
    steps: [
      'Nếu sử dụng có chủ đích -> nhấn Dismiss.',
      'Nếu không chủ đích -> chọn Details kiểm tra nhãn và xuất chai nếu cần (CẢNH BÁO: nếu nhãn đã bị thay đổi trước khi nạp lại, phải xuất chai và cấy chuyển).'
    ],
    manualPage: 177,
    tags: ['non-biomerieux', 'label', 'reloaded', '57']
  }),
  makeVirCode({
    code: 58,
    enTitle: 'The number of non-bioMérieux bottles loaded is approaching the maximum allowed',
    viTitle: 'Số lượng chai không phải bioMérieux sắp chạm giới hạn tối đa',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'warning',
    symptoms: 'Cảnh báo số chai nạp vào máy không được nhận diện là chai bioMérieux chuẩn đang tiệm cận ngưỡng cho phép.',
    causes: '1. Nạp chai hãng khác hoặc mã vạch 2D bioMérieux trên chai bị che khuất/hư hại khiến máy nhận nhầm là chai non-bioMérieux.',
    steps: [
      'Kiểm tra xem có dùng chai không chính hãng hay nhãn bệnh viện dán che mất mã 2D bioMérieux không.',
      'Liên hệ đại diện bioMérieux để được hỗ trợ kiểm tra.'
    ],
    manualPage: 177,
    tags: ['non-biomerieux', 'limit', '58']
  }),
  makeVirCode({
    code: 72,
    enTitle: 'A label needs to be applied to this bottle',
    viTitle: 'Cần dán nhãn mã vạch Bottle ID cho chai này',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'warning',
    symptoms: 'Hệ thống yêu cầu dán nhãn mã vạch định danh Bottle ID lên thân chai trước khi nạp lại.',
    causes: '1. Chai bị mất/rách nhãn mã vạch gốc hoặc đã sửa mã ID trên phần mềm nhưng chưa dán nhãn tương ứng lên chai.',
    steps: [
      'In và dán lại nhãn mã vạch khớp đúng với Bottle ID đã nhập (hoặc nhãn mã vạch generic hợp lệ) lên thân chai trước khi nạp lại.',
      'Liên hệ hỗ trợ bioMérieux nếu gặp khó khăn.'
    ],
    manualPage: 177,
    tags: ['label', 'barcode', '72']
  }),
  makeVirCode({
    code: 73,
    enTitle: 'Sample volume is near the upper or lower threshold for the listed bottle(s)',
    viTitle: 'Thể tích máu gần chạm ngưỡng trên hoặc ngưỡng dưới',
    errorGroup: 'operator',
    subsystem: 'Blood Level Sensing',
    severity: 'info',
    symptoms: 'Cảm biến thể tích máu ghi nhận lượng máu trong chai nằm sát biên trên hoặc biên dưới của dải thể tích tối ưu.',
    causes: '1. Lượng máu lấy vào chai hơi ít hoặc hơi đầy so với thể tích chuẩn.',
    steps: [
      'Ghi nhận theo dõi trong báo cáo Sample Volume Variation (chai vẫn tiếp tục ủ bình thường).'
    ],
    manualPage: 178,
    tags: ['sample volume', 'threshold', 'blood level', '73']
  }),
  makeVirCode({
    code: 74,
    enTitle: 'Canceled bottle(s) was reloaded',
    viTitle: 'Nạp lại chai đã bị hủy xét nghiệm (Canceled Bottle)',
    errorGroup: 'operator',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Một chai trước đó đã bị bấm Cancel không thể nạp lại vào VIRTUO và sẽ bị đẩy trả về khay lấy chai.',
    causes: '1. Đặt nhầm chai đã hủy trở lại băng chuyền nạp.',
    steps: [
      'Lấy chai đã hủy ra khỏi khay lấy chai (Bottle Retrieval Area).'
    ],
    manualPage: 178,
    tags: ['canceled', 'reloaded', '74']
  }),
  makeVirCode({
    code: 75,
    enTitle: 'Bottle(s) of an unsupported type will not be loaded',
    viTitle: 'Loại chai không được VIRTUO hỗ trợ — Không thể nạp',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'warning',
    symptoms: 'Chai bioMérieux vừa đặt lên băng chuyền thuộc dòng không được hỗ trợ trên cấu hình VIRTUO (VD: chai đặc thù/mycobacteria không hỗ trợ); máy tự đẩy ra khay Retrieval Area.',
    causes: '1. Nạp nhầm loại chai không nằm trong danh mục hỗ trợ của VIRTUO.',
    steps: [
      'Lấy chai ra khỏi khay Bottle Retrieval Area.',
      'Nhấn Dismiss để tắt cảnh báo và xử lý/ủ chai theo phương pháp thủ công hoặc trên thiết bị phù hợp (VD: BACT/ALERT 3D).'
    ],
    manualPage: 178,
    tags: ['unsupported', 'bottle type', '75']
  }),
  makeVirCode({
    code: 76,
    enTitle: 'There was a conflict between data from a scanned barcode and data in the bottle record',
    viTitle: 'Xung đột dữ liệu giữa mã vạch quét được và bản ghi chai',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'warning',
    symptoms: 'Dữ liệu quét từ nhãn mã vạch trên chai mâu thuẫn với thông tin đã lưu sẵn trong hồ sơ chai.',
    causes: '1. Thông tin nhập tay/LIS khác với mã vạch thực tế in trên chai.',
    steps: [
      'Mở hồ sơ chai xem ảnh chụp chai cùng danh sách các mã vạch quét được để xác định giá trị chính xác.',
      'Chỉnh sửa lại hồ sơ chai (Edit) cho thống nhất.'
    ],
    manualPage: 178,
    tags: ['conflict', 'barcode', 'record', '76']
  }),
  makeVirCode({
    code: 77,
    enTitle: 'Accession ID associated with more than one patient',
    viTitle: 'Một mã bệnh phẩm (Accession ID) đang gắn với nhiều hơn 1 bệnh nhân',
    errorGroup: 'operator',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Cảnh báo trùng lặp/sai khớp hành chính khi 1 số Accession ID liên kết tới 2 Patient ID khác nhau.',
    causes: '1. Dán nhầm mã bệnh phẩm giữa 2 bệnh nhân hoặc lỗi đồng bộ chỉ định từ LIS.',
    steps: [
      'Tìm kiếm (Search) theo mã Accession ID bị cảnh báo.',
      'Đối chiếu hồ sơ bệnh án/LIS để xác nhận đúng bệnh nhân và hiệu đính lại ngay tránh nhầm lẫn trả kết quả.'
    ],
    manualPage: 178,
    tags: ['accession id', 'patient', 'duplicate', '77']
  }),
  makeVirCode({
    code: 78,
    enTitle: 'A bottle with a duplicate bottle ID of another loaded bottle was unloaded to the retrieval area',
    viTitle: 'Chai trùng Bottle ID với chai đang ủ đã bị đẩy trả về khay lấy chai',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Hệ thống phát hiện chai mới nạp trùng Bottle ID với một chai khác đang ủ và đã tự động đẩy trả ra khay Retrieval Area.',
    causes: '1. Trùng mã Bottle ID giữa hai chai.',
    steps: [
      'Xử lý triệt để việc trùng mã (đối chiếu và cấp/dán nhãn mới duy nhất) trước khi nạp lại — nếu không sẽ dẫn tới gộp bản ghi và sai kết quả.'
    ],
    manualPage: 178,
    tags: ['duplicate', 'unloaded', 'retrieval area', '78']
  }),
  makeVirCode({
    code: 83,
    enTitle: 'Bottle unable to be removed from cell',
    viTitle: 'Robot không thể rút chai ra khỏi hốc đo',
    errorGroup: 'operator',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Cánh tay Robot không rút được chai (hoặc thanh chuẩn) khỏi một hốc đo được liệt kê.',
    causes: '1. Nhãn dán thừa/dính keo làm chai bị kẹt chặt trong hốc đo.\n2. Có dị vật kẹt bên trong hốc.',
    steps: [
      'Mở cửa thiết bị VIRTUO và lấy thủ công chai (hoặc thanh chuẩn Calibration Standard) ra khỏi hốc được liệt kê.',
      'Kiểm tra bên trong hốc xem có mảnh nhãn/dị vật không và làm sạch.',
      'Nếu là chai cấy máu: bóc gọn phần nhãn thừa/bị bong, đóng cửa và đặt chai lên băng chuyền nạp lại.',
      'Nếu là thanh chuẩn: kiểm tra vị trí các thanh chuẩn (mặc định Rack P), đặt lại vào đúng hốc trống quy định rồi đóng cửa.'
    ],
    manualPage: 179,
    tags: ['unable to remove', 'cell', 'stuck', '83']
  }),
  makeVirCode({
    code: 84,
    enTitle: 'A bottle was found in the gripper when the instrument was started',
    viTitle: 'Phát hiện còn chai nằm trong ngàm kẹp Robot khi khởi động máy',
    errorGroup: 'operator',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'critical',
    symptoms: 'Khi khởi động máy (sau mất điện/tắt đột ngột), cảm biến thấy vẫn còn chai bị giữ trong tay kẹp Robot (Gripper).',
    causes: '1. Máy bị tắt/mất điện đúng lúc cánh tay Robot đang gắp di chuyển chai.',
    steps: [
      'Mở cửa thiết bị VIRTUO.',
      'Lấy chai ra khỏi tay kẹp Robot (Gripper).',
      'Xoay/đặt ngàm kẹp Robot về tư thế an toàn (hai ngàm nằm ngang, không thò quá khung giá đỡ).',
      'Đóng kín cửa máy, sau đó đặt chai lên băng chuyền để nạp lại.'
    ],
    manualPage: 179,
    tags: ['gripper', 'robot', 'startup', '84']
  }),
  makeVirCode({
    code: 86,
    enTitle: 'A negative to date bottle was removed in error while manually unloading positive bottles',
    viTitle: 'Rút nhầm chai đang âm tính khi đang xuất thủ công chai dương tính',
    errorGroup: 'operator',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Trong lúc thực hiện xuất thủ công các chai dương tính, người dùng đã vô tình rút nhầm một chai đang ủ âm tính (Negative-to-Date).',
    causes: '1. Rút nhầm hốc kế bên khi thao tác Emergency Manual Unloading.',
    steps: [
      'Nhấn Dismiss để tắt cảnh báo.',
      'Nạp lại ngay chai vừa rút nhầm theo quy trình Emergency Manual Loading Bottles (hoặc nạp qua băng chuyền khi máy vận hành tự động trở lại).'
    ],
    manualPage: 179,
    tags: ['manual unload', 'negative to date', '86']
  }),
  makeVirCode({
    code: 88,
    enTitle: 'A bottle was manually loaded and determined to have an unsupported bottle type or to be a duplicate',
    viTitle: 'Chai nạp thủ công thuộc loại không hỗ trợ hoặc bị trùng mã',
    errorGroup: 'operator',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'Sau khi nạp thủ công, hệ thống phát hiện chai thuộc loại không hỗ trợ hoặc bị trùng Bottle ID.',
    causes: '1. Nạp thủ công nhầm loại chai không hỗ trợ hoặc trùng mã vạch.',
    steps: [
      'Thực hiện xuất chai đó ra theo quy trình Emergency Manual Unloading Positive/Anonymous Bottles và kiểm tra lại đúng loại chai/mã vạch.'
    ],
    manualPage: 179,
    tags: ['manual load', 'unsupported', 'duplicate', '88']
  }),
  makeVirCode({
    code: 89,
    enTitle: 'A bottle was manually unloaded during the manual loading process',
    viTitle: 'Có chai bị rút thủ công trong lúc đang thao tác nạp thủ công',
    errorGroup: 'operator',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Cảm biến ghi nhận một chai đang ủ bị lấy ra khỏi hốc khi máy đang ở chế độ nạp thủ công.',
    causes: '1. Vô tình rút nhầm chai khác trong lúc đang nạp thủ công khẩn cấp.',
    steps: [
      'Kiểm tra xem chai đó có đúng là chai cần xuất không.',
      'Nhấn Dismiss trên màn hình; nếu là rút nhầm -> nạp lại chai đó ngay theo quy trình Emergency Manual Loading.'
    ],
    manualPage: 179,
    tags: ['manual unload', 'manual load', '89']
  }),
  makeVirCode({
    code: 90,
    enTitle: 'A bottle found in a non-operational cell was unloaded to the bottle retrieval area',
    viTitle: 'Chai nằm trong hốc không hoạt động đã được đẩy ra khay lấy chai',
    errorGroup: 'operator',
    subsystem: 'Robotics / Transfer Arm',
    severity: 'warning',
    symptoms: 'Robot phát hiện chai (hoặc thanh chuẩn đặt hờ sau Alarm [7]) trong hốc không khả dụng và đã đẩy ra khay Retrieval Area.',
    causes: '1. Chai bị nạp thủ công vào hốc không hoạt động.\n2. Chai/thanh chuẩn cắm chưa sát sau khi đóng cửa xử lý Alarm [7].',
    steps: [
      'Nếu là chai cấy máu: tiến hành cấy chuyển (Subculture) nếu đã quá 4 giờ từ lúc nạp thủ công hoặc không rõ thời gian nạp, sau đó đặt chai vào khu vực nạp để ủ lại.',
      'Nếu là thanh chuẩn hiệu chuẩn (Calibration Standard): mở cửa máy và đặt lại vào đúng hốc dự phòng (mặc định Rack P: P24–P27), rồi đóng cửa.'
    ],
    manualPage: 180,
    tags: ['non-operational', 'retrieval area', 'subculture', '90']
  }),
  makeVirCode({
    code: 92,
    enTitle: 'The bioMérieux bottle ID conflicts with the bottle ID manually scanned',
    viTitle: 'Mã Bottle ID bioMérieux xung đột với mã đã quét thủ công',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Mã chai Camera tự chụp được không khớp với mã đã quét bằng đầu đọc cầm tay khi nạp thủ công — dấu hiệu nạp sai quy trình.',
    causes: '1. Quét mã chai A nhưng lại đặt chai B vào hốc lúc Emergency Manual Loading.',
    steps: [
      'Đối chiếu mã Bottle ID trên ảnh chụp (Bottle Image) với bản ghi trên máy.',
      'Nếu khác nhau: xuất chai ra và tiến hành CẤY CHUYỂN (Subculture) ngay (không được nạp lại trực tiếp) để tránh sai kết quả bệnh nhân.',
      'Liên hệ đại diện bioMérieux để được hỗ trợ kiểm tra hồ sơ.'
    ],
    manualPage: 180,
    tags: ['conflict', 'manual scan', 'subculture', '92']
  }),
  makeVirCode({
    code: 99,
    enTitle: 'Duplicate bottle was detected in another instrument',
    viTitle: 'Phát hiện chai trùng Bottle ID trên một máy VIRTUO khác',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'critical',
    symptoms: 'Hai máy VIRTUO kết nối chung hệ thống phát hiện có 2 chai trùng Bottle ID (máy kia sẽ hiện kèm Alarm [97]).',
    causes: '1. Nạp 2 chai trùng mã Bottle ID vào 2 máy khác nhau trong cùng mạng/Site.',
    steps: [
      'Xuất chai bị trùng từ máy kia và đảm bảo mỗi chai có một mã Bottle ID duy nhất.',
      'Nếu không xử lý được -> liên hệ đại diện bioMérieux.'
    ],
    manualPage: 180,
    tags: ['duplicate', 'another instrument', '99', '97']
  }),
  makeVirCode({
    code: 102,
    enTitle: 'A non-bioMérieux bottle has been loaded',
    viTitle: 'Phát hiện chai không phải của bioMérieux được nạp vào máy',
    errorGroup: 'operator',
    subsystem: 'Smart Scanning / Vision',
    severity: 'warning',
    symptoms: 'Máy xác định chai vừa nạp không mang mã xác thực chai bioMérieux hợp lệ; bioMérieux không đảm bảo độ chính xác kết quả.',
    causes: '1. Sử dụng chai không chính hãng hoặc mã 2D bioMérieux bị che khuất hoàn toàn.',
    steps: [
      'Kiểm tra nhãn chai xem có bị dán đè lên mã vạch gốc bioMérieux không.',
      'Liên hệ đại diện bioMérieux để được hỗ trợ.'
    ],
    manualPage: 180,
    tags: ['non-biomerieux', '102']
  }),

  // =========================================================================
  // PHẦN 3: SOFTWARE & COMMUNICATION ALARMS & ALERTS (Table 21 — PDF trang 190–193, 21 mã)
  // =========================================================================
  makeVirCode({
    code: 28,
    enTitle: 'Communication has been lost with the listed instrument(s) [Receive]',
    viTitle: 'Mất kết nối truyền thông với thiết bị (Không nhận được dữ liệu — Code 28)',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'PC nhúng mất kết nối giao tiếp với Firmware thiết bị trong cùng Bank/Site; màn hình lớn có thể không cập nhật kịp dữ liệu mới nhất.',
    causes: '1. Lỏng cáp mạng nội bộ giữa các máy/PC nhúng hoặc treo Firmware thiết bị.',
    steps: [
      'Chọn Display Bank kiểm tra trạng thái PC Status và Instrument Status (Unknown = mất kết nối; Resync = đang đồng bộ lại).',
      'Kiểm tra dây cáp mạng và kiểm tra màn hình nhỏ (Small Display) xem máy có còn phản hồi không.',
      'Lưu ý: Ở chế độ chờ yêu cầu xuất chai, nếu mất kết nối > 15 phút máy sẽ tự xả chai dương ra máng lấy chai và chai âm xuống thùng rác.',
      'Nếu kết nối không tự đồng bộ lại -> khởi động lại máy (Reboot via Small Display); nếu vẫn lỗi -> gọi kỹ sư bioMérieux.'
    ],
    manualPage: 190,
    tags: ['communication', 'bank', 'resync', '28']
  }),
  makeVirCode({
    code: 29,
    enTitle: 'Communication has been lost with the listed instrument(s) [Send]',
    viTitle: 'Mất kết nối truyền thông với thiết bị (Không gửi được dữ liệu — Code 29)',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'PC nhúng không thể nhận dữ liệu gửi lên từ Firmware thiết bị VIRTUO.',
    causes: '1. Đứt/lỏng cáp mạng nội bộ hoặc Firmware/PC bị treo.',
    steps: [
      'Chọn Display Bank kiểm tra PC Status & Instrument Status, kiểm tra dây mạng và độ phản hồi trên Small Display.',
      'Chờ dữ liệu tự đồng bộ lại (Resync) khi kết nối khôi phục.',
      'Nếu không phục hồi -> khởi động lại hệ thống theo quy trình chuẩn; nếu vẫn lỗi -> gọi kỹ sư bioMérieux.'
    ],
    manualPage: 190,
    tags: ['communication', 'send', '29']
  }),
  makeVirCode({
    code: 30,
    enTitle: 'MYLA general software error',
    viTitle: 'Lỗi phần mềm chung trên hệ thống MYLA®',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Phát sinh lỗi phần mềm chung từ phía máy chủ Middleware MYLA® (cấu hình Site).',
    causes: '1. Lỗi ngoại lệ phần mềm hoặc dịch vụ trên máy chủ MYLA®.',
    steps: [
      'Liên hệ kỹ sư hỗ trợ kỹ thuật bioMérieux để kiểm tra log máy chủ MYLA®.'
    ],
    manualPage: 190,
    tags: ['myla', 'software', '30']
  }),
  makeVirCode({
    code: 31,
    enTitle: 'Communication has been lost with MYLA',
    viTitle: 'Mất kết nối với máy chủ MYLA®',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'VIRTUO mất liên lạc với phần mềm Middleware MYLA®.',
    causes: '1. Dịch vụ MYLA® vừa mới khởi động lại hoặc mạng LAN giữa VIRTUO và máy chủ MYLA® bị gián đoạn.',
    steps: [
      'Chờ 15 phút để dịch vụ MYLA® khởi động hoàn tất (cảnh báo sẽ tự động tắt khi MYLA® kết nối lại).',
      'Kiểm tra dây mạng LAN; nếu sau 15 phút vẫn mất kết nối -> khởi động lại PC nhúng (Rebooting the Internal PC trên Large Display).',
      'Nếu vẫn không kết nối -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 190,
    tags: ['myla', 'communication', '31']
  }),
  makeVirCode({
    code: 38,
    enTitle: 'Purge old data has not recently completed successfully',
    viTitle: 'Tiến trình dọn dẹp dữ liệu cũ (Purge) chưa hoàn tất thành công',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Hệ thống không thể tự dọn dữ liệu quá hạn — nếu để lâu sẽ làm chậm PC, phình lớn file cơ sở dữ liệu và gây lỗi Backup.',
    causes: '1. Tiến trình tự động dọn dữ liệu bị gián đoạn hoặc lỗi quyền ghi ổ đĩa.',
    steps: [
      'Chạy sao lưu thủ công (Manual Data Backup) để kích hoạt lại tiến trình dọn dữ liệu (Purge).',
      'Nếu cảnh báo [38] vẫn xuất hiện -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 190,
    tags: ['purge', 'database', 'backup', '38']
  }),
  makeVirCode({
    code: 44,
    enTitle: 'Scheduled backup failed',
    viTitle: 'Sao lưu hệ thống theo lịch thất bại (Scheduled Backup Failed)',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Tiến trình sao lưu cơ sở dữ liệu tự động sang USB (ổ F) hoặc thư mục mạng không thành công.',
    causes: '1. Ổ USB sao lưu (Drive F) bị lỗi/mất ánh xạ hoặc thư mục chia sẻ mạng (Network backup) không truy cập được.',
    steps: [
      'Vào Start -> Computer kiểm tra xem ổ USB sao lưu (Drive F) hoặc ổ đĩa mạng (Network mapped drive) có đang hiện diện và mở truy cập được không (LƯU Ý: không tự ý tháo USB gắn bên trong PC nhúng).',
      'Nếu ổ đĩa truy cập bình thường -> nhấn Dismiss và chạy thử Manual Backup.',
      'Nếu không thấy ổ đĩa hoặc backup vẫn thất bại -> liên hệ kỹ sư bioMérieux / IT bệnh viện.'
    ],
    manualPage: 191,
    tags: ['backup', 'drive f', 'network', '44']
  }),
  makeVirCode({
    code: 45,
    enTitle: 'Messages failed validation and were rejected',
    viTitle: 'PC từ chối bản tin từ thiết bị do lỗi kiểm tra hợp lệ',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Một gói tin từ phần cứng VIRTUO gửi lên bị phần mềm PC từ chối vì không hợp lệ.',
    causes: '1. Lỗi định dạng/truyền dẫn bản tin giữa Firmware và phần mềm PC.',
    steps: [
      'Ghi lại thời điểm phát sinh và liên hệ kỹ sư bioMérieux kiểm tra log truyền thông.'
    ],
    manualPage: 191,
    tags: ['validation', 'rejected', '45']
  }),
  makeVirCode({
    code: 46,
    enTitle: 'An unexpected software error has occurred',
    viTitle: 'Phát sinh lỗi phần mềm ngoài dự kiến (Unexpected Software Error)',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'Phần mềm điều khiển VIRTUO gặp lỗi ngoại lệ nội bộ.',
    causes: '1. Lỗi ngoại lệ tiến trình phần mềm trên PC nhúng.',
    steps: [
      'Chụp lại màn hình chi tiết lỗi và liên hệ kỹ sư bioMérieux để thu thập log và khắc phục.'
    ],
    manualPage: 191,
    tags: ['software error', '46']
  }),
  makeVirCode({
    code: 49,
    enTitle: 'Time is out of synchronization with the PC in the listed instrument(s)',
    viTitle: 'Đồng hồ thiết bị mất đồng bộ thời gian với PC',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Thời gian trên PC đã bị thay đổi dẫn đến lệch đồng bộ với đồng hồ phần cứng VIRTUO (có thể ảnh hưởng tính thời gian cho chai nạp lại).',
    causes: '1. Thay đổi giờ hệ thống thủ công hoặc máy chủ NTP lệch giờ đột ngột.',
    steps: [
      'Không tự chỉnh giờ nhiều lần khi đang có chai ủ; liên hệ kỹ sư bioMérieux để đồng bộ lại thời gian hệ thống an toàn.'
    ],
    manualPage: 191,
    tags: ['time', 'sync', 'clock', '49']
  }),
  makeVirCode({
    code: 55,
    enTitle: 'An unexpected database integrity error has occurred',
    viTitle: 'Lỗi toàn vẹn cơ sở dữ liệu (Database Integrity Error)',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'Phần mềm phát hiện sai lệch hoặc lỗi toàn vẹn bản ghi trong cơ sở dữ liệu.',
    causes: '1. Lỗi ghi dữ liệu do mất điện bất ngờ hoặc xung đột phần mềm cơ sở dữ liệu.',
    steps: [
      'Liên hệ ngay kỹ sư dịch vụ bioMérieux để kiểm tra và sửa chữa toàn vẹn cơ sở dữ liệu, sau đó nhấn Dismiss.'
    ],
    manualPage: 191,
    tags: ['database', 'integrity', '55']
  }),
  makeVirCode({
    code: 98,
    enTitle: 'Firmware version is incompatible with software version',
    viTitle: 'Phiên bản Firmware không tương thích với phiên bản phần mềm PC',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'Phần mềm PC phát hiện thiết bị đang chạy phiên bản Firmware khác chuẩn yêu cầu.',
    causes: '1. Đang dở dang quá trình nâng cấp phần mềm/Firmware giữa các máy trong cụm Bank.',
    steps: [
      'Nếu đang tiến hành nâng cấp hệ thống: hoàn tất cập nhật Firmware cho tất cả các máy kết nối (cảnh báo sẽ tự tắt).',
      'Nếu không có thao tác nâng cấp -> thu thập toàn bộ log phần mềm & Firmware và liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 192,
    tags: ['firmware', 'incompatible', 'version', '98']
  }),
  makeVirCode({
    code: 100,
    enTitle: 'A new Knowledge Base has been imported',
    viTitle: 'Đã nhập bộ cơ sở tri thức (Knowledge Base) mới',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'info',
    symptoms: 'Thông báo xác nhận hệ thống vừa cập nhật thành công bộ Knowledge Base mới.',
    causes: '1. Sau thao tác nhập bản cập nhật Knowledge Base mới.',
    steps: [
      'Nhấn Dismiss để xác nhận thông báo.'
    ],
    manualPage: 192,
    tags: ['knowledge base', 'imported', '100']
  }),
  makeVirCode({
    code: 103,
    enTitle: 'Unexpected error occurred in BCI CONNECT',
    viTitle: 'Phát sinh lỗi ngoài dự kiến trên phần mềm BCI CONNECT',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Phần mềm kết nối trung gian BCI CONNECT gặp lỗi bất thường khi trao đổi dữ liệu LIS.',
    causes: '1. Lỗi dịch vụ hoặc bản tin trên BCI CONNECT.',
    steps: [
      'Mở giao diện BCI CONNECT để xem chi tiết thông báo lỗi.',
      'Liên hệ kỹ sư bioMérieux / IT hỗ trợ kiểm tra kết nối LIS.'
    ],
    manualPage: 192,
    tags: ['bci connect', 'lis', '103']
  }),
  makeVirCode({
    code: 104,
    enTitle: 'Archive failed',
    viTitle: 'Lưu trữ dữ liệu (Archive) thất bại',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Hệ thống không thể ghi tệp lưu trữ dữ liệu (Archive) vào đường dẫn đã thiết lập.',
    causes: '1. Đường dẫn thư mục Archive không tồn tại, đầy ổ cứng hoặc thiếu quyền ghi (Writable).',
    steps: [
      'Kiểm tra đường dẫn Archive path còn hợp lệ, còn dung lượng trống và có quyền ghi dữ liệu (Writable) hay không.'
    ],
    manualPage: 192,
    tags: ['archive', 'path', '104']
  }),
  makeVirCode({
    code: 105,
    enTitle: 'Communication has been lost with BCI CONNECT',
    viTitle: 'Mất kết nối với phần mềm BCI CONNECT',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'VIRTUO mất kết nối truyền thông với BCI CONNECT (ảnh hưởng truyền kết quả sang LIS).',
    causes: '1. Phần mềm/dịch vụ BCI CONNECT bị dừng, lỗi hoặc mất kết nối mạng.',
    steps: [
      'Mở ứng dụng BCI CONNECT kiểm tra trạng thái dịch vụ và các lỗi hiển thị.',
      'Liên hệ kỹ sư bioMérieux để khôi phục kết nối BCI CONNECT.'
    ],
    manualPage: 192,
    tags: ['bci connect', 'communication', 'lis', '105']
  }),
  makeVirCode({
    code: 106,
    enTitle: 'A bottle has been matched to a potentially incorrect test order',
    viTitle: 'Chai có khả năng bị ghép nhầm với chỉ định xét nghiệm (Test Order)',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Cảnh báo chai được ghép với một chỉ định (Order) đã quá cũ hoặc chai nạp cách thời điểm chỉ định > 30 ngày.',
    causes: '1. Trùng số Accession ID cũ từ LIS hoặc dán nhầm mã chỉ định cũ.',
    steps: [
      'Kiểm tra kỹ mã Accession Number xem chai đã khớp đúng chỉ định bệnh nhân hiện tại chưa.',
      'Nếu ghép nhầm -> xuất chai ra, dán đúng mã vạch Accession hiện hành rồi nạp lại.'
    ],
    manualPage: 192,
    tags: ['test order', 'lis', 'accession', '106']
  }),
  makeVirCode({
    code: 107,
    enTitle: 'Bottle(s) were unable to be sent to BCI CONNECT',
    viTitle: 'Không thể gửi dữ liệu chai sang BCI CONNECT',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Kết quả hoặc thông tin của chai cấy máu chưa truyền sang được phần mềm BCI CONNECT.',
    causes: '1. Gián đoạn kết nối tạm thời giữa VIRTUO và BCI CONNECT.',
    steps: [
      'Mở hồ sơ chai (Bottle Record) bị ảnh hưởng và thao tác gửi lại dữ liệu (Send bottle data again).',
      'Nếu vẫn không gửi được -> kiểm tra trạng thái BCI CONNECT và báo kỹ sư bioMérieux.'
    ],
    manualPage: 192,
    tags: ['bci connect', 'send', '107']
  }),
  makeVirCode({
    code: 108,
    enTitle: 'The maximum number of bottles allowed per Accession ID has been exceeded',
    viTitle: 'Vượt quá số chai tối đa cho phép trên cùng một mã Accession ID',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Số lượng chai gắn cùng một mã bệnh phẩm Accession ID vượt mức tối đa đã cấu hình.',
    causes: '1. Dán trùng một mã Accession cho quá nhiều chai (nhầm mẫu bệnh nhân khác).',
    steps: [
      'Kiểm tra danh sách các chai thuộc mã Accession đó, hiệu đính lại các liên kết bị dán/nhập nhầm.',
      'Nhấn Dismiss để tắt cảnh báo.'
    ],
    manualPage: 192,
    tags: ['accession id', 'maximum', '108']
  }),
  makeVirCode({
    code: 109,
    enTitle: 'MAESTRIA General Software Error',
    viTitle: 'Lỗi phần mềm chung trên hệ thống MAESTRIA™',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Hệ thống ghi nhận lỗi phần mềm chung từ phía Middleware MAESTRIA™ (cấu hình Site).',
    causes: '1. Lỗi ngoại lệ dịch vụ phía máy chủ MAESTRIA™.',
    steps: [
      'Liên hệ kỹ sư hỗ trợ bioMérieux để kiểm tra log máy chủ MAESTRIA™.'
    ],
    manualPage: 193,
    tags: ['maestria', 'software', '109']
  }),
  makeVirCode({
    code: 110,
    enTitle: 'MAESTRIA loss of communication',
    viTitle: 'Mất kết nối với phần mềm Middleware MAESTRIA™',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'critical',
    symptoms: 'VIRTUO mất liên lạc với máy chủ MAESTRIA™.',
    causes: '1. Dịch vụ MAESTRIA™ vừa được khởi động lại hoặc gián đoạn mạng LAN.',
    steps: [
      'Chờ 15 phút để dịch vụ MAESTRIA™ khởi tạo hoàn tất (cảnh báo sẽ tự động tắt khi kết nối lại).',
      'Nếu sau 15 phút vẫn mất kết nối -> kiểm tra dây mạng LAN và khởi động lại PC nhúng (Reboot Internal PC).',
      'Nếu vẫn không kết nối -> liên hệ kỹ sư bioMérieux.'
    ],
    manualPage: 193,
    tags: ['maestria', 'communication', '110']
  }),
  makeVirCode({
    code: 111,
    enTitle: 'Notification Center Software Error',
    viTitle: 'Lỗi phần mềm Trung tâm thông báo (Notification Center)',
    errorGroup: 'software',
    subsystem: 'Unloading Chute / Software',
    severity: 'warning',
    symptoms: 'Phát sinh lỗi phần mềm ở tính năng Notification Center (cấu hình Standalone).',
    causes: '1. Lỗi cấu hình email/dịch vụ gửi thông báo hoặc ngoại lệ phần mềm.',
    steps: [
      'Liên hệ kỹ sư bioMérieux kiểm tra cấu hình Notification Center, sau đó nhấn Dismiss.'
    ],
    manualPage: 193,
    tags: ['notification center', '111']
  })
];
