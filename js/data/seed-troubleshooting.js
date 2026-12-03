// Kho dữ liệu Troubleshooting khởi tạo mẫu thực tế cho 7 hệ thống bioMérieux
// Người dùng có thể chỉnh sửa, xóa, bổ sung và gắn liên kết tới số trang PDF Manual của riêng mình.

export const SEED_TROUBLESHOOTING = [
  {
    id: 'ts-vitek2-001',
    productId: 'vitek2',
    code: 'VAC-104 / FILL-ERR',
    title: 'Lỗi không đạt áp suất chân không khi nạp thẻ (Vacuum Filling Timeout)',
    subsystem: 'Vacuum / Filling Station',
    severity: 'critical',
    symptoms: 'Màn hình báo lỗi Vacuum Timeout hoặc Filling Door Not Sealed khi bắt đầu chu trình hút dịch vào thẻ VITEK 2; thẻ không được hút đầy dịch huyền phù.',
    causes: '1. Gioăng cao su cửa buồng chân không (Filling door gasket) bị bẩn, nứt hoặc lệch.\n2. Đường ống chân không hoặc bộ lọc khí (Inline filter) bị tắc/rò rỉ.\n3. Bơm chân không yếu sau thời gian dài vận hành hoặc van xả khí (Vent valve) kẹt mở.',
    steps: [
      'Kiểm tra và lau sạch gioăng cao su cửa buồng nạp thẻ bằng khăn không xơ thấm cồn 70%, quan sát xem có vết rách/biến dạng không.',
      'Đảm bảo cassette được đặt khớp hoàn toàn vào khay giữ, không có ống nghiệm bị kênh làm cấn cửa.',
      'Vào Menu Service / Diagnostics -> chạy bài test Vacuum Verification để đọc giá trị áp suất đạt được và tốc độ rò rỉ (Leak rate).',
      'Kiểm tra ống nối silicone và bộ lọc khí bên trong khoang bơm chân không xem có lỏng khớp nối hay ẩm dịch không.',
      'Nếu Leak rate vượt ngưỡng hoặc bơm không đạt mức áp suất chuẩn, lập kế hoạch thay gioăng cửa hoặc bảo dưỡng màng bơm chân không.'
    ],
    manualRef: 'VITEK 2 Compact Service Manual - Chương Vacuum & Filling System',
    manualId: '',
    manualPage: 0,
    tags: ['vacuum', 'filling', 'gasket', 'pump', 'card'],
    images: [],
    updatedAt: '2026-11-18T08:30:00Z'
  },
  {
    id: 'ts-vitek2-002',
    productId: 'vitek2',
    code: 'SEAL-202',
    title: 'Lỗi cắt hàn ống hút thẻ không đứt hoặc dính nhựa (Sealer Wire Fault)',
    subsystem: 'Sealing / Cutting',
    severity: 'warning',
    symptoms: 'Thẻ bị kẹt tại trạm cắt hàn (Sealer station) hoặc ống transfer tube còn dính phần thừa gây báo lỗi vận chuyển vào Carousel.',
    causes: '1. Dây nhiệt (Sealer wire) bám cặn nhựa nóng chảy lâu ngày.\n2. Độ căng dây nhiệt bị chùng hoặc nguồn cấp dòng cho dây nhiệt suy giảm.\n3. Trục trượt (Sealer carriage) khô dầu hoặc cảm biến vị trí bị bụi.',
    steps: [
      'Tắt nguồn thiết bị an toàn, để dây nhiệt nguội hoàn toàn trước khi thao tác.',
      'Kiểm tra tình trạng dây nhiệt cắt ống: làm sạch nhẹ nhàng cặn nhựa bằng dụng cụ chuyên dụng (không dùng vật sắc làm xước lớp phủ).',
      'Kiểm tra lò xo căng dây nhiệt; thay mới dây nhiệt nếu thấy dây bị rỗ, mỏng hoặc biến dạng.',
      'Chạy lại kiểm tra chức năng Sealer trong chế độ kỹ thuật và thử tải 1 thẻ trống (blank card) kiểm tra vết cắt phẳng mịn.'
    ],
    manualRef: 'VITEK 2 Compact User & Service Manual - Sealer Maintenance',
    manualId: '',
    manualPage: 0,
    tags: ['sealer', 'wire', 'card jam', 'transfer tube'],
    images: [],
    updatedAt: '2026-11-20T09:15:00Z'
  },
  {
    id: 'ts-bact3d-001',
    productId: 'bactalert3d',
    code: 'CELL-CAL-05',
    title: 'Cảnh báo lỗi hiệu chuẩn quang học tại hốc đo (Cell Calibration / Reflectance Error)',
    subsystem: 'Optical Cell / Photodetector',
    severity: 'warning',
    symptoms: 'Một hoặc nhiều vị trí hốc cấy máu (Cell) bị đánh dấu đỏ (Disabled/Error) hoặc báo sai lệch giá trị phản xạ khi chạy bộ chuẩn Reflectance Standards.',
    causes: '1. Bụi bẩn, mảnh nhãn hoặc vết rò rỉ môi trường bám trên mắt đọc quang học (LED/Photodetector) dưới đáy hốc.\n2. Đầu chuẩn Reflectance Standard bị trầy xước hoặc bẩn.\n3. Bo mạch Cell board suy giảm tín hiệu hoặc hỏng đèn LED tại hốc tương ứng.',
    steps: [
      'Lấy chai cấy máu khỏi hốc lỗi (nếu đang chạy, chuyển sang hốc trống khác theo đúng quy trình phần mềm).',
      'Dùng đèn pin soi đáy hốc đo; dùng tăm bông không xơ thấm cồn isopropyl 70% lau nhẹ mắt đọc quang học, để khô hoàn toàn.',
      'Vệ sinh bề mặt các thanh chuẩn Reflectance Standards (kiểm tra hạn chứng nhận chuẩn).',
      'Thực hiện lại quy trình Cell Calibration cho hốc vừa vệ sinh.',
      'Nếu vẫn thất bại lặp lại trên cùng 1 hốc, khóa tạm (Disable) hốc lỗi và kiểm tra bo mạch Cell/LED theo Service Manual.'
    ],
    manualRef: 'BACT/ALERT 3D Service Manual - Optical Cell Calibration',
    manualId: '',
    manualPage: 0,
    tags: ['cell', 'optical', 'reflectance', 'calibration'],
    images: [],
    updatedAt: '2026-11-15T14:20:00Z'
  },
  {
    id: 'ts-virtuo-001',
    productId: 'virtuo',
    code: 'VIR-LOAD-312',
    title: 'VIRTUO từ chối nạp chai hoặc báo lỗi đọc mã vạch / thể tích máu',
    subsystem: 'Loading Conveyor / Sensors',
    severity: 'warning',
    symptoms: 'Chai cấy máu đặt lên băng chuyền nạp tự động bị đẩy trả lại khay lỗi (Error chute) với cảnh báo Barcode Read Failure hoặc Blood Volume Sensor Error.',
    causes: '1. Nhãn bệnh nhân dán đè lên mã vạch gốc của chai bioMérieux hoặc che vùng trong suốt để cảm biến đo mức máu.\n2. Bề mặt kính camera Smart Scanning hoặc cảm biến quang bị bám bụi.\n3. Chai bị nghiêng hoặc không nằm đúng rãnh băng chuyền nạp.',
    steps: [
      'Kiểm tra trực quan nhãn dán trên chai: đảm bảo mã vạch bioMérieux lộ hoàn toàn và vùng cổ/thân chai không bị nhãn che chắn cảm biến mức máu.',
      'Vệ sinh mặt kính buồng quét (Smart Scanning window) bằng khăn mềm không xơ.',
      'Kiểm tra hộp xả lỗi (Error chute) không bị đầy gây kẹt cảm biến quang.',
      'Thử nạp lại chai hoặc sử dụng quy trình nạp thủ công (Manual Load) nếu chai lỗi nhãn nhưng hợp lệ lâm sàng.'
    ],
    manualRef: 'BACT/ALERT VIRTUO User Manual - Bottle Loading & Smart Scanning',
    manualId: '',
    manualPage: 0,
    tags: ['virtuo', 'conveyor', 'barcode', 'blood level', 'loading'],
    images: [],
    updatedAt: '2026-11-22T10:00:00Z'
  },
  {
    id: 'ts-filmarray-001',
    productId: 'filmarray',
    code: 'FA-HYD-101',
    title: 'Túi Pouch không tự hút dung dịch Hydration hoặc báo lỗi Pouch Leak / Vacuum',
    subsystem: 'Pouch Hydration / Vacuum',
    severity: 'critical',
    symptoms: 'Khi cắm lọ Hydration vào cổng xanh trên Pouch Loading Station, dung dịch không tự động hút vào túi; hoặc máy dừng giữa chừng báo Bladder / Pouch Leak.',
    causes: '1. Túi Pouch bị mất chân không do bao bì thủng hoặc bảo quản sai quy cách.\n2. Người vận hành chưa nhấn thẳng và đủ lực để kim xuyên qua màng đệm cao su.\n3. Gioăng/màng khí nén (Bladder) trong Module FilmArray bị rò khí.',
    steps: [
      'KHÔNG tái sử dụng túi Pouch đã mất chân không. Kiểm tra bao bì túi mới trước khi mở xem túi có ôm chặt nhựa (còn chân không) không.',
      'Đảm bảo đặt túi đúng chiều vào Pouch Loading Station, xoay nhẹ và nhấn dứt khoát lọ Hydration vào cổng xanh.',
      'Nếu lỗi xảy ra lặp lại trên cùng 1 Module/Bay với nhiều túi mới khác nhau -> kiểm tra hệ thống khí nén và áp suất Bladder bằng công cụ Diagnostic.',
      'Ghi lại mã Lot túi Pouch và file Run Log (.farun) để gửi đánh giá kỹ thuật nếu nghi ngờ lỗi phần cứng Module.'
    ],
    manualRef: 'BIOFIRE FILMARRAY Torch / 2.0 Operator Manual - Troubleshooting',
    manualId: '',
    manualPage: 0,
    tags: ['filmarray', 'pouch', 'hydration', 'vacuum', 'bladder'],
    images: [],
    updatedAt: '2026-11-25T11:45:00Z'
  },
  {
    id: 'ts-vidas-001',
    productId: 'vidas',
    code: 'QCV-FAIL / TV1-OUT',
    title: 'Kết quả QCV không đạt (TV1 ngoài dải chuẩn) - Nghi ngờ rò bơm pipet SPR',
    subsystem: 'SPR Pipettor / Pump Seals',
    severity: 'critical',
    symptoms: 'Chạy kiểm tra định kỳ QCV cho kết quả Failed (TV1 quá thấp hoặc vượt ngưỡng cho phép) tại một hoặc nhiều vị trí trong Section.',
    causes: '1. Đầu côn SPR (SPR cone) bị bẩn tinh thể muối/mẫu hoặc gioăng phớt bơm (Pump seals) mòn gây hút sai thể tích.\n2. Thanh QCV bị đặt lệch, để quá nhiệt độ phòng hoặc hết hạn.\n3. Đầu đọc quang học (Scanner) bẩn gây sai số đọc tín hiệu huỳnh quang.',
    steps: [
      'Kiểm tra điều kiện bảo quản, hạn dùng và mã MLE của hộp QCV; đảm bảo thanh QCV đã đưa về nhiệt độ phòng đúng quy định.',
      'Thực hiện quy trình vệ sinh đầu côn SPR (SPR cone cleaning) bằng dụng cụ chuyên dụng và kiểm tra xem có cặn khô bám không.',
      'Chạy lại QCV tại vị trí bị lỗi (hoặc đổi sang thanh QCV mới để loại trừ lỗi vật tư).',
      'Kiểm tra giá trị Optical Scanner Check (450nm) để loại trừ sai lệch quang học.',
      'Nếu QCV tiếp tục không đạt tại cùng vị trí -> KHÔNG trả kết quả bệnh nhân trên vị trí đó; tiến hành thay bộ phớt bơm (Pump Seal Kit) và hiệu chuẩn lại.'
    ],
    manualRef: 'VIDAS / VIDAS 3 User & Service Manual - QCV Troubleshooting',
    manualId: '',
    manualPage: 0,
    tags: ['vidas', 'qcv', 'tv1', 'spr', 'pump seal', 'pipettor'],
    images: [],
    updatedAt: '2026-11-26T16:10:00Z'
  },
  {
    id: 'ts-vitekms-001',
    productId: 'vitekms',
    code: 'MS-CAL-8739',
    title: 'Lỗi hiệu chuẩn E. coli ATCC 8739 thất bại hoặc độ phân giải đỉnh phổ kém',
    subsystem: 'Calibration (ATCC 8739)',
    severity: 'warning',
    symptoms: 'Điểm chuẩn Calibrant (E. coli ATCC 8739) báo Failed, không nhận đủ số đỉnh khối phổ chuẩn (Peaks) hoặc kết quả định danh các giếng kế cận bị No Identification.',
    causes: '1. Khuẩn lạc E. coli ATCC 8739 quá già (> 24 giờ) hoặc chấm quá dày/quá mỏng trên giếng Target Slide.\n2. Dung dịch Matrix CHCA bị kết tinh, bảo quản sai nhiệt độ hoặc hết hạn.\n3. Áp suất chân không chưa ổn định hoặc năng lượng Laser cần hiệu chỉnh.',
    steps: [
      'Kiểm tra tuổi đĩa thạch nuôi cấy E. coli ATCC 8739 (nên dùng chủng tươi 18–24 giờ trên thạch máu/TSA).',
      'Chấm lại lớp mỏng đều trên giếng chuẩn, thêm đúng 1 µL Matrix CHCA mới và để khô hoàn toàn ở nhiệt độ phòng trước khi nạp đĩa.',
      'Kiểm tra trạng thái High Vacuum trên giao diện Acquisition (đảm bảo áp suất trong ngưỡng xanh ổn định).',
      'Kiểm tra báo cáo Calibration chi tiết (số đỉnh nhận diện, độ lệch ppm, cường độ tín hiệu) để xác định lỗi do thao tác chấm hay do Laser/Detector.',
      'Nếu mọi giếng chuẩn mới đều có cường độ tín hiệu thấp bất thường -> kiểm tra số xung Laser (Laser shot count) và thực hiện hiệu chỉnh theo Service Manual.'
    ],
    manualRef: 'VITEK MS User & Service Manual - Calibration & Acquisition',
    manualId: '',
    manualPage: 0,
    tags: ['vitek ms', 'maldi', 'calibration', 'atcc 8739', 'chca', 'laser'],
    images: [],
    updatedAt: '2026-11-28T07:50:00Z'
  },
  {
    id: 'ts-maestria-001',
    productId: 'maestria',
    code: 'HL7-DISCONN',
    title: 'Mất đồng bộ kết quả giữa MAESTRIA và hệ thống LIS bệnh viện',
    subsystem: 'LIS Interface (HL7 / ASTM)',
    severity: 'critical',
    symptoms: 'Kết quả đã duyệt (Validated) trên MAESTRIA không chuyển sang LIS, hoặc chỉ định mẫu (Orders) từ LIS không đổ về các máy VITEK 2 / VIRTUO.',
    causes: '1. Dịch vụ giao tiếp LIS Interface (HL7/ASTM connector) trên máy chủ MAESTRIA bị treo hoặc dừng.\n2. Thay đổi địa chỉ IP, Port hoặc luật Firewall phía mạng bệnh viện.\n3. Một bản tin HL7 sai định dạng ký tự đặc biệt làm nghẽn hàng đợi (Message Queue).',
    steps: [
      'Kiểm tra đèn trạng thái kết nối LIS trên bảng điều khiển System Status của MAESTRIA.',
      'Ping địa chỉ IP máy chủ LIS và kiểm tra cổng TCP (Port) từ máy chủ MAESTRIA để xác định kết nối mạng vật lý/Firewall.',
      'Kiểm tra hàng đợi Message Queue / Error Log xem có bản tin nào bị treo trạng thái NAK hoặc Timeout không.',
      'Khởi động lại dịch vụ LIS Interface theo quy trình chuẩn (không restart toàn bộ server nếu không cần thiết để tránh gián đoạn máy đang chạy).',
      'Gửi lại 1 kết quả test và xác nhận ACK từ phía LIS bệnh viện.'
    ],
    manualRef: 'MAESTRIA System Administration Guide - LIS Connectivity',
    manualId: '',
    manualPage: 0,
    tags: ['maestria', 'lis', 'hl7', 'astm', 'middleware', 'network'],
    images: [],
    updatedAt: '2026-11-29T13:05:00Z'
  }
];
