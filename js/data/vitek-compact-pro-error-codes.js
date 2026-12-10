// Bảng mã lỗi & quy trình xử lý chính thức dành riêng cho VITEK® COMPACT PRO
// Nguồn: VITEK® COMPACT PRO Service Manual 062903-03 (2026-05), Mục 5.1 – 5.9 (Tables 22–30) & Phụ lục A/B/C/I + CSN 2026-1456-0

const PRO_MANUAL_ID = 'lib-gcs-v2pro-sm-062903';
const PRO_MANUAL_NAME = 'VITEK® COMPACT PRO Service Manual (062903-03, 2026-05)';

const RAW_V2PRO_CODES = [
  // ============ NHÓM 1: SAMPLE PREP BOARD (JUMP 0 — DETAIL CODES 1 – 64) ============
  {
    id: 'v2pro-dc-1-26',
    code: '1 / 26',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Sample Prep / CAN Bus',
    viTitle: 'Mất giao tiếp mạng CAN nội bộ (UC 16 — Hardware Failure)',
    enTitle: 'DC_CAN_COMM_LOST (1) / DC_CAN_COMM_NOT_ESTABLISHED (26)',
    symptoms: 'Máy báo lỗi Hardware Failure (UC 16) với Detail Code 1 (mất kết nối CAN khi đang chạy) hoặc 26 (không thiết lập được CAN khi khởi tạo).',
    causes: 'Đứt/lỏng cáp CAN giữa các bo mạch (Sample Prep, SHCB, Incubator, Vacuum/Sealer, Front Panel), mất nguồn DC trên một bo mạch hoặc cháy cầu chì bo phân phối DC.',
    steps: [
      'Trên giao diện cảm ứng chọn Maintenance > Reset để khởi động lại máy.',
      'Đăng nhập EVOTerm (bmx_admin) và chạy lệnh LIST_NODES, SUBSYS_HEALTH để xác định nút CAN (board) nào không phản hồi.',
      'Tắt công tắc nguồn AC, kiểm tra đèn LED cầu chì trên DC Power Distribution Board và tất cả cáp nguồn/CAN nối vào 5 bo mạch.',
      'Thay cầu chì nếu cháy; nếu tất cả cáp và cầu chì tốt mà bo vẫn mất CAN, cân nhắc thay bo mạch lỗi tương ứng.'
    ],
    manualPage: 191,
    manualRef: `${PRO_MANUAL_NAME} — Mục 5.9.3.2 (Table 27, PDF tr. 191)`,
    tags: ['1', '26', 'UC 16', 'CAN', 'LIST_NODES', 'JUMP 0', 'compact pro']
  },
  {
    id: 'v2pro-dc-2-3-37-39',
    code: '2 – 3 / 37 – 39',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Autoloader (JUMP 0)',
    viTitle: 'Kẹt cụm nạp thẻ tự động Autoloader (UC 17 — Autoloader Jam)',
    enTitle: 'DC_AUTOLOADER_HOME_FAILURE (2), DC_AUTOLOADER_JAM (3), DC_HW_INIT_FAIL_AUTOLOADER (37–39)',
    symptoms: 'Máy báo Autoloader Jam (UC 17): động cơ Autoloader không về được vị trí Home (Code 2), bị kẹt khi đẩy thẻ vào Carousel (Code 3), hoặc lỗi phần cứng khi khởi tạo (Code 37–39).',
    causes: 'Thẻ bị cong/kẹt chưa vào hết rãnh Carousel, vật cản trên hành trình Autoloader, lệch Alignment hoặc lỗi cảm biến Home / động cơ Autoloader Linear Actuator.',
    steps: [
      'Chọn Maintenance > Open User Access Panel để mở nắp truy cập người dùng.',
      'Kiểm tra cụm Autoloader tìm vật cản; rút bỏ bất kỳ thẻ xét nghiệm nào chưa được đẩy hoàn toàn vào Carousel.',
      'Nếu đang có Cassette trên cụm Transport, mở cửa Load Door và lấy Cassette ra ngoài, sau đó đóng kín cả Load Door và User Access Panel.',
      'FSE: vào EVOTerm (JUMP 0) chạy INIT_LOADER, CYCLE_LOADER; kiểm tra cảm biến bằng DUMP_ALL_SENSORS và căn chỉnh lại Autoloader Alignment (Mục A.10, PDF tr. 244).'
    ],
    manualPage: 186,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 17, PDF tr. 186) & Table 27 (PDF tr. 191–192)`,
    tags: ['2', '3', '37', '38', '39', 'UC 17', 'autoloader jam', 'INIT_LOADER']
  },
  {
    id: 'v2pro-dc-4-12-36-45',
    code: '4 – 12 / 36 / 45',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Transport System (JUMP 0)',
    viTitle: 'Kẹt hệ thống vận chuyển Cassette (UC 18 — Transport Jam)',
    enTitle: 'Transport Home / Hook / Count / Barcode / Seal / Load / Unload Jam (4–12, 36, 45)',
    symptoms: 'Máy báo Transport Jam (UC 18): không về được Home (4, 5), Cassette không móc vào chốt Transport Block (6), kẹt khi đếm thẻ (7), đọc barcode (8, 9), cắt ống (10), nạp thẻ (11), nhả Cassette (12), lỗi phần cứng (36), hoặc Autoloader chưa ở Home (45).',
    causes: 'Đặt Cassette chưa khít chốt móc, thẻ/ống bị kênh, bẩn cảm biến phản xạ Transport Home, lệch Transport Alignment hoặc hỏng động cơ Transport Linear Actuator.',
    steps: [
      'Chọn Maintenance > Open User Access Panel và kiểm tra toàn bộ đường trượt Transport tìm dị vật/thẻ kẹt.',
      'Nếu có Cassette trên đường trượt, đặt lại ngay ngắn lên chốt móc (transport block pins) hoặc lấy Cassette ra khỏi cửa Load Door nếu máy báo đang ở cửa Load.',
      'Đóng kín cửa Load Door và User Access Panel rồi khởi tạo lại.',
      'FSE: vào EVOTerm (JUMP 0) chạy INIT_TRANS, kiểm tra cảm biến bằng DUMP_ALL_SENSORS; nếu tái diễn chạy Fast Align bằng lệnh ALL (Mục A.8.1, PDF tr. 227).'
    ],
    manualPage: 186,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 18, PDF tr. 186) & Table 27 (PDF tr. 191–193)`,
    tags: ['4', '5', '6', '7', '8', '9', '10', '11', '12', '36', '45', 'UC 18', 'transport jam', 'INIT_TRANS']
  },
  {
    id: 'v2pro-dc-13-18-20',
    code: '13 / 18 / 20',
    errorGroup: 'operator',
    severity: 'warning',
    subsystem: 'Load Door & Access Panel',
    viTitle: 'Cửa Load Door hoặc User Access Panel đang mở khi khởi tạo (UC 15 / UC 7)',
    enTitle: 'DC_LOAD_DOOR_OPEN_DURING_INIT (13, 20) / DC_ACCESS_DOOR_OPEN_DURING_INIT (18)',
    symptoms: 'Máy dừng khởi tạo và báo Load Door Open (UC 15 — Code 13, 20) hoặc User Access Door Open (UC 7 — Code 18, 1003).',
    causes: 'Người vận hành chưa đóng kín cửa Load Door hoặc nắp User Access Panel; cảm biến cửa bị kẹt hoặc lệch vị trí.',
    steps: [
      'Đóng chặt cửa Load Door và nắp User Access Panel đến khi nghe tiếng khớp chốt.',
      'Chọn Maintenance > Reset trên màn hình cảm ứng.',
      'FSE: nếu cửa đã đóng chặt nhưng vẫn báo mở, vào EVOTerm (JUMP 5) chạy DUMP_DOOR_SENSORS để kiểm tra công tắc hành trình cửa và cụm Solenoid.'
    ],
    manualPage: 185,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 7 & UC 15, PDF tr. 185–186)`,
    tags: ['13', '18', '20', '1003', 'UC 7', 'UC 15', 'door open', 'DUMP_DOOR_SENSORS']
  },
  {
    id: 'v2pro-dc-17-64',
    code: '17 / 64',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Cooling / Cabinet Thermal',
    viTitle: 'Quạt tủ không quay (17) hoặc Nhiệt độ khoang máy quá cao (64 — UC 31)',
    enTitle: 'DC_INST_FAN (17 — UC 16) / DC_CABINET_TEMPERATURE_TOO_HIGH (64 — UC 31)',
    symptoms: 'Code 17: quạt làm mát khoang máy (Cabinet Fan) không quay. Code 64 (UC 31): nhiệt độ bên trong tủ máy vượt ngưỡng cho phép.',
    causes: 'Nhiệt độ phòng > 30°C, tắc lưới lọc khí (air filter), bịt khe thoát gió sau máy, quạt Cabinet Fan kẹt/hỏng hoặc lỗi cảm biến nhiệt thermistor.',
    steps: [
      'Đảm bảo nhiệt độ phòng xét nghiệm dưới 30°C (chuẩn 15°C – 30°C) và các khe tản nhiệt không bị che khuất.',
      'Tháo vệ sinh sạch toàn bộ lưới lọc khí (air filters) của máy.',
      'Chờ 15 phút cho máy hạ nhiệt rồi chọn Maintenance > Reset để khởi tạo lại.',
      'FSE: vào EVOTerm (JUMP 0) chạy GET_FAN_STATUS kiểm tra tốc độ quạt và nhiệt độ nội bộ; kiểm tra/thay Cabinet Fan (Mục 4.39, PDF tr. 144) nếu Code 17 tái diễn.'
    ],
    manualPage: 188,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 31, PDF tr. 188) & Table 27 (PDF tr. 192, 194)`,
    tags: ['17', '64', 'UC 31', 'cabinet fan', 'temperature high', 'GET_FAN_STATUS']
  },
  {
    id: 'v2pro-dc-19-57-62',
    code: '19 / 57 / 62',
    errorGroup: 'software',
    severity: 'critical',
    subsystem: 'SD Card CTDB / NVRAM',
    viTitle: 'Lỗi dữ liệu thẻ SD CTDB (19) hoặc sai lệch file Alignment (57, 62 — UC 12)',
    enTitle: 'DC_CTDB_HW_ERROR (19), DC_SP_NV_DEFAULTED (57), DC_ALIGNMENT_BACKUP_FILE_MISMATCH (62)',
    symptoms: 'Máy báo Internal Data Error (UC 12): lỗi truy cập cơ sở dữ liệu thẻ microSD trên bo Sample Prep (19), mất giá trị Alignment trong NVRAM phải nạp mặc định (57), hoặc file sao lưu Alignment không khớp (62).',
    causes: 'Lỗi thẻ nhớ microSD (CTDB) trên Sample Prep Board, lỗi ghi NVRAM hoặc vừa thay bo mạch nhưng chưa đồng bộ lại thông số căn chỉnh (Alignment).',
    steps: [
      'Thực hiện Maintenance > Reset để kiểm tra xem lỗi có tự phục hồi không.',
      'FSE: vào EVOTerm (JUMP 0) chạy GET_CTDB_STATUS và GET_CTDB_SD_INFO để kiểm tra tình trạng thẻ SD và hàng đợi bản tin chưa gửi.',
      'Với Code 57 / 62: chạy DUMP_ALL_ALIGNMENTS để kiểm tra thông số căn chỉnh, sau đó chạy lại quy trình Alignment (Phụ lục A, PDF tr. 222).',
      'Nếu Code 19 tái diễn liên tục, thu thập log thẻ SD (SET_USB_FLASH_DRIVE, Mục 5.5.2) và kiểm tra thay thẻ SD / Sample Prep Board.'
    ],
    manualPage: 185,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 12, PDF tr. 185) & Table 27 (PDF tr. 192–194)`,
    tags: ['19', '57', '62', 'UC 12', 'SD card', 'CTDB', 'NVRAM', 'alignment']
  },
  {
    id: 'v2pro-dc-21',
    code: '21',
    errorGroup: 'instrument',
    severity: 'warning',
    subsystem: 'Sample Prep Board / RTC',
    viTitle: 'Pin đồng hồ thời gian thực RTC yếu (UC 26 — Hardware Warning)',
    enTitle: 'DC_BATTERY_VOLTAGE (21 — RTC Battery Voltage is Low)',
    symptoms: 'Máy hiển thị cảnh báo Hardware Warning (UC 26) thông báo điện áp pin CMOS/RTC (Button Cell Battery) trên bo Sample Prep đã yếu.',
    causes: 'Pin cúc áo dự phòng đồng hồ (Button Cell Battery) trên Sample Prep Board đã hết tuổi thọ.',
    steps: [
      'Phòng xét nghiệm vẫn có thể tiếp tục chạy mẫu tạm thời cho đến khi pin cạn hẳn, nhưng cần đặt lịch bảo dưỡng/thay pin sớm.',
      'FSE: tắt nguồn AC, tuân thủ chống tĩnh điện ESD và thay Button Cell Battery trên Sample Prep Board theo hướng dẫn Mục 4.6.3 (PDF tr. 89).',
      'Sau khi thay pin, kiểm tra lại đồng hồ hệ thống bằng lệnh TIME trong EVOTerm.'
    ],
    manualPage: 188,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 26, PDF tr. 188) & Mục 4.6.3 (PDF tr. 89)`,
    tags: ['21', 'UC 26', 'RTC', 'battery', 'pin CMOS', 'button cell']
  },
  {
    id: 'v2pro-dc-22-23',
    code: '22 / 23',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Barcode Scanner (JUMP 0)',
    viTitle: 'Lỗi khởi tạo UART hoặc không nhận diện được đầu đọc mã vạch (UC 16)',
    enTitle: 'DC_BARCODE_HARDWARE_INIT_FAILURE (22) / DC_BARCODE_SCANNER_DETECTION (23)',
    symptoms: 'Máy báo Hardware Failure (UC 16): lỗi khởi tạo giao tiếp UART đầu đọc mã vạch trong máy (22) hoặc không phát hiện thấy Barcode Scanner (23).',
    causes: 'Lỏng cáp kết nối Barcode Scanner về Sample Prep Board, đầu đọc mã vạch nội bộ hỏng hoặc bo Sample Prep lỗi cổng UART.',
    steps: [
      'Thực hiện Maintenance > Reset.',
      'FSE: vào EVOTerm (JUMP 0) chạy INIT_SCANNER và SCAN_BARCODE để kiểm tra tia quét và phản hồi UART.',
      'Tắt nguồn AC, kiểm tra cáp kết nối giữa Barcode Scanner và Sample Prep Board; nếu vẫn báo 22/23, thay Barcode Scanner (Mục 4.40, PDF tr. 145) và chạy lại Cassette/Card Barcode Offset Alignment (Mục A.8.4 & A.8.6).'
    ],
    manualPage: 192,
    manualRef: `${PRO_MANUAL_NAME} — Table 27 (PDF tr. 192) & Mục 4.40 (PDF tr. 145)`,
    tags: ['22', '23', 'UC 16', 'barcode scanner', 'UART', 'INIT_SCANNER']
  },
  {
    id: 'v2pro-dc-24-25',
    code: '24 / 25',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Thermal / Thermistor',
    viTitle: 'Cảm biến nhiệt độ máy (Instrument Thermistor) bị hở mạch (24) hoặc ngắn mạch (25)',
    enTitle: 'DC_INST_THERM_NOT_CONNECTED (24) / DC_INST_THERM_SHORTED (25)',
    symptoms: 'Máy báo Hardware Failure (UC 16) do cảm biến nhiệt độ nội bộ không kết nối (24) hoặc bị chập mạch (25).',
    causes: 'Tuột giắc cảm biến nhiệt trên Sample Prep Board, đứt/chập dây cảm biến hoặc hỏng thermistor.',
    steps: [
      'Thực hiện Maintenance > Reset.',
      'FSE: kiểm tra chỉ số cảm biến trong EVOTerm (JUMP 0 -> GET_FAN_STATUS / DUMP_ALL_SENSORS).',
      'Tắt nguồn AC, kiểm tra giắc cắm và đo thông mạch dây cảm biến nhiệt trên Sample Prep Board; thay cảm biến/dây nếu hở hoặc chập.'
    ],
    manualPage: 192,
    manualRef: `${PRO_MANUAL_NAME} — Table 27 (PDF tr. 192)`,
    tags: ['24', '25', 'UC 16', 'thermistor', 'shorted', 'not connected']
  },
  {
    id: 'v2pro-dc-27-35-40',
    code: '27 – 35 / 40',
    errorGroup: 'software',
    severity: 'critical',
    subsystem: 'Board Initialization',
    viTitle: 'Lỗi khởi tạo phần mềm / phần cứng phân hệ (Front Panel, Vacuum, Sealer, SHCB, Transport)',
    enTitle: 'DC_SW_INIT_FAIL_* / DC_HW_INIT_FAIL_* (27–35) & DC_HW_INIT_FAIL_TIMEOUT (40)',
    symptoms: 'Máy báo Software Failure (UC 1) hoặc Hardware Failure (UC 16) khi khởi tạo: Front Panel (27/28), Vacuum (29/30), Sealer (31/32), SHCB (33/34), Transport (35) hoặc hết thời gian chờ đồng bộ (40).',
    causes: 'Mất nguồn một bo mạch con, treo firmware, lỗi cáp CAN/nguồn hoặc sự cố phần cứng trên phân hệ tương ứng.',
    steps: [
      'Chọn Maintenance > Reset (hoặc tắt công tắc nguồn AC 30 giây rồi bật lại).',
      'FSE: đăng nhập EVOTerm, chạy SUBSYS_HEALTH và SUBSYS_STATUS để xác định chính xác bo mạch đang lỗi.',
      'Kiểm tra LED cầu chì trên DC Power Distribution Board và trên bo mạch đích (JUMP 0/1/2/4/5); thực hiện lệnh khởi tạo riêng (INIT_VAC, INIT_SEALER, INIT_FRONT_PANEL, INIT_TRANS).',
      'Thu thập Firmware logs tại D:\\biomerieux\\data\\EvoListener\\log\\InstrumentFiles để phân tích nguyên nhân sâu nếu lỗi lặp lại.'
    ],
    manualPage: 192,
    manualRef: `${PRO_MANUAL_NAME} — Table 27 (PDF tr. 192) & Mục 5.1.2 (PDF tr. 153–154)`,
    tags: ['27', '28', '29', '30', '31', '32', '33', '34', '35', '40', 'init fail', 'UC 1', 'UC 16']
  },
  {
    id: 'v2pro-dc-41-49-56',
    code: '41 – 44 / 46 – 49 / 56',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Door Solenoid Locks',
    viTitle: 'Lỗi khóa / mở khóa cửa Load Door hoặc User Access Panel (UC 13 — Door Lock Failure)',
    enTitle: 'DC_LOAD_DOOR_LOCK/UNLOCK_FAIL (41, 43–44, 46–49) & DC_ACCESS_DOOR_LOCK_FAIL (42, 56)',
    symptoms: 'Máy báo Door Lock Fault (UC 13): không thể khóa hoặc mở khóa cửa Load Door hay nắp User Access Panel lúc khởi tạo hoặc trong quy trình Cassette.',
    causes: 'Cửa đóng chưa hết hành trình, kẹt chốt khóa điện từ (Solenoid), đứt dây tín hiệu hoặc lỗi Front Controller Board.',
    steps: [
      'Kiểm tra cửa Load Door và nắp User Access Panel xem có vật cản làm cửa đóng không sát hay không, đóng lại dứt khoát rồi chọn Maintenance > Reset.',
      'FSE: vào EVOTerm (JUMP 5) chạy DUMP_DOOR_SENSORS, sau đó thử lệnh LOCK_DOOR 0/1 và UNLOCK_DOOR 0/1 để test chốt khóa.',
      'Nếu Solenoid không nhảy hoặc cảm biến không đổi trạng thái, kiểm tra thay User Access Panel Solenoid (Mục 4.43, PDF tr. 148) hoặc Load Door Solenoid (Mục 4.44, PDF tr. 150).'
    ],
    manualPage: 193,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 13, PDF tr. 185) & Table 27 (PDF tr. 193)`,
    tags: ['41', '42', '43', '44', '46', '47', '48', '49', '56', 'UC 13', 'door lock', 'solenoid']
  },
  {
    id: 'v2pro-dc-50-54-58-61',
    code: '50 – 54 / 58 – 61',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'Workflow / Firmware / Cardmap',
    viTitle: 'Lỗi giao tiếp SHCB khi nạp thẻ (50–54, 60–61), sai Cardmap (53, 59) hoặc lỗi Firmware Update (58)',
    enTitle: 'SHCB Mode/Load Failure (50–54, 60–61), Cardmap Mismatch (53, 59), FW Update Fail (58 — UC 22)',
    symptoms: 'SHCB không vào/thoát chế độ Loading/Maintenance/Shutdown (50–52, 54, 60–61); thiếu hoặc sai lệch Cardmap định nghĩa thẻ (53 — UC 1, 59 — UC 28); cập nhật Firmware thất bại (58 — UC 22).',
    causes: 'Chưa đồng bộ định nghĩa thẻ AST mới (Card Definition) từ phần mềm VITEK 2 Systems xuống máy, lỗi truyền tin nội bộ giữa Sample Prep và SHCB, hoặc ngắt quãng khi nạp Firmware.',
    steps: [
      'Với Code 53 / 59 (Cardmap Mismatch): kiểm tra lại định nghĩa thẻ AST trên phần mềm (FlexPREP Entry > Maintain AST Card Definition) và đồng bộ lại xuống máy; kiểm tra bằng DUMP_CARD_MAPS trên EVOTerm.',
      'Với Code 58 (UC 22 — Firmware Update Failed): thực hiện Maintenance > Shut Down, tắt bật nguồn hoàn toàn rồi chạy lại quy trình Firmware Update (Phụ lục J.2, PDF tr. 364).',
      'Với Code 50–52, 54, 60–61: thực hiện Maintenance > Reset và kiểm tra trạng thái SHCB (JUMP 1 -> SUBSYS_STATUS).'
    ],
    manualPage: 193,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 22, UC 28, PDF tr. 187–188) & Table 27 (PDF tr. 193)`,
    tags: ['50', '51', '52', '53', '54', '58', '59', '60', '61', 'UC 22', 'UC 28', 'cardmap', 'firmware']
  },

  // ============ NHÓM 2: SMART HEAD CONTROL BOARD — SHCB (JUMP 1 — DETAIL CODES 1000 – 1062) ============
  {
    id: 'v2pro-dc-1000-1001',
    code: '1000 / 1001',
    errorGroup: 'software',
    severity: 'critical',
    subsystem: 'SHCB / EEPROM & Carousel Map',
    viTitle: 'Lỗi đọc EEPROM Alignment trên SHCB (1000) hoặc hỏng bản sao Carousel Map (1001 — UC 12)',
    enTitle: 'DC_SHCB_NV_ALIGNMENT_DEFAULTED (1000) / DC_Carousel_MAP_BACKUP_FAILURE (1001)',
    symptoms: 'Máy báo Internal Data Error (UC 12): SHCB không đọc được thông số Alignment đã lưu trong EEPROM nên dùng mặc định (1000), hoặc cả 2 bản chính/phụ của Carousel Map đều hỏng (1001).',
    causes: 'Lỗi bộ nhớ EEPROM trên Smart Head Control Board (SHCB) hoặc mất điện đột ngột khi đang cập nhật sơ đồ thẻ Carousel.',
    steps: [
      'Chọn Maintenance > Reset.',
      'FSE: vào EVOTerm (JUMP 1) chạy DUMP_CM_ALL để kiểm tra trạng thái các khe Carousel; nếu không có thẻ đang ủ, có thể xóa và tạo lại bản đồ bằng lệnh CLEAR_CM.',
      'Với Code 1000: thực hiện lại Carousel/Ejector/Cam Alignments trên JUMP 1 (Mục A.11 & A.12, PDF tr. 246–258); nếu tái diễn liên tục, thay bo SHCB.'
    ],
    manualPage: 194,
    manualRef: `${PRO_MANUAL_NAME} — Table 5-17 (SHCB Detail Codes, PDF tr. 194)`,
    tags: ['1000', '1001', 'UC 12', 'SHCB', 'EEPROM', 'Carousel Map', 'CLEAR_CM']
  },
  {
    id: 'v2pro-dc-1002-1004',
    code: '1002 / 1004',
    errorGroup: 'operator',
    severity: 'warning',
    subsystem: 'Carousel Cover & Sections',
    viTitle: 'Thiếu nắp Carousel (1002 — UC 4) hoặc thiếu khay Carousel Quad (1004 — UC 5)',
    enTitle: 'DC_CARO_COVER_MISSING_DURING_INIT (1002) / DC_CARO_QUAD_MISSING_DURING_INIT (1004)',
    symptoms: 'Code 1002 (UC 4 — Error): không phát hiện nắp đậy Carousel khi khởi tạo. Code 1004 (UC 5 — Warning): thiếu một phân đoạn (quad) của mâm xoay Carousel.',
    causes: 'Chưa lắp hoặc lắp chưa khít nắp Carousel / 4 khay Carousel sau khi vệ sinh; bẩn cảm biến nhận diện nắp hoặc mâm xoay.',
    steps: [
      'Với Code 1002 (UC 4): chọn Maintenance > Open User Access Panel, lắp đặt/ấn chặt lại nắp Carousel rồi đóng User Access Panel.',
      'Với Code 1004 (UC 5): chọn Maintenance > Remove Carousel rồi Maintenance > Replace Carousel để tháo ra và lắp lại ngay ngắn cả 4 khay (quads 0–3).',
      'FSE: kiểm tra cảm biến bằng lệnh JUMP 2 -> GET_CAROUSEL_SENSOR 0 và IS_CARO_QUAD_PRESENT 0..3.'
    ],
    manualPage: 184,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 4 & UC 5, PDF tr. 184) & Table 5-17 (PDF tr. 194)`,
    tags: ['1002', '1004', 'UC 4', 'UC 5', 'carousel cover', 'carousel quad', 'IS_CARO_QUAD_PRESENT']
  },
  {
    id: 'v2pro-dc-1005-1006-1062',
    code: '1005 / 1006 / 1062',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Carousel / Cam (JUMP 1-2)',
    viTitle: 'Kẹt mâm xoay Carousel (UC 6 — Carousel Jam)',
    enTitle: 'DC_CARO_INIT_FAILED (1005), DC_CARO_MOVE_FAILED (1006), DC_CAM_FAILURE_PRIOR_TO_Carousel_MOVE (1062)',
    symptoms: 'Máy báo Carousel Jam (UC 6): không khởi tạo được mâm Carousel (1005), mâm xoay bị kẹt khi di chuyển (1006), hoặc trục Cam lỗi trước khi xoay Carousel (1062).',
    causes: 'Thẻ xét nghiệm thò một phần ra khỏi khe Carousel gây cấn, vật cản trong buồng ủ, lỗi động cơ Carousel/Cam hoặc lệch cảm biến Top/Bottom Carousel.',
    steps: [
      'Chọn Maintenance > Open User Access Panel, mở nắp Carousel (nếu cần) kiểm tra mâm xoay và đầu đọc Reader Head.',
      'Nếu thấy thẻ xét nghiệm nhô ra một phần khỏi khe Carousel, đẩy nhẹ thẻ vào hết vị trí hoặc lấy thẻ bị kẹt/gãy ra.',
      'Đóng nắp Carousel và User Access Panel rồi khởi động lại.',
      'FSE: vào EVOTerm chạy TEST_CAROUSEL, FUNC_CHECK_CAROUSEL_SENSORS (JUMP 2) và CYCLE_CAM (JUMP 1); kiểm tra lại Carousel Alignments (Mục A.11, PDF tr. 246).'
    ],
    manualPage: 184,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 6, PDF tr. 184) & Table 5-17 (PDF tr. 194, 197)`,
    tags: ['1005', '1006', '1062', 'UC 6', 'carousel jam', 'TEST_CAROUSEL', 'CYCLE_CAM']
  },
  {
    id: 'v2pro-dc-1010-shcb-fuse',
    code: '1010 (SHCB Fuse)',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'SHCB / Reader & Cam',
    viTitle: 'Lỗi khởi tạo trục Cam (1010 — UC 3) & Chẩn đoán cháy cầu chì SHCB (Undervoltage Motor 1/2/3)',
    enTitle: 'DC_CAM_INIT_FAILED (1010) — SHCB Blown Fuse / Undervoltage Motor 1, 2, 3',
    symptoms: 'Máy báo Reader Jam (UC 3) với Detail Code 1010 (Cam initialization failed) và trong FLASH_LOG ghi nhận đồng thời các dòng "Undervoltage – Motor 1", "Undervoltage – Motor 2", "Undervoltage – Motor 3".',
    causes: 'Cháy cầu chì dán bề mặt (Surface Mount Fuse) trên bo Smart Head Control Board (SHCB) cấp nguồn cho cụm động cơ đầu đọc/Cam/Ejector.',
    steps: [
      'Kiểm tra FLASH_LOG trong EVOTerm: nếu thấy đủ 3 dòng Undervoltage Motor 1/2/3 đi kèm Error 1010 → xác nhận cháy cầu chì SHCB (Mục 5.1.2.1, PDF tr. 154–156).',
      'Tắt nguồn AC, dùng nhíp mũi nhỏ cẩn thận tháo và thay cầu chì dán bề mặt trên bo SHCB (tránh làm hỏng đế giữ cầu chì).',
      'BẮT BUỘC sau khi thay cầu chì SHCB: thực hiện đủ 2 bài kiểm tra "Transmittance Minimum Threshold Reading Test" và "Smart Head Controller Board (SHCB) Test" (Mục 4.32, PDF tr. 128–131) trước khi bàn giao lại máy cho khách hàng.'
    ],
    manualPage: 154,
    manualRef: `${PRO_MANUAL_NAME} — Mục 5.1.2.1 SHCB Undervoltage Motor (PDF tr. 154–156)`,
    tags: ['1010', 'SHCB', 'blown fuse', 'undervoltage motor', 'UC 3', 'cam init']
  },
  {
    id: 'v2pro-dc-1009-1011-1043',
    code: '1009 / 1011 / 1016 – 1043',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Reader Head / Optics (JUMP 1)',
    viTitle: 'Kẹt đầu đọc Reader Head / Không nhận mép thẻ hoặc vạch quang học (UC 3 — Reader Jam)',
    enTitle: 'Ejector/Reader Init Fail (1009, 1011) & Reader Jam Edge / Air / Plastic / Row / Cam (1016–1043)',
    symptoms: 'Máy báo Reader Jam (UC 3): lỗi khởi tạo Ejector/Reader (1009, 1011), không thấy mép đầu/cuối thẻ (1016, 1026–1027, 1038), không thấy dấu vị trí quang học Air/Plastic (1018–1020, 1029–1034), lỗi di chuyển hàng đọc (1036), phát hiện thừa hàng (1040), kẹt Cam/trả thẻ (1024–1025, 1042–1043).',
    causes: 'Kính quang học Transmittance bị bẩn/mờ, thẻ kẹt hoặc nhô khỏi khe Carousel, bẩn/mòn dây đai Reader Head Drive Belt, lỏng Roller Plate hoặc lỗi trục Cam/Reader Motor.',
    steps: [
      'Chọn Maintenance > Clean Optics (hoặc Open User Access Panel) để kiểm tra Carousel và đầu đọc Reader Head; đẩy lại thẻ nhô ra (nếu có).',
      'Mở cụm Transmittance Optics và lau sạch CẢ HAI MẶT kính quang học bằng cồn theo đúng quy trình (Mục G.6.2, PDF tr. 309).',
      'Đóng User Access Panel và khởi tạo lại máy.',
      'FSE: vào EVOTerm (JUMP 1) chạy TEST_SENSOR_TX1 / TX3, CAL_TX1 / TX3, FUNC_CHECK_CAM_AND_READER_MOVE; kiểm tra dây đai Reader Head Drive Belt (Mục 4.34) và Roller Plate (Mục 4.35).'
    ],
    manualPage: 184,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 3, PDF tr. 184) & Table 5-17 (PDF tr. 194–196)`,
    tags: ['1009', '1011', '1016', '1018', '1024', '1026', '1029', '1033', '1036', '1038', '1040', '1042', '1043', 'UC 3', 'reader jam']
  },
  {
    id: 'v2pro-dc-1012-1044-1045-1058',
    code: '1012 / 1044 / 1045 / 1058',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'SHCB / Analog-ADC & Incubus',
    viTitle: 'Lỗi tự kiểm tra bộ chuyển đổi Analog/ADC đầu đọc (1012, 1044, 1045) hoặc lệch giao thức Incubus (1058 — UC 2)',
    enTitle: 'DC_TXOPTICS_ANALOG_TEST/CONVERSION_FAILURE (1012, 1044–1045) & DC_INCUBUS_INVALID_PROTOCOL (1058)',
    symptoms: 'Máy báo Carousel/Reader Fault (UC 2): bộ chuyển đổi tương tự DAC/ADC đầu đọc quang học hỏng khi khởi tạo (1012) hoặc trước/trong khi đọc thẻ (1044, 1045); hoặc sai lệch phiên bản giao thức Incubus giữa bo SHCB và ICBM (1058).',
    causes: 'Lỗi phần cứng mạch ADC/DAC trên cụm Unified Transmittance Optics hoặc SHCB; sau khi thay bo SHCB hoặc ICBM nhưng chưa cập nhật đồng bộ Firmware.',
    steps: [
      'Chọn Maintenance > Reset để khởi tạo lại hệ thống.',
      'FSE: vào EVOTerm (JUMP 1) chạy TEST_ANALOG_TX để kiểm tra phần cứng DAC/ADC (kết quả PASS hoặc FAIL) và RUN_HCB_TEST (Mục 4.32.2, PDF tr. 131).',
      'Với Code 1058: kiểm tra phiên bản firmware của cả JUMP 1 (SHCB) và JUMP 2 (ICBM) bằng lệnh VER, sau đó chạy cập nhật Firmware đồng bộ (Phụ lục J.2).',
      'Nếu TEST_ANALOG_TX báo FAIL lặp lại, thay cụm Transmittance Optics (Mục 4.31) hoặc bo SHCB (Mục 4.7).'
    ],
    manualPage: 196,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 2, PDF tr. 183) & Table 5-17 (PDF tr. 194–197)`,
    tags: ['1012', '1044', '1045', '1058', 'UC 2', 'ADC', 'TEST_ANALOG_TX', 'Incubus']
  },
  {
    id: 'v2pro-dc-1014-1015-1017-1059',
    code: '1014 / 1015 / 1017 – 1059',
    errorGroup: 'operator',
    severity: 'warning',
    subsystem: 'Card Processing / Carousel',
    viTitle: 'Hủy thẻ đang chạy (UC 10) hoặc Quá thời gian nạp thẻ sau khi hút chân không (1015 — UC 24)',
    enTitle: 'Card(s) Terminated (1014, 1017, 1021, 1028, 1032, 1035, 1037, 1039, 1041, 1059) & Fill-to-Load Timeout (1015)',
    symptoms: 'Code 1015 (UC 24): thẻ bị hủy do vượt quá thời gian cho phép từ lúc hút chân không (Fill) đến lúc nạp vào buồng Load. Các mã 1014, 1017, 1021, 1028, 1032, 1035, 1037, 1039, 1041, 1059 (UC 10): một số khe thẻ trong Carousel bị hủy do không nhận diện được thẻ/vạch quang học.',
    causes: 'Người vận hành để Cassette chờ quá lâu sau khi hút chân không (Fill-to-load timeout), kính quang học bẩn nhẹ hoặc thẻ bị lỗi/lệch khi đọc.',
    steps: [
      'Với Code 1015 (UC 24): luôn chuyển Cassette sang cửa Load Door ngay khi đèn xanh dương của Filler Station nhấp nháy báo hút xong; chuẩn bị lại thẻ mới cho các mẫu bị hủy.',
      'Khi máy không còn thẻ đang chạy (idle), thực hiện quy trình Carousel Cleaning để tháo bỏ các thẻ đã bị hủy và giải phóng khe trống.',
      'Nếu UC 10 xảy ra thường xuyên trên nhiều thẻ, tiến hành vệ sinh kính Transmittance Optics (Maintenance > Clean Optics).'
    ],
    manualPage: 185,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 10 & UC 24, PDF tr. 185, 187)`,
    tags: ['1014', '1015', '1017', '1021', '1028', '1032', '1035', '1037', '1039', '1041', '1059', 'UC 10', 'UC 24', 'fill to load timeout']
  },
  {
    id: 'v2pro-dc-1022-1023',
    code: '1022 / 1023',
    errorGroup: 'operator',
    severity: 'warning',
    subsystem: 'Waste Collection Station',
    viTitle: 'Hộp chứa thẻ thải đầy / chưa lắp (1022) hoặc kẹt máng thải thẻ (1023 — UC 11)',
    enTitle: 'DC_READER_EJECT_WASTE_BIN_NOT_PRESENT (1022) / DC_READER_EJECT_WASTE_CHUTE_CLOGGED (1023)',
    symptoms: 'Máy cảnh báo Waste Collection Bin Full or Missing (UC 11): không phát hiện hộp chứa rác thải (1022) hoặc máng xả thẻ bị tắc (1023).',
    causes: 'Ngăn chứa thẻ thải đã đầy tràn lên máng xả, lắp hộp rác chưa sát khớp hoặc thẻ thải bị vướng ngang máng.',
    steps: [
      'Kéo ngăn Waste Drawer ra, đổ bỏ toàn bộ thẻ đã qua sử dụng vào thùng rác nguy hại sinh học (biohazard) và vệ sinh sạch hộp rác (Mục G.11.1, PDF tr. 325).',
      'Kiểm tra bên trong máng xả (waste chute) gỡ bỏ thẻ bị kẹt ngang nếu có.',
      'Đẩy hộp Waste Drawer vào hết khớp; FSE có thể kiểm tra cảm biến rác bằng EVOTerm (JUMP 1 -> DUMP_WASTE).'
    ],
    manualPage: 185,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 11, PDF tr. 185) & Table 5-17 (PDF tr. 195)`,
    tags: ['1022', '1023', 'UC 11', 'waste bin', 'waste chute', 'DUMP_WASTE']
  },
  {
    id: 'v2pro-dc-1046-1056',
    code: '1046 – 1056',
    errorGroup: 'instrument',
    severity: 'warning',
    subsystem: 'Transmittance Optics (TX1 / TX3)',
    viTitle: 'Lỗi quang học TX1/TX3: Trượt hiệu chuẩn, bẩn gần giới hạn hoặc lỗi cảm biến vị trí (UC 8 / UC 9 / UC 30)',
    enTitle: 'TX1/TX3 Fail Cal (1046–1047), Pos Sensor (1048–1050), Near Cal Limits (1051–1052), Not Detected (1053–1054), Ref Out of Range (1055–1056)',
    symptoms: 'UC 9 (1051–1052): quang học TX1/TX3 sắp chạm ngưỡng giới hạn hiệu chuẩn. UC 30 (1046–1050, 1055–1056): trượt hiệu chuẩn/cảm biến vị trí/giá trị tham chiếu ngoài dải. UC 8 (1053–1054): không nhận diện được module TX1/TX3 lúc khởi tạo.',
    causes: 'Bụi bẩn, vệt dung dịch bám trên kính quang học TX1/TX3, lỏng cáp quang học hoặc lão hóa LED/module Unified Transmittance Optics.',
    steps: [
      'Chọn Maintenance > Clean Optics và vệ sinh kỹ cả 2 mặt kính của đầu đọc Transmittance Optics bằng cồn sạch (tuyệt đối không dùng thuốc tẩy cho kính quang học!).',
      'FSE: vào EVOTerm (JUMP 1) chạy CAL_TX1, CAL_TX3, TEST_SENSOR_TX1, TEST_SENSOR_TX3 và RUN_WHITE_CARD_TEST (Mục 4.32.1, PDF tr. 129).',
      'Nếu Code 1053/1054 hoặc trượt CAL_TX sau khi vệ sinh kỹ: kiểm tra cáp nối về SHCB và thay cụm Unified Transmittance Optics (Mục 4.31, PDF tr. 126).'
    ],
    manualPage: 185,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 8, 9, 30, PDF tr. 185, 188) & Table 5-17 (PDF tr. 196–197)`,
    tags: ['1046', '1047', '1048', '1049', '1050', '1051', '1052', '1053', '1054', '1055', '1056', 'UC 8', 'UC 9', 'UC 30', 'TX1', 'TX3', 'optics', 'CAL_TX1']
  },
  {
    id: 'v2pro-dc-1060-1061',
    code: '1060 / 1061',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Carousel Positioning (JUMP 1)',
    viTitle: 'Mất vị trí hoặc mất gốc Home Carousel khi đang xoay — Hủy toàn bộ thẻ (UC 23)',
    enTitle: 'DC_CARO_HOME_FAILURE_DURING_MOVE (1060) / DC_CARO_POSITION_LOST_DURING_MOVE (1061)',
    symptoms: 'Máy báo All Card(s) Terminated (UC 23): mâm xoay Carousel bị mất vị trí hoặc kiểm tra Home thất bại trong quá trình chạy, dẫn đến hủy toàn bộ thẻ đang ủ trong Carousel.',
    causes: 'Mâm xoay bị trượt bước do kẹt cơ khí nhẹ, hỏng cảm biến quang học Top/Bottom Carousel, lỏng khớp nối trục động cơ Incubator Motor hoặc lỗi ICBM.',
    steps: [
      'Kiểm tra và lấy toàn bộ các thẻ đã bị hủy trong Carousel ra; chạy lại các mẫu bệnh phẩm bị ảnh hưởng.',
      'FSE: vào EVOTerm (JUMP 2) chạy FUNC_CHECK_CAROUSEL_SENSORS và TEST_CAROUSEL; kiểm tra lịch sử mất bước động cơ trong log.',
      'Chạy lại bài kiểm tra CTEST, CTESTE và căn chỉnh Carousel TCW/TCCW/BCW/BCCW (Mục A.11, PDF tr. 246–257); kiểm tra chổi chống tĩnh điện Anti-static Brush (Mục 4.29.4) và động cơ Incubator Motor.'
    ],
    manualPage: 187,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 23, PDF tr. 187) & Table 5-17 (PDF tr. 197)`,
    tags: ['1060', '1061', 'UC 23', 'all cards terminated', 'carousel position lost', 'CTEST']
  },

  // ============ NHÓM 3: INCUBATOR CONTROL BOARD — ICBM (JUMP 2 — DETAIL CODES 2000 – 2021) ============
  {
    id: 'v2pro-dc-2000-2004',
    code: '2000 – 2004',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Incubator Fans & Heater (JUMP 2)',
    viTitle: 'Lỗi khởi tạo bộ gia nhiệt (2000) hoặc tốc độ quạt buồng ủ bất thường (2001–2004 — UC 19)',
    enTitle: 'Incubator Heater Not Init (2000) & Heater/Carousel Fan Tach High/Low (2001–2004)',
    symptoms: 'Máy báo Incubator Fault (UC 19): bộ gia nhiệt chưa khởi tạo (2000), hoặc vòng quay (tach) của quạt gia nhiệt trên (Heater Fan Top: 2001/2002) hay quạt đáy Carousel (Incubator Fan Bottom: 2003/2004) quá cao/quá thấp.',
    causes: 'Quạt buồng ủ bám bụi nặng, kẹt cánh, khô bạc đạn hoặc đứt dây tín hiệu tach nối về bo Incubator Control Board (ICBM).',
    steps: [
      'Đảm bảo nhiệt độ phòng nằm trong khoảng 15°C – 30°C và chọn Maintenance > Reset.',
      'FSE: vào EVOTerm (JUMP 2) chạy FUNC_CHECK_INCUBATOR_FANS và DUMP_INCUBATOR để đo tốc độ thực của cả 2 quạt.',
      'Kiểm tra vệ sinh hoặc thay Heater Incubator Fan (Top — Mục 4.29.1, PDF tr. 122) hoặc Incubator Fan (Bottom — Mục 4.29.2, PDF tr. 123).'
    ],
    manualPage: 197,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 19, PDF tr. 186) & Table 28 (PDF tr. 197)`,
    tags: ['2000', '2001', '2002', '2003', '2004', 'UC 19', 'incubator fan', 'tach', 'FUNC_CHECK_INCUBATOR_FANS']
  },
  {
    id: 'v2pro-dc-2005-2013',
    code: '2005 – 2013',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Incubator Thermal (JUMP 2)',
    viTitle: 'Nhiệt độ buồng ủ quá cao/thấp, không đạt nhiệt trong 30 phút (2013) hoặc lỗi Thermistor (2010–2011)',
    enTitle: 'Heater/Carousel Therm High/Low/Too Hot (2005–2009), Therm Short/Open (2010–2011), ADC (2012), Warmup Timeout 30m (2013)',
    symptoms: 'Máy báo Incubator Fault (UC 19) hoặc Hardware Failure (UC 16): nhiệt độ đọc từ thermistor gia nhiệt/Carousel ngoài ngưỡng (2005–2009), ngắn/hở mạch thermistor (2010–2011), lỗi mạch ADC (2012), hoặc buồng ủ không đạt nhiệt độ vận hành sau 30 phút làm ấm (2013).',
    causes: 'Nhiệt độ môi trường ngoài dải 15°C–30°C, nắp buồng ủ/cửa hở, hỏng thanh gia nhiệt Incubator Heater Assembly, đứt/chập cảm biến thermistor hoặc lỗi bo ICBM.',
    steps: [
      'Kiểm tra nhiệt độ phòng (15°C – 30°C), đảm bảo nắp Carousel và User Access Panel đóng kín, chọn Maintenance > Reset.',
      'FSE: vào EVOTerm (JUMP 2) chạy FUNC_CHECK_INCUBATOR_THERMISTORS và DUMP_INCUBATOR để đọc nhiệt độ cả 2 cảm biến và công suất cấp nhiệt.',
      'Kiểm tra cầu chì gia nhiệt (xem Code 2018) và đo điện trở thanh gia nhiệt Incubator Heater Assembly (Mục 4.29.3, PDF tr. 123); nếu Code 2012/2015–2017 (lỗi ADC), kiểm tra thay Incubator Control Board (Mục 4.11).'
    ],
    manualPage: 197,
    manualRef: `${PRO_MANUAL_NAME} — Table 28 (Incubator Control Board, PDF tr. 197–198)`,
    tags: ['2005', '2006', '2007', '2008', '2009', '2010', '2011', '2012', '2013', 'UC 19', 'incubator', '30 min', 'warmup']
  },
  {
    id: 'v2pro-dc-2018-2020',
    code: '2018 / 2019 / 2020',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Incubator Fuses (JUMP 2)',
    viTitle: 'Cháy cầu chì gia nhiệt (2018) hoặc cháy cầu chì động cơ Ejector/Carousel (2019–2020 — UC 16)',
    enTitle: 'DC_INC_HEATER_FUSE_BLOWN (2018), DC_INC_MOTOR_FUSE_BLOWN_1 (2019), DC_INC_MOTOR_FUSE_BLOWN_2 (2020)',
    symptoms: 'Máy báo Hardware Failure (UC 16): phát hiện cháy cầu chì thanh gia nhiệt buồng ủ (2018), cháy cầu chì động cơ trước khi đẩy thẻ Ejector (2019) hoặc trước khi xoay Carousel (2020).',
    causes: 'Quá dòng do chập thanh gia nhiệt, kẹt cứng cơ khí động cơ Ejector/Carousel hoặc sự cố nguồn trên bo ICBM / DC Power Distribution Board.',
    steps: [
      'Tắt ngay công tắc nguồn AC và kiểm tra cơ khí buồng ủ / Ejector / Carousel xem có bị kẹt cứng trước khi thay cầu chì.',
      'Mở vỏ máy kiểm tra đèn LED báo cầu chì trên DC Power Distribution Board và trên Incubator Control Board (Mục 5.1.2, PDF tr. 154 & Mục 6.8, PDF tr. 211).',
      'Thay đúng thông số cầu chì; bật lại máy và chạy TEST_EJECTOR_MOTOR / TEST_CAROUSEL / FUNC_CHECK_INCUBATOR_THERMISTORS trên EVOTerm (JUMP 2) để kiểm tra không còn chập quá dòng.'
    ],
    manualPage: 198,
    manualRef: `${PRO_MANUAL_NAME} — Table 28 (PDF tr. 198) & Mục 5.1.2 (PDF tr. 154)`,
    tags: ['2018', '2019', '2020', 'UC 16', 'fuse blown', 'heater fuse', 'motor fuse']
  },

  // ============ NHÓM 4: VACUUM / SEALER BOARD — VSCB (JUMP 4 — DETAIL CODES 4000 – 4025) ============
  {
    id: 'v2pro-dc-4000-4010',
    code: '4000 / 4002 – 4010',
    errorGroup: 'instrument',
    severity: 'warning',
    subsystem: 'Vacuum / Filler Station (JUMP 4)',
    viTitle: 'Lỗi chu trình hút chân không: Không hút được, rò khí, xả chậm hoặc sai dốc áp suất (UC 25 — Vacuum Fault)',
    enTitle: 'DC_FILLER_NO_VAC (4000), I2C Error (4002), Low/Still Vac (4003–4004), Ambient/Slope/Hold Out of Spec (4006–4010)',
    symptoms: 'Máy cảnh báo Vacuum Fault (UC 25): không tạo được chân không do hở cửa/gioăng/tuột ống (4000), lỗi đọc cảm biến áp suất I2C (4002), hút quá lâu (4003), xả khí quá lâu (4004), áp suất môi trường/độ dốc hút-xả/áp suất giữ ngoài dải (4006–4010).',
    causes: 'Gioăng cửa buồng hút chân không bẩn/nứt, cửa Filler chưa đóng khít, tuột/gập ống dẫn khí, kẹt van 3 ngả (3-Way Filler Valve), hoặc hỏng bơm chân không/dây bơm.',
    steps: [
      'Vệ sinh sạch buồng Vacuum Chamber và toàn bộ gioăng cao su quanh cửa Filler; kiểm tra kỹ xem gioăng có bị rách, chai cứng hay dính cặn muối không.',
      'Chạy tự kiểm tra chân không trên màn hình: Maintenance > Diagnostics > Vacuum Test.',
      'FSE: vào EVOTerm (JUMP 4) chạy DUMP_VAC, TEST_VACUUM và LEAK_CHECK 0..4 để khoanh vùng rò khí (Chamber vs 3-Way Valve vs Proportional Valve).',
      'Kiểm tra tình trạng lớp cách điện dây nguồn bơm chân không theo CSN 2026-1456-0 (thay cụm bơm P/N 6208834 nếu hỏng cách điện!) và kiểm tra van 3-Way Filler Valve (Mục 4.38).'
    ],
    manualPage: 187,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 25, PDF tr. 187) & Table 29 (PDF tr. 198)`,
    tags: ['4000', '4002', '4003', '4004', '4006', '4007', '4008', '4009', '4010', 'UC 25', 'vacuum', 'LEAK_CHECK', 'DUMP_VAC']
  },
  {
    id: 'v2pro-dc-4005-4025',
    code: '4005 / 4025',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Vacuum Hardware / Pressure Sensor (JUMP 4)',
    viTitle: 'Lỗi phần cứng cảm biến áp suất chân không (4005) hoặc cần học lại hệ thống chân không (4025 — UC 29)',
    enTitle: 'DC_FILLER_PRESSURE_SENSOR_HW_FAILURE (4005) / DC_FILLER_SYSTEM_TEACH_FAILURE (4025)',
    symptoms: 'Máy báo Vacuum Hardware Error (UC 29): cảm biến áp suất không trả tín hiệu đo (4005) hoặc bộ hút chân không cần thực hiện khởi tạo học thông số (4025).',
    causes: 'Hỏng cảm biến áp suất trên Vacuum/Sealer Board (VSCB), lỏng cáp nối hoặc sau khi thay cụm chân không/bo VSCB chưa chạy hiệu chuẩn áp suất (CAL_VAC).',
    steps: [
      'Thực hiện Maintenance > Reset để kiểm tra lại.',
      'FSE: vào EVOTerm (JUMP 4) kiểm tra giá trị áp suất hiện tại bằng lệnh PR $CUR_MILLI_PSI và chạy INIT_VAC.',
      'Thực hiện hiệu chuẩn lại cảm biến áp suất bằng lệnh CAL_VAC (Mục 5.7.8, PDF tr. 177) rồi chạy CYCLE_VAC để kiểm tra báo "Vacuum Filler Cycle SUCCESSFUL".',
      'Nếu cảm biến vẫn không đọc được (4005), kiểm tra thay bo Vacuum/Sealer Board (Mục 4.9, PDF tr. 93).'
    ],
    manualPage: 188,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 29, PDF tr. 188) & Table 29 (PDF tr. 198–199)`,
    tags: ['4005', '4025', 'UC 29', 'pressure sensor', 'CAL_VAC', 'VSCB']
  },
  {
    id: 'v2pro-csn-1456-vac-wiring',
    code: 'CSN 2026-1456-0',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Vacuum Pump / AC Power & TRIAC',
    viTitle: 'Chập dây nguồn bơm chân không VITEK® COMPACT PRO — Cháy cầu chì 10A AC / Hỏng TRIAC Board',
    enTitle: 'CSN 2026-1456-0 — VITEK® COMPACT PRO Vacuum Pump Wiring Insulation Damage (P/N 6208834)',
    symptoms: 'Máy mất nguồn đột ngột, cháy cầu chì 10A trên AC Power Distribution Board, nhảy UPS/aptomat phòng xét nghiệm hoặc hỏng bo Vacuum Tri-AC Board và bơm chân không khi khởi động máy mới hoặc đang chạy.',
    causes: 'Lớp cách điện dây nguồn bơm chân không bị cọ mòn/rách do rung động trong quá trình vận chuyển hoặc khi bơm vận hành (các máy đã lắp chưa có thiết kế cố định định tuyến dây mới).',
    steps: [
      'BẮT BUỘC kiểm tra trực quan toàn bộ lớp cách điện dây nguồn bơm chân không trước khi cấp điện máy mới lắp và trong mọi kỳ bảo dưỡng PM.',
      'Nếu phát hiện bất kỳ vết mòn/rách cách điện nào: TUYỆT ĐỐI KHÔNG VẬN HÀNH MÁY.',
      'Thay mới toàn bộ cụm bơm chân không (P/N 6208834) theo Mục 4.37 (PDF tr. 138–141); nếu đã xảy ra chập mạch, kiểm tra thêm cầu chì 10A trên AC Power Distribution Board (Mục 4.5) và Vacuum Tri-AC Board (Mục 4.10).'
    ],
    manualPage: 138,
    manualRef: `CSN 2026-1456-0 & ${PRO_MANUAL_NAME} — Mục 4.37 Vacuum Pump (PDF tr. 138)`,
    tags: ['CSN 2026-1456-0', '6208834', 'vacuum pump', 'wiring', '10A fuse', 'TRIAC', 'compact pro']
  },
  {
    id: 'v2pro-dc-4011-4019',
    code: '4011 – 4015 / 4018 – 4019',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Card Sealer Hot Wire (JUMP 4)',
    viTitle: 'Lỗi dây nhiệt cắt ống Sealer: Đứt dây (4011), quá dòng/thấp dòng hoặc sai điện áp (UC 20 — Sealer Fault)',
    enTitle: 'DC_SEALER_NO_WIRE_DETECTED (4011), Under/Over Current (4012, 4018–4019), Out of Voltage (4013–4014), Not Init (4015)',
    symptoms: 'Máy báo Sealer Fault (UC 20): hở mạch/đứt dây nhiệt cắt ống (4011), dây nhiệt không đạt cường độ dòng chuẩn (4012), sai điện áp (4013–4014), quá dòng (4018) hoặc tụt dòng khi đang cắt (4019).',
    causes: 'Đứt hoặc cháy bám nhựa nặng trên dây nhiệt Sealer Hot Wire, lỏng tiếp điểm kẹp dây nhiệt, hoặc lỗi mạch cấp nguồn dây nhiệt trên bo Vacuum/Sealer Board (VSCB).',
    steps: [
      'Chọn Maintenance > Reset để kiểm tra lại.',
      'FSE: tắt nguồn AC (cẩn thận dây nhiệt còn nóng!), mở kiểm tra Sealer Hot Wire xem có bị đứt, chảy nhựa bám hay lỏng ốc giữ dây không.',
      'Thay Sealer Hot Wire theo Mục 4.42 (PDF tr. 147) nếu đứt/mòn.',
      'Vào EVOTerm (JUMP 4) chạy TEST_SEALER_HEAT và READ_SEALER_CURRENT để kiểm tra dòng cắt nằm đúng ngưỡng chuẩn; nếu vẫn lỗi ADC/DAC (4021–4023), kiểm tra thay bo VSCB.'
    ],
    manualPage: 199,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 20, PDF tr. 187) & Table 29 (PDF tr. 199)`,
    tags: ['4011', '4012', '4013', '4014', '4015', '4018', '4019', 'UC 20', 'sealer wire', 'TEST_SEALER_HEAT', 'READ_SEALER_CURRENT']
  },
  {
    id: 'v2pro-dc-4016-4020-55',
    code: '55 / 4016 / 4017 / 4020',
    errorGroup: 'instrument',
    severity: 'critical',
    subsystem: 'Sealer Motor & Alignment (JUMP 4)',
    viTitle: 'Kẹt cụm cắt ống Sealer / Động cơ Sealer không về Home (UC 21 — Sealer Jam)',
    enTitle: 'DC_SEALER_FAILURE_DURING_WORKFLOW (55), Sealer Home/Move Failed (4016, 4017, 4020)',
    symptoms: 'Máy báo Sealer Jam (UC 21): thao tác cắt ống bị lỗi giữa quy trình Cassette (55), lỗi kiểm tra cảm biến Home (4016, 4020) hoặc động cơ Sealer không đi hết hành trình đích (4017).',
    causes: 'Cassette đặt lệch làm ống dẫn mẫu cấn cụm cắt, nhựa thừa kẹt cơ cấu trượt Sealer, sai Sealer Offset Alignment hoặc lỗi động cơ Sealer Linear Actuator.',
    steps: [
      'Chọn Maintenance > Open User Access Panel, kiểm tra nếu có Cassette trên Transport thì đặt lại ngay ngắn hoặc lấy ra khỏi Load Door, đóng kín cả 2 cửa.',
      'FSE: vệ sinh nhựa thừa quanh cụm Sealer; vào EVOTerm (JUMP 4) chạy TEST_SEALER_MOTOR, EXTEND_SEALER và HOME_SEALER để kiểm tra hành trình.',
      'Kiểm tra giá trị lệch bằng GET_SEALER_OFFSET và chạy lại Sealer Alignment (Mục A.9, PDF tr. 242); thay Sealer Linear Actuator Motor (Mục 4.24) nếu kẹt cơ khí.'
    ],
    manualPage: 187,
    manualRef: `${PRO_MANUAL_NAME} — Table 23 (UC 21, PDF tr. 187) & Table 29 (PDF tr. 199)`,
    tags: ['55', '4016', '4017', '4020', 'UC 21', 'sealer jam', 'TEST_SEALER_MOTOR', 'GET_SEALER_OFFSET']
  },

  // ============ NHÓM 5: FRONT CONTROLLER BOARD — FPCB (JUMP 5 — DETAIL CODES 5000 – 5011) ============
  {
    id: 'v2pro-dc-5000-5005',
    code: '5000 – 5005',
    errorGroup: 'instrument',
    severity: 'warning',
    subsystem: 'Front Panel / Door Locks (JUMP 5)',
    viTitle: 'Lỗi bo mặt trước: Không khóa/mở được cửa Load Door hoặc User Access Panel (UC 13 / UC 27)',
    enTitle: 'DC_LOAD_DOOR/USER_PANEL_LOCK/UNLOCK_FAILURE (5000–5003) & LOCK_WHILE_OPEN (5004–5005)',
    symptoms: 'Code 5000–5003 (UC 13 — Error): bo Front Controller không khóa hoặc mở khóa được cửa Load Door / User Access Panel. Code 5004–5005 (UC 27 — Warning): lệnh khóa cửa bị từ chối vì cửa chưa đóng kín.',
    causes: 'Cửa còn mở hở khi máy gửi lệnh khóa (5004–5005), kẹt chốt cơ khí Solenoid, hỏng cảm biến đóng cửa hoặc lỗi Front Controller Board.',
    steps: [
      'Đóng sát cả cửa Load Door và nắp User Access Panel; chọn Maintenance > Reset.',
      'FSE: vào EVOTerm (JUMP 5) chạy DUMP_DOOR_SENSORS, LOCK_DOOR 0/1 và UNLOCK_DOOR 0/1 để xác định lỗi cảm biến cửa hay cuộn hút Solenoid.',
      'Kiểm tra cáp về Front Controller Board (Mục 4.12, PDF tr. 98) và thay cụm Solenoid tương ứng (Mục 4.43–4.44) nếu hỏng.'
    ],
    manualPage: 199,
    manualRef: `${PRO_MANUAL_NAME} — Table 30 (Front Controller Board, PDF tr. 199)`,
    tags: ['5000', '5001', '5002', '5003', '5004', '5005', 'UC 13', 'UC 27', 'front panel', 'JUMP 5']
  },
  {
    id: 'v2pro-dc-5006-5011',
    code: '5006 – 5011',
    errorGroup: 'instrument',
    severity: 'warning',
    subsystem: 'Status LED Indicators (JUMP 5)',
    viTitle: 'Lỗi đèn LED trạng thái hệ thống (SSI), đèn cửa Load Door hoặc đèn cửa Vacuum (UC 14 / UC 27)',
    enTitle: 'DC_SSI/LOAD_DOOR/VAC_DOOR_LED_BROKEN (5006–5008) & LED Hardware Init Fail (5009–5011 — UC 14)',
    symptoms: 'Máy báo Indicator Fault (UC 14 — Code 509–511 / 5009–5011) hoặc Software Warning (UC 27 — Code 506–508 / 5006–5008): mất đèn LED chỉ thị trạng thái SSI, đèn cửa Load Door hoặc đèn cửa Vacuum Door.',
    causes: 'Lỏng cáp nối từ Front Controller Board tới SSI Board / Load Door Illumination Board / Filler Door Illumination Board, hoặc hỏng mạch LED.',
    steps: [
      'Thực hiện Maintenance > Reset.',
      'FSE: vào EVOTerm (JUMP 5) chạy INIT_FRONT_PANEL và test từng cụm LED bằng lệnh SET_LED_COLOR <0|1|2> <1..5> 0 (0=SSI, 1=Load Door, 2=Vacuum Door).',
      'Kiểm tra cáp và thay thế bo LED hỏng tương ứng: SSI Board (Mục 4.13), Filler Door Illumination Board (Mục 4.14) hoặc Load Door Illumination Board (Mục 4.15).'
    ],
    manualPage: 183,
    manualRef: `${PRO_MANUAL_NAME} — Table 22 (PDF tr. 183), Table 23 (UC 14, PDF tr. 185) & Table 30 (PDF tr. 199)`,
    tags: ['506', '507', '508', '509', '510', '511', '5006', '5007', '5008', 'UC 14', 'LED', 'SET_LED_COLOR']
  },

  // ============ NHÓM 6: GENERAL PCBA / FIRMWARE EXCEPTIONS (60001 – 60015) ============
  {
    id: 'v2pro-dc-60001-60015',
    code: '60001 – 60015',
    errorGroup: 'software',
    severity: 'critical',
    subsystem: 'Firmware / PCBA Exception',
    viTitle: 'Lỗi ngoại lệ Firmware PCBA: Panic Reset, Hard Fault, Watchdog, Lỗi đọc/ghi tệp & Incubus (UC 1 / UC 16)',
    enTitle: 'General Detail Codes: NV Default (60001), Panic/Bus/Hard Fault/Heap (60002–60008), FS R/W (60009–60010, 60013), Watchdog (60011), Incubus Comm (60014–60015)',
    symptoms: 'Một trong 5 bo mạch vừa tự khởi động lại do ngoại lệ phần mềm/bộ nhớ/bus/watchdog (60002–60008, 60011), lỗi đọc/ghi tệp hệ thống (60009–60010, 60013), hết heap chính (60012 — UC 27), hoặc mất kết nối giao tiếp giữa SHCB và Incubator Board (60014–60015 — UC 16).',
    causes: 'Nhiễu nguồn, lỗi firmware, thẻ nhớ/bộ nhớ lỗi hoặc lỏng cáp Incubus nối giữa Smart Head Control Board (SHCB) và Incubator Control Board (ICBM).',
    steps: [
      'Chọn Maintenance > Reset trên màn hình cảm ứng.',
      'Với Code 60014 / 60015: tắt nguồn AC và kiểm tra kỹ cáp kết nối trực tiếp giữa bo SHCB và bo Incubator Control Board.',
      'FSE: thu thập ngay Firmware Logs tại D:\\biomerieux\\data\\EvoListener\\log\\InstrumentFiles và chạy Data Collector Tool (D:\\biomerieux\\programs\\VITEK\\support\\data_collection.bat — chạy quyền Administrator) để gửi GCS phân tích nếu lỗi lặp lại.',
      'Kiểm tra phiên bản Firmware bằng lệnh VER và cập nhật lên phiên bản mới nhất nếu có bản vá.'
    ],
    manualPage: 190,
    manualRef: `${PRO_MANUAL_NAME} — Table 26 (General Detail Codes, PDF tr. 190–191) & Mục 5.5 (PDF tr. 158–160)`,
    tags: ['60001', '60002', '60004', '60007', '60011', '60014', '60015', 'UC 1', 'panic', 'watchdog', 'data_collection']
  },

  // ============ NHÓM 7: PHẦN MỀM PC TÍCH HỢP, EVOTERM, IOLAN SDS1, RSBR & BITLOCKER ============
  {
    id: 'v2pro-proc-evoterm-logs',
    code: 'EVOTERM / LOGS',
    errorGroup: 'software',
    severity: 'info',
    subsystem: 'Internal PC / Diagnostics',
    viTitle: 'Quy trình đăng nhập bmx_admin, dùng EVOTerm (JUMP 0/1/2/4/5) & Thu thập Log chuẩn FSE',
    enTitle: 'EVOTerm Diagnostic Commands, Board Jump Table & Data Collector / SD Card Logs',
    symptoms: 'Cần truy cập chẩn đoán chuyên sâu Firmware 5 bo mạch, kiểm tra sức khỏe phân hệ hoặc trích xuất log gửi GCS.',
    causes: 'Thao tác FSE chuẩn khi xử lý lỗi phần cứng/phần mềm trên máy tính tích hợp (Internal PC) của VITEK® COMPACT PRO.',
    steps: [
      'Đăng xuất Windows (Start > gõ "logoff") và đăng nhập tài khoản bmx_admin bằng Complex Password of the Month lấy trên GCS Portal (tuyệt đối KHÔNG cấp cho khách hàng).',
      'Mở EVOTerm trên Desktop (hoặc D:\\biomerieux\\programs\\EvoTerm\\EvoTerm.exe), gõ LOGIN [Field Service Login], rồi dùng lệnh JUMP để chuyển bo: JUMP 0 (Sample Prep), JUMP 1 (SHCB), JUMP 2 (Incubator), JUMP 4 (Vacuum/Sealer), JUMP 5 (Front Controller).',
      'Chạy 3 lệnh chẩn đoán vàng: SUBSYS_HEALTH, SUBSYS_STATUS và COLD (soft reset). Gõ WORDS hoặc <lệnh> ? để tra cứu nhanh 500+ lệnh DML.',
      'Thu thập log: chạy quyền Administrator tệp D:\\biomerieux\\programs\\VITEK\\support\\data_collection.bat (lưu kết quả tại D:\\biomerieux\\data\\V2S\\support — có chứa PHI) VÀ copy riêng Firmware logs tại D:\\biomerieux\\data\\EvoListener\\log\\InstrumentFiles (Data Collector KHÔNG tự gom Firmware logs!).',
      'Khi GCS yêu cầu log thẻ SD (FW 1.01.00.01): đảm bảo không có thẻ đang chạy → EVOTerm gõ SET_USB_FLASH_DRIVE → nén zip log từ USB Drive → xóa zip trên SD → chuột phải Eject SD card để máy tự reboot.'
    ],
    manualPage: 157,
    manualRef: `${PRO_MANUAL_NAME} — Mục 5.3–5.7 (PDF tr. 157–168)`,
    tags: ['EVOTerm', 'bmx_admin', 'JUMP', 'SUBSYS_HEALTH', 'data_collection', 'SET_USB_FLASH_DRIVE', 'logs']
  },
  {
    id: 'v2pro-proc-iolan-sds1',
    code: 'IOLAN SDS1 / LIS',
    errorGroup: 'software',
    severity: 'warning',
    subsystem: 'LIS Connectivity / IOLAN SDS1',
    viTitle: 'Mất kết nối LIS / Không tìm thấy IP hộp chuyển đổi Perle IOLAN SDS1 (Reset 3–10s vs 25s)',
    enTitle: 'Appendix I — Troubleshooting Perle IOLAN SDS1 & TruePort Virtual COM / Easy Config Wizard',
    symptoms: 'VITEK® COMPACT PRO mất truyền kết quả sang LIS qua cổng RS232/IOLAN SDS1, không ping được hoặc quên địa chỉ IP của hộp IOLAN.',
    causes: 'Sai cấu hình IP mạng bệnh viện, mất dịch vụ Perle TruePort Virtual COM, sai cài đặt BCI LINK hoặc IOLAN bị treo/lệch cấu hình.',
    steps: [
      'Đăng nhập Windows bằng tài khoản bmx_admin (LabAdmin KHÔNG hỗ trợ cấu hình IOLAN), kiểm tra nguồn IOLAN (chờ ~90 giây khởi động), cáp mạng LAN và cáp RS232 nối LIS.',
      'Kiểm tra log BCI tại D:\\biomerieux\\programs\\BCILink\\BciRoot\\traces (thư mục traces chứ không phải logs!) và gửi bản tin test từ BCI LINK.',
      'Reset mặc định bioMérieux bằng nút cứng (CẢNH BÁO: KHÔNG giữ quá 10 giây nếu muốn giữ mặc định bioMérieux!): giữ nút Reset từ 3 đến 10 giây đến khi đèn Power/Ready chuyển từ xanh lá tĩnh sang nhấp nháy cam rồi thả ra.',
      'Nếu không biết IP / không truy cập được qua mạng: rút cáp mạng → nhấn giữ nút Reset ĐÚNG 25 giây → chờ 60 giây đến khi đèn Power=Xanh, Link=Cam, Activity=Nhấp nháy xanh → cắm lại cáp mạng → mở Perle Easy Config Wizard trên Start Menu để gán lại IP mới.'
    ],
    manualPage: 355,
    manualRef: `${PRO_MANUAL_NAME} — Phụ lục I.4 Troubleshooting IOLAN SDS1 (PDF tr. 355–361)`,
    tags: ['IOLAN', 'SDS1', 'LIS', 'TruePort', 'BCI', 'Easy Config Wizard', '25 seconds']
  },
  {
    id: 'v2pro-proc-rsbr-bitlocker',
    code: 'RSBR / BITLOCKER',
    errorGroup: 'software',
    severity: 'critical',
    subsystem: 'Backup, Restore & BitLocker',
    viTitle: 'Khôi phục ảnh hệ thống (RSBR / BRT V1.1) & Mở khóa / Bật lại BitLocker ổ F:',
    enTitle: 'Appendix B & C — Full System Image Restore (RSBR / BRT V1.1) & BitLocker Drive F:',
    symptoms: 'Máy tính tích hợp lỗi Windows / phần mềm cần nạp lại Full System Image (RSBR hoặc USB BRT V1.1), hoặc gặp lỗi mã hóa BitLocker sau khi khôi phục Disk 0.',
    causes: 'Hỏng hệ điều hành Windows tích hợp, cập nhật lỗi hoặc cần khôi phục ảnh gốc; khi chỉ khôi phục Disk 0, ổ dữ liệu F: sẽ cần mở khóa và cấu hình lại BitLocker.',
    steps: [
      'Luôn sao lưu hệ thống/log trước khi Reimage (vì reimage sẽ xóa sạch log gần nhất).',
      'Khôi phục qua RSBR: đăng nhập bmx_admin → vào G:\\RSBR → chuột phải [Silent]-RebootToRestore.cmd chọn Run as Administrator → cắm BitLocker Recovery USB Drive khi được yêu cầu.',
      'Khôi phục qua USB BRT V1.1: tắt nguồn máy → cắm USB BRT vào cổng USB phía sau dưới bên phải → bật nguồn và nhấn <F7> vào Boot Menu → nhập BIOS Security Password từ GCS Portal → chọn UEFI OS (BRT Tool).',
      'BẮT BUỘC sau khi chỉ re-image Disk 0: thực hiện Drive F: Unlock/Turn Off BitLocker (Mục C.2, PDF tr. 289) rồi chạy lại Enabling BitLocker (Mục C.1, PDF tr. 281); kiểm tra trạng thái mã hóa bằng D:\\biomerieux\\programs\\SysAdmin\\BitLocker\\status.bat (Volume G không mã hóa) và test lại kết nối LIS.'
    ],
    manualPage: 262,
    manualRef: `${PRO_MANUAL_NAME} — Phụ lục B & C (RSBR / BRT V1.1 & BitLocker, PDF tr. 262–293)`,
    tags: ['RSBR', 'BRT', 'BitLocker', 'F7', 'Drive F', 'status.bat', 'restore', 'reimage']
  }
];

export const VITEK_COMPACT_PRO_ERROR_CODES = RAW_V2PRO_CODES.map((c) => ({
  ...c,
  productId: 'vitek2',
  modelId: 'v2-compact-pro',
  title: `${c.viTitle} (${c.enTitle})`,
  manualId: PRO_MANUAL_ID,
  images: [],
  updatedAt: '2026-12-10T02:05:00Z'
}));
