# Kho Mã lỗi Troubleshooting — VITEK® 2 Compact, BACT/ALERT® 3D & BACT/ALERT® VIRTUO®
> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: 2026-12-18

## HỆ THỐNG: VITEK® 2 / COMPACT PRO (91 mã lỗi)

### [Code 1 / 26] Mất giao tiếp mạng CAN nội bộ (UC 16 — Hardware Failure)
- **Tên gốc EN:** DC_CAN_COMM_LOST (1) / DC_CAN_COMM_NOT_ESTABLISHED (26)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Sample Prep / CAN Bus | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Mục 5.9.3.2 (Table 27, PDF tr. 191)
- **Mô tả lỗi:** Máy báo lỗi Hardware Failure (UC 16) với Detail Code 1 (mất kết nối CAN khi đang chạy) hoặc 26 (không thiết lập được CAN khi khởi tạo).
- **Nguyên nhân:** Đứt/lỏng cáp CAN giữa các bo mạch (Sample Prep, SHCB, Incubator, Vacuum/Sealer, Front Panel), mất nguồn DC trên một bo mạch hoặc cháy cầu chì bo phân phối DC.
- **Cách xử lý từng bước:**
  1. Trên giao diện cảm ứng chọn Maintenance > Reset để khởi động lại máy.
  2. Đăng nhập EVOTerm (bmx_admin) và chạy lệnh LIST_NODES, SUBSYS_HEALTH để xác định nút CAN (board) nào không phản hồi.
  3. Tắt công tắc nguồn AC, kiểm tra đèn LED cầu chì trên DC Power Distribution Board và tất cả cáp nguồn/CAN nối vào 5 bo mạch.
  4. Thay cầu chì nếu cháy; nếu tất cả cáp và cầu chì tốt mà bo vẫn mất CAN, cân nhắc thay bo mạch lỗi tương ứng.
- **Từ khóa:** 1, 26, UC 16, CAN, LIST_NODES, JUMP 0, compact pro

### [Code 2 – 3 / 37 – 39] Kẹt cụm nạp thẻ tự động Autoloader (UC 17 — Autoloader Jam)
- **Tên gốc EN:** DC_AUTOLOADER_HOME_FAILURE (2), DC_AUTOLOADER_JAM (3), DC_HW_INIT_FAIL_AUTOLOADER (37–39)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Autoloader (JUMP 0) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 17, PDF tr. 186) & Table 27 (PDF tr. 191–192)
- **Mô tả lỗi:** Máy báo Autoloader Jam (UC 17): động cơ Autoloader không về được vị trí Home (Code 2), bị kẹt khi đẩy thẻ vào Carousel (Code 3), hoặc lỗi phần cứng khi khởi tạo (Code 37–39).
- **Nguyên nhân:** Thẻ bị cong/kẹt chưa vào hết rãnh Carousel, vật cản trên hành trình Autoloader, lệch Alignment hoặc lỗi cảm biến Home / động cơ Autoloader Linear Actuator.
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Open User Access Panel để mở nắp truy cập người dùng.
  2. Kiểm tra cụm Autoloader tìm vật cản; rút bỏ bất kỳ thẻ xét nghiệm nào chưa được đẩy hoàn toàn vào Carousel.
  3. Nếu đang có Cassette trên cụm Transport, mở cửa Load Door và lấy Cassette ra ngoài, sau đó đóng kín cả Load Door và User Access Panel.
  4. FSE: vào EVOTerm (JUMP 0) chạy INIT_LOADER, CYCLE_LOADER; kiểm tra cảm biến bằng DUMP_ALL_SENSORS và căn chỉnh lại Autoloader Alignment (Mục A.10, PDF tr. 244).
- **Từ khóa:** 2, 3, 37, 38, 39, UC 17, autoloader jam, INIT_LOADER

### [Code 2-11] Lỗi phần mềm điều khiển thiết bị (Detail Code 2–11)
- **Tên gốc EN:** Instrument Failure (Software) — [1 Software Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Software / AES / PC | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 105
- **Mô tả lỗi:** Hệ thống báo lỗi Software Failure (Primary Code 1, Detail Code 2–11); quá trình xử lý thẻ có thể bị dừng.
- **Nguyên nhân:** 1. Lỗi ngoại lệ phần mềm nhúng trên bo điều khiển chính của máy VITEK 2 Compact. 2. Xung đột tiến trình hoặc nhiễu nguồn đột ngột.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác chuỗi mã lỗi đầy đủ trong Detailed Error Message Queue (nhấn phím ?).
  2. Thực hiện tắt và bật lại nguồn thiết bị (Cycle Power: tắt công tắc nguồn, chờ tối thiểu 10 giây rồi bật lại).
  3. Báo cáo mã lỗi cho kỹ sư hỗ trợ kỹ thuật bioMérieux / Vietmedical để theo dõi và kiểm tra log máy.
- **Từ khóa:** vitek2, vitek2-compact, 2-11, software, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11

### [Code 4 – 12 / 36 / 45] Kẹt hệ thống vận chuyển Cassette (UC 18 — Transport Jam)
- **Tên gốc EN:** Transport Home / Hook / Count / Barcode / Seal / Load / Unload Jam (4–12, 36, 45)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Transport System (JUMP 0) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 18, PDF tr. 186) & Table 27 (PDF tr. 191–193)
- **Mô tả lỗi:** Máy báo Transport Jam (UC 18): không về được Home (4, 5), Cassette không móc vào chốt Transport Block (6), kẹt khi đếm thẻ (7), đọc barcode (8, 9), cắt ống (10), nạp thẻ (11), nhả Cassette (12), lỗi phần cứng (36), hoặc Autoloader chưa ở Home (45).
- **Nguyên nhân:** Đặt Cassette chưa khít chốt móc, thẻ/ống bị kênh, bẩn cảm biến phản xạ Transport Home, lệch Transport Alignment hoặc hỏng động cơ Transport Linear Actuator.
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Open User Access Panel và kiểm tra toàn bộ đường trượt Transport tìm dị vật/thẻ kẹt.
  2. Nếu có Cassette trên đường trượt, đặt lại ngay ngắn lên chốt móc (transport block pins) hoặc lấy Cassette ra khỏi cửa Load Door nếu máy báo đang ở cửa Load.
  3. Đóng kín cửa Load Door và User Access Panel rồi khởi tạo lại.
  4. FSE: vào EVOTerm (JUMP 0) chạy INIT_TRANS, kiểm tra cảm biến bằng DUMP_ALL_SENSORS; nếu tái diễn chạy Fast Align bằng lệnh ALL (Mục A.8.1, PDF tr. 227).
- **Từ khóa:** 4, 5, 6, 7, 8, 9, 10, 11, 12, 36, 45, UC 18, transport jam, INIT_TRANS

### [Code 12] Cảnh báo tài nguyên phần mềm nội bộ xuống thấp
- **Tên gốc EN:** Instrument Failure — Internal Software Resource Low — [12 Software Warning]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Software / AES / PC | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 105
- **Mô tả lỗi:** Màn hình hiển thị cảnh báo Software Warning (Code 12) do tài nguyên bộ nhớ/hệ thống nội bộ dưới ngưỡng tối thiểu, tuy nhiên máy vẫn tiếp tục vận hành.
- **Nguyên nhân:** 1. Thiết bị hoạt động liên tục thời gian dài chưa được khởi động lại định kỳ hoặc có rò rỉ tài nguyên phần mềm.
- **Cách xử lý từng bước:**
  1. Theo dõi máy tiếp tục hoàn tất các thẻ đang chạy trong Carousel.
  2. Khi máy rảnh (Idle, không còn thẻ trong buồng ủ), thực hiện Cycle Power để giải phóng tài nguyên bộ nhớ.
  3. Ghi nhận mã lỗi và thông báo cho đại diện bioMérieux nếu cảnh báo xuất hiện lặp lại.
- **Từ khóa:** vitek2, vitek2-compact, 12, 12, software, warning, resource

### [Code 13 / 18 / 20] Cửa Load Door hoặc User Access Panel đang mở khi khởi tạo (UC 15 / UC 7)
- **Tên gốc EN:** DC_LOAD_DOOR_OPEN_DURING_INIT (13, 20) / DC_ACCESS_DOOR_OPEN_DURING_INIT (18)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Load Door & Access Panel | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 7 & UC 15, PDF tr. 185–186)
- **Mô tả lỗi:** Máy dừng khởi tạo và báo Load Door Open (UC 15 — Code 13, 20) hoặc User Access Door Open (UC 7 — Code 18, 1003).
- **Nguyên nhân:** Người vận hành chưa đóng kín cửa Load Door hoặc nắp User Access Panel; cảm biến cửa bị kẹt hoặc lệch vị trí.
- **Cách xử lý từng bước:**
  1. Đóng chặt cửa Load Door và nắp User Access Panel đến khi nghe tiếng khớp chốt.
  2. Chọn Maintenance > Reset trên màn hình cảm ứng.
  3. FSE: nếu cửa đã đóng chặt nhưng vẫn báo mở, vào EVOTerm (JUMP 5) chạy DUMP_DOOR_SENSORS để kiểm tra công tắc hành trình cửa và cụm Solenoid.
- **Từ khóa:** 13, 18, 20, 1003, UC 7, UC 15, door open, DUMP_DOOR_SENSORS

### [Code 13-14] Lỗi đầu đọc mã vạch bên trong máy (Bar Code Reader Failure)
- **Tên gốc EN:** Bar Code Reader Failure — [1 Software / 3 Vacuum-Loader Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Barcode Reader | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 105
- **Mô tả lỗi:** Đầu đọc mã vạch nội bộ (Internal Bar Code Reader) mất phản hồi hoặc lỗi phần cứng (Code 13 / 14); máy không thể tự quét mã vạch thẻ/cassette khi nạp.
- **Nguyên nhân:** 1. Lỗi phần cứng đầu đọc laser/quang nội bộ hoặc đứt/lỏng cáp kết nối đầu đọc. 2. Bo mạch giao tiếp đầu đọc bị lỗi.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem có thẻ/cassette bị kẹt che khuất cửa sổ đầu đọc hay không; vệ sinh nhẹ cửa sổ quang học nếu tiếp cận được.
  2. Thực hiện Cycle Power cho thiết bị (khi không ảnh hưởng thẻ đang chạy hoặc sau khi xử lý xong).
  3. Nếu lỗi 13/14 tiếp tục xuất hiện -> liên hệ kỹ sư Field Service bioMérieux để kiểm tra/thay thế đầu đọc mã vạch nội bộ.
- **Từ khóa:** vitek2, vitek2-compact, 13-14, 13, 14, barcode, reader

### [Code 15] Kẹt bộ nạp thẻ tự động — Động cơ Autoloader không về vị trí gốc
- **Tên gốc EN:** Autoloader Motor Failed to Home — [8 Autoloader Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 105
- **Mô tả lỗi:** Cơ cấu đẩy thẻ tự động vào Carousel (Autoloader) không tìm được vị trí gốc (Home) và kích hoạt báo kẹt (Jam).
- **Nguyên nhân:** 1. Thẻ bị kẹt tại khe nạp giữa trạm Transport và Carousel. 2. Cảm biến vị trí gốc (Home sensor) bị bụi hoặc động cơ Autoloader bị cản trở cơ khí.
- **Cách xử lý từng bước:**
  1. Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 15, 15, autoloader, jam, home

### [Code 16-17] Kẹt hệ vận chuyển — Động cơ Transport không về gốc khi khởi tạo / nạp cassette
- **Tên gốc EN:** Transport Motor Failed to Home (Initialization / Loading) — [7 Transport Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 106
- **Mô tả lỗi:** Động cơ kéo cassette (Transport motor) không thể về vị trí gốc trong quá trình khởi động (Code 16) hoặc ngay sau khi kiểm tra cassette (Code 17).
- **Nguyên nhân:** 1. Cassette đặt lệch, không ăn khớp với chốt kéo hoặc ống nghiệm bị nghiêng/vướng trong khoang Load. 2. Có thẻ rơi hoặc cặn ống hút kẹt trên đường ray trượt Transport.
- **Cách xử lý từng bước:**
  1. Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 16-17, 16, 17, transport, jam, cassette

### [Code 17 / 64] Quạt tủ không quay (17) hoặc Nhiệt độ khoang máy quá cao (64 — UC 31)
- **Tên gốc EN:** DC_INST_FAN (17 — UC 16) / DC_CABINET_TEMPERATURE_TOO_HIGH (64 — UC 31)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Cooling / Cabinet Thermal | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 31, PDF tr. 188) & Table 27 (PDF tr. 192, 194)
- **Mô tả lỗi:** Code 17: quạt làm mát khoang máy (Cabinet Fan) không quay. Code 64 (UC 31): nhiệt độ bên trong tủ máy vượt ngưỡng cho phép.
- **Nguyên nhân:** Nhiệt độ phòng > 30°C, tắc lưới lọc khí (air filter), bịt khe thoát gió sau máy, quạt Cabinet Fan kẹt/hỏng hoặc lỗi cảm biến nhiệt thermistor.
- **Cách xử lý từng bước:**
  1. Đảm bảo nhiệt độ phòng xét nghiệm dưới 30°C (chuẩn 15°C – 30°C) và các khe tản nhiệt không bị che khuất.
  2. Tháo vệ sinh sạch toàn bộ lưới lọc khí (air filters) của máy.
  3. Chờ 15 phút cho máy hạ nhiệt rồi chọn Maintenance > Reset để khởi tạo lại.
  4. FSE: vào EVOTerm (JUMP 0) chạy GET_FAN_STATUS kiểm tra tốc độ quạt và nhiệt độ nội bộ; kiểm tra/thay Cabinet Fan (Mục 4.39, PDF tr. 144) nếu Code 17 tái diễn.
- **Từ khóa:** 17, 64, UC 31, cabinet fan, temperature high, GET_FAN_STATUS

### [Code 18] Kẹt trạm cắt hàn ống — Động cơ Sealer không về vị trí gốc
- **Tên gốc EN:** Sealer Motor Failed to Home — [9 Sealer Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Sealing / Cutting | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 106
- **Mô tả lỗi:** Cụm dao nhiệt cắt hàn ống hút thẻ (Sealer) không thể trở về vị trí gốc (Home), máy dừng ở trạng thái Sealer Jam.
- **Nguyên nhân:** 1. Ống hút nhựa (Transfer tube) bị cắt không đứt hẳn, dính nhựa chảy vào dây nhiệt/cụm Sealer làm kẹt hành trình. 2. Thẻ kẹt ngay trước khe cắt hàn hoặc cảm biến Sealer bẩn.
- **Cách xử lý từng bước:**
  1. Tắt nguồn thiết bị và CHỜ dây nhiệt Sealer nguội hoàn toàn để tránh bỏng.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 18, 18, sealer, jam, wire

### [Code 19 / 57 / 62] Lỗi dữ liệu thẻ SD CTDB (19) hoặc sai lệch file Alignment (57, 62 — UC 12)
- **Tên gốc EN:** DC_CTDB_HW_ERROR (19), DC_SP_NV_DEFAULTED (57), DC_ALIGNMENT_BACKUP_FILE_MISMATCH (62)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** SD Card CTDB / NVRAM | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 12, PDF tr. 185) & Table 27 (PDF tr. 192–194)
- **Mô tả lỗi:** Máy báo Internal Data Error (UC 12): lỗi truy cập cơ sở dữ liệu thẻ microSD trên bo Sample Prep (19), mất giá trị Alignment trong NVRAM phải nạp mặc định (57), hoặc file sao lưu Alignment không khớp (62).
- **Nguyên nhân:** Lỗi thẻ nhớ microSD (CTDB) trên Sample Prep Board, lỗi ghi NVRAM hoặc vừa thay bo mạch nhưng chưa đồng bộ lại thông số căn chỉnh (Alignment).
- **Cách xử lý từng bước:**
  1. Thực hiện Maintenance > Reset để kiểm tra xem lỗi có tự phục hồi không.
  2. FSE: vào EVOTerm (JUMP 0) chạy GET_CTDB_STATUS và GET_CTDB_SD_INFO để kiểm tra tình trạng thẻ SD và hàng đợi bản tin chưa gửi.
  3. Với Code 57 / 62: chạy DUMP_ALL_ALIGNMENTS để kiểm tra thông số căn chỉnh, sau đó chạy lại quy trình Alignment (Phụ lục A, PDF tr. 222).
  4. Nếu Code 19 tái diễn liên tục, thu thập log thẻ SD (SET_USB_FLASH_DRIVE, Mục 5.5.2) và kiểm tra thay thẻ SD / Sample Prep Board.
- **Từ khóa:** 19, 57, 62, UC 12, SD card, CTDB, NVRAM, alignment

### [Code 19-22] Lỗi phần cứng trạm cắt hàn Sealer (Detail Code 19–22)
- **Tên gốc EN:** Sealer Failure (Hardware / Heater) — [3 Vacuum/Loader Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Sealing / Cutting | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 107
- **Mô tả lỗi:** Hệ thống phát hiện lỗi điện/nhiệt tại cụm Sealer (đứt dây nhiệt, không đạt dòng gia nhiệt hoặc lỗi mạch điều khiển Sealer).
- **Nguyên nhân:** 1. Đứt dây nhiệt cắt ống (Sealer wire) hoặc đầu tiếp xúc dây nhiệt bị oxy hóa/lỏng. 2. Hỏng bo mạch điều khiển Sealer hoặc biến áp cấp nhiệt.
- **Cách xử lý từng bước:**
  1. Tắt nguồn và chờ nguội; kiểm tra trực quan xem dây nhiệt Sealer (Sealer wire) có bị đứt, biến dạng hoặc bám cặn nhựa nặng không.
  2. Thay mới dây nhiệt Sealer dự phòng nếu kỹ thuật viên được đào tạo, hoặc vệ sinh điểm tiếp xúc.
  3. Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) nếu lỗi 19–22 vẫn tồn tại sau khi khởi động lại.
- **Từ khóa:** vitek2, vitek2-compact, 19-22, 19, 20, 21, 22, sealer, wire, heater

### [Code 21] Pin đồng hồ thời gian thực RTC yếu (UC 26 — Hardware Warning)
- **Tên gốc EN:** DC_BATTERY_VOLTAGE (21 — RTC Battery Voltage is Low)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Sample Prep Board / RTC | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 26, PDF tr. 188) & Mục 4.6.3 (PDF tr. 89)
- **Mô tả lỗi:** Máy hiển thị cảnh báo Hardware Warning (UC 26) thông báo điện áp pin CMOS/RTC (Button Cell Battery) trên bo Sample Prep đã yếu.
- **Nguyên nhân:** Pin cúc áo dự phòng đồng hồ (Button Cell Battery) trên Sample Prep Board đã hết tuổi thọ.
- **Cách xử lý từng bước:**
  1. Phòng xét nghiệm vẫn có thể tiếp tục chạy mẫu tạm thời cho đến khi pin cạn hẳn, nhưng cần đặt lịch bảo dưỡng/thay pin sớm.
  2. FSE: tắt nguồn AC, tuân thủ chống tĩnh điện ESD và thay Button Cell Battery trên Sample Prep Board theo hướng dẫn Mục 4.6.3 (PDF tr. 89).
  3. Sau khi thay pin, kiểm tra lại đồng hồ hệ thống bằng lệnh TIME trong EVOTerm.
- **Từ khóa:** 21, UC 26, RTC, battery, pin CMOS, button cell

### [Code 22 / 23] Lỗi khởi tạo UART hoặc không nhận diện được đầu đọc mã vạch (UC 16)
- **Tên gốc EN:** DC_BARCODE_HARDWARE_INIT_FAILURE (22) / DC_BARCODE_SCANNER_DETECTION (23)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Barcode Scanner (JUMP 0) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 27 (PDF tr. 192) & Mục 4.40 (PDF tr. 145)
- **Mô tả lỗi:** Máy báo Hardware Failure (UC 16): lỗi khởi tạo giao tiếp UART đầu đọc mã vạch trong máy (22) hoặc không phát hiện thấy Barcode Scanner (23).
- **Nguyên nhân:** Lỏng cáp kết nối Barcode Scanner về Sample Prep Board, đầu đọc mã vạch nội bộ hỏng hoặc bo Sample Prep lỗi cổng UART.
- **Cách xử lý từng bước:**
  1. Thực hiện Maintenance > Reset.
  2. FSE: vào EVOTerm (JUMP 0) chạy INIT_SCANNER và SCAN_BARCODE để kiểm tra tia quét và phản hồi UART.
  3. Tắt nguồn AC, kiểm tra cáp kết nối giữa Barcode Scanner và Sample Prep Board; nếu vẫn báo 22/23, thay Barcode Scanner (Mục 4.40, PDF tr. 145) và chạy lại Cassette/Card Barcode Offset Alignment (Mục A.8.4 & A.8.6).
- **Từ khóa:** 22, 23, UC 16, barcode scanner, UART, INIT_SCANNER

### [Code 23-24] Cửa buồng nạp (Load Door) đang mở khi khởi tạo hoặc bắt đầu nạp cassette
- **Tên gốc EN:** Load Door Open During Initialization / Cassette Load — [13 Load Door Open]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 107
- **Mô tả lỗi:** Máy không thể khởi tạo (Code 23) hoặc không bắt đầu chu trình nạp cassette (Code 24) do phát hiện cửa Load Door chưa đóng.
- **Nguyên nhân:** 1. Người vận hành chưa đóng kín cửa buồng nạp (Load Door). 2. Vật cản (ống nghiệm nhô cao, cassette đặt lệch) làm cửa không đóng sát cảm biến.
- **Cách xử lý từng bước:**
  1. Kiểm tra cassette bên trong khoang nạp đã đặt ngay ngắn và không có vật cản ở mép cửa.
  2. Đóng cửa Load Door dứt khoát tới khi khít hoàn toàn.
  3. Thực hiện Cycle Power nếu lỗi xảy ra lúc khởi tạo (Code 23) và cửa vẫn báo mở.
- **Từ khóa:** vitek2, vitek2-compact, 23-24, 23, 24, load door, open

### [Code 24 / 25] Cảm biến nhiệt độ máy (Instrument Thermistor) bị hở mạch (24) hoặc ngắn mạch (25)
- **Tên gốc EN:** DC_INST_THERM_NOT_CONNECTED (24) / DC_INST_THERM_SHORTED (25)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Thermal / Thermistor | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 27 (PDF tr. 192)
- **Mô tả lỗi:** Máy báo Hardware Failure (UC 16) do cảm biến nhiệt độ nội bộ không kết nối (24) hoặc bị chập mạch (25).
- **Nguyên nhân:** Tuột giắc cảm biến nhiệt trên Sample Prep Board, đứt/chập dây cảm biến hoặc hỏng thermistor.
- **Cách xử lý từng bước:**
  1. Thực hiện Maintenance > Reset.
  2. FSE: kiểm tra chỉ số cảm biến trong EVOTerm (JUMP 0 -> GET_FAN_STATUS / DUMP_ALL_SENSORS).
  3. Tắt nguồn AC, kiểm tra giắc cắm và đo thông mạch dây cảm biến nhiệt trên Sample Prep Board; thay cảm biến/dây nếu hở hoặc chập.
- **Từ khóa:** 24, 25, UC 16, thermistor, shorted, not connected

### [Code 25-26] Cửa buồng nạp (Load Door) không thể khóa chốt (Code 25–26)
- **Tên gốc EN:** Load Door Will Not Lock — [3 Vacuum/Loader Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 107
- **Mô tả lỗi:** Hệ thống phát lệnh khóa cửa buồng nạp nhưng cảm biến xác nhận khóa không đóng được.
- **Nguyên nhân:** 1. Cửa đóng chưa hết hành trình hoặc có dị vật/mảnh nhựa kẹt trong chốt khóa (Latch). 2. Hỏng cuộn hút khóa điện (Solenoid lock) hoặc cảm biến trạng thái khóa.
- **Cách xử lý từng bước:**
  1. Mở cửa Load Door kiểm tra kỹ khu vực chốt khóa (Latch) xem có bụi bẩn, mảnh nhựa ống hút hay vật lạ kẹt không.
  2. Đóng cửa lại thật chắc tay để cửa khớp vào chốt.
  3. Với Code 26: thực hiện Cycle Power; nếu chốt khóa vẫn không hoạt động -> báo kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 25-26, 25, 26, load door, lock, latch

### [Code 27 – 35 / 40] Lỗi khởi tạo phần mềm / phần cứng phân hệ (Front Panel, Vacuum, Sealer, SHCB, Transport)
- **Tên gốc EN:** DC_SW_INIT_FAIL_* / DC_HW_INIT_FAIL_* (27–35) & DC_HW_INIT_FAIL_TIMEOUT (40)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Board Initialization | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 27 (PDF tr. 192) & Mục 5.1.2 (PDF tr. 153–154)
- **Mô tả lỗi:** Máy báo Software Failure (UC 1) hoặc Hardware Failure (UC 16) khi khởi tạo: Front Panel (27/28), Vacuum (29/30), Sealer (31/32), SHCB (33/34), Transport (35) hoặc hết thời gian chờ đồng bộ (40).
- **Nguyên nhân:** Mất nguồn một bo mạch con, treo firmware, lỗi cáp CAN/nguồn hoặc sự cố phần cứng trên phân hệ tương ứng.
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Reset (hoặc tắt công tắc nguồn AC 30 giây rồi bật lại).
  2. FSE: đăng nhập EVOTerm, chạy SUBSYS_HEALTH và SUBSYS_STATUS để xác định chính xác bo mạch đang lỗi.
  3. Kiểm tra LED cầu chì trên DC Power Distribution Board và trên bo mạch đích (JUMP 0/1/2/4/5); thực hiện lệnh khởi tạo riêng (INIT_VAC, INIT_SEALER, INIT_FRONT_PANEL, INIT_TRANS).
  4. Thu thập Firmware logs tại D:\biomerieux\data\EvoListener\log\InstrumentFiles để phân tích nguyên nhân sâu nếu lỗi lặp lại.
- **Từ khóa:** 27, 28, 29, 30, 31, 32, 33, 34, 35, 40, init fail, UC 1, UC 16

### [Code 28-29] Cassette chưa khớp chốt kéo (28) hoặc kẹt motor khi đếm thẻ (29)
- **Tên gốc EN:** Cassette Not Hooked / Transport Stalled Counting Cards — [7 Transport Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 107
- **Mô tả lỗi:** Code 28: Cassette không móc vào chốt khối kéo Transport khi khởi tạo. Code 29: Động cơ Transport bị đứng khựng (Stalled) trong lúc đếm số thẻ trên cassette.
- **Nguyên nhân:** 1. Cassette đặt không đúng rãnh dẫn hướng hoặc đẩy chưa hết cỡ vào khối kéo. 2. Thẻ cắm lệch khe cassette gây cấn vào khung máy khi di chuyển.
- **Cách xử lý từng bước:**
  1. Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 28-29, 28, 29, transport, cassette, counting, jam

### [Code 31-36] Kẹt động cơ Transport khi quét mã (31–33), hàn ống (34), nạp Carousel (35) hoặc đẩy cassette ra (36)
- **Tên gốc EN:** Transport Motor Stalled (Barcode / Sealing / Loading / Unloading) — [7 Transport Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 108
- **Mô tả lỗi:** Động cơ di chuyển cassette bị kẹt/quá tải tại một trong các bước: đọc mã vạch thẻ (31), lùi đọc lại (32–33), cắt hàn ống (34), nạp thẻ vào Carousel (35) hoặc trả cassette ra cửa nạp (36).
- **Nguyên nhân:** 1. Thẻ bị cong, dính nhựa cắt hàn (Code 34) hoặc kẹt ở cửa đẩy vào Carousel (Code 35). 2. Thanh trượt Transport bẩn/khô hoặc cảm biến quang bị cản.
- **Cách xử lý từng bước:**
  1. Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 31-36, 31, 32, 33, 34, 35, 36, transport, stalled, jam

### [Code 37] Kẹt động cơ Autoloader khi đẩy thẻ vào vòng quay Carousel
- **Tên gốc EN:** Autoloader Motor Stalled While Loading Cards Into Carousel — [8 Autoloader Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 110
- **Mô tả lỗi:** Cần đẩy thẻ (Autoloader) bị kẹt cứng trong lúc đẩy thẻ từ cassette vào khe trống trên vòng Carousel.
- **Nguyên nhân:** 1. Khe Carousel đích bị lệch góc hoặc đã có thẻ kẹt sẵn bên trong. 2. Ống hút thẻ cắt chưa sát làm cấn vào mép khe Carousel.
- **Cách xử lý từng bước:**
  1. Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 37, 37, autoloader, stalled, carousel, jam

### [Code 38-40] Lỗi bo mạch điều khiển SPN (Vacuum 38 / Carousel 39 / Transport 40)
- **Tên gốc EN:** SPN Board Failure (Vacuum 38 / Carousel 39 / Transport 40) — [3 Vacuum-Loader / 4 Carousel-Reader Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 110
- **Mô tả lỗi:** Mất kết nối hoặc lỗi phần cứng trên bo mạch phân hệ SPN: Code 38 (Vacuum SPN), Code 39 (Carousel SPN), Code 40 (Transport SPN).
- **Nguyên nhân:** 1. Lỏng giắc cáp nguồn/dữ liệu vào bo mạch SPN hoặc hỏng linh kiện trên bo mạch SPN.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã Detail Code (38, 39 hoặc 40) để xác định đúng phân hệ lỗi.
  2. Thử Cycle Power một lần nếu máy đang rảnh.
  3. Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) — sự cố bo mạch SPN thường cần kiểm tra phần cứng hoặc thay bo.
- **Từ khóa:** vitek2, vitek2-compact, 38-40, 38, 39, 40, spn, board, hardware

### [Code 41 – 44 / 46 – 49 / 56] Lỗi khóa / mở khóa cửa Load Door hoặc User Access Panel (UC 13 — Door Lock Failure)
- **Tên gốc EN:** DC_LOAD_DOOR_LOCK/UNLOCK_FAIL (41, 43–44, 46–49) & DC_ACCESS_DOOR_LOCK_FAIL (42, 56)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Door Solenoid Locks | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 13, PDF tr. 185) & Table 27 (PDF tr. 193)
- **Mô tả lỗi:** Máy báo Door Lock Fault (UC 13): không thể khóa hoặc mở khóa cửa Load Door hay nắp User Access Panel lúc khởi tạo hoặc trong quy trình Cassette.
- **Nguyên nhân:** Cửa đóng chưa hết hành trình, kẹt chốt khóa điện từ (Solenoid), đứt dây tín hiệu hoặc lỗi Front Controller Board.
- **Cách xử lý từng bước:**
  1. Kiểm tra cửa Load Door và nắp User Access Panel xem có vật cản làm cửa đóng không sát hay không, đóng lại dứt khoát rồi chọn Maintenance > Reset.
  2. FSE: vào EVOTerm (JUMP 5) chạy DUMP_DOOR_SENSORS, sau đó thử lệnh LOCK_DOOR 0/1 và UNLOCK_DOOR 0/1 để test chốt khóa.
  3. Nếu Solenoid không nhảy hoặc cảm biến không đổi trạng thái, kiểm tra thay User Access Panel Solenoid (Mục 4.43, PDF tr. 148) hoặc Load Door Solenoid (Mục 4.44, PDF tr. 150).
- **Từ khóa:** 41, 42, 43, 44, 46, 47, 48, 49, 56, UC 13, door lock, solenoid

### [Code 42-56] Lỗi truyền thông với máy tính trạm — Nhận lệnh không hợp lệ (Code 42–56)
- **Tên gốc EN:** Bad Command Received (Host Communication Error) — [10 Host Communication Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Software / AES / PC | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 110
- **Mô tả lỗi:** Máy VITEK 2 Compact báo lỗi giao tiếp với máy tính chủ (Workstation PC / BCI) do gói lệnh nhận được bị sai cấu trúc hoặc nhiễu.
- **Nguyên nhân:** 1. Cáp mạng/cáp kết nối giữa máy VITEK 2 Compact và máy tính chủ bị lỏng hoặc nhiễu tín hiệu. 2. Xung đột phiên bản phần mềm / dịch vụ truyền thông trên Workstation PC.
- **Cách xử lý từng bước:**
  1. Kiểm tra chắc chắn cáp kết nối dữ liệu giữa VITEK 2 Compact và máy tính trạm Workstation PC.
  2. Kiểm tra trạng thái kết nối thiết bị trên phần mềm VITEK 2 Systems PC.
  3. Ghi lại mã lỗi và báo cho hỗ trợ kỹ thuật bioMérieux nếu lỗi truyền thông xuất hiện liên tục.
- **Từ khóa:** vitek2, vitek2-compact, 42-56, 42, 48, 56, host, communication, pc

### [Code 50 – 54 / 58 – 61] Lỗi giao tiếp SHCB khi nạp thẻ (50–54, 60–61), sai Cardmap (53, 59) hoặc lỗi Firmware Update (58)
- **Tên gốc EN:** SHCB Mode/Load Failure (50–54, 60–61), Cardmap Mismatch (53, 59), FW Update Fail (58 — UC 22)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Workflow / Firmware / Cardmap | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 22, UC 28, PDF tr. 187–188) & Table 27 (PDF tr. 193)
- **Mô tả lỗi:** SHCB không vào/thoát chế độ Loading/Maintenance/Shutdown (50–52, 54, 60–61); thiếu hoặc sai lệch Cardmap định nghĩa thẻ (53 — UC 1, 59 — UC 28); cập nhật Firmware thất bại (58 — UC 22).
- **Nguyên nhân:** Chưa đồng bộ định nghĩa thẻ AST mới (Card Definition) từ phần mềm VITEK 2 Systems xuống máy, lỗi truyền tin nội bộ giữa Sample Prep và SHCB, hoặc ngắt quãng khi nạp Firmware.
- **Cách xử lý từng bước:**
  1. Với Code 53 / 59 (Cardmap Mismatch): kiểm tra lại định nghĩa thẻ AST trên phần mềm (FlexPREP Entry > Maintain AST Card Definition) và đồng bộ lại xuống máy; kiểm tra bằng DUMP_CARD_MAPS trên EVOTerm.
  2. Với Code 58 (UC 22 — Firmware Update Failed): thực hiện Maintenance > Shut Down, tắt bật nguồn hoàn toàn rồi chạy lại quy trình Firmware Update (Phụ lục J.2, PDF tr. 364).
  3. Với Code 50–52, 54, 60–61: thực hiện Maintenance > Reset và kiểm tra trạng thái SHCB (JUMP 1 -> SUBSYS_STATUS).
- **Từ khóa:** 50, 51, 52, 53, 54, 58, 59, 60, 61, UC 22, UC 28, cardmap, firmware

### [Code 55 / 4016 / 4017 / 4020] Kẹt cụm cắt ống Sealer / Động cơ Sealer không về Home (UC 21 — Sealer Jam)
- **Tên gốc EN:** DC_SEALER_FAILURE_DURING_WORKFLOW (55), Sealer Home/Move Failed (4016, 4017, 4020)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Sealer Motor & Alignment (JUMP 4) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 21, PDF tr. 187) & Table 29 (PDF tr. 199)
- **Mô tả lỗi:** Máy báo Sealer Jam (UC 21): thao tác cắt ống bị lỗi giữa quy trình Cassette (55), lỗi kiểm tra cảm biến Home (4016, 4020) hoặc động cơ Sealer không đi hết hành trình đích (4017).
- **Nguyên nhân:** Cassette đặt lệch làm ống dẫn mẫu cấn cụm cắt, nhựa thừa kẹt cơ cấu trượt Sealer, sai Sealer Offset Alignment hoặc lỗi động cơ Sealer Linear Actuator.
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Open User Access Panel, kiểm tra nếu có Cassette trên Transport thì đặt lại ngay ngắn hoặc lấy ra khỏi Load Door, đóng kín cả 2 cửa.
  2. FSE: vệ sinh nhựa thừa quanh cụm Sealer; vào EVOTerm (JUMP 4) chạy TEST_SEALER_MOTOR, EXTEND_SEALER và HOME_SEALER để kiểm tra hành trình.
  3. Kiểm tra giá trị lệch bằng GET_SEALER_OFFSET và chạy lại Sealer Alignment (Mục A.9, PDF tr. 242); thay Sealer Linear Actuator Motor (Mục 4.24) nếu kẹt cơ khí.
- **Từ khóa:** 55, 4016, 4017, 4020, UC 21, sealer jam, TEST_SEALER_MOTOR, GET_SEALER_OFFSET

### [Code 57-59] Thiếu hoặc lắp lệch nắp đậy vòng Carousel (Code 57–59)
- **Tên gốc EN:** Carousel Cover Missing (Pre-init / Init / During Move) — [15 Carousel Cover Missing]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 111
- **Mô tả lỗi:** Cảm biến không nhận diện thấy nắp đậy vòng quay Carousel lúc chuẩn bị khởi tạo (57), lúc khởi tạo (58) hoặc phát hiện mất nắp khi đang quay (59).
- **Nguyên nhân:** 1. Quên lắp lại nắp Carousel sau khi vệ sinh định kỳ hoặc nắp đặt lệch khỏi chốt từ/cảm biến.
- **Cách xử lý từng bước:**
  1. Mở cửa User Access Door kiểm tra nắp đậy vòng Carousel.
  2. Đặt lại nắp Carousel ngay ngắn, đúng khớp vị trí theo hướng dẫn trên thân máy.
  3. Với Code 59 (xảy ra khi đang quay): kiểm tra xem có thẻ nào vướng kẹt theo 5 bước xử lý Jam trước khi đóng cửa và khởi động lại.
- **Từ khóa:** vitek2, vitek2-compact, 57-59, 57, 58, 59, carousel, cover

### [Code 60-62] Lỗi cửa truy cập người dùng User Access Door (Mở 60 / Không khóa 61 / Không mở khóa 62)
- **Tên gốc EN:** User Access Door Open (60) / Will Not Lock (61) / Will Not Unlock (62) — [14 User Access Door Open / 3 Vacuum-Loader Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 111
- **Mô tả lỗi:** Code 60: Cửa User Access Door đang mở khi khởi tạo. Code 61: Không khóa được chốt cửa. Code 62: Không nhả khóa được chốt cửa.
- **Nguyên nhân:** 1. Cửa đóng chưa sát hoàn toàn hoặc có vật lạ kẹt tại ngàm khóa. 2. Hỏng chốt khóa điện (Door lock solenoid) hoặc công tắc hành trình cửa.
- **Cách xử lý từng bước:**
  1. Code 60 / 61: Kiểm tra mép cửa và chốt khóa không có dị vật, đóng cửa User Access Door thật kín rồi thực hiện Cycle Power.
  2. Code 62 (không nhả khóa): KHÔNG cạy cửa bằng lực mạnh — thực hiện Cycle Power để reset chốt khóa; nếu vẫn không mở được, báo ngay kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 60-62, 60, 61, 62, user access door, lock, unlock

### [Code 63] Thiếu cung phần tư Carousel (Quad) khi khởi tạo
- **Tên gốc EN:** Quad Missing During Initialization — [18 Carousel Section Missing]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 111
- **Mô tả lỗi:** Khi khởi tạo vòng quay Carousel, cảm biến phát hiện thiếu ít nhất 1 trong 4 khung cung phần tư chứa thẻ (Quads).
- **Nguyên nhân:** 1. Quên lắp lại đủ 4 khung Quad sau khi tháo vệ sinh buồng ủ. 2. Một khung Quad lắp bị kênh, chưa sập chốt định vị.
- **Cách xử lý từng bước:**
  1. Mở User Access Door, tháo nắp Carousel và kiểm tra cả 4 cung phần tư (Quads) đã được lắp đủ và nằm phẳng khớp chốt.
  2. Lắp lại nắp Carousel, đóng cửa và khởi động lại thiết bị.
- **Từ khóa:** vitek2, vitek2-compact, 63, 63, quad, carousel, missing

### [Code 64] Kẹt vòng quay Carousel — Động cơ không về vị trí gốc khi khởi tạo
- **Tên gốc EN:** Carousel Motor Failed to Home During Initialization — [6 Carousel Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 112
- **Mô tả lỗi:** Vòng quay Carousel không xoay về được vị trí gốc (Home) trong quá trình khởi động.
- **Nguyên nhân:** 1. Thẻ nhô ra ngoài mép Quad làm vướng vào thành buồng ủ hoặc đầu đọc. 2. Khung Quad hoặc nắp Carousel lắp lệch.
- **Cách xử lý từng bước:**
  1. Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 64, 64, carousel, jam, home

### [Code 65] Lỗi nghiêm trọng nhiệt độ buồng ủ (Incubator Temperature Failure)
- **Tên gốc EN:** Incubator Temperature Failure — [4 Carousel/Reader Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 112
- **Mô tả lỗi:** Hệ thống kiểm soát nhiệt độ buồng ủ (35.5°C) gặp sự cố phần cứng nghiêm trọng (có thể kéo theo Code 72 tự động hủy các thẻ đang ủ).
- **Nguyên nhân:** 1. Hỏng cảm biến nhiệt buồng ủ, thanh gia nhiệt (Heater) hoặc quạt đối lưu buồng ủ. 2. Nhiệt độ phòng vượt xa giới hạn vận hành (15–30°C) hoặc tắc lọc bụi.
- **Cách xử lý từng bước:**
  1. Kiểm tra nhiệt độ phòng xét nghiệm, kiểm tra quạt và lưới lọc gió không bị bịt kín.
  2. Kiểm tra xem các thẻ đang chạy có bị hủy (Code 72) không để lên kế hoạch chạy lại mẫu bệnh nhân.
  3. Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để kiểm tra hệ thống gia nhiệt & cảm biến nhiệt buồng ủ.
- **Từ khóa:** vitek2, vitek2-compact, 65, 65, incubator, temperature, nhiet do

### [Code 66-67] Kẹt đầu đọc — Motor đẩy thẻ Ejector (66) hoặc Motor Cam (67) không về gốc
- **Tên gốc EN:** Ejector Motor (66) / Cam Motor (67) Failed to Home — [5 Reader Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Optics / Transmittance | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 112
- **Mô tả lỗi:** Trong quá trình khởi tạo đầu đọc quang học (Reader Head), động cơ đẩy thẻ Ejector (Code 66) hoặc động cơ trục Cam (Code 67) bị kẹt không về được vị trí Home.
- **Nguyên nhân:** 1. Còn sót thẻ kẹt bên trong đầu đọc quang học (Read Head) từ chu trình trước. 2. Kẹt cơ khí trục Cam hoặc cảm biến vị trí bẩn.
- **Cách xử lý từng bước:**
  1. Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 66-67, 66, 67, ejector, cam, reader, jam

### [Code 72-73,75] Toàn bộ thẻ bị hủy và đẩy ra thùng rác (Lỗi nhiệt 72 / Đổi Wellmap 73 / Mất vị trí Carousel 75)
- **Tên gốc EN:** All Cards Unloaded (Temp Fault 72 / Wellmap Changed 73 / Carousel Position Lost 75) — [17 Card(s) Terminated / 4 Carousel-Reader Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 113
- **Mô tả lỗi:** Hệ thống tự động chấm dứt (Terminate) và xả toàn bộ các thẻ đang chạy trong Carousel xuống thùng rác để tránh trả kết quả sai do lỗi nhiệt độ (72), thay đổi Wellmap (73) hoặc mất đồng bộ vị trí vòng Carousel (75).
- **Nguyên nhân:** 1. Nhiệt độ buồng ủ vượt chuẩn kéo dài (Code 72). 2. Thay đổi định nghĩa thẻ (Wellmap) trên phần mềm (Code 73). 3. Mất vị trí bước vòng quay Carousel (Code 75).
- **Cách xử lý từng bước:**
  1. Kiểm tra danh sách các mẫu bệnh nhân bị hủy thẻ trên phần mềm VITEK 2 Systems để chuẩn bị pha lại huyền phù và chạy thẻ mới.
  2. Kiểm tra thùng thải thẻ (có thể nhanh đầy do xả hàng loạt).
  3. Liên hệ kỹ sư bioMérieux kiểm tra nguyên nhân gốc (nhiệt độ, bộ mã hóa vị trí Carousel) trước khi nạp mẻ thẻ lớn tiếp theo.
- **Từ khóa:** vitek2, vitek2-compact, 72-73,75, 72, 73, 75, terminated, carousel, unloaded

### [Code 74] Động cơ vòng quay Carousel bị đứng kẹt (Carousel Motor Stalled)
- **Tên gốc EN:** Carousel Motor Stalled — [6 Carousel Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 113
- **Mô tả lỗi:** Vòng quay Carousel bị kẹt dừng đột ngột trong lúc đang vận hành di chuyển thẻ giữa các trạm.
- **Nguyên nhân:** 1. Thẻ không tụt hết vào khe Quad nên bị cấn vào thành buồng ủ hoặc khe đầu đọc. 2. Mảnh nhựa vỡ hoặc thẻ rơi xuống đáy vòng quay.
- **Cách xử lý từng bước:**
  1. Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện khởi động lại nguồn máy (Cycle Power: Tắt công tắc nguồn -> chờ tối thiểu 10 giây -> Bật lại) để hệ thống tự đưa các động cơ về vị trí gốc (Home). Nếu kẹt lặp lại -> vệ sinh khu vực tương ứng hoặc gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 74, 74, carousel, stalled, jam

### [Code 76,187] Từ chối thẻ do thiếu định nghĩa thẻ (Wellmap) trên máy (Code 76 / 187)
- **Tên gốc EN:** Wellmap Does Not Exist for Card — [37 Card Rejected — No Appropriate Wellmap]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Software / AES / PC | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 126
- **Mô tả lỗi:** Thẻ tại vị trí Slot X trong Cassette bị từ chối nạp vì máy VITEK 2 Compact chưa có bản đồ giếng (Wellmap) phù hợp cho loại thẻ đó.
- **Nguyên nhân:** 1. Sử dụng loại thẻ ID/AST thế hệ mới (VD: AST-N439, AST-N443...) nhưng chưa cập nhật định nghĩa AST/Wellmap xuống thiết bị.
- **Cách xử lý từng bước:**
  1. Loại bỏ thẻ bị từ chối (nếu đã hút dịch và quá thời gian quy định).
  2. Trên phần mềm VITEK 2 Systems Workstation PC, vào mục Configuration -> thực hiện "Maintain AST Definitions" / đồng bộ cập nhật Wellmap mới nhất xuống máy VITEK 2 Compact.
  3. Nếu loại thẻ quá mới so với phiên bản phần mềm hiện tại -> liên hệ chuyên viên ứng dụng bioMérieux cập nhật phiên bản phần mềm/Wellmap.
- **Từ khóa:** vitek2, vitek2-compact, 76,187, 76, 187, wellmap, ast definitions, rejected

### [Code 77,227] Hủy thẻ/Cassette do quá thời gian chuyển từ trạm Hút sang trạm Nạp (> 10 phút) (Code 77 / 227)
- **Tên gốc EN:** Fill-to-Load Timeout Exceeded (> 10 Minutes) — [17 Card(s) Terminated / 46 Cassette Not Transferred in Time]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 113
- **Mô tả lỗi:** Các thẻ bị hủy (Code 77) hoặc cả Cassette bị từ chối (Code 227) vì khoảng thời gian kể từ lúc hút chân không (Fill) tới khi đưa sang khoang nạp (Load) vượt quá giới hạn 10 phút.
- **Nguyên nhân:** 1. Người vận hành để quên cassette sau khi hút chân không quá 10 phút mới chuyển sang khoang Load. 2. Khoang Load đang bận hoặc bị kẹt khiến cassette phải chờ quá 10 phút.
- **Cách xử lý từng bước:**
  1. Loại bỏ toàn bộ các thẻ đã quá thời gian Fill-to-Load (không cố nạp lại vì vi khuẩn đã sinh trưởng làm sai lệch giá trị đọc gốc).
  2. Pha lại huyền phù chuẩn McFarland mới (hoặc dùng lại ống huyền phù nếu vẫn còn trong giới hạn thời gian cho phép của quy trình) và nạp trên thẻ mới.
  3. Luôn chuyển ngay cassette từ khoang Filler sang khoang Load ngay khi chu trình hút kết thúc (trong vòng < 10 phút).
- **Từ khóa:** vitek2, vitek2-compact, 77,227, 77, 227, timeout, 10 minutes, fill-to-load

### [Code 78,80,89,91,93,95,97] Hủy 1 khe thẻ do lỗi đọc biên thẻ / mốc quang học Air-Plastic (Code 78, 80, 89, 91, 93, 95, 97)
- **Tên gốc EN:** Optical Edge / Position Mark (Air/Plastic) / Extra Row Not Detected — Slot Terminated — [17 Card(s) Terminated (Slot Terminated)]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Optics / Transmittance | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 114
- **Mô tả lỗi:** Một khe thẻ cụ thể trong Carousel bị hủy (Terminated slot) vì đầu đọc không nhận diện đủ mép thẻ, mốc quang học khí/nhựa (Air/Plastic) hoặc phát hiện thừa hàng giếng, nhưng không gây kẹt dừng toàn máy.
- **Nguyên nhân:** 1. Thẻ bị lỗi vật lý (xước, bám bụi, nhãn dán lệch che vùng quang học) hoặc bị kẹt nhẹ trong khe Quad. 2. Khe Carousel hoặc đầu đọc quang học bị bẩn.
- **Cách xử lý từng bước:**
  1. Chờ đến khi máy chạy xong hết các thẻ khác (trạng thái Idle).
  2. Thực hiện quy trình vệ sinh Carousel (Carousel Cleaning) để lấy thẻ bị lỗi ra và giải phóng lại khe trống (Slot) trên phần mềm.
  3. Vệ sinh quang học TX (TX Optics Cleaning) nếu lỗi xuất hiện nhiều lần trên nhiều thẻ khác nhau.
  4. Chạy lại mẫu bệnh nhân của thẻ bị hủy bằng thẻ mới.
- **Từ khóa:** vitek2, vitek2-compact, 78,80,89,91,93,95,97, 78, 80, 89, 91, 93, 95, 97, terminated, slot, carousel cleaning

### [Code 79-102] Kẹt thẻ tại đầu đọc quang học — Lỗi biên thẻ / mốc quang học / trục Cam (Code 79–102)
- **Tên gốc EN:** Reader Head / Optical Mark / Cam Jam (Codes 79, 81, 87, 88, 90, 92, 94, 96, 98–102) — [5 Reader Jam]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Optics / Transmittance | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 114
- **Mô tả lỗi:** Đầu đọc quang học bị kẹt thẻ (JAMMED) khi không tìm thấy mép đầu thẻ (79, 88), không thấy mốc quang học Air/Plastic (81, 90, 92), không thấy mép cuối/thừa hàng giếng (94, 96), không trả được thẻ về Carousel (87), hoặc lỗi trục Cam khi đọc (98–102).
- **Nguyên nhân:** 1. Thẻ bị cong vênh, dán nhãn thừa hoặc ống hút cắt dài gây kẹt trong khe đầu đọc (Read Head). 2. Mặt kính quang học TX bị bám bẩn/bọt dịch tràn. 3. Lỗi cơ cấu Cam / trục đẩy thẻ trong đầu đọc.
- **Cách xử lý từng bước:**
  1. Quan sát thông báo trên màn hình Can thiệp (Intervention Screen) và mở cửa truy cập tương ứng (Load Door hoặc User Access Door) khi máy đã dừng an toàn.
  2. Kiểm tra kỹ khoang vận chuyển (Transport), trạm cắt hàn (Sealer), bộ nạp tự động (Autoloader), đầu đọc (Reader Head) và vòng quay (Carousel) xem có thẻ bị cong, dính nhựa, gãy ống hút hoặc kẹt lệch vị trí không.
  3. Nhẹ nhàng lấy thẻ bị kẹt hoặc cassette ra ngoài (không dùng lực mạnh làm cong trục cơ khí hoặc cảm biến quang). Loại bỏ các thẻ bị hỏng/quá hạn thời gian nạp.
  4. Kiểm tra nắp đậy Carousel (Carousel cover) và 4 cung phần tư (Quads) đã lắp đúng khớp, sau đó đóng kín tất cả các cửa.
  5. Thực hiện vệ sinh đầu đọc quang học (TX Optics Cleaning) và vệ sinh khe Carousel theo Chương 6 User Manual trước khi khởi động lại.
  6. Nếu các lỗi Cam (98–102) lặp lại liên tục -> liên hệ kỹ sư bioMérieux kiểm tra đầu đọc & dây đai.
- **Từ khóa:** vitek2, vitek2-compact, 79-102, 79, 81, 87, 88, 90, 92, 94, 96, 98, 99, 100, 101, 102, reader, cam, jam

### [Code 82-86] Lỗi thùng thải thẻ: Đầy (82) / Cửa mở (83) / Thiếu thùng (84) / Tắc máng thải (85–86)
- **Tên gốc EN:** Waste Bin Full (82) / Door Open (83) / Missing (84) / Chute Clogged (85–86) — [19 Waste Bucket Full or Waste Door Open]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 114
- **Mô tả lỗi:** Máy không thể đẩy thẻ đã hoàn thành xuống thùng rác thải sinh học (Waste Bin) do thùng đầy (82), cửa thùng rác mở (83), chưa lắp thùng rác (84), hoặc máng xả bị tắc / thẻ còn kẹt ở đầu đọc (85–86).
- **Nguyên nhân:** 1. Thùng chứa thẻ thải đã đầy vượt mức cảm biến. 2. Cửa ngăn rác đóng chưa chặt hoặc quên đặt khay rác vào vị trí. 3. Thẻ xếp chồng chéo gây nghẽn miệng máng trượt (Waste chute).
- **Cách xử lý từng bước:**
  1. Đeo găng tay bảo hộ sinh học, mở cửa ngăn thùng thải (Waste Door).
  2. Đổ sạch toàn bộ thẻ đã qua sử dụng trong thùng thải vào túi rác y tế nguy hại đúng quy định.
  3. Với Code 85–86: dùng đèn soi kiểm tra máng xả thẻ (Waste chute) phía trên thùng thải và nhẹ nhàng gạt/gỡ các thẻ đang bị chèn ngang miệng máng.
  4. Đặt thùng thải ngay ngắn trở lại đúng khớp và đóng kín cửa Waste Door để máy tiếp tục đẩy thẻ.
- **Từ khóa:** vitek2, vitek2-compact, 82-86, 82, 83, 84, 85, 86, waste, thung rac, chute

### [Code 103] Lỗi bo mạch điều khiển đầu đọc (Head Control Board Failure)
- **Tên gốc EN:** Head Control Board Failure — [4 Carousel/Reader Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Optics / Transmittance | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 119
- **Mô tả lỗi:** Hệ thống phát hiện lỗi phần cứng tại bo mạch điều khiển cụm đầu đọc quang học (Head Control Board).
- **Nguyên nhân:** 1. Lỏng cáp nối hoặc hỏng linh kiện trên Head Control Board.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi 103 và trạng thái các thẻ đang chạy.
  2. Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để kiểm tra và thay thế Head Control Board.
- **Từ khóa:** vitek2, vitek2-compact, 103, 103, head control board, optics, hardware

### [Code 104-109] Lỗi cụm quang học truyền qua TX1/TX2/TX3 — Trượt hiệu chuẩn (104–106) hoặc lỗi cảm biến vị trí (107–109)
- **Tên gốc EN:** Transmittance Optics TX1/TX2/TX3 Failed Calibration (104–106) or Position Sensor Fault (107–109) — [43 Optics Problem]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Optics / Transmittance | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 119
- **Mô tả lỗi:** Cụm quang học truyền qua (TX1: 104/107, TX2: 105/108, TX3: 106/109) không vượt qua bước hiệu chuẩn chuẩn quang học hoặc cảm biến vị trí không hoạt động.
- **Nguyên nhân:** 1. Cửa/nắp cụm quang học TX chưa đóng kín hoàn toàn sau khi vệ sinh. 2. Bụi bẩn, vết tay hoặc dịch mẫu bám trên mặt kính thấu kính TX Optics. 3. Suy giảm bóng LED/cảm biến quang hoặc hỏng cảm biến vị trí TX.
- **Cách xử lý từng bước:**
  1. Mở cửa truy cập, kiểm tra đảm bảo các module quang học TX1, TX2, TX3 đã được đóng chốt kín hoàn toàn.
  2. Thực hiện quy trình vệ sinh quang học TX (TX Optics Cleaning) bằng khăn không xơ chuyên dụng theo Chương 6 User Manual.
  3. Khởi động lại và kiểm tra kết quả tự hiệu chuẩn quang học; nếu lỗi vẫn lặp lại trên cùng module TX -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 104-109, 104, 105, 106, 107, 108, 109, optics, tx1, tx2, tx3, calibration

### [Code 110-112] Cảnh báo quang học TX1/TX2/TX3 sắp vượt giới hạn hiệu chuẩn (Code 110–112)
- **Tên gốc EN:** Transmittance Optics TX1 (110) / TX2 (111) / TX3 (112) Nearing Calibration Limits — [21 Optics Almost Out of Calibration]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Optics / Transmittance | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 120
- **Mô tả lỗi:** Tín hiệu chuẩn quang học của module TX1 (110), TX2 (111) hoặc TX3 (112) đang tiến gần ngưỡng giới hạn; máy hiện vẫn đọc kết quả bình thường nhưng cần vệ sinh sớm.
- **Nguyên nhân:** 1. Bụi mịn tích tụ dần trên cửa sổ quang học TX sau thời gian vận hành. 2. Đèn LED phát sáng bắt đầu suy hao cường độ.
- **Cách xử lý từng bước:**
  1. Khi máy chạy xong hết thẻ (trạng thái Idle), tiến hành vệ sinh sạch các mặt kính quang học TX theo quy trình bảo trì định kỳ (Chương 6 User Manual).
  2. Theo dõi xem cảnh báo 110–112 có biến mất sau khi vệ sinh không; nếu vẫn còn cảnh báo -> báo kỹ sư kiểm tra hiệu chuẩn TX trước khi chuyển thành lỗi nặng 104–106.
- **Từ khóa:** vitek2, vitek2-compact, 110-112, 110, 111, 112, optics, almost out, cleaning

### [Code 113-118] Cụm quang học TX1/TX2/TX3 không khả dụng (113–115) hoặc giá trị chuẩn ngoài dải (116–118)
- **Tên gốc EN:** TX1/TX2/TX3 Not Available (113–115) or Reference Readings Out of Range (116–118) — [43 Optics Problem]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Optics / Transmittance | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 120
- **Mô tả lỗi:** Cụm quang học TX không sẵn sàng xử lý thẻ (113–115) hoặc giá trị đọc tham chiếu (Reference readings) vượt ngoài dải cho phép (116–118).
- **Nguyên nhân:** 1. Mặt kính quang học TX bị bẩn nặng hoặc bị che khuất. 2. Cụm module quang học đóng chưa khớp. 3. Lỗi mạch đọc quang học TX.
- **Cách xử lý từng bước:**
  1. Kiểm tra các module quang học TX1/TX2/TX3 đã đóng kín khớp hoàn toàn.
  2. Thực hiện vệ sinh quang học TX (TX Optics Cleaning) kỹ lưỡng.
  3. Nếu giá trị tham chiếu vẫn ngoài dải sau khi vệ sinh -> liên hệ kỹ sư Field Service bioMérieux.
- **Từ khóa:** vitek2, vitek2-compact, 113-118, 113, 114, 115, 116, 117, 118, optics, reference

### [Code 119-145] Lỗi bộ nhớ nội bộ / Bản đồ Carousel / Cassette / WellMap (Code 119–145)
- **Tên gốc EN:** Internal Memory / Carousel Map / Cassette / WellMap Memory Failure — [11 Internal Data Error / 12 Software Warning]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Software / AES / PC | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 121
- **Mô tả lỗi:** Hệ thống báo lỗi dữ liệu bộ nhớ nội bộ: Carousel Map (122–124), Cassette memory (125), mất dữ liệu do mất điện/tắt máy sai cách (126), mất kết nối PC (129), lỗi bộ nhớ chung (127–144), hoặc đầy WellMap (145).
- **Nguyên nhân:** 1. Mất điện đột ngột không qua UPS hoặc tắt máy sai quy trình khi đang ghi dữ liệu. 2. Mất kết nối với Workstation PC quá lâu (129). 3. Lỗi chip nhớ/Flash trên bo mạch chủ.
- **Cách xử lý từng bước:**
  1. Ghi nhận chính xác mã Detail Code (đặc biệt 122–125 làm mất dữ liệu các thẻ đang chạy trong Carousel).
  2. Với Code 122–125: thực hiện vệ sinh Carousel (Carousel Cleaning) để loại bỏ toàn bộ thẻ đã mất dữ liệu theo dõi và chạy lại các mẫu bệnh nhân bị ảnh hưởng.
  3. Với Code 129: kiểm tra ngay kết nối giữa VITEK 2 Compact và máy tính chủ Workstation PC.
  4. Báo cáo mã lỗi cho kỹ sư bioMérieux để kiểm tra bộ nhớ và cập nhật phần mềm nếu cần.
- **Từ khóa:** vitek2, vitek2-compact, 119-145, 119, 122, 125, 126, 129, 145, memory, wellmap

### [Code 146,232-235,249-252] Lỗi bo mạch SPN (146, 233–235, 249–252) hoặc Dừng tự khởi động lại do lỗi lặp (232)
- **Tên gốc EN:** SPN Board Failure / Reboots Halted Due to Repeating Error — [1 Software / 22 Hardware / SPN Board Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Software / AES / PC | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 129
- **Mô tả lỗi:** Lỗi phần cứng các bo mạch SPN phân hệ (Front Panel 235, Carousel/Reader 249, Vacuum/Loader 250–251, Hardware 146/233–234/252) hoặc hệ thống ngừng tự reboot do lỗi lặp lại nhiều lần (232).
- **Nguyên nhân:** 1. Hỏng phần cứng bo mạch SPN tương ứng hoặc mất nguồn cấp nội bộ. 2. Lỗi phần mềm/phần cứng nghiêm trọng lặp liên tiếp.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã Detail Code hiển thị trên màn hình (ví dụ 232, 235, 249...).
  2. KHÔNG cố gắng bật/tắt nguồn liên tục nhiều lần nếu gặp Code 232.
  3. Liên hệ ngay kỹ sư Field Service bioMérieux để kiểm tra chẩn đoán phần cứng.
- **Từ khóa:** vitek2, vitek2-compact, 146,232-235,249-252, 146, 232, 233, 234, 235, 249, 250, 251, 252, spn, hardware

### [Code 152] Dừng khẩn cấp (Emergency Stop) — Cửa bị mở trong lúc khóa đang kích hoạt
- **Tên gốc EN:** Emergency Stop — Door Open While Locks Engaged — [20 Doors Opened While Processing — Emergency Stop]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 122
- **Mô tả lỗi:** Hệ thống lập tức kích hoạt dừng khẩn cấp toàn bộ cơ cấu chuyển động vì phát hiện cửa máy bị mở trong khi đang ở trạng thái khóa vận hành.
- **Nguyên nhân:** 1. Cửa bị tác động mở cưỡng bức trong khi máy đang xử lý. 2. Công tắc cảm biến đóng mở cửa bị lỏng, chập chờn do rung động.
- **Cách xử lý từng bước:**
  1. Kiểm tra chắc chắn không có vật cản bên trong khoang nạp/buồng ủ.
  2. Đóng kín tất cả các cửa (Load Door, User Access Door, Fill Door).
  3. Thực hiện tắt và bật lại nguồn máy (Cycle Power). Các cassette đang ở khoang Transport sẽ được hệ thống phục hồi theo quy trình sau khi bật lại.
- **Từ khóa:** vitek2, vitek2-compact, 152, 152, emergency stop, door, lock

### [Code 154-155] Quá nhiệt khoang máy (154) hoặc quá nhiệt Bộ nguồn (155)
- **Tên gốc EN:** Cabinet Temperature High (154) / Power Supply Temperature High (155) — [3 Vacuum-Loader / 22 Hardware Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 123
- **Mô tả lỗi:** Cảm biến báo nhiệt độ bên trong thân máy (Code 154) hoặc khu vực bộ nguồn Power Supply (Code 155) vượt ngưỡng an toàn.
- **Nguyên nhân:** 1. Nhiệt độ phòng xét nghiệm quá nóng (vượt 30°C) hoặc máy đặt quá sát tường. 2. Lưới lọc gió (Air filters) bám bụi dày làm nghẽn luồng khí làm mát. 3. Quạt hút/xả khoang máy yếu hoặc ngừng quay.
- **Cách xử lý từng bước:**
  1. Kiểm tra ngay điều hòa và nhiệt độ phòng xét nghiệm (đảm bảo trong dải 15–30°C).
  2. Kiểm tra khoảng thoáng thông gió xung quanh và phía sau máy.
  3. Tháo vệ sinh sạch các tấm lưới lọc gió (Air filters) và kiểm tra trực quan các quạt tản nhiệt xem có đang quay bình thường không.
  4. Nếu nhiệt độ vẫn báo cao sau khi vệ sinh lọc gió và hạ nhiệt phòng -> báo kỹ sư kiểm tra quạt/bộ nguồn.
- **Từ khóa:** vitek2, vitek2-compact, 154-155, 154, 155, temperature, cabinet, power supply, filter, fan

### [Code 156-157] Mất điện lưới đang chạy bằng UPS (156) hoặc Hỏng ắc quy UPS (157)
- **Tên gốc EN:** UPS Power Failure (156) / UPS Battery Failed (157) — [24 UPS Power Failure or Battery Bad]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Software / AES / PC | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 123
- **Mô tả lỗi:** Code 156: Mất điện nguồn chính, máy đang duy trì bằng pin UPS dự phòng. Code 157: Hệ thống kiểm tra phát hiện ắc quy UPS bị hỏng/chai không đủ dung lượng.
- **Nguyên nhân:** 1. Mất điện lưới/nhảy cầu dao phòng xét nghiệm hoặc tuột dây nguồn vào UPS (Code 156). 2. Ắc quy UPS hết tuổi thọ cần thay mới (Code 157).
- **Cách xử lý từng bước:**
  1. Code 156: Kiểm tra ngay nguồn điện lưới, aptomat và dây cắm đầu vào UPS; khôi phục điện lưới sớm nhất có thể trước khi UPS cạn pin.
  2. Code 157: Liên hệ kỹ thuật viên bioMérieux / Vietmedical để kiểm tra và thay thế ắc quy UPS nhằm bảo vệ máy và dữ liệu thẻ đang chạy khi mất điện.
- **Từ khóa:** vitek2, vitek2-compact, 156-157, 156, 157, ups, battery, power

### [Code 158-161] Quạt thông gió khoang máy (158–159) hoặc Quạt buồng ủ (160–161) quay quá chậm
- **Tên gốc EN:** Cabinet Intake/Exhaust Fan (158–159) or Incubator Heater/Circulation Fan (160–161) Too Slow — [22 Hardware / 23 Incubator Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 123
- **Mô tả lỗi:** Cảm biến tốc độ vòng quay (Tachometer) báo quạt hút/xả khoang máy (158–159) hoặc quạt gia nhiệt/tuần hoàn buồng ủ (160–161) quay dưới tốc độ chuẩn.
- **Nguyên nhân:** 1. Bụi bẩn bám dày kẹt cánh quạt hoặc bạc đạn quạt bị mòn. 2. Lỗi động cơ quạt hoặc mạch cấp nguồn quạt.
- **Cách xử lý từng bước:**
  1. Vệ sinh lưới lọc gió bên ngoài để giảm tải cản khí.
  2. Ghi lại chính xác mã lỗi (158: Intake, 159: Exhaust, 160: Incubator heater fan, 161: Incubator circulation fan).
  3. Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để vệ sinh sâu hoặc thay thế cụm quạt bị lỗi.
- **Từ khóa:** vitek2, vitek2-compact, 158-161, 158, 159, 160, 161, fan, quat, incubator

### [Code 162] Nhiệt độ buồng ủ vượt ngoài dải tiêu chuẩn (Code 162)
- **Tên gốc EN:** Incubator Temperature Out of Specification — [23 Incubator Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 123
- **Mô tả lỗi:** Nhiệt độ buồng ủ VITEK 2 Compact lệch khỏi dải quy định (35.5°C ± 1°C).
- **Nguyên nhân:** 1. Nhiệt độ phòng quá nóng/lạnh, tắc lưới lọc gió hoặc cửa User Access Door đóng không kín. 2. Hỏng quạt tuần hoàn, cảm biến nhiệt hoặc mạch gia nhiệt buồng ủ.
- **Cách xử lý từng bước:**
  1. Kiểm tra cửa User Access Door đóng kín hoàn toàn, kiểm tra nhiệt độ phòng (15–30°C), quạt và lưới lọc gió.
  2. Thực hiện Cycle Power khi điều kiện cho phép và theo dõi nhiệt độ hồi phục trên màn hình Status.
  3. Báo cho kỹ sư bioMérieux nếu nhiệt độ vẫn nằm ngoài chuẩn.
- **Từ khóa:** vitek2, vitek2-compact, 162, 162, incubator, temperature, out of spec

### [Code 163-164] Lỗi chu trình hút chân không nạp thẻ (Fill Cycle Failure 163–164)
- **Tên gốc EN:** Fill Cycle Failure (Hardware) — [25 Filler Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 123
- **Mô tả lỗi:** Trạm hút chân không (Filler) không hoàn thành được chu trình nạp dịch huyền phù vào thẻ.
- **Nguyên nhân:** 1. Lỗi phần cứng bơm chân không, van điện từ xả khí (Vent valve) hoặc cảm biến áp suất chân không.
- **Cách xử lý từng bước:**
  1. Loại bỏ các thẻ trong cassette vừa bị lỗi hút (không nạp vào buồng ủ vì giếng không đủ dịch).
  2. Kiểm tra gioăng cửa buồng hút chân không (Vacuum filler door seal) và chạy lại bài kiểm tra Filler Test.
  3. Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) nếu lỗi 163–164 lặp lại.
- **Từ khóa:** vitek2, vitek2-compact, 163-164, 163, 164, filler, vacuum

### [Code 165-167] Lỗi chân không khi hút thẻ: Thiếu chân không (165) / Sai độ dốc hút (166) / Sai độ dốc xả (167)
- **Tên gốc EN:** Insufficient Vacuum (165) / Incorrect Up Slope (166) / Incorrect Down Slope (167) — [25 Filler Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 124
- **Mô tả lỗi:** Chu trình hút chân không bị hủy do không đạt mức chân không chuẩn (165), tốc độ tạo chân không sai chuẩn (166) hoặc tốc độ xả áp sai chuẩn (167).
- **Nguyên nhân:** 1. Gioăng cao su cửa buồng hút (Vacuum filler door seal) bị bẩn, nứt, lệch hoặc đóng cửa chưa khít. 2. Tắc bộ lọc khí (Inline filter), rò rỉ đường ống chân không hoặc bơm chân không yếu.
- **Cách xử lý từng bước:**
  1. Nhập mã Cassette ID theo yêu cầu màn hình và LOẠI BỎ toàn bộ các thẻ vừa chạy hút lỗi (không sử dụng lại).
  2. Mở buồng Filler, lau sạch gioăng cao su cửa buồng chân không và mặt tiếp xúc bằng khăn ẩm không xơ; kiểm tra xem gioăng có bị rách/biến dạng không.
  3. Đảm bảo cassette đặt gọn trong khay, không có vật lạ chèn cửa buồng hút.
  4. Vào menu kiểm tra chạy bài test Filler Test (Vacuum verification) để xác nhận áp suất và độ dốc đạt chuẩn trước khi hút cassette mới.
  5. Nếu Filler Test tiếp tục thất bại -> báo kỹ sư kiểm tra gioăng, bộ lọc khí, van và màng bơm chân không.
- **Từ khóa:** vitek2, vitek2-compact, 165-167, 165, 166, 167, vacuum, filler, seal, slope, gasket

### [Code 168-169] Lỗi nghiêm trọng trạm nạp chân không Filler (Code 168–169)
- **Tên gốc EN:** Fill Cycle Failure (168–169) — [25 Filler Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 124
- **Mô tả lỗi:** Trạm Filler bị lỗi phần cứng/điều khiển trong lúc thực hiện chu trình hút thẻ.
- **Nguyên nhân:** 1. Lỗi cảm biến áp suất, van chân không hoặc bo mạch điều khiển Filler.
- **Cách xử lý từng bước:**
  1. Với Code 168: nhập Cassette ID và loại bỏ toàn bộ các thẻ trong cassette bị lỗi hút.
  2. Liên hệ ngay kỹ sư hỗ trợ bioMérieux để kiểm tra cụm Filler.
- **Từ khóa:** vitek2, vitek2-compact, 168-169, 168, 169, filler, vacuum

### [Code 170-175,229,231,258] Thẻ hoặc Cassette bị gián đoạn do mất điện (Code 170–175, 229, 231, 258)
- **Tên gốc EN:** Card / Cassette Interrupted During Power Failure (Not Detected / Unreadable / Sealing / Filling) — [26–29, 48, 51 Power Failure Card Recovery Errors]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 124
- **Mô tả lỗi:** Sau khi có điện lại, hệ thống từ chối các thẻ đang xử lý dở lúc mất điện: bị rút ra/đổi vị trí (170–171, 258), không quét lại được mã (172), quá hạn nạp (173–174, 231), đang hàn ống (175) hoặc đang hút chân không (229).
- **Nguyên nhân:** 1. Mất điện lưới khi không có UPS bảo vệ đủ thời gian cho chu trình Fill/Load/Seal.
- **Cách xử lý từng bước:**
  1. Xác định chính xác vị trí Slot / Cassette bị liệt kê trên thông báo lỗi.
  2. Loại bỏ toàn bộ các thẻ bị ảnh hưởng (Discard identified cards) — không tái sử dụng thẻ đã hút hoặc đã hàn dở.
  3. Thực hiện chạy lại mẫu bằng thẻ mới và kiểm tra lại tình trạng bộ lưu điện UPS.
- **Từ khóa:** vitek2, vitek2-compact, 170-175,229,231,258, 170, 171, 172, 173, 174, 175, 229, 231, 258, power failure

### [Code 177-178] Lỗi cơ khí trong lúc cắt hàn ống hút thẻ (Code 177–178)
- **Tên gốc EN:** Transport Mechanical Error During Sealing (Alarm / Jam) — [29 Mechanical Error While Sealing]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Sealing / Cutting | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 125
- **Mô tả lỗi:** Thẻ tại Slot X bị hủy vì phát sinh lỗi cơ khí hoặc kẹt Transport đúng thời điểm cắt hàn ống.
- **Nguyên nhân:** 1. Dây nhiệt bám nhựa làm dính kéo ống hút thẻ, hoặc cassette đặt lệch.
- **Cách xử lý từng bước:**
  1. Loại bỏ các thẻ bị báo lỗi (do mối hàn có thể không kín gây rò dịch trong buồng ủ).
  2. Kiểm tra tình trạng dây nhiệt Sealer và vệ sinh sạch cặn nhựa bám (sau khi đã tắt máy để nguội).
- **Từ khóa:** vitek2, vitek2-compact, 177-178, 177, 178, sealing, mechanical

### [Code 179] Từ chối thẻ do thẻ đã hết hạn sử dụng (Card Expired)
- **Tên gốc EN:** Card in Slot (X) Expired — [30 Card Expired]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Barcode Reader | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 125
- **Mô tả lỗi:** Máy quét mã vạch thẻ phát hiện ngày hết hạn (Expiry Date) mã hóa trên thẻ đã quá hạn so với đồng hồ hệ thống.
- **Nguyên nhân:** 1. Sử dụng nhầm hộp thẻ ID/AST đã quá hạn sử dụng. 2. Đồng hồ ngày tháng trên máy tính chủ Workstation PC / VITEK 2 Compact bị chỉnh sai vượt trước thực tế.
- **Cách xử lý từng bước:**
  1. Kiểm tra ngày hết hạn (EXP) in trên túi nhôm đựng thẻ.
  2. Nếu thẻ đã thực sự hết hạn -> loại bỏ thẻ và thay bằng lô thẻ còn hạn dùng.
  3. Nếu thẻ vẫn còn hạn -> kiểm tra ngay lại cài đặt Ngày/Giờ (Date/Time) trên Workstation PC và thiết bị.
- **Từ khóa:** vitek2, vitek2-compact, 179, 179, expired, het han

### [Code 180] Không đủ khe trống trong vòng quay Carousel để nạp thẻ (Code 180)
- **Tên gốc EN:** Card Rejected — Insufficient Carousel Capacity — [31 Insufficient Carousel Capacity]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Carousel / Incubator | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 125
- **Mô tả lỗi:** Thẻ trong cassette bị từ chối vì vòng Carousel (30 hoặc 60 vị trí) đã đầy hoặc không đủ số khe trống liên tiếp/khả dụng.
- **Nguyên nhân:** 1. Số lượng thẻ trong cassette nhiều hơn số khe trống còn lại trong Carousel. 2. Có nhiều khe bị khóa (Terminated slot) chưa được dọn sạch bằng Carousel Cleaning.
- **Cách xử lý từng bước:**
  1. Loại bỏ các thẻ đã hút dịch nhưng không thể nạp kịp trong vòng 10 phút.
  2. Kiểm tra số khe trống trên màn hình Status trước khi nạp cassette mới; chờ máy hoàn thành và tự xả bớt thẻ cũ xuống thùng rác.
  3. Nếu thấy nhiều khe trống bị đánh dấu đỏ/khóa -> thực hiện Carousel Cleaning khi máy rảnh để khôi phục đủ dung lượng.
- **Từ khóa:** vitek2, vitek2-compact, 180, 180, carousel, capacity, full

### [Code 181-183] Thẻ cắm thêm sau khi hàn (181–182) hoặc Máy không có loại quang học yêu cầu (183)
- **Tên gốc EN:** Card Introduced After Sealing (181–182) / Missing Required Optics (183) — [32–33 Card Rejected]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Optics / Transmittance | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 125
- **Mô tả lỗi:** Code 181–182: Phát hiện thẻ mới xuất hiện trong cassette sau bước hàn (lúc mất điện). Code 183: Loại thẻ nạp vào yêu cầu kênh quang học mà cấu hình máy hiện tại không hỗ trợ.
- **Nguyên nhân:** 1. Thao tác cắm thêm thẻ sai lúc (181–182). 2. Nạp nhầm loại thẻ không tương thích cấu hình quang học của máy (183).
- **Cách xử lý từng bước:**
  1. Loại bỏ các thẻ bị báo lỗi theo thông báo màn hình.
  2. Với Code 183: kiểm tra đúng loại thẻ tương thích với model VITEK 2 Compact (không dùng thẻ đòi hỏi quang học huỳnh quang của VITEK 2 XL/60 cũ trên máy chỉ có truyền qua TX).
- **Từ khóa:** vitek2, vitek2-compact, 181-183, 181, 182, 183, optics, rejected

### [Code 184-186,228] Sai khớp giữa Cassette ảo (Virtual Cassette) và thẻ quét thực tế (Code 184–186, 228)
- **Tên gốc EN:** Virtual Card Not Detected (184) / Scanned Card Mismatch (185–186) / Cassette ID Mismatch (228) — [34–36, 47 Virtual Cassette / Barcode Mismatch]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Barcode Reader | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 125
- **Mô tả lỗi:** Hệ thống phát hiện thiếu thẻ đã khai báo trên Virtual Cassette (184), mã vạch thẻ thực tế không khớp với mã khai báo trên phần mềm (185–186), hoặc mã Cassette ID không khớp sau mất điện/kẹt (228).
- **Nguyên nhân:** 1. Cắm nhầm vị trí thẻ (Slot) trên giá cassette so với thứ tự đã tạo trên Smart Carrier Station (SCS) / PC. 2. Chưa truyền (Send) dữ liệu Virtual Cassette sang PC hoặc chọn nhầm cassette.
- **Cách xử lý từng bước:**
  1. Đối chiếu cẩn thận thứ tự từng Slot (1–10) trên cassette thực tế với danh sách trên màn hình Virtual Cassette của phần mềm.
  2. Loại bỏ các thẻ bị từ chối và kiểm tra lại xem có mẫu nào bị gán nhầm bệnh nhân không.
  3. Luôn kiểm tra đúng số thứ tự Slot và số Cassette ID trước khi đưa vào buồng Filler/Load.
- **Từ khóa:** vitek2, vitek2-compact, 184-186,228, 184, 185, 186, 228, virtual cassette, mismatch, scs

### [Code 188-193,253-255,263-267,273-275] Từ chối thẻ do quá hạn sinh học / không đọc được mã vạch / trùng mã / lệch cassette (Code 188–193, 253–275)
- **Tên gốc EN:** Biological Timeout (188–189, 253–254, 263–264) / Unreadable Timeout (190, 255, 265) / Aborted (191–193) / Duplicate (266) / Misaligned (267) / Verification Failed (273–275) — [38–42, 17 Card/Cassette Timeout, Aborted, Duplicate, Misalignment]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Barcode Reader | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 126
- **Mô tả lỗi:** Các thẻ bị từ chối do: quá thời gian chờ sinh học/đọc lần đầu (188–189, 253–254, 263–264), quá hạn can thiệp mã vạch (190, 255, 265), người dùng bỏ qua/hủy cassette (191–193), trùng mã vạch thẻ trong cassette/Carousel (266), lệch vị trí cassette (267), hoặc mất thẻ cùng cặp cassette (273–275).
- **Nguyên nhân:** 1. Không xử lý kịp màn hình Can thiệp (Intervention) khiến hết thời gian chờ. 2. Đặt 2 thẻ trùng số Serial hoặc đặt cassette bị nghiêng lệch. 3. Bấm Abort/Skip trong quá trình nạp.
- **Cách xử lý từng bước:**
  1. Loại bỏ toàn bộ các thẻ/cassette bị liệt kê trên màn hình.
  2. Với Code 266 (trùng mã thẻ): kiểm tra đảm bảo mỗi thẻ là thẻ mới chưa từng nạp vào Carousel.
  3. Với Code 267 (lệch cassette): kiểm tra giá đỡ cassette không bị cong vênh/gãy chốt và đặt ngay ngắn sát khay dẫn hướng.
  4. Chạy lại các mẫu bệnh nhân bị hủy bằng bộ thẻ mới.
- **Từ khóa:** vitek2, vitek2-compact, 188-193,253-255,263-267,273-275, 188, 190, 191, 192, 193, 253, 266, 267, 273, 274, 275, timeout, duplicate, alignment

### [Code 242] Dừng hút thẻ do không tạo được chân không — Cần vệ sinh gioăng cửa (Code 242)
- **Tên gốc EN:** A Fill Was Stopped Because No Vacuum Was Achieved (Clean the Seal) — [49 Fill Stopped — No Vacuum Achieved]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** warning | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 129
- **Mô tả lỗi:** Máy dừng chu trình hút chân không ngay từ đầu vì hoàn toàn không tạo được độ chênh áp chân không trong buồng Filler.
- **Nguyên nhân:** 1. Gioăng cửa buồng hút chân không bị bẩn/dính bụi hoặc cửa đóng chưa khít. 2. Miếng đệm hoặc vật lạ làm hở cửa buồng Filler.
- **Cách xử lý từng bước:**
  1. Mở cửa buồng Filler, vệ sinh sạch hoàn toàn gioăng cao su (Vacuum filler door seal) và viền khung tiếp xúc.
  2. Kiểm tra xem cửa đóng có khít và phẳng đều không.
  3. Đóng chặt cửa và thử chạy lại chu trình hút (Retry Fill). Nếu vẫn không tạo được chân không -> kiểm tra bơm chân không / ống nối và gọi kỹ sư.
- **Từ khóa:** vitek2, vitek2-compact, 242, 242, vacuum, clean seal, gasket, filler

### [Code 243-248] Dây đai đầu đọc bị chùng hoặc nhiễu cảm biến vị trí quang học TX1/TX2/TX3 (Code 243–248)
- **Tên gốc EN:** Position Sensor TX1/TX2/TX3 Tripped During Read Head Belt Test — [50 Loose Read Head Belt or Noisy Optical Position Sensor]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Optics / Transmittance | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 130
- **Mô tả lỗi:** Bài tự kiểm tra dây đai đầu đọc phát hiện cảm biến vị trí TX1 (243/246), TX2 (244/247) hoặc TX3 (245/248) nhảy tín hiệu bất thường.
- **Nguyên nhân:** 1. Dây đai truyền động đầu đọc (Read head belt) bị chùng/mòn. 2. Cảm biến vị trí quang học bị bụi bẩn hoặc nhiễu điện tử.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi (243–248) để xác định cụm TX tương ứng.
  2. Vệ sinh quang học TX theo quy trình bảo trì nếu thấy bụi bẩn.
  3. Liên hệ kỹ sư dịch vụ bioMérieux để căng chỉnh/thay dây đai đầu đọc và kiểm tra cảm biến vị trí.
- **Từ khóa:** vitek2, vitek2-compact, 243-248, 243, 244, 245, 246, 247, 248, belt, sensor, tx1, tx2, tx3

### [Code 268-269] Lỗi cụm cắt hàn Sealer (Code 268–269)
- **Tên gốc EN:** Sealer Failure (268–269) — [3 Vacuum/Loader Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Sealing / Cutting | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 132
- **Mô tả lỗi:** Cụm cắt hàn ống hút (Sealer) báo lỗi phần cứng/mạch giám sát không thể cắt hàn thẻ.
- **Nguyên nhân:** 1. Dây nhiệt đứt, cảm biến/rơ-le mạch Sealer lỗi hoặc bo mạch điều khiển hỏng.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem có thẻ/ống nhựa kẹt tại khu vực Sealer hay không (chờ nguội trước khi chạm vào).
  2. Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để kiểm tra và sửa chữa cụm Sealer.
- **Từ khóa:** vitek2, vitek2-compact, 268-269, 268, 269, sealer

### [Code 272] Mất phản hồi từ máy tính trạm (Workstation PC) quá 1 giờ
- **Tên gốc EN:** No Response From the Workstation PC for 1 Hour — [10 Host Communication Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Software / AES / PC | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 132
- **Mô tả lỗi:** Máy VITEK 2 Compact không nhận được bất kỳ tín hiệu phản hồi nào từ máy tính chủ (Workstation PC) trong suốt 1 giờ liên tục.
- **Nguyên nhân:** 1. Máy tính trạm Workstation PC bị tắt nguồn, treo Windows hoặc chế độ ngủ (Sleep/Hibernate). 2. Cáp mạng/cáp dữ liệu kết nối giữa máy VITEK 2 Compact và PC bị lỏng, đứt hoặc switch mạng mất điện. 3. Dịch vụ phần mềm VITEK 2 Systems trên PC bị dừng.
- **Cách xử lý từng bước:**
  1. Kiểm tra máy tính trạm Workstation PC đang bật nguồn và hoạt động bình thường (không bị treo màn hình hoặc Sleep).
  2. Kiểm tra dây cáp mạng/cáp kết nối phía sau cả máy VITEK 2 Compact lẫn PC (kiểm tra đèn cổng mạng LAN).
  3. Mở phần mềm VITEK 2 Systems / BCI trên PC kiểm tra trạng thái dịch vụ truyền thông (nếu cần, khởi động lại PC hoặc dịch vụ kết nối).
  4. Lưu ý: Các thẻ đang ủ trong VITEK 2 Compact vẫn được máy lưu tạm dữ liệu đọc và sẽ tự đồng bộ lại ngay khi kết nối PC được khôi phục.
- **Từ khóa:** vitek2, vitek2-compact, 272, 272, workstation, pc, communication, network, 1 hour

### [Code 276] Không đọc được số Serial phần cứng 1-Wire (Code 276)
- **Tên gốc EN:** 1-Wire Serial Number Is Unreadable — [22 Hardware Failure]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Software / AES / PC | **Mức độ:** critical | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 132
- **Mô tả lỗi:** Hệ thống không thể đọc được chip định danh số Serial phần cứng (1-wire serial number) bên trong máy.
- **Nguyên nhân:** 1. Lỗi chip 1-wire ID hoặc lỏng cáp kết nối bo mạch chính.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi 276 và số Serial in trên tem thân máy.
  2. Liên hệ kỹ sư dịch vụ bioMérieux (Field Service) để kiểm tra phần cứng.
- **Từ khóa:** vitek2, vitek2-compact, 276, 276, serial number, 1-wire, hardware

### [Code 1000 / 1001] Lỗi đọc EEPROM Alignment trên SHCB (1000) hoặc hỏng bản sao Carousel Map (1001 — UC 12)
- **Tên gốc EN:** DC_SHCB_NV_ALIGNMENT_DEFAULTED (1000) / DC_Carousel_MAP_BACKUP_FAILURE (1001)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** SHCB / EEPROM & Carousel Map | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 5-17 (SHCB Detail Codes, PDF tr. 194)
- **Mô tả lỗi:** Máy báo Internal Data Error (UC 12): SHCB không đọc được thông số Alignment đã lưu trong EEPROM nên dùng mặc định (1000), hoặc cả 2 bản chính/phụ của Carousel Map đều hỏng (1001).
- **Nguyên nhân:** Lỗi bộ nhớ EEPROM trên Smart Head Control Board (SHCB) hoặc mất điện đột ngột khi đang cập nhật sơ đồ thẻ Carousel.
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Reset.
  2. FSE: vào EVOTerm (JUMP 1) chạy DUMP_CM_ALL để kiểm tra trạng thái các khe Carousel; nếu không có thẻ đang ủ, có thể xóa và tạo lại bản đồ bằng lệnh CLEAR_CM.
  3. Với Code 1000: thực hiện lại Carousel/Ejector/Cam Alignments trên JUMP 1 (Mục A.11 & A.12, PDF tr. 246–258); nếu tái diễn liên tục, thay bo SHCB.
- **Từ khóa:** 1000, 1001, UC 12, SHCB, EEPROM, Carousel Map, CLEAR_CM

### [Code 1002 / 1004] Thiếu nắp Carousel (1002 — UC 4) hoặc thiếu khay Carousel Quad (1004 — UC 5)
- **Tên gốc EN:** DC_CARO_COVER_MISSING_DURING_INIT (1002) / DC_CARO_QUAD_MISSING_DURING_INIT (1004)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Carousel Cover & Sections | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 4 & UC 5, PDF tr. 184) & Table 5-17 (PDF tr. 194)
- **Mô tả lỗi:** Code 1002 (UC 4 — Error): không phát hiện nắp đậy Carousel khi khởi tạo. Code 1004 (UC 5 — Warning): thiếu một phân đoạn (quad) của mâm xoay Carousel.
- **Nguyên nhân:** Chưa lắp hoặc lắp chưa khít nắp Carousel / 4 khay Carousel sau khi vệ sinh; bẩn cảm biến nhận diện nắp hoặc mâm xoay.
- **Cách xử lý từng bước:**
  1. Với Code 1002 (UC 4): chọn Maintenance > Open User Access Panel, lắp đặt/ấn chặt lại nắp Carousel rồi đóng User Access Panel.
  2. Với Code 1004 (UC 5): chọn Maintenance > Remove Carousel rồi Maintenance > Replace Carousel để tháo ra và lắp lại ngay ngắn cả 4 khay (quads 0–3).
  3. FSE: kiểm tra cảm biến bằng lệnh JUMP 2 -> GET_CAROUSEL_SENSOR 0 và IS_CARO_QUAD_PRESENT 0..3.
- **Từ khóa:** 1002, 1004, UC 4, UC 5, carousel cover, carousel quad, IS_CARO_QUAD_PRESENT

### [Code 1005 / 1006 / 1062] Kẹt mâm xoay Carousel (UC 6 — Carousel Jam)
- **Tên gốc EN:** DC_CARO_INIT_FAILED (1005), DC_CARO_MOVE_FAILED (1006), DC_CAM_FAILURE_PRIOR_TO_Carousel_MOVE (1062)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Carousel / Cam (JUMP 1-2) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 6, PDF tr. 184) & Table 5-17 (PDF tr. 194, 197)
- **Mô tả lỗi:** Máy báo Carousel Jam (UC 6): không khởi tạo được mâm Carousel (1005), mâm xoay bị kẹt khi di chuyển (1006), hoặc trục Cam lỗi trước khi xoay Carousel (1062).
- **Nguyên nhân:** Thẻ xét nghiệm thò một phần ra khỏi khe Carousel gây cấn, vật cản trong buồng ủ, lỗi động cơ Carousel/Cam hoặc lệch cảm biến Top/Bottom Carousel.
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Open User Access Panel, mở nắp Carousel (nếu cần) kiểm tra mâm xoay và đầu đọc Reader Head.
  2. Nếu thấy thẻ xét nghiệm nhô ra một phần khỏi khe Carousel, đẩy nhẹ thẻ vào hết vị trí hoặc lấy thẻ bị kẹt/gãy ra.
  3. Đóng nắp Carousel và User Access Panel rồi khởi động lại.
  4. FSE: vào EVOTerm chạy TEST_CAROUSEL, FUNC_CHECK_CAROUSEL_SENSORS (JUMP 2) và CYCLE_CAM (JUMP 1); kiểm tra lại Carousel Alignments (Mục A.11, PDF tr. 246).
- **Từ khóa:** 1005, 1006, 1062, UC 6, carousel jam, TEST_CAROUSEL, CYCLE_CAM

### [Code 1009 / 1011 / 1016 – 1043] Kẹt đầu đọc Reader Head / Không nhận mép thẻ hoặc vạch quang học (UC 3 — Reader Jam)
- **Tên gốc EN:** Ejector/Reader Init Fail (1009, 1011) & Reader Jam Edge / Air / Plastic / Row / Cam (1016–1043)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Reader Head / Optics (JUMP 1) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 3, PDF tr. 184) & Table 5-17 (PDF tr. 194–196)
- **Mô tả lỗi:** Máy báo Reader Jam (UC 3): lỗi khởi tạo Ejector/Reader (1009, 1011), không thấy mép đầu/cuối thẻ (1016, 1026–1027, 1038), không thấy dấu vị trí quang học Air/Plastic (1018–1020, 1029–1034), lỗi di chuyển hàng đọc (1036), phát hiện thừa hàng (1040), kẹt Cam/trả thẻ (1024–1025, 1042–1043).
- **Nguyên nhân:** Kính quang học Transmittance bị bẩn/mờ, thẻ kẹt hoặc nhô khỏi khe Carousel, bẩn/mòn dây đai Reader Head Drive Belt, lỏng Roller Plate hoặc lỗi trục Cam/Reader Motor.
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Clean Optics (hoặc Open User Access Panel) để kiểm tra Carousel và đầu đọc Reader Head; đẩy lại thẻ nhô ra (nếu có).
  2. Mở cụm Transmittance Optics và lau sạch CẢ HAI MẶT kính quang học bằng cồn theo đúng quy trình (Mục G.6.2, PDF tr. 309).
  3. Đóng User Access Panel và khởi tạo lại máy.
  4. FSE: vào EVOTerm (JUMP 1) chạy TEST_SENSOR_TX1 / TX3, CAL_TX1 / TX3, FUNC_CHECK_CAM_AND_READER_MOVE; kiểm tra dây đai Reader Head Drive Belt (Mục 4.34) và Roller Plate (Mục 4.35).
- **Từ khóa:** 1009, 1011, 1016, 1018, 1024, 1026, 1029, 1033, 1036, 1038, 1040, 1042, 1043, UC 3, reader jam

### [Code 1010 (SHCB Fuse)] Lỗi khởi tạo trục Cam (1010 — UC 3) & Chẩn đoán cháy cầu chì SHCB (Undervoltage Motor 1/2/3)
- **Tên gốc EN:** DC_CAM_INIT_FAILED (1010) — SHCB Blown Fuse / Undervoltage Motor 1, 2, 3
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** SHCB / Reader & Cam | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Mục 5.1.2.1 SHCB Undervoltage Motor (PDF tr. 154–156)
- **Mô tả lỗi:** Máy báo Reader Jam (UC 3) với Detail Code 1010 (Cam initialization failed) và trong FLASH_LOG ghi nhận đồng thời các dòng "Undervoltage – Motor 1", "Undervoltage – Motor 2", "Undervoltage – Motor 3".
- **Nguyên nhân:** Cháy cầu chì dán bề mặt (Surface Mount Fuse) trên bo Smart Head Control Board (SHCB) cấp nguồn cho cụm động cơ đầu đọc/Cam/Ejector.
- **Cách xử lý từng bước:**
  1. Kiểm tra FLASH_LOG trong EVOTerm: nếu thấy đủ 3 dòng Undervoltage Motor 1/2/3 đi kèm Error 1010 → xác nhận cháy cầu chì SHCB (Mục 5.1.2.1, PDF tr. 154–156).
  2. Tắt nguồn AC, dùng nhíp mũi nhỏ cẩn thận tháo và thay cầu chì dán bề mặt trên bo SHCB (tránh làm hỏng đế giữ cầu chì).
  3. BẮT BUỘC sau khi thay cầu chì SHCB: thực hiện đủ 2 bài kiểm tra "Transmittance Minimum Threshold Reading Test" và "Smart Head Controller Board (SHCB) Test" (Mục 4.32, PDF tr. 128–131) trước khi bàn giao lại máy cho khách hàng.
- **Từ khóa:** 1010, SHCB, blown fuse, undervoltage motor, UC 3, cam init

### [Code 1012 / 1044 / 1045 / 1058] Lỗi tự kiểm tra bộ chuyển đổi Analog/ADC đầu đọc (1012, 1044, 1045) hoặc lệch giao thức Incubus (1058 — UC 2)
- **Tên gốc EN:** DC_TXOPTICS_ANALOG_TEST/CONVERSION_FAILURE (1012, 1044–1045) & DC_INCUBUS_INVALID_PROTOCOL (1058)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** SHCB / Analog-ADC & Incubus | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 2, PDF tr. 183) & Table 5-17 (PDF tr. 194–197)
- **Mô tả lỗi:** Máy báo Carousel/Reader Fault (UC 2): bộ chuyển đổi tương tự DAC/ADC đầu đọc quang học hỏng khi khởi tạo (1012) hoặc trước/trong khi đọc thẻ (1044, 1045); hoặc sai lệch phiên bản giao thức Incubus giữa bo SHCB và ICBM (1058).
- **Nguyên nhân:** Lỗi phần cứng mạch ADC/DAC trên cụm Unified Transmittance Optics hoặc SHCB; sau khi thay bo SHCB hoặc ICBM nhưng chưa cập nhật đồng bộ Firmware.
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Reset để khởi tạo lại hệ thống.
  2. FSE: vào EVOTerm (JUMP 1) chạy TEST_ANALOG_TX để kiểm tra phần cứng DAC/ADC (kết quả PASS hoặc FAIL) và RUN_HCB_TEST (Mục 4.32.2, PDF tr. 131).
  3. Với Code 1058: kiểm tra phiên bản firmware của cả JUMP 1 (SHCB) và JUMP 2 (ICBM) bằng lệnh VER, sau đó chạy cập nhật Firmware đồng bộ (Phụ lục J.2).
  4. Nếu TEST_ANALOG_TX báo FAIL lặp lại, thay cụm Transmittance Optics (Mục 4.31) hoặc bo SHCB (Mục 4.7).
- **Từ khóa:** 1012, 1044, 1045, 1058, UC 2, ADC, TEST_ANALOG_TX, Incubus

### [Code 1014 / 1015 / 1017 – 1059] Hủy thẻ đang chạy (UC 10) hoặc Quá thời gian nạp thẻ sau khi hút chân không (1015 — UC 24)
- **Tên gốc EN:** Card(s) Terminated (1014, 1017, 1021, 1028, 1032, 1035, 1037, 1039, 1041, 1059) & Fill-to-Load Timeout (1015)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Card Processing / Carousel | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 10 & UC 24, PDF tr. 185, 187)
- **Mô tả lỗi:** Code 1015 (UC 24): thẻ bị hủy do vượt quá thời gian cho phép từ lúc hút chân không (Fill) đến lúc nạp vào buồng Load. Các mã 1014, 1017, 1021, 1028, 1032, 1035, 1037, 1039, 1041, 1059 (UC 10): một số khe thẻ trong Carousel bị hủy do không nhận diện được thẻ/vạch quang học.
- **Nguyên nhân:** Người vận hành để Cassette chờ quá lâu sau khi hút chân không (Fill-to-load timeout), kính quang học bẩn nhẹ hoặc thẻ bị lỗi/lệch khi đọc.
- **Cách xử lý từng bước:**
  1. Với Code 1015 (UC 24): luôn chuyển Cassette sang cửa Load Door ngay khi đèn xanh dương của Filler Station nhấp nháy báo hút xong; chuẩn bị lại thẻ mới cho các mẫu bị hủy.
  2. Khi máy không còn thẻ đang chạy (idle), thực hiện quy trình Carousel Cleaning để tháo bỏ các thẻ đã bị hủy và giải phóng khe trống.
  3. Nếu UC 10 xảy ra thường xuyên trên nhiều thẻ, tiến hành vệ sinh kính Transmittance Optics (Maintenance > Clean Optics).
- **Từ khóa:** 1014, 1015, 1017, 1021, 1028, 1032, 1035, 1037, 1039, 1041, 1059, UC 10, UC 24, fill to load timeout

### [Code 1022 / 1023] Hộp chứa thẻ thải đầy / chưa lắp (1022) hoặc kẹt máng thải thẻ (1023 — UC 11)
- **Tên gốc EN:** DC_READER_EJECT_WASTE_BIN_NOT_PRESENT (1022) / DC_READER_EJECT_WASTE_CHUTE_CLOGGED (1023)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Waste Collection Station | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 11, PDF tr. 185) & Table 5-17 (PDF tr. 195)
- **Mô tả lỗi:** Máy cảnh báo Waste Collection Bin Full or Missing (UC 11): không phát hiện hộp chứa rác thải (1022) hoặc máng xả thẻ bị tắc (1023).
- **Nguyên nhân:** Ngăn chứa thẻ thải đã đầy tràn lên máng xả, lắp hộp rác chưa sát khớp hoặc thẻ thải bị vướng ngang máng.
- **Cách xử lý từng bước:**
  1. Kéo ngăn Waste Drawer ra, đổ bỏ toàn bộ thẻ đã qua sử dụng vào thùng rác nguy hại sinh học (biohazard) và vệ sinh sạch hộp rác (Mục G.11.1, PDF tr. 325).
  2. Kiểm tra bên trong máng xả (waste chute) gỡ bỏ thẻ bị kẹt ngang nếu có.
  3. Đẩy hộp Waste Drawer vào hết khớp; FSE có thể kiểm tra cảm biến rác bằng EVOTerm (JUMP 1 -> DUMP_WASTE).
- **Từ khóa:** 1022, 1023, UC 11, waste bin, waste chute, DUMP_WASTE

### [Code 1046 – 1056] Lỗi quang học TX1/TX3: Trượt hiệu chuẩn, bẩn gần giới hạn hoặc lỗi cảm biến vị trí (UC 8 / UC 9 / UC 30)
- **Tên gốc EN:** TX1/TX3 Fail Cal (1046–1047), Pos Sensor (1048–1050), Near Cal Limits (1051–1052), Not Detected (1053–1054), Ref Out of Range (1055–1056)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Transmittance Optics (TX1 / TX3) | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 8, 9, 30, PDF tr. 185, 188) & Table 5-17 (PDF tr. 196–197)
- **Mô tả lỗi:** UC 9 (1051–1052): quang học TX1/TX3 sắp chạm ngưỡng giới hạn hiệu chuẩn. UC 30 (1046–1050, 1055–1056): trượt hiệu chuẩn/cảm biến vị trí/giá trị tham chiếu ngoài dải. UC 8 (1053–1054): không nhận diện được module TX1/TX3 lúc khởi tạo.
- **Nguyên nhân:** Bụi bẩn, vệt dung dịch bám trên kính quang học TX1/TX3, lỏng cáp quang học hoặc lão hóa LED/module Unified Transmittance Optics.
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Clean Optics và vệ sinh kỹ cả 2 mặt kính của đầu đọc Transmittance Optics bằng cồn sạch (tuyệt đối không dùng thuốc tẩy cho kính quang học!).
  2. FSE: vào EVOTerm (JUMP 1) chạy CAL_TX1, CAL_TX3, TEST_SENSOR_TX1, TEST_SENSOR_TX3 và RUN_WHITE_CARD_TEST (Mục 4.32.1, PDF tr. 129).
  3. Nếu Code 1053/1054 hoặc trượt CAL_TX sau khi vệ sinh kỹ: kiểm tra cáp nối về SHCB và thay cụm Unified Transmittance Optics (Mục 4.31, PDF tr. 126).
- **Từ khóa:** 1046, 1047, 1048, 1049, 1050, 1051, 1052, 1053, 1054, 1055, 1056, UC 8, UC 9, UC 30, TX1, TX3, optics, CAL_TX1

### [Code 1060 / 1061] Mất vị trí hoặc mất gốc Home Carousel khi đang xoay — Hủy toàn bộ thẻ (UC 23)
- **Tên gốc EN:** DC_CARO_HOME_FAILURE_DURING_MOVE (1060) / DC_CARO_POSITION_LOST_DURING_MOVE (1061)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Carousel Positioning (JUMP 1) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 23, PDF tr. 187) & Table 5-17 (PDF tr. 197)
- **Mô tả lỗi:** Máy báo All Card(s) Terminated (UC 23): mâm xoay Carousel bị mất vị trí hoặc kiểm tra Home thất bại trong quá trình chạy, dẫn đến hủy toàn bộ thẻ đang ủ trong Carousel.
- **Nguyên nhân:** Mâm xoay bị trượt bước do kẹt cơ khí nhẹ, hỏng cảm biến quang học Top/Bottom Carousel, lỏng khớp nối trục động cơ Incubator Motor hoặc lỗi ICBM.
- **Cách xử lý từng bước:**
  1. Kiểm tra và lấy toàn bộ các thẻ đã bị hủy trong Carousel ra; chạy lại các mẫu bệnh phẩm bị ảnh hưởng.
  2. FSE: vào EVOTerm (JUMP 2) chạy FUNC_CHECK_CAROUSEL_SENSORS và TEST_CAROUSEL; kiểm tra lịch sử mất bước động cơ trong log.
  3. Chạy lại bài kiểm tra CTEST, CTESTE và căn chỉnh Carousel TCW/TCCW/BCW/BCCW (Mục A.11, PDF tr. 246–257); kiểm tra chổi chống tĩnh điện Anti-static Brush (Mục 4.29.4) và động cơ Incubator Motor.
- **Từ khóa:** 1060, 1061, UC 23, all cards terminated, carousel position lost, CTEST

### [Code 2000 – 2004] Lỗi khởi tạo bộ gia nhiệt (2000) hoặc tốc độ quạt buồng ủ bất thường (2001–2004 — UC 19)
- **Tên gốc EN:** Incubator Heater Not Init (2000) & Heater/Carousel Fan Tach High/Low (2001–2004)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Incubator Fans & Heater (JUMP 2) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 19, PDF tr. 186) & Table 28 (PDF tr. 197)
- **Mô tả lỗi:** Máy báo Incubator Fault (UC 19): bộ gia nhiệt chưa khởi tạo (2000), hoặc vòng quay (tach) của quạt gia nhiệt trên (Heater Fan Top: 2001/2002) hay quạt đáy Carousel (Incubator Fan Bottom: 2003/2004) quá cao/quá thấp.
- **Nguyên nhân:** Quạt buồng ủ bám bụi nặng, kẹt cánh, khô bạc đạn hoặc đứt dây tín hiệu tach nối về bo Incubator Control Board (ICBM).
- **Cách xử lý từng bước:**
  1. Đảm bảo nhiệt độ phòng nằm trong khoảng 15°C – 30°C và chọn Maintenance > Reset.
  2. FSE: vào EVOTerm (JUMP 2) chạy FUNC_CHECK_INCUBATOR_FANS và DUMP_INCUBATOR để đo tốc độ thực của cả 2 quạt.
  3. Kiểm tra vệ sinh hoặc thay Heater Incubator Fan (Top — Mục 4.29.1, PDF tr. 122) hoặc Incubator Fan (Bottom — Mục 4.29.2, PDF tr. 123).
- **Từ khóa:** 2000, 2001, 2002, 2003, 2004, UC 19, incubator fan, tach, FUNC_CHECK_INCUBATOR_FANS

### [Code 2005 – 2013] Nhiệt độ buồng ủ quá cao/thấp, không đạt nhiệt trong 30 phút (2013) hoặc lỗi Thermistor (2010–2011)
- **Tên gốc EN:** Heater/Carousel Therm High/Low/Too Hot (2005–2009), Therm Short/Open (2010–2011), ADC (2012), Warmup Timeout 30m (2013)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Incubator Thermal (JUMP 2) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 28 (Incubator Control Board, PDF tr. 197–198)
- **Mô tả lỗi:** Máy báo Incubator Fault (UC 19) hoặc Hardware Failure (UC 16): nhiệt độ đọc từ thermistor gia nhiệt/Carousel ngoài ngưỡng (2005–2009), ngắn/hở mạch thermistor (2010–2011), lỗi mạch ADC (2012), hoặc buồng ủ không đạt nhiệt độ vận hành sau 30 phút làm ấm (2013).
- **Nguyên nhân:** Nhiệt độ môi trường ngoài dải 15°C–30°C, nắp buồng ủ/cửa hở, hỏng thanh gia nhiệt Incubator Heater Assembly, đứt/chập cảm biến thermistor hoặc lỗi bo ICBM.
- **Cách xử lý từng bước:**
  1. Kiểm tra nhiệt độ phòng (15°C – 30°C), đảm bảo nắp Carousel và User Access Panel đóng kín, chọn Maintenance > Reset.
  2. FSE: vào EVOTerm (JUMP 2) chạy FUNC_CHECK_INCUBATOR_THERMISTORS và DUMP_INCUBATOR để đọc nhiệt độ cả 2 cảm biến và công suất cấp nhiệt.
  3. Kiểm tra cầu chì gia nhiệt (xem Code 2018) và đo điện trở thanh gia nhiệt Incubator Heater Assembly (Mục 4.29.3, PDF tr. 123); nếu Code 2012/2015–2017 (lỗi ADC), kiểm tra thay Incubator Control Board (Mục 4.11).
- **Từ khóa:** 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, UC 19, incubator, 30 min, warmup

### [Code 2018 / 2019 / 2020] Cháy cầu chì gia nhiệt (2018) hoặc cháy cầu chì động cơ Ejector/Carousel (2019–2020 — UC 16)
- **Tên gốc EN:** DC_INC_HEATER_FUSE_BLOWN (2018), DC_INC_MOTOR_FUSE_BLOWN_1 (2019), DC_INC_MOTOR_FUSE_BLOWN_2 (2020)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Incubator Fuses (JUMP 2) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 28 (PDF tr. 198) & Mục 5.1.2 (PDF tr. 154)
- **Mô tả lỗi:** Máy báo Hardware Failure (UC 16): phát hiện cháy cầu chì thanh gia nhiệt buồng ủ (2018), cháy cầu chì động cơ trước khi đẩy thẻ Ejector (2019) hoặc trước khi xoay Carousel (2020).
- **Nguyên nhân:** Quá dòng do chập thanh gia nhiệt, kẹt cứng cơ khí động cơ Ejector/Carousel hoặc sự cố nguồn trên bo ICBM / DC Power Distribution Board.
- **Cách xử lý từng bước:**
  1. Tắt ngay công tắc nguồn AC và kiểm tra cơ khí buồng ủ / Ejector / Carousel xem có bị kẹt cứng trước khi thay cầu chì.
  2. Mở vỏ máy kiểm tra đèn LED báo cầu chì trên DC Power Distribution Board và trên Incubator Control Board (Mục 5.1.2, PDF tr. 154 & Mục 6.8, PDF tr. 211).
  3. Thay đúng thông số cầu chì; bật lại máy và chạy TEST_EJECTOR_MOTOR / TEST_CAROUSEL / FUNC_CHECK_INCUBATOR_THERMISTORS trên EVOTerm (JUMP 2) để kiểm tra không còn chập quá dòng.
- **Từ khóa:** 2018, 2019, 2020, UC 16, fuse blown, heater fuse, motor fuse

### [Code 4000 / 4002 – 4010] Lỗi chu trình hút chân không: Không hút được, rò khí, xả chậm hoặc sai dốc áp suất (UC 25 — Vacuum Fault)
- **Tên gốc EN:** DC_FILLER_NO_VAC (4000), I2C Error (4002), Low/Still Vac (4003–4004), Ambient/Slope/Hold Out of Spec (4006–4010)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Vacuum / Filler Station (JUMP 4) | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 25, PDF tr. 187) & Table 29 (PDF tr. 198)
- **Mô tả lỗi:** Máy cảnh báo Vacuum Fault (UC 25): không tạo được chân không do hở cửa/gioăng/tuột ống (4000), lỗi đọc cảm biến áp suất I2C (4002), hút quá lâu (4003), xả khí quá lâu (4004), áp suất môi trường/độ dốc hút-xả/áp suất giữ ngoài dải (4006–4010).
- **Nguyên nhân:** Gioăng cửa buồng hút chân không bẩn/nứt, cửa Filler chưa đóng khít, tuột/gập ống dẫn khí, kẹt van 3 ngả (3-Way Filler Valve), hoặc hỏng bơm chân không/dây bơm.
- **Cách xử lý từng bước:**
  1. Vệ sinh sạch buồng Vacuum Chamber và toàn bộ gioăng cao su quanh cửa Filler; kiểm tra kỹ xem gioăng có bị rách, chai cứng hay dính cặn muối không.
  2. Chạy tự kiểm tra chân không trên màn hình: Maintenance > Diagnostics > Vacuum Test.
  3. FSE: vào EVOTerm (JUMP 4) chạy DUMP_VAC, TEST_VACUUM và LEAK_CHECK 0..4 để khoanh vùng rò khí (Chamber vs 3-Way Valve vs Proportional Valve).
  4. Kiểm tra tình trạng lớp cách điện dây nguồn bơm chân không theo CSN 2026-1456-0 (thay cụm bơm P/N 6208834 nếu hỏng cách điện!) và kiểm tra van 3-Way Filler Valve (Mục 4.38).
- **Từ khóa:** 4000, 4002, 4003, 4004, 4006, 4007, 4008, 4009, 4010, UC 25, vacuum, LEAK_CHECK, DUMP_VAC

### [Code 4005 / 4025] Lỗi phần cứng cảm biến áp suất chân không (4005) hoặc cần học lại hệ thống chân không (4025 — UC 29)
- **Tên gốc EN:** DC_FILLER_PRESSURE_SENSOR_HW_FAILURE (4005) / DC_FILLER_SYSTEM_TEACH_FAILURE (4025)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Vacuum Hardware / Pressure Sensor (JUMP 4) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 29, PDF tr. 188) & Table 29 (PDF tr. 198–199)
- **Mô tả lỗi:** Máy báo Vacuum Hardware Error (UC 29): cảm biến áp suất không trả tín hiệu đo (4005) hoặc bộ hút chân không cần thực hiện khởi tạo học thông số (4025).
- **Nguyên nhân:** Hỏng cảm biến áp suất trên Vacuum/Sealer Board (VSCB), lỏng cáp nối hoặc sau khi thay cụm chân không/bo VSCB chưa chạy hiệu chuẩn áp suất (CAL_VAC).
- **Cách xử lý từng bước:**
  1. Thực hiện Maintenance > Reset để kiểm tra lại.
  2. FSE: vào EVOTerm (JUMP 4) kiểm tra giá trị áp suất hiện tại bằng lệnh PR $CUR_MILLI_PSI và chạy INIT_VAC.
  3. Thực hiện hiệu chuẩn lại cảm biến áp suất bằng lệnh CAL_VAC (Mục 5.7.8, PDF tr. 177) rồi chạy CYCLE_VAC để kiểm tra báo "Vacuum Filler Cycle SUCCESSFUL".
  4. Nếu cảm biến vẫn không đọc được (4005), kiểm tra thay bo Vacuum/Sealer Board (Mục 4.9, PDF tr. 93).
- **Từ khóa:** 4005, 4025, UC 29, pressure sensor, CAL_VAC, VSCB

### [Code 4011 – 4015 / 4018 – 4019] Lỗi dây nhiệt cắt ống Sealer: Đứt dây (4011), quá dòng/thấp dòng hoặc sai điện áp (UC 20 — Sealer Fault)
- **Tên gốc EN:** DC_SEALER_NO_WIRE_DETECTED (4011), Under/Over Current (4012, 4018–4019), Out of Voltage (4013–4014), Not Init (4015)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Card Sealer Hot Wire (JUMP 4) | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 23 (UC 20, PDF tr. 187) & Table 29 (PDF tr. 199)
- **Mô tả lỗi:** Máy báo Sealer Fault (UC 20): hở mạch/đứt dây nhiệt cắt ống (4011), dây nhiệt không đạt cường độ dòng chuẩn (4012), sai điện áp (4013–4014), quá dòng (4018) hoặc tụt dòng khi đang cắt (4019).
- **Nguyên nhân:** Đứt hoặc cháy bám nhựa nặng trên dây nhiệt Sealer Hot Wire, lỏng tiếp điểm kẹp dây nhiệt, hoặc lỗi mạch cấp nguồn dây nhiệt trên bo Vacuum/Sealer Board (VSCB).
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Reset để kiểm tra lại.
  2. FSE: tắt nguồn AC (cẩn thận dây nhiệt còn nóng!), mở kiểm tra Sealer Hot Wire xem có bị đứt, chảy nhựa bám hay lỏng ốc giữ dây không.
  3. Thay Sealer Hot Wire theo Mục 4.42 (PDF tr. 147) nếu đứt/mòn.
  4. Vào EVOTerm (JUMP 4) chạy TEST_SEALER_HEAT và READ_SEALER_CURRENT để kiểm tra dòng cắt nằm đúng ngưỡng chuẩn; nếu vẫn lỗi ADC/DAC (4021–4023), kiểm tra thay bo VSCB.
- **Từ khóa:** 4011, 4012, 4013, 4014, 4015, 4018, 4019, UC 20, sealer wire, TEST_SEALER_HEAT, READ_SEALER_CURRENT

### [Code 5000 – 5005] Lỗi bo mặt trước: Không khóa/mở được cửa Load Door hoặc User Access Panel (UC 13 / UC 27)
- **Tên gốc EN:** DC_LOAD_DOOR/USER_PANEL_LOCK/UNLOCK_FAILURE (5000–5003) & LOCK_WHILE_OPEN (5004–5005)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Front Panel / Door Locks (JUMP 5) | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 30 (Front Controller Board, PDF tr. 199)
- **Mô tả lỗi:** Code 5000–5003 (UC 13 — Error): bo Front Controller không khóa hoặc mở khóa được cửa Load Door / User Access Panel. Code 5004–5005 (UC 27 — Warning): lệnh khóa cửa bị từ chối vì cửa chưa đóng kín.
- **Nguyên nhân:** Cửa còn mở hở khi máy gửi lệnh khóa (5004–5005), kẹt chốt cơ khí Solenoid, hỏng cảm biến đóng cửa hoặc lỗi Front Controller Board.
- **Cách xử lý từng bước:**
  1. Đóng sát cả cửa Load Door và nắp User Access Panel; chọn Maintenance > Reset.
  2. FSE: vào EVOTerm (JUMP 5) chạy DUMP_DOOR_SENSORS, LOCK_DOOR 0/1 và UNLOCK_DOOR 0/1 để xác định lỗi cảm biến cửa hay cuộn hút Solenoid.
  3. Kiểm tra cáp về Front Controller Board (Mục 4.12, PDF tr. 98) và thay cụm Solenoid tương ứng (Mục 4.43–4.44) nếu hỏng.
- **Từ khóa:** 5000, 5001, 5002, 5003, 5004, 5005, UC 13, UC 27, front panel, JUMP 5

### [Code 5006 – 5011] Lỗi đèn LED trạng thái hệ thống (SSI), đèn cửa Load Door hoặc đèn cửa Vacuum (UC 14 / UC 27)
- **Tên gốc EN:** DC_SSI/LOAD_DOOR/VAC_DOOR_LED_BROKEN (5006–5008) & LED Hardware Init Fail (5009–5011 — UC 14)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Status LED Indicators (JUMP 5) | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 22 (PDF tr. 183), Table 23 (UC 14, PDF tr. 185) & Table 30 (PDF tr. 199)
- **Mô tả lỗi:** Máy báo Indicator Fault (UC 14 — Code 509–511 / 5009–5011) hoặc Software Warning (UC 27 — Code 506–508 / 5006–5008): mất đèn LED chỉ thị trạng thái SSI, đèn cửa Load Door hoặc đèn cửa Vacuum Door.
- **Nguyên nhân:** Lỏng cáp nối từ Front Controller Board tới SSI Board / Load Door Illumination Board / Filler Door Illumination Board, hoặc hỏng mạch LED.
- **Cách xử lý từng bước:**
  1. Thực hiện Maintenance > Reset.
  2. FSE: vào EVOTerm (JUMP 5) chạy INIT_FRONT_PANEL và test từng cụm LED bằng lệnh SET_LED_COLOR <0|1|2> <1..5> 0 (0=SSI, 1=Load Door, 2=Vacuum Door).
  3. Kiểm tra cáp và thay thế bo LED hỏng tương ứng: SSI Board (Mục 4.13), Filler Door Illumination Board (Mục 4.14) hoặc Load Door Illumination Board (Mục 4.15).
- **Từ khóa:** 506, 507, 508, 509, 510, 511, 5006, 5007, 5008, UC 14, LED, SET_LED_COLOR

### [Code 60001 – 60015] Lỗi ngoại lệ Firmware PCBA: Panic Reset, Hard Fault, Watchdog, Lỗi đọc/ghi tệp & Incubus (UC 1 / UC 16)
- **Tên gốc EN:** General Detail Codes: NV Default (60001), Panic/Bus/Hard Fault/Heap (60002–60008), FS R/W (60009–60010, 60013), Watchdog (60011), Incubus Comm (60014–60015)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Firmware / PCBA Exception | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Table 26 (General Detail Codes, PDF tr. 190–191) & Mục 5.5 (PDF tr. 158–160)
- **Mô tả lỗi:** Một trong 5 bo mạch vừa tự khởi động lại do ngoại lệ phần mềm/bộ nhớ/bus/watchdog (60002–60008, 60011), lỗi đọc/ghi tệp hệ thống (60009–60010, 60013), hết heap chính (60012 — UC 27), hoặc mất kết nối giao tiếp giữa SHCB và Incubator Board (60014–60015 — UC 16).
- **Nguyên nhân:** Nhiễu nguồn, lỗi firmware, thẻ nhớ/bộ nhớ lỗi hoặc lỏng cáp Incubus nối giữa Smart Head Control Board (SHCB) và Incubator Control Board (ICBM).
- **Cách xử lý từng bước:**
  1. Chọn Maintenance > Reset trên màn hình cảm ứng.
  2. Với Code 60014 / 60015: tắt nguồn AC và kiểm tra kỹ cáp kết nối trực tiếp giữa bo SHCB và bo Incubator Control Board.
  3. FSE: thu thập ngay Firmware Logs tại D:\biomerieux\data\EvoListener\log\InstrumentFiles và chạy Data Collector Tool (D:\biomerieux\programs\VITEK\support\data_collection.bat — chạy quyền Administrator) để gửi GCS phân tích nếu lỗi lặp lại.
  4. Kiểm tra phiên bản Firmware bằng lệnh VER và cập nhật lên phiên bản mới nhất nếu có bản vá.
- **Từ khóa:** 60001, 60002, 60004, 60007, 60011, 60014, 60015, UC 1, panic, watchdog, data_collection

### [Code CSN 2026-1456-0] Chập dây nguồn bơm chân không VITEK® COMPACT PRO — Cháy cầu chì 10A AC / Hỏng TRIAC Board
- **Tên gốc EN:** CSN 2026-1456-0 — VITEK® COMPACT PRO Vacuum Pump Wiring Insulation Damage (P/N 6208834)
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Vacuum Pump / AC Power & TRIAC | **Mức độ:** critical | **Tài liệu:** CSN 2026-1456-0 & VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Mục 4.37 Vacuum Pump (PDF tr. 138)
- **Mô tả lỗi:** Máy mất nguồn đột ngột, cháy cầu chì 10A trên AC Power Distribution Board, nhảy UPS/aptomat phòng xét nghiệm hoặc hỏng bo Vacuum Tri-AC Board và bơm chân không khi khởi động máy mới hoặc đang chạy.
- **Nguyên nhân:** Lớp cách điện dây nguồn bơm chân không bị cọ mòn/rách do rung động trong quá trình vận chuyển hoặc khi bơm vận hành (các máy đã lắp chưa có thiết kế cố định định tuyến dây mới).
- **Cách xử lý từng bước:**
  1. BẮT BUỘC kiểm tra trực quan toàn bộ lớp cách điện dây nguồn bơm chân không trước khi cấp điện máy mới lắp và trong mọi kỳ bảo dưỡng PM.
  2. Nếu phát hiện bất kỳ vết mòn/rách cách điện nào: TUYỆT ĐỐI KHÔNG VẬN HÀNH MÁY.
  3. Thay mới toàn bộ cụm bơm chân không (P/N 6208834) theo Mục 4.37 (PDF tr. 138–141); nếu đã xảy ra chập mạch, kiểm tra thêm cầu chì 10A trên AC Power Distribution Board (Mục 4.5) và Vacuum Tri-AC Board (Mục 4.10).
- **Từ khóa:** CSN 2026-1456-0, 6208834, vacuum pump, wiring, 10A fuse, TRIAC, compact pro

### [Code EVOTERM / LOGS] Quy trình đăng nhập bmx_admin, dùng EVOTerm (JUMP 0/1/2/4/5) & Thu thập Log chuẩn FSE
- **Tên gốc EN:** EVOTerm Diagnostic Commands, Board Jump Table & Data Collector / SD Card Logs
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Internal PC / Diagnostics | **Mức độ:** info | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Mục 5.3–5.7 (PDF tr. 157–168)
- **Mô tả lỗi:** Cần truy cập chẩn đoán chuyên sâu Firmware 5 bo mạch, kiểm tra sức khỏe phân hệ hoặc trích xuất log gửi GCS.
- **Nguyên nhân:** Thao tác FSE chuẩn khi xử lý lỗi phần cứng/phần mềm trên máy tính tích hợp (Internal PC) của VITEK® COMPACT PRO.
- **Cách xử lý từng bước:**
  1. Đăng xuất Windows (Start > gõ "logoff") và đăng nhập tài khoản bmx_admin bằng Complex Password of the Month lấy trên GCS Portal (tuyệt đối KHÔNG cấp cho khách hàng).
  2. Mở EVOTerm trên Desktop (hoặc D:\biomerieux\programs\EvoTerm\EvoTerm.exe), gõ LOGIN [Field Service Login], rồi dùng lệnh JUMP để chuyển bo: JUMP 0 (Sample Prep), JUMP 1 (SHCB), JUMP 2 (Incubator), JUMP 4 (Vacuum/Sealer), JUMP 5 (Front Controller).
  3. Chạy 3 lệnh chẩn đoán vàng: SUBSYS_HEALTH, SUBSYS_STATUS và COLD (soft reset). Gõ WORDS hoặc <lệnh> ? để tra cứu nhanh 500+ lệnh DML.
  4. Thu thập log: chạy quyền Administrator tệp D:\biomerieux\programs\VITEK\support\data_collection.bat (lưu kết quả tại D:\biomerieux\data\V2S\support — có chứa PHI) VÀ copy riêng Firmware logs tại D:\biomerieux\data\EvoListener\log\InstrumentFiles (Data Collector KHÔNG tự gom Firmware logs!).
  5. Khi GCS yêu cầu log thẻ SD (FW 1.01.00.01): đảm bảo không có thẻ đang chạy → EVOTerm gõ SET_USB_FLASH_DRIVE → nén zip log từ USB Drive → xóa zip trên SD → chuột phải Eject SD card để máy tự reboot.
- **Từ khóa:** EVOTerm, bmx_admin, JUMP, SUBSYS_HEALTH, data_collection, SET_USB_FLASH_DRIVE, logs

### [Code INT-BARCODE] Thông báo Can thiệp khi đọc mã vạch (Không đọc được mã Cassette / Mã thẻ / Sai khớp)
- **Tên gốc EN:** Cassette / Card Bar Code Unreadable or Mismatch — [Intervention Screen — Bar Code Reading]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Barcode Reader | **Mức độ:** info | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 101
- **Mô tả lỗi:** Trong bước nạp, đầu đọc nội bộ không đọc được mã vạch cassette (Cassette Bar Code Unreadable), không đọc được mã thẻ ở Slot X (Card [X] Bar Code Unreadable) hoặc mã thẻ không khớp với Virtual Cassette (Card [X] Bar Code Mismatch).
- **Nguyên nhân:** 1. Nhãn mã vạch trên thẻ/cassette bị xước, mờ, dính giọt nước muối hoặc đặt ngược mặt thẻ. 2. Khai báo nhầm mã vạch trên Smart Carrier Station (SCS).
- **Cách xử lý từng bước:**
  1. Đọc hướng dẫn trên màn hình Can thiệp trước khi hết thời gian đếm ngược (Timeout).
  2. Đối với lỗi không đọc được mã Cassette/Thẻ: nhập chính xác số mã vạch in trên cassette hoặc thẻ vào màn hình (chế độ Setup Post Entry) hoặc chọn Skip để bỏ qua thẻ lỗi đó mà vẫn giữ các thẻ hợp lệ khác trong cassette.
  3. Đối với lỗi Mismatch (Virtual Cassette): kiểm tra đối chiếu kỹ vị trí thẻ thực tế với hồ sơ bệnh nhân để tránh tráo mẫu, sau đó chọn giữ đúng hoặc loại bỏ thẻ sai khớp.
- **Từ khóa:** vitek2, vitek2-compact, int-barcode, intervention, barcode, unreadable, mismatch, virtual cassette

### [Code INT-FILL] Thông báo Can thiệp khi Hút thẻ (Ít khe trống / Tủ ủ chưa sẵn sàng / Cửa Filler mở / Hút lỗi)
- **Tên gốc EN:** Limited Slots / Incubator Not Ready / Fill Door Open / Fill Failure — [Intervention Screen — During Filling]
- **Model:** VITEK® 2 Compact
- **Phân hệ:** Vacuum / Filling Station | **Mức độ:** info | **Tài liệu:** VITEK 2 Compact Instrument User Manual (040436-04, 2025-08) — Trang 100
- **Mô tả lỗi:** Màn hình hiển thị các thông báo Can thiệp (Intervention) trong lúc hút thẻ: Limited Slots in Carousel (còn ít khe trống), Incubator Not Ready (buồng ủ chưa đạt 35.5°C), Fill Door Open (cửa buồng hút đang mở), hoặc Fill Failure – Discard All Cards.
- **Nguyên nhân:** 1. Buồng ủ vừa bật nguồn chưa đủ ấm (Incubator Not Ready). 2. Số khe trống Carousel ít hơn 10 khe. 3. Cửa Filler chưa đóng kín hoặc chu trình chân không thất bại.
- **Cách xử lý từng bước:**
  1. Incubator Not Ready: Chờ buồng ủ đạt nhiệt độ chuẩn 35.5°C (thường 15–30 phút sau khi bật máy) rồi mới bấm Start Fill.
  2. Limited Slots: Kiểm tra số lượng thẻ trong cassette không vượt quá số khe trống hiện còn trên màn hình.
  3. Fill Door Open: Đóng chặt cửa buồng Filler rồi bấm Start Fill lại.
  4. Fill Failure – Discard All Cards: Bắt buộc loại bỏ toàn bộ thẻ trong cassette, vệ sinh gioăng cửa Filler và kiểm tra áp suất hút.
- **Từ khóa:** vitek2, vitek2-compact, int-fill, intervention, fill, incubator not ready, fill door open, limited slots

### [Code IOLAN SDS1 / LIS] Mất kết nối LIS / Không tìm thấy IP hộp chuyển đổi Perle IOLAN SDS1 (Reset 3–10s vs 25s)
- **Tên gốc EN:** Appendix I — Troubleshooting Perle IOLAN SDS1 & TruePort Virtual COM / Easy Config Wizard
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** LIS Connectivity / IOLAN SDS1 | **Mức độ:** warning | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Phụ lục I.4 Troubleshooting IOLAN SDS1 (PDF tr. 355–361)
- **Mô tả lỗi:** VITEK® COMPACT PRO mất truyền kết quả sang LIS qua cổng RS232/IOLAN SDS1, không ping được hoặc quên địa chỉ IP của hộp IOLAN.
- **Nguyên nhân:** Sai cấu hình IP mạng bệnh viện, mất dịch vụ Perle TruePort Virtual COM, sai cài đặt BCI LINK hoặc IOLAN bị treo/lệch cấu hình.
- **Cách xử lý từng bước:**
  1. Đăng nhập Windows bằng tài khoản bmx_admin (LabAdmin KHÔNG hỗ trợ cấu hình IOLAN), kiểm tra nguồn IOLAN (chờ ~90 giây khởi động), cáp mạng LAN và cáp RS232 nối LIS.
  2. Kiểm tra log BCI tại D:\biomerieux\programs\BCILink\BciRoot\traces (thư mục traces chứ không phải logs!) và gửi bản tin test từ BCI LINK.
  3. Reset mặc định bioMérieux bằng nút cứng (CẢNH BÁO: KHÔNG giữ quá 10 giây nếu muốn giữ mặc định bioMérieux!): giữ nút Reset từ 3 đến 10 giây đến khi đèn Power/Ready chuyển từ xanh lá tĩnh sang nhấp nháy cam rồi thả ra.
  4. Nếu không biết IP / không truy cập được qua mạng: rút cáp mạng → nhấn giữ nút Reset ĐÚNG 25 giây → chờ 60 giây đến khi đèn Power=Xanh, Link=Cam, Activity=Nhấp nháy xanh → cắm lại cáp mạng → mở Perle Easy Config Wizard trên Start Menu để gán lại IP mới.
- **Từ khóa:** IOLAN, SDS1, LIS, TruePort, BCI, Easy Config Wizard, 25 seconds

### [Code RSBR / BITLOCKER] Khôi phục ảnh hệ thống (RSBR / BRT V1.1) & Mở khóa / Bật lại BitLocker ổ F:
- **Tên gốc EN:** Appendix B & C — Full System Image Restore (RSBR / BRT V1.1) & BitLocker Drive F:
- **Model:** VITEK® COMPACT PRO
- **Phân hệ:** Backup, Restore & BitLocker | **Mức độ:** critical | **Tài liệu:** VITEK® COMPACT PRO Service Manual (062903-03, 2026-05) — Phụ lục B & C (RSBR / BRT V1.1 & BitLocker, PDF tr. 262–293)
- **Mô tả lỗi:** Máy tính tích hợp lỗi Windows / phần mềm cần nạp lại Full System Image (RSBR hoặc USB BRT V1.1), hoặc gặp lỗi mã hóa BitLocker sau khi khôi phục Disk 0.
- **Nguyên nhân:** Hỏng hệ điều hành Windows tích hợp, cập nhật lỗi hoặc cần khôi phục ảnh gốc; khi chỉ khôi phục Disk 0, ổ dữ liệu F: sẽ cần mở khóa và cấu hình lại BitLocker.
- **Cách xử lý từng bước:**
  1. Luôn sao lưu hệ thống/log trước khi Reimage (vì reimage sẽ xóa sạch log gần nhất).
  2. Khôi phục qua RSBR: đăng nhập bmx_admin → vào G:\RSBR → chuột phải [Silent]-RebootToRestore.cmd chọn Run as Administrator → cắm BitLocker Recovery USB Drive khi được yêu cầu.
  3. Khôi phục qua USB BRT V1.1: tắt nguồn máy → cắm USB BRT vào cổng USB phía sau dưới bên phải → bật nguồn và nhấn <F7> vào Boot Menu → nhập BIOS Security Password từ GCS Portal → chọn UEFI OS (BRT Tool).
  4. BẮT BUỘC sau khi chỉ re-image Disk 0: thực hiện Drive F: Unlock/Turn Off BitLocker (Mục C.2, PDF tr. 289) rồi chạy lại Enabling BitLocker (Mục C.1, PDF tr. 281); kiểm tra trạng thái mã hóa bằng D:\biomerieux\programs\SysAdmin\BitLocker\status.bat (Volume G không mã hóa) và test lại kết nối LIS.
- **Từ khóa:** RSBR, BRT, BitLocker, F7, Drive F, status.bat, restore, reimage

## HỆ THỐNG: BACT/ALERT® 3D (66 mã lỗi)

### [Code 1] Lỗi mất nguồn tại Module ủ (Incubation Module)
- **Tên gốc EN:** POWER FAULT IN INCUBATION MODULE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Incubator / Thermal | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Module ủ bị mất nguồn điện đột ngột hoặc không được cấp nguồn; màn hình Control Module báo Fault Code 1 và các ngăn ủ thuộc module đó ngừng đọc/lắc.
- **Nguyên nhân:** 1. Dây nguồn phía sau Module ủ bị lỏng, tuột hoặc chưa cắm chắc. 2. Công tắc nguồn ở góc trên bên trái mặt sau Module ủ đang tắt (OFF). 3. Mất điện lưới/ổ cắm không có điện, nhảy CB hoặc đứt cầu chì nguồn bên trong Module ủ.
- **Cách xử lý từng bước:**
  1. Kiểm tra dây cáp nguồn phía sau Module ủ bị lỗi, đảm bảo cắm chặt vào cả máy và ổ cắm/UPS.
  2. Kiểm tra công tắc nguồn mặt sau Module ủ đang ở vị trí BẬT (ON).
  3. Kiểm tra ổ cắm điện và aptomat (CB) phòng xét nghiệm; thử cắm nguồn dự phòng/UPS nếu cần.
  4. Nếu không thể khôi phục nguồn nhanh trong vòng 1 giờ, thực hiện chuyển toàn bộ chai đang ủ sang Module hoạt động khác (chế độ Relocation: Ctrl + F10) hoặc cấy chuyển kiểm tra (subculture) các chai gián đoạn đọc > 1 giờ.
  5. Nếu đã có điện vào nhưng Module vẫn không khởi động -> kiểm tra cầu chì/bộ nguồn Power Supply theo Service Manual (Chapter 6) và báo kỹ sư bảo trì.
- **Từ khóa:** bactalert3d, instrument-fault, 1, power, nguon, incubation, fuse

### [Code 2] Mất kết nối giao tiếp với Module ủ
- **Tên gốc EN:** COMMUNICATION LOST WITH INCUBATION MODULE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Control Module không nhận được phản hồi dữ liệu từ một hoặc nhiều Incubation Module; các ngăn thuộc module đó chuyển trạng thái mất kết nối.
- **Nguyên nhân:** 1. Cáp giao tiếp RS-485 / cáp liên kết giữa Control Module và Incubation Module bị lỏng, gãy chân hoặc tiếp xúc kém. 2. Module ủ bị mất nguồn hoặc treo vi điều khiển. 3. Lỗi đầu nối kết thúc mạng (Terminator) hoặc bo mạch giao tiếp (Comm board).
- **Cách xử lý từng bước:**
  1. Kiểm tra đèn nguồn của Incubation Module bị mất kết nối (đảm bảo Module vẫn đang bật nguồn bình thường).
  2. Kiểm tra toàn bộ dây cáp liên kết (Interconnect cable) và đầu nối Terminator phía sau Control Module và các Incubation Module; rút ra cắm lại chắc chắn.
  3. Thực hiện tắt và khởi động lại (Power cycle) Incubation Module bị lỗi nếu cáp kết nối bình thường.
  4. Nếu mất kết nối kéo dài > 1 giờ, dùng chế độ Relocation (Ctrl + F10) chuyển các chai sang Module khác đang hoạt động.
  5. Liên hệ kỹ thuật viên kiểm tra cáp liên kết, địa chỉ ID module và bo mạch giao tiếp theo Service Manual.
- **Từ khóa:** bactalert3d, instrument-fault, 2, communication, cable, rs485, ket noi

### [Code 3] Nhiệt độ Module ủ quá cao
- **Tên gốc EN:** INCUBATION MODULE TEMPERATURE IS TOO HIGH
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Incubator / Thermal | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Nhiệt độ buồng ủ của Incubation Module vượt ngưỡng trên cho phép (chuẩn 36.0°C ± 1.5°C). Có nguy cơ làm chết vi sinh vật nhạy nhiệt trong chai cấy máu.
- **Nguyên nhân:** 1. Nhiệt độ phòng xét nghiệm quá nóng (> 30°C) hoặc máy đặt sát tường/nguồn nhiệt làm bí khí tản nhiệt. 2. Lưới lọc bụi hoặc quạt tản nhiệt/quạt đối lưu bên trong Module ủ bị bám bụi dày hoặc ngừng quay. 3. Hỏng cảm biến nhiệt độ (Thermistor) hoặc mạch điều khiển gia nhiệt (Heater relay kẹt đóng).
- **Cách xử lý từng bước:**
  1. Kiểm tra ngay nhiệt độ môi trường phòng xét nghiệm (điều hòa hoạt động ổn định, khuyến nghị 15–30°C).
  2. Kiểm tra khoảng thoáng phía sau máy (tối thiểu 10–15 cm) và vệ sinh sạch lưới lọc bụi quạt gió.
  3. Vào màn hình Temperature Status theo dõi xem nhiệt độ có giảm dần về 36.0°C trong 15–30 phút không.
  4. Nếu nhiệt độ tiếp tục cao bất thường (> 38°C) -> nhanh chóng chuyển các chai cấy máu sang Module khác an toàn (Ctrl + F10) để bảo vệ mẫu bệnh nhân.
  5. Kiểm tra quạt đối lưu, cảm biến nhiệt và bo điều khiển nhiệt (Heater/Thermal PCB) theo Service Manual.
- **Từ khóa:** bactalert3d, instrument-fault, 3, temperature, high, nhiet do, overheat, fan

### [Code 4] Nhiệt độ Module ủ quá thấp
- **Tên gốc EN:** INCUBATION MODULE TEMPERATURE IS TOO LOW
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Incubator / Thermal | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Nhiệt độ bên trong Incubation Module giảm xuống dưới ngưỡng cho phép (dưới ~34.5°C), có thể làm chậm thời gian phát hiện dương tính (TTD).
- **Nguyên nhân:** 1. Ngăn kéo (Drawer) bị mở quá lâu hoặc đóng không khít hoàn toàn. 2. Máy vừa mới bật nguồn sau thời gian tắt dài nên chưa đủ thời gian làm ấm (warm-up). 3. Nhiệt độ phòng quá lạnh hoặc gió điều hòa thổi trực tiếp vào mặt trước máy. 4. Lỗi thanh gia nhiệt (Heater), cầu chì nhiệt hoặc quạt tuần hoàn khí nóng.
- **Cách xử lý từng bước:**
  1. Kiểm tra tất cả các ngăn kéo (Drawer) của Module đã được đóng kín hoàn toàn chưa.
  2. Nếu máy vừa bật nguồn hoặc vừa mở ngăn lâu, chờ 30–45 phút để nhiệt độ tự hồi phục về 36.0°C và kiểm tra lại Temperature Log.
  3. Kiểm tra xem luồng gió lạnh từ máy lạnh có thổi trực tiếp vào thân máy không.
  4. Nếu nhiệt độ vẫn không tăng sau 45 phút -> chuyển các chai sang Module khác đang ổn định nhiệt và kiểm tra điện trở bộ gia nhiệt (Heater assembly) & mạch điều khiển nhiệt.
- **Từ khóa:** bactalert3d, instrument-fault, 4, temperature, low, nhiet do, heater, drawer

### [Code 5] Đấu nối cáp Module ủ không đúng cấu hình
- **Tên gốc EN:** INCORRECT INCUBATION MODULE CONNECTION
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống phát hiện thứ tự hoặc địa chỉ đấu nối vật lý của các Incubation Module không khớp với cấu hình đã khai báo trên Control Module.
- **Nguyên nhân:** 1. Cáp liên kết giữa các Module bị cắm nhầm cổng (In/Out) hoặc đổi thứ tự module sau khi di chuyển/bảo trì. 2. Công tắc cài đặt địa chỉ Module (DIP switch / Module ID) bị đặt trùng hoặc sai. 3. Thiếu hoặc sai vị trí đầu nối Terminator cuối chuỗi.
- **Cách xử lý từng bước:**
  1. Tắt nguồn hệ thống an toàn trước khi kiểm tra cáp kết nối phía sau.
  2. Kiểm tra sơ đồ đi dây nối tiếp (daisy-chain) từ Control Module sang từng Incubation Module theo đúng thứ tự A, B, C... và đảm bảo đầu Terminator nằm ở Module cuối cùng.
  3. Kiểm tra lại mã địa chỉ (Address switch) trên từng Incubation Module không bị trùng lặp.
  4. Bật nguồn lại theo đúng trình tự (Incubation Modules trước, Control Module sau) và xác nhận lỗi đã xóa.
- **Từ khóa:** bactalert3d, instrument-fault, 5, connection, module, address, terminator

### [Code 6] Lỗi động cơ bước (Stepper Motor) tại Module ủ
- **Tên gốc EN:** INCUBATION MODULE STEPPER MOTOR FAULT
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Agitation / Rocking | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Cơ cấu truyền động lắc (Agitation/Rocking) của Incubation Module báo lỗi động cơ bước; các khay chai không lắc đúng nhịp hoặc dừng lắc.
- **Nguyên nhân:** 1. Vật cản cơ học (chai rơi, nhãn dán bong, dị vật) làm kẹt hành trình lắc của khay ngăn kéo. 2. Dây đai truyền động (Belt), khớp nối trục hoặc cảm biến vị trí (Home/Opto sensor) bị trượt/bẩn. 3. Hỏng động cơ bước (Stepper motor) hoặc mạch lái động cơ (Motor driver PCB).
- **Cách xử lý từng bước:**
  1. Mở từng ngăn kéo thuộc Module báo lỗi, kiểm tra kỹ có chai đặt lệch, nắp chai kẹt hoặc dị vật rơi xuống đáy khoang lắc không.
  2. Đóng kín tất cả ngăn kéo, quan sát xem cơ cấu lắc có hoạt động trơn tru và phát ra tiếng kêu bất thường (kẹt cơ khí) không.
  3. Vào Menu Diagnostics kiểm tra cảm biến vị trí lắc và lệnh chạy thử Motor.
  4. Nếu lỗi vẫn lặp lại -> di chuyển các chai cấy máu sang Module khác để đảm bảo điều kiện lắc liên tục (đặc biệt quan trọng cho vi khuẩn hiếu khí) và liên hệ kỹ sư kiểm tra motor/dây đai/bo điều khiển.
- **Từ khóa:** bactalert3d, instrument-fault, 6, stepper, motor, agitation, lac, mechanical

### [Code 10] Lỗi nguồn điện tại Control Module (Bộ điều khiển)
- **Tên gốc EN:** CONTROLLER MODULE POWER FAULT
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Bộ điều khiển trung tâm (Control Module) ghi nhận sự cố mất điện nguồn chính hoặc sụt áp bất thường (chuyển sang nguồn UPS dự phòng).
- **Nguyên nhân:** 1. Mất điện lưới phòng xét nghiệm hoặc phích cắm nguồn Control Module bị lỏng. 2. Ổ cắm điện/UPS cấp nguồn cho Control Module bị ngắt hoặc quá tải. 3. Bộ nguồn nội bộ (Power Supply) của Control Module không ổn định.
- **Cách xử lý từng bước:**
  1. Kiểm tra nguồn điện lưới phòng xét nghiệm và kiểm tra dây nguồn cắm vào mặt sau Control Module & UPS.
  2. Kiểm tra đèn trạng thái trên bộ lưu điện UPS (xem đang chạy điện lưới hay chạy ắc quy).
  3. Đảm bảo các dây nối không bị lỏng và không cắm chung thiết bị công suất lớn gây sụt áp.
  4. Sau khi nguồn ổn định, kiểm tra lại đồng hồ hệ thống và trạng thái đọc dữ liệu của tất cả chai đang ủ.
- **Từ khóa:** bactalert3d, instrument-fault, 10, controller, power, ups, nguon

### [Code 11] Dung lượng ắc quy UPS không đủ (Pin UPS yếu)
- **Tên gốc EN:** INSUFFICIENT CHARGE IN UPS
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống cảnh báo bộ lưu điện UPS tích hợp/kết nối có mức sạc quá thấp, không đủ duy trì bảo vệ dữ liệu nếu xảy ra mất điện.
- **Nguyên nhân:** 1. Hệ thống vừa trải qua sự cố mất điện nên ắc quy UPS chưa kịp sạc đầy lại. 2. Ắc quy bên trong UPS đã chai/lão hóa (thường sau 2–3 năm sử dụng) không còn giữ điện. 3. Dây tín hiệu giao tiếp UPS hoặc mạch sạc UPS bị lỗi.
- **Cách xử lý từng bước:**
  1. Kiểm tra đảm bảo UPS đang được cắm vào nguồn điện lưới ổn định và nút nguồn UPS đang bật.
  2. Nếu vừa mới mất điện, để máy cắm điện sạc liên tục ít nhất 8–12 giờ rồi kiểm tra xem cảnh báo có tự hết không.
  3. Thực hiện sao lưu cơ sở dữ liệu (Backup) ngay để đề phòng mất điện đột ngột.
  4. Nếu cảnh báo kéo dài sau khi đã sạc đầy -> lên kế hoạch thay thế ắc quy UPS mới theo Service Manual.
- **Từ khóa:** bactalert3d, instrument-fault, 11, ups, battery, ac quy, power

### [Code 12] Lỗi kết nối truyền thông với hệ thống LIS / Middleware
- **Tên gốc EN:** LIS COMMUNICATION FAULT
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** BACT/ALERT 3D không gửi được kết quả dương tính/âm tính sang LIS (hoặc MYLA / MAESTRIA / BCI) hoặc không nhận được dữ liệu chỉ định.
- **Nguyên nhân:** 1. Cáp mạng/cáp RS-232 nối giữa Control Module và máy tính LIS/BCI bị lỏng hoặc đứt. 2. Phần mềm giao tiếp phía LIS / BCI / MYLA bị dừng dịch vụ hoặc treo. 3. Sai cấu hình thông số cổng truyền (Baud rate, Port, IP, giao thức).
- **Cách xử lý từng bước:**
  1. Kiểm tra cáp kết nối vật lý (RS-232 hoặc Ethernet) ở cả hai đầu BACT/ALERT 3D và máy chủ LIS / BCI / MAESTRIA.
  2. Kiểm tra phần mềm trung gian (BCI / MYLA / MAESTRIA) hoặc phía IT bệnh viện xem dịch vụ LIS Interface có đang chạy không.
  3. Vào mục LIS Setup / Communications trên Control Module kiểm tra trạng thái kết nối và thử gửi lại bản tin (Retry / Resend).
  4. Lưu ý: Máy cấy máu vẫn tiếp tục ủ và phát hiện dương tính bình thường tại chỗ — theo dõi trực tiếp đèn báo dương tính trên máy trong thời gian chờ khôi phục LIS.
- **Từ khóa:** bactalert3d, instrument-fault, 12, lis, communication, bci, myla, maestria, network

### [Code 14] Hệ thống đã tự động khởi động lại (Auto Reboot)
- **Tên gốc EN:** SYSTEM AUTOMATICALLY REBOOTED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Control Module ghi nhận sự kiện tự khởi động lại do mất điện thoáng qua, nhiễu điện hoặc phần mềm gặp ngoại lệ cần tự phục hồi.
- **Nguyên nhân:** 1. Sụt áp / mất điện ngắn khi không có UPS hoặc ắc quy UPS yếu. 2. Lỗi phần mềm tạm thời (Watchdog timer kích hoạt khởi động lại). 3. Quá nhiệt bo mạch điều khiển hoặc lỗi ổ lưu trữ/RAM trên Control Module.
- **Cách xử lý từng bước:**
  1. Xác nhận thông báo trên màn hình và kiểm tra ngày giờ hệ thống (Date/Time) có còn chính xác không.
  2. Kiểm tra trạng thái toàn bộ các Incubation Module đã kết nối lại đầy đủ và đang ở trạng thái hoạt động (Operational).
  3. Kiểm tra xem có chai nào bị cảnh báo Reading Gap (Code 80) do thời gian khởi động lại kéo dài hay không.
  4. Nếu hiện tượng tự reboot lặp lại nhiều lần -> kiểm tra nguồn UPS, thực hiện sao lưu dữ liệu (Backup) và liên hệ kỹ sư kiểm tra phần cứng Control Module.
- **Từ khóa:** bactalert3d, instrument-fault, 14, reboot, restart, watchdog, software

### [Code 15] Vượt quá giới hạn số lượng chai chưa xác thực (Unauthenticated)
- **Tên gốc EN:** UNAUTHENTICATED BOTTLE COUNT LIMIT EXCEEDED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống kích hoạt cảnh báo/khóa kết quả do số lượng chai nạp không quét mã vạch xác thực 2D vượt quá ngưỡng cho phép (40% công suất máy khi bật tính năng Bottle Authentication).
- **Nguyên nhân:** 1. Người vận hành nạp nhiều chai mà bỏ qua bước quét mã vạch 2D xác thực hoặc dùng chai không tương thích. 2. Đầu đọc mã vạch 2D bị bẩn, hỏng hoặc cấu hình sai khiến không quét được mã xác thực.
- **Cách xử lý từng bước:**
  1. Ghi lại mã Lock Code hiển thị trên màn hình (nếu có kèm Error 963).
  2. Kiểm tra đầu đọc mã vạch 2D (vệ sinh mắt kính đọc, kiểm tra cáp nối và test quét trên nhãn chai bioMérieux chuẩn).
  3. Liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux / Vietmedical cung cấp Lock Code và số Serial máy để nhận mã mở khóa (Unlock Code).
  4. Nhập Unlock Code vào màn hình và hướng dẫn nhân viên phòng xét nghiệm luôn quét đúng mã vạch xác thực khi nạp chai mới.
- **Từ khóa:** bactalert3d, instrument-fault, 15, unauthenticated, authentication, lock code, 963, barcode

### [Code 19] Lỗi ngoại lệ phần mềm hệ thống (Software Exception)
- **Tên gốc EN:** SOFTWARE EXCEPTION
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Phần mềm điều khiển trên Control Module phát sinh lỗi ngoại lệ nội bộ; màn hình có thể bị chậm, treo hoặc yêu cầu khởi động lại.
- **Nguyên nhân:** 1. Lỗi xung đột tiến trình phần mềm tạm thời hoặc hỏng bản ghi dữ liệu trong cơ sở dữ liệu. 2. Bộ nhớ lưu trữ bị lỗi sector hoặc thiếu dung lượng.
- **Cách xử lý từng bước:**
  1. Chụp ảnh lại màn hình thông báo lỗi (ghi nhận chính xác thời điểm, thao tác vừa thực hiện và mã chi tiết nếu có).
  2. Thực hiện sao lưu dữ liệu (Database Backup) nếu giao diện vẫn còn thao tác được.
  3. Khởi động lại (Reboot) Control Module theo quy trình chuẩn (giữ nguyên nguồn Incubation Modules nếu được để không gián đoạn nhiệt độ ủ).
  4. Nếu lỗi Software Exception tái diễn sau khi khởi động lại -> xuất file log hệ thống và báo kỹ sư hỗ trợ kiểm tra/cài lại phần mềm.
- **Từ khóa:** bactalert3d, instrument-fault, 19, software, exception, crash, phan mem

### [Code 20] Ngăn kéo ủ (Drawer) mở quá lâu
- **Tên gốc EN:** DRAWER OPEN FOR TOO LONG
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Incubator / Thermal | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Còi báo động kêu và màn hình báo Code 20 do một ngăn kéo cấy máu bị kéo mở vượt quá thời gian cho phép (gây thất thoát nhiệt và dừng đọc/lắc tạm thời).
- **Nguyên nhân:** 1. Nhân viên quên đóng ngăn kéo sau khi nạp/lấy chai hoặc đóng chưa đẩy hết khớp khóa. 2. Công tắc cảm biến đóng mở ngăn kéo (Drawer switch) bị kẹt, lệch hoặc hỏng.
- **Cách xử lý từng bước:**
  1. Kiểm tra toàn bộ các ngăn kéo của Incubation Module và đẩy đóng dứt khoát tới khi khớp chặt.
  2. Nếu ngăn kéo đã đóng kín nhưng máy vẫn báo Code 20 -> mở ra kiểm tra xem có chai bị nhô cao hoặc vật cản ở mép ngăn làm công tắc không tiếp xúc không.
  3. Nếu vẫn báo lỗi khi ngăn đã đóng kín hoàn toàn -> kiểm tra công tắc hành trình ngăn kéo (Drawer sensor switch) và dây nối theo Service Manual.
- **Từ khóa:** bactalert3d, instrument-fault, 20, drawer, open, ngan keo, switch

### [Code 21] Lỗi mất chuyển động lắc tại ngăn kéo (Drawer Agitation Failure)
- **Tên gốc EN:** DRAWER AGITATION FAILURE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Agitation / Rocking | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống phát hiện ngăn kéo không thực hiện chuyển động lắc theo chu kỳ cài đặt trong khi ngăn đã đóng.
- **Nguyên nhân:** 1. Vật cản cơ học bên trong khoang ngăn kéo làm kẹt khay lắc. 2. Cảm biến chuyển động lắc (Agitation sensor / Opto interrupter) bị bẩn hoặc hỏng. 3. Trượt dây đai, lỏng khớp cơ khí hoặc hỏng động cơ lắc.
- **Cách xử lý từng bước:**
  1. Mở ngăn kéo báo lỗi, kiểm tra kỹ không có chai rơi, nắp vỡ hay mảnh nhãn kẹt vào cơ cấu lắc.
  2. Đóng lại ngăn kéo chắc chắn và quan sát xem máy có tự khôi phục trạng thái lắc không.
  3. Chạy bài test kiểm tra Agitation trong Menu Diagnostics.
  4. Nếu lỗi không khắc phục được -> chuyển toàn bộ chai sang ngăn kéo/Module khác bằng chế độ Relocation (Ctrl + F10) và liên hệ kỹ sư bảo trì kiểm tra cơ cấu lắc & cảm biến.
- **Từ khóa:** bactalert3d, instrument-fault, 21, agitation, drawer, lac, sensor, motor

### [Code 22] Phát hiện chuyển động lắc bất thường ở ngăn kéo
- **Tên gốc EN:** UNEXPECTED DRAWER AGITATION
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Agitation / Rocking | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Cảm biến báo có tín hiệu lắc tại thời điểm hệ thống không phát lệnh lắc (hoặc khi ngăn kéo đang mở/dừng).
- **Nguyên nhân:** 1. Rung động mạnh tác động bên ngoài vào thân máy hoặc kéo/đẩy ngăn kéo đột ngột. 2. Nhiễu tín hiệu hoặc lỗi cảm biến vị trí lắc (Agitation opto sensor) / mạch điều khiển động cơ.
- **Cách xử lý từng bước:**
  1. Đảm bảo máy đặt trên bề mặt vững chắc, không bị va đập hoặc rung lắc từ thiết bị kế bên (máy ly tâm...).
  2. Đóng mở lại ngăn kéo nhẹ nhàng và xác nhận lỗi trên màn hình.
  3. Nếu lỗi 22 xuất hiện lặp lại liên tục dù không có tác động ngoài -> liên hệ kỹ sư kiểm tra cảm biến Agitation và bo điều khiển động cơ.
- **Từ khóa:** bactalert3d, instrument-fault, 22, agitation, unexpected, sensor, rung

### [Code 39] Lỗi nhiệt độ tại khay/giá đỡ (Rack Temperature Fault)
- **Tên gốc EN:** RACK TEMPERATURE FAULT
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Incubator / Thermal | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Cảm biến nhiệt độ trên bo mạch Rack (khay giữ hốc đo) báo giá trị vượt ngưỡng an toàn hoặc lỗi đọc cảm biến nhiệt của Rack.
- **Nguyên nhân:** 1. Cửa ngăn kéo hở lâu hoặc luồng khí tuần hoàn bên trong ngăn bị tắc nghẽn. 2. Cảm biến nhiệt tích hợp trên bo mạch Rack bị sai lệch hoặc hỏng. 3. Hệ thống gia nhiệt/quạt đối lưu trong Incubation Module gặp sự cố.
- **Cách xử lý từng bước:**
  1. Kiểm tra ngăn kéo đóng kín hoàn toàn và kiểm tra nhiệt độ tổng của Incubation Module.
  2. Chờ 15–20 phút xem nhiệt độ Rack có ổn định lại không; kiểm tra lưới lọc gió phía sau máy.
  3. Nếu nhiệt độ Rack vẫn báo lỗi kéo dài -> dùng chế độ Relocation (Ctrl + F10) di chuyển các chai trong Rack bị lỗi sang Rack khác đang hoạt động tốt.
  4. Liên hệ kỹ sư kiểm tra bo mạch Rack và hệ thống cảm biến nhiệt theo Service Manual.
- **Từ khóa:** bactalert3d, instrument-fault, 39, rack, temperature, nhiet do, pcb

### [Code 41-47] Khay/Giá đỡ (Rack X) không phản hồi (Mã 41–47)
- **Tên gốc EN:** RACK(S) X NOT RESPONDING
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Optical Cell / Photodetector | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Bộ điều khiển không nhận được tín hiệu phản hồi từ Rack số X tương ứng (41 = Rack 1 ... 47 = Rack 7); toàn bộ các hốc đo trên Rack đó tạm ngừng cập nhật.
- **Nguyên nhân:** 1. Cáp dẹt (Ribbon cable) nối từ bo mạch chính Module sang bo mạch Rack bị lỏng, đứt gãy do quá trình đóng mở ngăn kéo lâu ngày. 2. Bo mạch Rack PCB bị treo hoặc lỗi nguồn cấp 5V/12V xuống Rack.
- **Cách xử lý từng bước:**
  1. Xác định chính xác số Rack bị lỗi dựa theo mã (41 ứng với Rack 1, 42 = Rack 2 ... 47 = Rack 7).
  2. Mở và đóng lại ngăn kéo nhẹ nhàng; theo dõi xem Rack có kết nối lại không.
  3. Nếu Rack vẫn không phản hồi -> sử dụng ngay chế độ Bottle Relocation (Ctrl + F10) để chuyển toàn bộ chai đang ủ ở Rack đó sang các hốc trống trên Rack/Module khác (trong vòng 1 giờ để tránh gián đoạn đọc).
  4. Báo kỹ sư kiểm tra cáp nối Ribbon cable ngăn kéo và bo mạch Rack PCB tương ứng.
- **Từ khóa:** bactalert3d, instrument-fault, 41-47, rack, 41, 42, 43, 44, 45, 46, 47, not responding, ribbon

### [Code 51-57] Lỗi phần cứng tại Khay/Giá đỡ Rack X (Mã 51–57)
- **Tên gốc EN:** RACK HARDWARE FAILURE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Optical Cell / Photodetector | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống phát hiện hỏng hóc phần cứng bên trong bo mạch của Rack số X (51 = Rack 1 ... 57 = Rack 7). Toàn bộ các hốc trên Rack đó không còn đủ tin cậy để đọc quang học.
- **Nguyên nhân:** 1. Hỏng linh kiện điện tử trên bo mạch Rack PCB (bộ chuyển đổi A/D, vi điều khiển Rack, mạch LED/Photodetector). 2. Đứt/chập cáp kết nối nguồn hoặc dữ liệu của Rack.
- **Cách xử lý từng bước:**
  1. Bảo vệ mẫu bệnh nhân ngay lập tức: Từ màn hình chính nhấn <CTRL> + <F10> để vào chế độ di chuyển chai (Bottle Relocation Mode).
  2. Rút toàn bộ các chai cấy máu đang ủ trong Rack bị lỗi (51 = Rack 1 ... 57 = Rack 7) và nạp lại vào các hốc hoạt động bình thường trên Rack/Module khác theo quy trình chuẩn (hoàn thành trong vòng < 1 giờ để không bị gián đoạn dữ liệu đọc).
  3. Đánh dấu ngừng sử dụng (Disable) Rack lỗi hoặc cắm nút bịt màu cam để tránh nhân viên nạp nhầm chai mới.
  4. Liên hệ kỹ sư dịch vụ bioMérieux/Vietmedical để kiểm tra và thay thế bo mạch Rack PCB theo Service Manual.
- **Từ khóa:** bactalert3d, instrument-fault, 51-57, rack, hardware, 51, 52, 53, 54, 55, 56, 57, pcb, ctrl+f10

### [Code 60] Hốc đo quang học không đạt kiểm soát chất lượng (Cell Failed QC)
- **Tên gốc EN:** CELL FAILED QC
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Optical Cell / Photodetector | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Một hoặc nhiều hốc đo (Cell) tự kiểm tra quang học/điện tử nội bộ bị trượt và chuyển sang trạng thái Out-of-QC (có sọc chéo trên màn hình View Cell Status).
- **Nguyên nhân:** 1. Bụi bẩn, hơi ẩm ngưng tụ, mảnh nhãn hoặc vết rò rỉ môi trường bám trên mắt đọc quang học (LED / Photodetector) ở đáy hốc. 2. Hốc đo bị trôi hiệu chuẩn quang học (Calibration drift). 3. Đèn LED hoặc cảm biến quang tại hốc bị suy giảm/hỏng.
- **Cách xử lý từng bước:**
  1. Vào màn hình View Cell Status để xác định chính xác vị trí hốc (Cell) đang báo lỗi QC.
  2. Nếu đang có chai trong hốc đó, chuyển chai sang hốc khác hoạt động tốt.
  3. Soi đèn kiểm tra đáy hốc đo; dùng tăm bông không xơ thấm cồn isopropyl 70% vệ sinh sạch mắt đọc quang học và để khô hoàn toàn.
  4. Thực hiện hiệu chuẩn lại hốc (Cell Calibration) bằng bộ thanh chuẩn Reflectance Standards (kiểm tra hạn chuẩn còn hiệu lực) theo User Manual.
  5. Nếu hiệu chuẩn vẫn thất bại -> khóa (Disable) hốc đó trong phần mềm, cắm nút bịt màu cam (orange cell plug) vào hốc để tránh nạp nhầm và báo kỹ sư kiểm tra bo Cell/LED.
- **Từ khóa:** bactalert3d, instrument-fault, 60, cell, qc, optical, reflectance, calibration, 60

### [Code 62] Báo sai trạng thái nạp chai tại hốc đo
- **Tên gốc EN:** ERRONEOUS CELL LOAD STATUS REPORTED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Optical Cell / Photodetector | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống phát hiện mâu thuẫn giữa cảm biến hiện diện chai (Presence sensor) trong hốc đo với trạng thái phần mềm đang ghi nhận (ví dụ hốc trống nhưng cảm biến báo có chai hoặc ngược lại).
- **Nguyên nhân:** 1. Chai không được đẩy sát hoàn toàn xuống đáy hốc đo hoặc bị kẹt hờ. 2. Cảm biến phát hiện chai (Cell presence switch/flag) bị kẹt, bẩn hoặc hỏng. 3. Có dị vật rơi vào đáy hốc đo.
- **Cách xử lý từng bước:**
  1. Mở ngăn kéo kiểm tra trực quan tại hốc báo lỗi: kiểm tra xem có chai đang cắm lệch, nhãn chai bị cấn hay dị vật ở đáy hốc không.
  2. Nếu đang có chai hợp lệ, rút ra kiểm tra đáy chai rồi nạp lại chắc chắn (hoặc chuyển sang hốc khác nếu hốc bị kẹt cảm biến).
  3. Vệ sinh nhẹ nhàng hốc đo; nếu hốc trống nhưng vẫn báo có chai -> khóa (Disable) hốc, cắm nút bịt cam và báo kỹ sư kiểm tra cảm biến hốc.
- **Từ khóa:** bactalert3d, instrument-fault, 62, cell, load status, sensor, presence

### [Code 71] Dấu thời gian (Time Stamp) không hợp lệ
- **Tên gốc EN:** INVALID TIME STAMP
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Dữ liệu đọc của chai cấy máu có mốc thời gian bất thường (nhảy lùi hoặc sai lệch lớn so với đồng hồ hệ thống).
- **Nguyên nhân:** 1. Đồng hồ hệ thống (Date/Time) bị chỉnh sai hoặc pin CMOS trên bo mạch Control Module yếu. 2. Lỗi đồng bộ thời gian sau khi mất điện hoặc khởi động lại.
- **Cách xử lý từng bước:**
  1. Kiểm tra ngay ngày và giờ hiện tại trên màn hình Control Module (Date/Time Setup) và chỉnh lại cho chính xác.
  2. Kiểm tra biểu đồ phát triển (Growth Curve) của chai bị ảnh hưởng xem có dấu hiệu dương tính bị bỏ sót không.
  3. Nếu đồng hồ liên tục bị sai lại sau mỗi lần tắt/bật máy -> báo kỹ sư kiểm tra thay pin CMOS trên bo mạch điều khiển.
- **Từ khóa:** bactalert3d, instrument-fault, 71, timestamp, clock, cmos, date, time

### [Code 72] Dữ liệu tính toán thuật toán không hợp lệ
- **Tên gốc EN:** INVALID CALCULATION DATA
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống phát hiện dữ liệu đầu vào cho thuật toán phân tích đường cong tăng trưởng của chai bị lỗi/không hợp lệ.
- **Nguyên nhân:** 1. Nhiễu tín hiệu đọc quang học bất thường hoặc lỗi bộ nhớ tạm khi ghi dữ liệu chai. 2. Chai bị lấy ra lắp lại sai quy trình làm đứt gãy dữ liệu tính toán.
- **Cách xử lý từng bước:**
  1. Vào màn hình Bottle Detail xem biểu đồ tăng trưởng (Reflectance Curve) và tình trạng màu đáy chai thực tế (cảm biến LES đáy chai đã chuyển vàng chưa).
  2. Kiểm tra các chai liên quan: nếu nghi ngờ tăng trưởng hoặc đường cong bất thường -> tiến hành nhuộm Gram và cấy chuyển (subculture) kiểm tra để đảm bảo không bỏ sót dương tính giả âm.
  3. Nếu lỗi 72 xảy ra trên nhiều chai trong cùng 1 hốc/Rack -> kiểm tra QC hốc (Cell QC) và báo kỹ sư kiểm tra cơ sở dữ liệu.
- **Từ khóa:** bactalert3d, instrument-fault, 72, calculation, algorithm, data, curve

### [Code 73] Dữ liệu phương pháp/loại chai (Method Data) không hợp lệ
- **Tên gốc EN:** INVALID METHOD DATA
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Thông tin phương pháp phát hiện (Method) gắn với chai cấy máu không khớp hoặc bị thiếu trong cấu hình hệ thống.
- **Nguyên nhân:** 1. Chọn sai loại chai (Bottle Type) hoặc nạp loại chai mới chưa được cập nhật bảng phương pháp (Method/Algorithm) trong phần mềm BACT/ALERT 3D. 2. Hỏng file cấu hình phương pháp.
- **Cách xử lý từng bước:**
  1. Kiểm tra đúng mã loại chai (FA Plus, FN Plus, PF Plus...) trên nhãn chai và đối chiếu trong màn hình Bottle Detail.
  2. Kiểm tra phiên bản phần mềm BACT/ALERT 3D (VD: B.50) đã hỗ trợ loại chai này chưa.
  3. Nếu chọn nhầm loại chai khi nhập tay -> chỉnh sửa lại đúng loại chai (Edit Bottle Detail). Nếu lỗi do dữ liệu hệ thống -> báo kỹ sư kiểm tra/cập nhật phần mềm.
- **Từ khóa:** bactalert3d, instrument-fault, 73, method, bottle type, software, configuration

### [Code 74] Thay đổi thuật toán phát hiện trên chai đang ủ
- **Tên gốc EN:** ALGORITHM CHANGE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Ghi nhận trạng thái thuật toán phát hiện (Detection Algorithm) áp dụng cho chai đã bị thay đổi trong quá trình ủ.
- **Nguyên nhân:** 1. Người vận hành sửa đổi loại chai (Bottle Type) sau khi đã nạp chai vào máy. 2. Hệ thống cập nhật phần mềm hoặc thay đổi cấu hình thuật toán.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại trong Bottle Detail xem loại chai hiện tại có khớp đúng với chai thực tế đang đặt trong hốc không.
  2. Theo dõi hệ thống tự động tính toán lại kết quả (Algorithm Recalculation) và xem xét lại trạng thái Âm/Dương tính cuối cùng trước khi trả kết quả bệnh nhân.
- **Từ khóa:** bactalert3d, instrument-fault, 74, algorithm, change, bottle type

### [Code 75] Dữ liệu bản ghi của chai cấy máu bị hỏng
- **Tên gốc EN:** BOTTLE DATA CORRUPTED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Bản ghi lưu trữ đường cong đọc quang học hoặc thông tin của chai bị lỗi cấu trúc trong cơ sở dữ liệu.
- **Nguyên nhân:** 1. Mất điện đột ngột trong lúc hệ thống đang ghi dữ liệu vào ổ lưu trữ. 2. Lỗi phần mềm hoặc lỗi phương tiện lưu trữ trên Control Module.
- **Cách xử lý từng bước:**
  1. Lấy chai ra kiểm tra trực quan cảm biến màu đáy chai (LES): màu xanh đậm = âm tính, chuyển vàng = dương tính.
  2. Thực hiện nhuộm Gram và cấy chuyển (subculture) mẫu trong chai theo quy trình phòng xét nghiệm để không bỏ sót vi khuẩn gây bệnh.
  3. Nếu tình trạng hỏng dữ liệu lặp lại trên nhiều chai -> sao lưu dữ liệu và báo kỹ sư kiểm tra ổ đĩa/bộ nhớ Control Module.
- **Từ khóa:** bactalert3d, instrument-fault, 75, corrupted, bottle data, database, les

### [Code 77] Thay đổi đa thức chuẩn đọc quang học (Reading Polynomial)
- **Tên gốc EN:** READING POLYNOMIAL CHANGE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Cell Calibration / Standards | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống ghi nhận chai được chuyển sang ngăn kéo/loại đa thức đọc quang học khác hoặc sau khi thay đổi hiệu chuẩn.
- **Nguyên nhân:** 1. Chai được di chuyển sang loại ngăn kéo/khay có đường cong hiệu chuẩn quang học (Polynomial) khác. 2. Thay đổi loại chai (Bottle Type) trong quá trình ủ dẫn đến đổi hệ số đọc.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem chai đã được nạp vào đúng loại ngăn kéo/module phù hợp (VD: ngăn cấy máu thường vs ngăn cấy lao MB/BacT) chưa.
  2. Kiểm tra đồ thị phản xạ của chai trong Bottle Detail để chắc chắn không có bước nhảy bất thường gây dương tính giả hoặc âm tính giả.
- **Từ khóa:** bactalert3d, instrument-fault, 77, polynomial, calibration, drawer type

### [Code 78] Dữ liệu xét nghiệm của chai chưa đầy đủ
- **Tên gốc EN:** INCOMPLETE TEST DATA
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Chai bị thiếu một phần dữ liệu đọc quang học cần thiết để thuật toán đưa ra kết luận đầy đủ theo chuẩn thời gian ủ.
- **Nguyên nhân:** 1. Chai bị rút ra ngoài quá lâu, mất điện kéo dài hoặc máy ngừng hoạt động giữa chu kỳ ủ. 2. Chai bị xuất khỏi máy sớm trước khi kết thúc thời gian ủ tiêu chuẩn.
- **Cách xử lý từng bước:**
  1. Kiểm tra lịch sử đọc (Reading History) và thời gian gián đoạn của chai trong Bottle Detail.
  2. Kiểm tra trực quan cảm biến màu đáy chai (nếu chuyển vàng => xử lý như chai dương tính).
  3. Áp dụng quy trình phòng xét nghiệm: cấy chuyển (terminal subculture) và/hoặc nhuộm Gram đối với chai có dữ liệu không đầy đủ trước khi kết luận âm tính.
- **Từ khóa:** bactalert3d, instrument-fault, 78, incomplete, test data, subculture

### [Code 79] Nạp lại chai sang sai Bộ điều khiển (Control Module khác)
- **Tên gốc EN:** BOTTLE RELOADED VIA WRONG CONTROLLER
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Chai đã từng được nạp và có dữ liệu ở một Control Module khác nhưng lại được rút ra và nạp vào Control Module hiện tại.
- **Nguyên nhân:** 1. Phòng xét nghiệm có từ 2 hệ thống BACT/ALERT 3D trở lên và nhân viên chuyển nhầm chai giữa hai hệ thống độc lập.
- **Cách xử lý từng bước:**
  1. Rút chai khỏi máy hiện tại và trả lại đúng hệ thống Control Module ban đầu đã nạp chai (trong vòng < 1 giờ để tiếp nối dữ liệu đường cong cũ).
  2. Nếu không thể trả về máy cũ (VD: máy cũ đang hỏng), tiếp tục ủ ở máy mới nhưng lưu ý đường cong đọc sẽ bắt đầu lại từ thời điểm nạp mới — cần kiểm tra cảm biến đáy chai và cân nhắc cấy chuyển cuối kỳ để tránh âm tính giả do chai đã chuyển màu sẵn.
- **Từ khóa:** bactalert3d, instrument-fault, 79, wrong controller, reload, chuyen may

### [Code 80] Phát hiện khoảng trống gián đoạn đọc dữ liệu (Reading Gap)
- **Tên gốc EN:** READING GAP DETECTED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Incubator / Thermal | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống phát hiện chai cấy máu bị mất liên tục một khoảng thời gian đọc quang học (thường cảnh báo khi gián đoạn > 1 giờ).
- **Nguyên nhân:** 1. Mất điện kéo dài, tắt máy bảo trì hoặc ngăn kéo bị mở quá lâu. 2. Chai bị lấy ra khỏi máy quá 1 giờ rồi mới nạp lại. 3. Rack/Module tạm mất kết nối.
- **Cách xử lý từng bước:**
  1. Kiểm tra độ dài khoảng gián đoạn đọc (Reading Gap) và biểu đồ tăng trưởng trong Bottle Detail.
  2. Quan sát màu cảm biến đáy chai (LES) bằng mắt thường.
  3. Theo khuyến cáo bioMérieux: nếu chai bị gián đoạn đọc liên tục trên 1 giờ (đặc biệt ở giai đoạn đầu ủ), cần kiểm tra cẩn thận và xem xét cấy chuyển (subculture) để chắc chắn không bỏ lỡ pha tăng trưởng log của vi khuẩn.
- **Từ khóa:** bactalert3d, instrument-fault, 80, reading gap, gian doan, subculture, 80

### [Code 81] Nạp chai vào hốc đang thực hiện kiểm tra QC
- **Tên gốc EN:** BOTTLE LOADED IN CELL DURING QC
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Cell Calibration / Standards | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Chai cấy máu bị cắm vào đúng vị trí hốc đo khi hốc đó đang chạy quy trình tự kiểm tra chất lượng quang học (Cell QC).
- **Nguyên nhân:** 1. Người vận hành mở ngăn kéo và cắm chai vào hốc khi hệ thống chưa hoàn tất bước QC hốc (liên quan lỗi thao tác 909).
- **Cách xử lý từng bước:**
  1. Rút chai ra khỏi hốc đang chạy QC.
  2. Sử dụng nút Load Bottle đúng quy trình, quét mã vạch chai và nạp vào một hốc trống sẵn sàng (đèn xanh/trạng thái Available).
  3. Chờ hốc cũ hoàn tất kiểm tra QC (hoặc chạy lại Cell QC cho hốc trống đó) trước khi sử dụng lại.
- **Từ khóa:** bactalert3d, instrument-fault, 81, cell qc, load, 81, 909

### [Code 82] Nạp chai vào hốc đo không đạt chuẩn QC (Out of QC)
- **Tên gốc EN:** BOTTLE LOADED IN CELL THAT IS OUT OF QC
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Cell Calibration / Standards | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Chai bị nạp vào hốc đo đang ở trạng thái trượt QC (Out of QC), dẫn đến kết quả đo quang học tại hốc đó không đáng tin cậy.
- **Nguyên nhân:** 1. Hốc đo bị lỗi QC nhưng chưa được cắm nút bịt màu cam để ngăn nạp nhầm. 2. Nhân viên bỏ qua cảnh báo trên màn hình khi nạp chai.
- **Cách xử lý từng bước:**
  1. Rút ngay chai ra khỏi hốc Out of QC và chuyển sang nạp vào một hốc trống đạt chuẩn (Available).
  2. Kiểm tra và vệ sinh mắt đọc quang học của hốc lỗi, sau đó chạy hiệu chuẩn lại (Cell Calibration).
  3. Nếu hốc vẫn không đạt QC -> khóa (Disable) hốc và cắm nút bịt màu cam (orange cell plug) ngay lập tức.
- **Từ khóa:** bactalert3d, instrument-fault, 82, out of qc, cell, 82, orange plug

### [Code 83] Chai vô danh (Anonymous) đã định danh và nạp sang hốc khác
- **Tên gốc EN:** ANONYMOUS BOTTLE IDENTIFIED AND RELOADED INTO DIFFERENT CELL
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Một chai trước đó được nạp theo dạng vô danh (không quét mã vạch) nay đã được quét định danh và đặt sang vị trí hốc khác.
- **Nguyên nhân:** 1. Nhân viên xử lý định danh bổ sung cho chai Anonymous rồi cắm lại sang một hốc mới thay vì hốc cũ.
- **Cách xử lý từng bước:**
  1. Kiểm tra trong Bottle Detail để xác nhận Mã chai (Bottle ID), thông tin bệnh nhân (Accession) và dữ liệu đọc trước đó đã được nối liền chính xác.
  2. Xác nhận thông báo trạng thái và tiếp tục theo dõi ủ bình thường.
- **Từ khóa:** bactalert3d, instrument-fault, 83, anonymous, reloaded, 83

### [Code 97] Kết quả của chai chưa xác thực bị tạm giữ (Withheld)
- **Tên gốc EN:** UNAUTHENTICATED BOTTLE RESULT WITHHELD
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống không hiển thị/không trả kết quả cho chai cấy máu vì chai ở trạng thái Unauthenticated và hệ thống đang bị giới hạn xác thực chai.
- **Nguyên nhân:** 1. Tính năng Bottle Authentication đang bật, chai bị nạp mà không quét mã vạch 2D xác thực và tổng số chai chưa xác thực đã vượt ngưỡng 40% (liên quan mã 15 / 963).
- **Cách xử lý từng bước:**
  1. Kiểm tra trực quan chai bị giữ kết quả (quan sát màu cảm biến LES đáy chai và độ đục dịch canh thang).
  2. Nếu hệ thống đang khóa do quá ngưỡng Unauthenticated -> lấy Lock Code và liên hệ hỗ trợ bioMérieux/Vietmedical nhận Unlock Code để giải phóng kết quả.
  3. Đảm bảo các chai tiếp theo được quét mã vạch 2D đầy đủ khi nạp.
- **Từ khóa:** bactalert3d, instrument-fault, 97, withheld, unauthenticated, 97, authentication

### [Code 99] Chai được nạp vào Hốc, Rack hoặc Ngăn kéo không hoạt động
- **Tên gốc EN:** BOTTLE LOADED IN A NON-OPERATIONAL CELL, RACK OR DRAWER
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Optical Cell / Photodetector | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống phát hiện chai bị cắm vào vị trí đang bị khóa (Disabled), hỏng phần cứng hoặc chưa sẵn sàng vận hành.
- **Nguyên nhân:** 1. Vị trí hốc/Rack đang bị lỗi hoặc Disable nhưng chưa cắm nút bịt cam nên nhân viên vô tình cắm chai vào.
- **Cách xử lý từng bước:**
  1. Rút ngay chai ra khỏi hốc/Rack không hoạt động.
  2. Chuyển chai sang một hốc trống đang hoạt động bình thường (đèn báo sẵn sàng trên màn hình Load Bottle).
  3. Kiểm tra màn hình View Cell Status để xem nguyên nhân hốc/Rack bị Non-operational và cắm nút bịt màu cam vào các hốc lỗi.
- **Từ khóa:** bactalert3d, instrument-fault, 99, non-operational, disabled, cell, 99

### [Code 710] Module ủ tạm thời chưa sẵn sàng (Đang khởi tạo sau khi bật nguồn)
- **Tên gốc EN:** INCUBATION MODULE TEMPORARILY UNAVAILABLE WHILE POWER UP INITIALIZATION TAKES PLACE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Incubator / Thermal | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Màn hình thông báo Incubation Module đang trong quá trình tự kiểm tra khởi động (Power-up Initialization) và tạm khóa nạp/xuất chai.
- **Nguyên nhân:** 1. Module ủ vừa mới được bật nguồn hoặc vừa khôi phục sau sự cố mất điện.
- **Cách xử lý từng bước:**
  1. Không mở ngăn kéo và không thao tác nạp/rút chai trong lúc Module đang khởi tạo.
  2. Chờ vài phút để hệ thống hoàn tất quá trình tự kiểm tra khởi động (Power-up self-test); thông báo 710 sẽ tự động biến mất khi Module sẵn sàng.
  3. Nếu trạng thái 710 treo quá 10–15 phút không hết -> kiểm tra lại cáp giao tiếp và khởi động lại Module.
- **Từ khóa:** bactalert3d, instrument-fault, 710, initialization, power up, 710

### [Code 711] Hệ thống tạm bận do đang tính toán lại thuật toán
- **Tên gốc EN:** INSTRUMENT TEMPORARILY UNAVAILABLE ALGORITHM RECALCULATION TAKES PLACE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Màn hình thông báo thiết bị tạm thời không khả dụng vì đang chạy tiến trình tính toán lại thuật toán phát hiện (Algorithm Recalculation) cho các chai.
- **Nguyên nhân:** 1. Vừa có thay đổi cấu hình thuật toán, loại chai, hoặc cập nhật phần mềm khiến hệ thống cần tính lại đường cong dữ liệu.
- **Cách xử lý từng bước:**
  1. Chờ đợi hệ thống hoàn tất quá trình tính toán lại (KHÔNG tắt nguồn giữa chừng để tránh lỗi hỏng dữ liệu chai).
  2. Sau khi hoàn tất, kiểm tra lại các thông báo thay đổi kết quả (nếu có mã 964, 965, 966 hoặc 967 xuất hiện).
- **Từ khóa:** bactalert3d, instrument-fault, 711, recalculation, algorithm, 711

### [Code 800] Lỗi máy in (Printer Fault)
- **Tên gốc EN:** PRINTER FAULT
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống không thể in báo cáo hoặc nhãn; màn hình báo Fault Code 800.
- **Nguyên nhân:** 1. Máy in hết giấy, kẹt giấy, nắp máy in chưa đóng kín hoặc máy in đang tắt nguồn/Offline. 2. Cáp kết nối máy in với Control Module bị lỏng hoặc hỏng.
- **Cách xử lý từng bước:**
  1. Kiểm tra nguồn điện máy in, đèn báo trạng thái (Online/Ready), khay giấy và kiểm tra xem có bị kẹt giấy không.
  2. Kiểm tra cáp kết nối giữa máy in và mặt sau Control Module.
  3. Tắt và bật lại máy in, sau đó thử in lại báo cáo (Reprint) từ Menu Reports.
- **Từ khóa:** bactalert3d, instrument-fault, 800, printer, may in, 800

### [Code 810] Sao lưu cơ sở dữ liệu thất bại (Backup Failed)
- **Tên gốc EN:** BACKUP FAILED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Quá trình sao lưu dữ liệu định kỳ hoặc thủ công trên Control Module không hoàn tất thành công.
- **Nguyên nhân:** 1. USB/Đĩa sao lưu bị đầy dung lượng, bị khóa chống ghi (Write-protected) hoặc hỏng bộ nhớ. 2. Rút thiết bị sao lưu ra giữa chừng khi hệ thống đang ghi dữ liệu.
- **Cách xử lý từng bước:**
  1. Kiểm tra thiết bị sao lưu (USB/Media) đã cắm chắc vào cổng chưa và không bị gạt khóa chống ghi.
  2. Thử thay một USB/Backup Media mới đúng chuẩn bioMérieux khuyến cáo.
  3. Chạy lại thao tác sao lưu thủ công (Manual Backup) và xác nhận báo thành công.
  4. Nếu vẫn báo 810 với nhiều USB tốt khác nhau -> kiểm tra cổng USB/ổ đọc và báo kỹ sư bảo trì.
- **Từ khóa:** bactalert3d, instrument-fault, 810, backup, sao luu, usb, 810

### [Code 820] Thiếu thiết bị sao lưu hoặc lỗi ổ sao lưu / lỗi cài đặt
- **Tên gốc EN:** BACKUP MEDIA MISSING OR BACKUP DRIVE FAULT OR INSTALLATION FAILURE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống không tìm thấy thiết bị sao lưu (USB/đĩa) khi đến lịch backup, hoặc ổ đĩa/cổng sao lưu bị lỗi phần cứng.
- **Nguyên nhân:** 1. Chưa cắm USB/thiết bị sao lưu vào Control Module. 2. USB bị hỏng định dạng, chưa format đúng chuẩn hoặc cổng kết nối/ổ đĩa bị lỗi.
- **Cách xử lý từng bước:**
  1. Kiểm tra và cắm lại thiết bị sao lưu (Backup Media/USB) vào đúng cổng trên Control Module.
  2. Thử đổi sang thiết bị sao lưu dự phòng đã được kiểm tra hoạt động tốt.
  3. Thực hiện chạy lại Backup; nếu máy vẫn không nhận thiết bị -> liên hệ kỹ sư kiểm tra cổng kết nối/ổ đĩa Control Module.
- **Từ khóa:** bactalert3d, instrument-fault, 820, backup, media missing, drive, 820

### [Code 901] Đã chọn bản ghi chai bị hỏng dữ liệu
- **Tên gốc EN:** CORRUPTED BOTTLE RECORD HAS BEEN SELECTED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Khi người vận hành chọn xem hoặc thao tác trên một bản ghi chai cụ thể, màn hình báo lỗi 901 không thể mở/xử lý bản ghi bị lỗi.
- **Nguyên nhân:** 1. Bản ghi chai trong cơ sở dữ liệu bị hỏng (thường đi kèm hoặc sau sự cố mất điện/lỗi 75).
- **Cách xử lý từng bước:**
  1. Xác nhận thông báo lỗi và ghi nhận vị trí hốc cùng mã vạch thực tế in trên nhãn chai.
  2. Kiểm tra trực quan chai cấy máu (màu cảm biến LES đáy chai) và tiến hành cấy chuyển/nhuộm Gram theo quy trình phòng xét nghiệm.
  3. Nếu lỗi xảy ra nhiều lần -> sao lưu dữ liệu và báo kỹ sư kiểm tra cơ sở dữ liệu.
- **Từ khóa:** bactalert3d, operator-error, 901, 901, corrupted, record

### [Code 902] Thiếu thông tin bắt buộc khi nhập liệu
- **Tên gốc EN:** REQUIRED DATA MISSING
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống không cho lưu hoặc tiếp tục thao tác vì còn bỏ trống một hoặc nhiều trường dữ liệu bắt buộc.
- **Nguyên nhân:** 1. Người vận hành chưa nhập/quét đầy đủ các trường bắt buộc (VD: Bottle ID, Accession ID, Bottle Type...) theo cấu hình phòng xét nghiệm.
- **Cách xử lý từng bước:**
  1. Quan sát các trường dữ liệu đang trống hoặc được tô sáng trên màn hình nhập liệu.
  2. Quét hoặc nhập đầy đủ các thông tin bắt buộc (Mã chai, Mã bệnh phẩm Accession ID, Loại chai).
  3. Nhấn nút xác nhận (Check/Save) để hoàn tất thao tác.
- **Từ khóa:** bactalert3d, operator-error, 902, 902, missing data, nhap lieu

### [Code 909] Nạp chai không hợp lệ — Hốc đo đang chạy QC
- **Tên gốc EN:** INVALID CELL LOAD – CELL QC IN PROCESS
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Cell Calibration / Standards | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Người vận hành đặt chai vào hốc đo khi hốc đó đang trong tiến trình kiểm tra chất lượng tự động (Cell QC in process).
- **Nguyên nhân:** 1. Cắm chai vào hốc chưa hoàn tất chu trình tự kiểm tra QC hoặc bỏ qua bước nhấn nút Load Bottle chuẩn.
- **Cách xử lý từng bước:**
  1. Lấy chai ra khỏi hốc đang báo lỗi 909.
  2. Nhấn nút Load Bottle trên màn hình chính, quét mã vạch chai và đặt chai vào một hốc trống đã sẵn sàng (Available).
  3. Để trống hốc cũ cho máy hoàn tất quy trình QC.
- **Từ khóa:** bactalert3d, operator-error, 909, 909, invalid load, cell qc

### [Code 910] Thao tác nạp chai vào hốc không hợp lệ (Invalid Cell Load)
- **Tên gốc EN:** INVALID CELL LOAD
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Optical Cell / Photodetector | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống báo lỗi 910 khi chai được cắm vào một hốc không được phép nạp.
- **Nguyên nhân:** 1. Nạp chai khi chưa vào chế độ Load Bottle hoặc nạp nhầm vào hốc đang bị khóa (Disabled), hốc lỗi QC, hốc sai loại (VD: nạp chai máu vào ngăn cấy lao). 2. Cảm biến hốc nhận tín hiệu sai.
- **Cách xử lý từng bước:**
  1. Rút chai ra khỏi hốc vừa cắm.
  2. Kiểm tra màn hình View Cell Status để đảm bảo hốc dự định nạp đang ở trạng thái sẵn sàng (không có sọc chéo xám/đỏ).
  3. Vào đúng màn hình Load Bottle, quét mã vạch chai rồi nạp vào hốc trống hợp lệ (đèn báo sẵn sàng).
- **Từ khóa:** bactalert3d, operator-error, 910, 910, invalid load, nap chai

### [Code 911] Rút chai khỏi hốc không hợp lệ (Invalid Cell Unload)
- **Tên gốc EN:** INVALID CELL UNLOAD
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Optical Cell / Photodetector | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Còi cảnh báo và màn hình báo 911 khi một chai bị rút khỏi hốc trong lúc máy không ở chế độ xuất chai (Unload) hoặc rút nhầm chai khác loại yêu cầu.
- **Nguyên nhân:** 1. Người vận hành kéo ngăn kéo và rút chai ra trực tiếp mà không chọn chức năng Unload Positive / Unload Negative trước. 2. Rút nhầm chai ở hốc kế bên chai cần lấy.
- **Cách xử lý từng bước:**
  1. Nếu bạn RÚT NHẦM và muốn đặt chai lại ủ tiếp: KHÔNG bấm nút xác nhận (Check) trên thông báo lỗi — hãy cắm ngay chai đó trở lại đúng hốc đang nhấp nháy đèn!
  2. Nếu bạn THỰC SỰ MUỐN xuất chai này ra: nhấn nút xác nhận (Check) để hệ thống ghi nhận ngày giờ xuất chai.
  3. Lưu ý quan trọng: Nếu là chai vô danh (Anonymous) mà bấm xác nhận 911, dữ liệu đọc trước đó của chai có thể bị mất.
- **Từ khóa:** bactalert3d, operator-error, 911, 911, invalid unload, rut nham chai

### [Code 912] Nạp lại chai vào hốc không hợp lệ (Invalid Cell Reload)
- **Tên gốc EN:** INVALID CELL RELOAD
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Optical Cell / Photodetector | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Lỗi xuất hiện khi nạp lại một chai đã rút ra vào hốc không đúng yêu cầu (hốc hỏng, sai loại ngăn hoặc sai quy trình Reload).
- **Nguyên nhân:** 1. Cắm lại chai vào hốc bị khóa/lỗi QC hoặc khác loại ngăn kéo yêu cầu. 2. Thực hiện Reload không đúng chế độ trên màn hình.
- **Cách xử lý từng bước:**
  1. Rút chai ra khỏi hốc báo lỗi.
  2. Sử dụng đúng chức năng Load/Reload trên màn hình, quét mã vạch chai và nạp vào một hốc trống hợp lệ cùng loại ngăn kéo (trong vòng < 1 giờ từ lúc rút chai).
- **Từ khóa:** bactalert3d, operator-error, 912, 912, invalid reload, nap lai

### [Code 913] Mã vạch chai vừa quét trùng với một chai đang ủ trong máy
- **Tên gốc EN:** BOTTLE ID JUST SCANNED MATCHES THAT OF A CURRENTLY LOADED BOTTLE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống từ chối nạp vì mã Bottle ID vừa quét đã tồn tại trên một chai khác hiện đang nằm trong buồng ủ.
- **Nguyên nhân:** 1. Nhân viên vô tình quét nhầm mã vạch của chai đã nạp trước đó hoặc dùng trùng nhãn mã vạch phụ. 2. Chai cũ thực tế đã được lấy ra nhưng chưa được xuất (Unload) khỏi phần mềm.
- **Cách xử lý từng bước:**
  1. Kiểm tra nhãn mã vạch trên chai đang cầm trên tay, đảm bảo đang quét đúng mã vạch gốc bioMérieux (Bottle ID) chứ không quét nhầm nhãn Accession trùng nhau.
  2. Tra cứu mã Bottle ID đó trên máy xem chai đang ghi nhận nằm ở hốc nào; mở ngăn kéo kiểm tra thực tế hốc đó.
  3. Nếu chai cũ đã lấy ra quên xuất -> hoàn tất xuất chai cũ đúng quy trình rồi mới nạp chai mới.
- **Từ khóa:** bactalert3d, operator-error, 913, 913, duplicate, bottle id, trung ma

### [Code 921] Không cho phép quét mã vạch ở màn hình/chế độ hiện tại
- **Tên gốc EN:** BARCODE SCAN NOT ALLOWED IN THIS MODE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Máy phát tiếng bíp báo lỗi 921 khi người dùng bóp cò máy quét mã vạch.
- **Nguyên nhân:** 1. Đang đứng ở màn hình không hỗ trợ nhập bằng máy quét (VD: màn hình chính, màn hình cấu hình hoặc hộp thoại đang chờ xác nhận).
- **Cách xử lý từng bước:**
  1. Xác nhận/đóng thông báo lỗi 921.
  2. Chuyển vào đúng màn hình chức năng cho phép quét mã vạch (như Load Bottle, Unload Bottle hoặc Edit Bottle Detail) rồi quét lại.
- **Từ khóa:** bactalert3d, operator-error, 921, 921, barcode, mode

### [Code 923] Mã vạch quét hoặc nhập không hợp lệ
- **Tên gốc EN:** INVALID BARCODE ENTRY
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống không chấp nhận chuỗi mã vạch vừa quét hoặc gõ tay.
- **Nguyên nhân:** 1. Quét nhầm mã vạch không đúng định dạng (quét mã Lot, mã bệnh viện vào ô Bottle ID hoặc ngược lại). 2. Nhãn mã vạch bị mờ, nhăn, rách, dính máu hoặc ống kính máy quét bị bẩn. 3. Định dạng mã vạch vượt quá độ dài hoặc chứa ký tự không được hỗ trợ.
- **Cách xử lý từng bước:**
  1. Kiểm tra đúng loại mã vạch cần quét ở bước hiện tại (Bottle ID 8 ký tự bioMérieux vs Accession ID bệnh nhân).
  2. Lau sạch nhãn chai và mặt kính máy quét mã vạch, quét lại ở khoảng cách chuẩn (10–15 cm).
  3. Nếu nhãn bị rách không thể quét -> kiểm tra kỹ mã in số bên dưới vạch để nhập tay chính xác (nếu quy trình phòng XN cho phép).
- **Từ khóa:** bactalert3d, operator-error, 923, 923, invalid barcode, scanner

### [Code 930] Quét sai hoặc quét nhầm mã vạch sau khi rút chai khỏi máy
- **Tên gốc EN:** INCORRECT OR UNEXPECTED BARCODE SCANNED AFTER UNLOADING A BOTTLE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Sau khi rút một chai khỏi hốc trong quy trình Unload, mã vạch người dùng quét để xác nhận không khớp với mã của chai vừa rút.
- **Nguyên nhân:** 1. Quét nhầm sang mã của chai khác hoặc quét nhầm mã Accession thay vì mã Bottle ID. 2. Rút nhầm hốc so với chai đang cầm trên tay.
- **Cách xử lý từng bước:**
  1. Đối chiếu kỹ mã chai (Bottle ID) in trên chai vừa rút với mã chai hiển thị trên màn hình Unload.
  2. Quét lại đúng mã Bottle ID của chính chai vừa rút ra khỏi hốc.
  3. Nếu phát hiện rút nhầm chai khác -> đặt chai đó trở lại đúng hốc cũ trước khi lấy đúng chai cần xuất.
- **Từ khóa:** bactalert3d, operator-error, 930, 930, unload, barcode, mismatch

### [Code 931] Thuật toán phát hiện đã được thay đổi
- **Tên gốc EN:** DETECTION ALGORITHM HAS BEEN CHANGED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Thông báo xác nhận cho người vận hành biết thuật toán phát hiện (Detection Algorithm) của chai/hệ thống vừa thay đổi.
- **Nguyên nhân:** 1. Thay đổi loại chai (Bottle Type) hoặc thay đổi thiết lập phương pháp.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại thông tin Bottle Type của chai đã chính xác chưa.
  2. Nhấn xác nhận (Check) để hệ thống lưu thay đổi và tính toán lại kết quả nếu cần.
- **Từ khóa:** bactalert3d, operator-error, 931, 931, algorithm, changed

### [Code 932] Mã vạch chai vừa quét trùng với một chai đã từng xuất khỏi máy trước đây
- **Tên gốc EN:** BOTTLE ID SCANNED MATCHES THAT OF A PREVIOUSLY UNLOADED BOTTLE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Khi quét nạp chai mới, hệ thống cảnh báo Bottle ID này đã tồn tại trong lịch sử các chai đã Unload trước đó.
- **Nguyên nhân:** 1. Nạp lại (Reload) một chai đã từng rút ra (VD: rút ra cấy chuyền rồi nạp ủ tiếp). 2. Dán nhầm nhãn mã vạch cũ hoặc quét lại chai cũ đã hoàn tất.
- **Cách xử lý từng bước:**
  1. Kiểm tra trực quan chai trên tay: nếu đây là chai vừa rút ra cần ủ lại -> xác nhận Reload nếu thời gian rút ra chưa quá 1 giờ và phù hợp quy trình phòng XN.
  2. Nếu đây là chai mới nhưng trùng mã với chai cũ đã bỏ -> kiểm tra lại nhãn mã vạch tránh dùng lại mã cũ gây lẫn lộn kết quả bệnh nhân.
- **Từ khóa:** bactalert3d, operator-error, 932, 932, previously unloaded, duplicate, reload

### [Code 933] Đa thức chuẩn đọc hoặc loại ngăn kéo đã được thay đổi
- **Tên gốc EN:** POLYNOMIAL OR DRAWER TYPE HAS BEEN CHANGED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Cell Calibration / Standards | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống thông báo đã cập nhật hệ số đa thức quang học (Polynomial) hoặc cấu hình loại ngăn kéo (Drawer Type).
- **Nguyên nhân:** 1. Chuyển đổi cấu hình ngăn kéo (VD: giữa cấy máu và cấy lao) hoặc sau thao tác bảo trì/hiệu chuẩn.
- **Cách xử lý từng bước:**
  1. Xác nhận thay đổi đúng với mục đích sử dụng của ngăn kéo đó.
  2. Chạy kiểm tra chuẩn quang học (Cell Calibration/Standards) nếu vừa thay đổi cấu hình phần cứng ngăn kéo.
- **Từ khóa:** bactalert3d, operator-error, 933, 933, polynomial, drawer type

### [Code 940] Không tìm thấy thông tin chi tiết của chai (Bottle Detail Not Found)
- **Tên gốc EN:** BOTTLE DETAIL NOT FOUND
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Tra cứu mã chai hoặc mã bệnh phẩm nhưng không có bản ghi khớp trong cơ sở dữ liệu hiện tại của máy.
- **Nguyên nhân:** 1. Gõ/quét sai ký tự mã chai hoặc Accession ID. 2. Chai thuộc một hệ thống BACT/ALERT 3D khác hoặc dữ liệu cũ quá hạn lưu trữ đã tự động xóa vòng lặp (purged).
- **Cách xử lý từng bước:**
  1. Kiểm tra lại chính xác từng ký tự mã Bottle ID / Accession ID và thử quét lại bằng máy quét.
  2. Kiểm tra xem mẫu có đang được ủ ở máy BACT/ALERT 3D khác trong phòng xét nghiệm không.
  3. Nếu cần tra cứu kết quả cũ đã lưu trữ lâu -> kiểm tra trên hệ thống LIS / MYLA / MAESTRIA.
- **Từ khóa:** bactalert3d, operator-error, 940, 940, not found, search

### [Code 941] Mã chai vừa nhập trùng với chai đang ủ tại một hốc khác
- **Tên gốc EN:** BOTTLE ID ENTERED MATCHES THAT OF A BOTTLE THAT IS CURRENTLY LOADED IN A DIFFERENT CELL
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Khi sửa thông tin (Edit) hoặc nhập tay Bottle ID, hệ thống phát hiện mã đó đang gắn với một chai khác ở hốc khác.
- **Nguyên nhân:** 1. Gõ nhầm 1–2 chữ số khi nhập tay Bottle ID. 2. Gắn nhầm nhãn trùng nhau cho 2 chai khác nhau.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại trực tiếp mã vạch in trên thân chai đang chỉnh sửa (ưu tiên quét lại bằng máy quét thay vì gõ tay).
  2. Kiểm tra hốc đang giữ mã chai trùng lặp để loại trừ khả năng dán nhầm nhãn giữa 2 mẫu bệnh phẩm.
- **Từ khóa:** bactalert3d, operator-error, 941, 941, duplicate, different cell

### [Code 942] Thay đổi loại chai yêu cầu loại ngăn kéo / đa thức đọc khác
- **Tên gốc EN:** BOTTLE TYPE CHANGE REQUIRES DIFFERENT POLYNOMIAL OR DRAWER TYPE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Incubator / Thermal | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống từ chối thay đổi loại chai (Bottle Type) vì loại chai mới chọn không tương thích với loại ngăn kéo mà chai đang nằm.
- **Nguyên nhân:** 1. Chọn nhầm loại chai (VD: chọn loại chai Mycobacteria cho chai đang đặt trong ngăn cấy máu thường hoặc ngược lại).
- **Cách xử lý từng bước:**
  1. Kiểm tra chính xác loại chai thực tế (FA Plus, FN Plus, PF Plus, MP...).
  2. Nếu thực sự cần chuyển sang loại chai thuộc nhóm ngăn kéo khác -> rút chai ra khỏi ngăn hiện tại và nạp đúng vào ngăn kéo tương thích.
- **Từ khóa:** bactalert3d, operator-error, 942, 942, bottle type, drawer type, polynomial

### [Code 943] Chai đã định danh bị chuyển sang trạng thái vô danh (Anonymous)
- **Tên gốc EN:** IDENTIFIED BOTTLE CHANGED TO ANONYMOUS
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Cảnh báo khi người dùng xóa mã định danh (Bottle ID) của một chai đã nhập trước đó khiến chai chuyển thành Anonymous.
- **Nguyên nhân:** 1. Người vận hành xóa trắng trường Bottle ID trong màn hình Edit Bottle Detail.
- **Cách xử lý từng bước:**
  1. Nếu thao tác xóa là ngoài ý muốn -> hủy bỏ (Cancel) và giữ nguyên mã định danh gốc.
  2. Nếu cần sửa mã định danh sai -> nhập/quét lại đúng mã Bottle ID mới thay vì để trống thành Anonymous.
- **Từ khóa:** bactalert3d, operator-error, 943, 943, anonymous, edit

### [Code 944] Xuất thủ công chai vô danh (Manual Unload of Anonymous Bottle)
- **Tên gốc EN:** MANUAL UNLOAD OF ANONYMOUS BOTTLE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Thông báo xác nhận thao tác xuất thủ công một chai không có mã định danh khỏi hệ thống.
- **Nguyên nhân:** 1. Chai được nạp trước đó ở chế độ vô danh (Anonymous) nay được xuất thủ công.
- **Cách xử lý từng bước:**
  1. Kiểm tra chắc chắn chai rút ra khớp với mẫu bệnh nhân cần xử lý (đối chiếu nhãn giấy dán trên thân chai).
  2. Nhấn xác nhận để hoàn tất Unload và ghi chép đầy đủ kết quả vào sổ/LIS vì chai Anonymous không tự đồng bộ định danh lên LIS.
- **Từ khóa:** bactalert3d, operator-error, 944, 944, manual unload, anonymous

### [Code 945] Mã chai vừa nhập tay trùng với một chai đã từng xuất trước đó
- **Tên gốc EN:** BOTTLE ID ENTERED MATCHES THAT OF A PREVIOUSLY UNLOADED BOTTLE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Khi gõ tay hoặc sửa Bottle ID, hệ thống phát hiện mã này trùng với bản ghi của chai đã từng Unload.
- **Nguyên nhân:** 1. Nhập sai số khi gõ tay mã Bottle ID. 2. Tái nhập mã của chai cũ đã xử lý trước đây.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại từng ký tự mã Bottle ID trên thân chai (ưu tiên dùng máy quét để tránh nhầm lẫn).
  2. Chỉ xác nhận tiếp tục nếu đúng là đang thực hiện quy trình nối lại dữ liệu cho chai vừa rút ra.
- **Từ khóa:** bactalert3d, operator-error, 945, 945, previously unloaded, manual entry

### [Code 960] Dữ liệu nhập bị trùng lặp (Duplicate Entries)
- **Tên gốc EN:** DUPLICATE ENTRIES
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống từ chối lưu vì thông tin vừa tạo/nhập trùng với một mục đã tồn tại trong danh sách.
- **Nguyên nhân:** 1. Nhập trùng mã người dùng, mã cấu hình, mã chai hoặc trường dữ liệu yêu cầu duy nhất.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại danh sách hiện có để xem mục cần tạo đã tồn tại chưa.
  2. Sửa lại mã/tên khác không trùng lặp hoặc chỉnh sửa trực tiếp bản ghi đã có sẵn.
- **Từ khóa:** bactalert3d, operator-error, 960, 960, duplicate

### [Code 961] Trường dữ liệu để trống không hợp lệ (Invalid Blank Field)
- **Tên gốc EN:** INVALID BLANK FIELD
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Không thể lưu biểu mẫu vì có trường dữ liệu không được phép để trống.
- **Nguyên nhân:** 1. Người vận hành nhấn Save/OK khi chưa điền nội dung vào ô bắt buộc.
- **Cách xử lý từng bước:**
  1. Kiểm tra các ô nhập liệu còn bỏ trống trên màn hình.
  2. Điền đầy đủ giá trị hợp lệ rồi nhấn xác nhận lại.
- **Từ khóa:** bactalert3d, operator-error, 961, 961, blank field

### [Code 962] Số lượng chai chưa xác thực đang tiệm cận giới hạn
- **Tên gốc EN:** UNAUTHENTICATED BOTTLE COUNT APPROACHING LIMIT
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Cảnh báo sớm khi tỷ lệ chai nạp không quét mã xác thực 2D sắp chạm ngưỡng khóa 40% công suất máy.
- **Nguyên nhân:** 1. Nhân viên thường xuyên nạp chai bỏ qua bước quét mã 2D xác thực hoặc đầu đọc mã vạch 2D hoạt động chập chờn.
- **Cách xử lý từng bước:**
  1. Nhắc nhở ngay toàn bộ kỹ thuật viên luôn quét mã vạch 2D bioMérieux khi nạp chai mới để tránh kích hoạt khóa hệ thống (Error 963 / 15).
  2. Kiểm tra, vệ sinh mắt đọc đầu quét mã vạch 2D và kiểm tra độ nhạy khi quét nhãn chai.
  3. Nếu đầu đọc 2D bị hỏng không quét được -> liên hệ kỹ sư thay thế/sửa chữa sớm.
- **Từ khóa:** bactalert3d, operator-error, 962, 962, unauthenticated, approaching limit, authentication

### [Code 963] Đã vượt giới hạn số lượng chai chưa xác thực — Kích hoạt khóa (Lock Code)
- **Tên gốc EN:** UNAUTHENTICATED BOTTLE COUNT LIMIT EXCEEDED
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Barcode Scanner | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Màn hình bật hộp thoại cảnh báo vượt ngưỡng chai chưa xác thực (40% công suất) kèm mã khóa (Lock Code); nếu chỉ nhấn bỏ qua mà không mở khóa, cảnh báo sẽ lặp lại mỗi 10 phút và kết quả chai chưa xác thực có thể bị giữ (Code 97).
- **Nguyên nhân:** 1. Tổng số chai nạp chưa xác thực vượt giới hạn cho phép khi tính năng Bottle Authentication được bật.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác dãy mã Lock Code hiển thị trên hộp thoại màn hình và số Serial máy BACT/ALERT 3D.
  2. Liên hệ ngay đại diện kỹ thuật bioMérieux / Vietmedical (hoặc cổng GCS) cung cấp Lock Code để nhận mã mở khóa (Unlock Code).
  3. Nhập chính xác Unlock Code vào ô yêu cầu trên màn hình và nhấn nút Check để mở khóa.
  4. Kiểm tra lại máy quét mã vạch 2D và đảm bảo mọi chai nạp tiếp theo đều được quét xác thực đầy đủ.
- **Từ khóa:** bactalert3d, operator-error, 963, 963, unauthenticated, lock code, unlock code, limit exceeded

### [Code 964] Tính toán lại thuật toán làm đổi kết quả chai sang ÂM TÍNH (Negative)
- **Tên gốc EN:** ALGORITHM RECALCULATION CHANGED BOTTLE TEST RESULT TO NEGATIVE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** warning | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Sau khi hệ thống chạy Algorithm Recalculation, trạng thái kết quả của một chai đã thay đổi thành Negative (Âm tính).
- **Nguyên nhân:** 1. Thay đổi loại chai, thuật toán hoặc hiệu chuẩn khiến đường cong cũ được phân loại lại thành Âm tính.
- **Cách xử lý từng bước:**
  1. Mở Bottle Detail kiểm tra kỹ biểu đồ tăng trưởng (Growth Curve) và đối chiếu màu cảm biến đáy chai (LES) thực tế.
  2. Nếu trước đó đã báo sơ bộ dương tính cho lâm sàng -> đối chiếu với kết quả nhuộm Gram / cấy phân lập đĩa thạch trước khi hiệu đính báo cáo trên LIS.
- **Từ khóa:** bactalert3d, operator-error, 964, 964, recalculation, negative

### [Code 965] Tính toán lại thuật toán làm đổi kết quả chai sang DƯƠNG TÍNH (Positive)
- **Tên gốc EN:** ALGORITHM RECALCULATION CHANGED BOTTLE TEST RESULT TO POSITIVE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Sau khi hệ thống chạy Algorithm Recalculation, một chai trước đó chưa báo dương nay được chuyển thành POSITIVE (Dương tính)!
- **Nguyên nhân:** 1. Thay đổi loại chai/thuật toán làm ngưỡng đánh giá phát hiện ra dấu hiệu tăng trưởng vi sinh vật trong dữ liệu đọc.
- **Cách xử lý từng bước:**
  1. Xử lý ưu tiên ngay như một chai cấy máu DƯƠNG TÍNH: lấy chai kiểm tra cảm biến đáy chai, tiến hành nhuộm Gram và cấy phân lập lên các đĩa thạch ngay lập tức.
  2. Thông báo kết quả nhuộm Gram sơ bộ cho bác sĩ lâm sàng theo quy trình giá trị báo động (Critical Value) nếu phát hiện vi sinh vật.
- **Từ khóa:** bactalert3d, operator-error, 965, 965, recalculation, positive, critical

### [Code 966] Tính toán lại thuật toán đổi trạng thái chai sang ÂM TÍNH TỚI HIỆN TẠI (Negative-to-Date)
- **Tên gốc EN:** ALGORITHM RECALCULATION CHANGED BOTTLE TEST RESULT TO NEGATIVE-TO-DATE
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** info | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Sau khi tính toán lại thuật toán, chai chuyển về trạng thái đang tiếp tục ủ và chưa ghi nhận tăng trưởng cho đến thời điểm hiện tại (Negative-to-Date).
- **Nguyên nhân:** 1. Cập nhật loại chai/thuật toán cho chai vẫn đang nằm trong thời gian ủ chuẩn.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem chai vẫn đang nằm đúng trong hốc ủ và biểu đồ đọc có bình thường không.
  2. Tiếp tục để máy ủ đủ thời gian chuẩn (thường 5 ngày) và theo dõi bình thường.
- **Từ khóa:** bactalert3d, operator-error, 966, 966, recalculation, negative-to-date

### [Code 967] Lỗi trong quá trình tính toán lại thuật toán (Algorithm Recalculation Error)
- **Tên gốc EN:** ALGORITHM RECALCULATION ERROR
- **Model:** BACT/ALERT® 3D (120 / 240 / Select) / BACT/ALERT® 3D 60
- **Phân hệ:** Control Module / Display | **Mức độ:** critical | **Tài liệu:** Quick Reference Card P/N 420145 & BACT/ALERT 3D User/Service Manual
- **Mô tả lỗi:** Hệ thống không thể hoàn tất quá trình tính toán lại thuật toán cho một hoặc nhiều chai.
- **Nguyên nhân:** 1. Dữ liệu đọc gốc của chai bị thiếu/hỏng hoặc lỗi xung đột phần mềm trong quá trình tính lại.
- **Cách xử lý từng bước:**
  1. Xác định chính xác các chai bị ảnh hưởng bởi lỗi 967 trên màn hình chi tiết.
  2. Kiểm tra trực quan màu cảm biến đáy chai (LES) và thực hiện nhuộm Gram + cấy chuyển kiểm tra (subculture) để đảm bảo an toàn kết quả bệnh nhân.
  3. Ghi lại thông tin sự cố và báo kỹ sư kiểm tra phần mềm/cơ sở dữ liệu Control Module.
- **Từ khóa:** bactalert3d, operator-error, 967, 967, recalculation, error

## HỆ THỐNG: BACT/ALERT® VIRTUO® (101 mã lỗi)

### [Code 2] Lỗi chức năng lắc (Agitation) trên thiết bị
- **Tên gốc EN:** An agitation malfunction has occurred in the listed instrument
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 180
- **Mô tả lỗi:** Hệ thống phát hiện lỗi cơ cấu lắc khay ủ (RDA) tại máy VIRTUO được liệt kê; kết quả ủ chai trong khay có thể bị ảnh hưởng.
- **Nguyên nhân:** 1. Vật cản cơ học (chai rơi, lệch khay) cản trở chuyển động lắc của Rack/RDA. 2. Lỗi động cơ lắc, dây đai hoặc cảm biến lắc.
- **Cách xử lý từng bước:**
  1. Mở cửa thiết bị VIRTUO an toàn.
  2. Kiểm tra kỹ toàn bộ các khay (Racks) xem có chai rơi hoặc vật lạ cản trở chuyển động lắc không; nếu có, thực hiện quy trình gỡ kẹt Robot (Unjamming the Robot).
  3. Nếu không có vật cản, đóng kín cửa và chờ khoảng 15 phút để hệ thống tự khởi tạo lại.
  4. Nếu lỗi [2] vẫn tái diễn -> liên hệ kỹ sư bảo trì bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 2, agitation, rda, lac

### [Code 3] Phát hiện chai vô danh (Anonymous Bottle Found)
- **Tên gốc EN:** Anonymous bottle found
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 173
- **Mô tả lỗi:** Camera quét ảnh thông minh không đọc được mã Bottle ID, loại chai (Bottle Type) hoặc không khớp mẫu Alternate Bottle ID đã cấu hình.
- **Nguyên nhân:** 1. Nhãn mã vạch bioMérieux bị che khuất bởi nhãn bệnh viện, bị mờ/nhăn hoặc dính máu. 2. Ở chế độ Alternate Bottle Mode: thiếu nhãn Alternate ID, dán sai chiều, không khớp mẫu Regex cấu hình hoặc có nhiều hơn 1 nhãn trùng mẫu.
- **Cách xử lý từng bước:**
  1. Vào màn hình PC tìm chai vô danh và xem ảnh chụp 360° (Bottle Image) cùng danh sách các mã vạch đã quét được.
  2. Nếu nhìn rõ mã vạch bioMérieux trên ảnh -> nhập bổ sung Bottle ID & Bottle Type trực tiếp trên màn hình (Identifying an Anonymous Bottle).
  3. Nếu nhãn bị che khuất hoàn toàn không đọc được -> rút chai (Unload), dán lại nhãn đúng vị trí không che mã gốc rồi nạp lại.
  4. Nếu dùng Alternate Bottle Mode và nhiều nhãn khớp mẫu -> cập nhật quy tắc định dạng Alternate ID cụ thể hơn.
- **Từ khóa:** virtuo, bactalert-virtuo, 3, anonymous, vo danh, barcode, 3

### [Code 4] Cụm máy (Bank) sắp đầy công suất
- **Tên gốc EN:** Bank is almost full
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** info | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 181
- **Mô tả lỗi:** Số lượng chai đang ủ trong cụm Bank (máy A + các máy B nối tiếp) đã đạt ngưỡng cảnh báo sắp đầy đã cấu hình.
- **Nguyên nhân:** 1. Công suất các hốc trống còn lại trong Bank xuống dưới ngưỡng cảnh báo.
- **Cách xử lý từng bước:**
  1. Nhấn Dismiss để tắt cảnh báo.
  2. Kiểm tra và lấy ra các chai dương tính / âm tính đã hoàn thành (nếu bật chế độ giữ) để giải phóng thêm hốc trống.
- **Từ khóa:** virtuo, bactalert-virtuo, 4, bank, full, capacity

### [Code 5] Không thể nạp chai trên băng chuyền do đầy công suất hoặc kẹt/lỗi thiết bị
- **Tên gốc EN:** Bottle(s) on the conveyor cannot be loaded due to lack of bank capacity or a malfunction/jam
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 181
- **Mô tả lỗi:** Chai đặt trên băng chuyền nạp (Conveyor) không được máy kéo vào buồng ủ.
- **Nguyên nhân:** 1. Toàn bộ cụm Bank (hoặc các máy B phía sau) đã hết hốc trống. 2. Có cảnh báo lỗi/kẹt (Jam) đang hoạt động trên máy. 3. Bộ nạp (Loader) bị treo trạng thái dù vẫn còn hốc trống.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem có cảnh báo kẹt/lỗi nào khác kèm theo trên màn hình không và xử lý trước.
  2. Đảm bảo nắp băng chuyền (Conveyor cover) đã đậy trên tất cả máy B và kiểm tra số hốc trống; lấy bớt chai dương tính/âm tính nếu đầy.
  3. Nếu còn hốc trống và không có lỗi khác: mở rồi đóng lại nắp xanh (blue flap) ở cửa nạp để máy khởi tạo lại bộ nạp, sau đó đặt chai lên băng chuyền nạp lại.
- **Từ khóa:** virtuo, bactalert-virtuo, 5, conveyor, load, bank, blue flap

### [Code 6] Thông tin mã vạch trên chai đã thay đổi trước khi nạp lại
- **Tên gốc EN:** Bottle data changed on the listed bottle(s)
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** info | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 173
- **Mô tả lỗi:** Khi nạp lại một chai, máy phát hiện một hoặc nhiều mã vạch dán trên thân chai đã bị thay đổi so với lần nạp trước.
- **Nguyên nhân:** 1. Dán thêm hoặc thay đổi nhãn Accession ID trên thân chai trước khi nạp lại.
- **Cách xử lý từng bước:**
  1. Mở màn hình Bottle Status Information để đối chiếu các thay đổi dữ liệu.
  2. Chỉnh sửa lại nếu sai thông tin (hoặc rút chai ra kiểm tra nếu nghi ngờ nhầm mẫu), sau đó nhấn Dismiss.
- **Từ khóa:** virtuo, bactalert-virtuo, 6, bottle data changed, barcode, 6

### [Code 7] Rơi chai bên trong khoang máy (Bottle Dropped)
- **Tên gốc EN:** Bottle(s) dropped inside the instrument
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 181
- **Mô tả lỗi:** Hệ thống không phát hiện thấy chai tại vị trí đích khi đang nạp, xả rác, trả về khay lấy chai hoặc quét lại (rescan).
- **Nguyên nhân:** 1. Chai bị tuột khỏi kẹp Robot (Gripper) rơi xuống đáy máy, máng xả hoặc chưa cắm sát vào hốc. 2. Thanh chuẩn hiệu chuẩn (Calibration Standard P24–P27) bị tụt ra khỏi vị trí.
- **Cách xử lý từng bước:**
  1. Trên màn hình lớn (Large Display), chọn Details để xem vị trí hốc liên quan (nếu ghi P24 = chai rơi trước khi nạp).
  2. Mở cửa máy, kiểm tra kỹ: đáy buồng máy, kẹp Robot, máng lấy chai (Retrieval chute), máng rác (Waste chute), trạm quét lại (Rescan) và hốc được báo.
  3. Nếu thấy chai bị rơi hoặc cắm hờ -> lấy chai ra; nếu là thanh chuẩn Calibration Standard -> đẩy sát lại đúng hốc dự phòng (mặc định Rack P: CAL1=P24, CAL2=P25, CAL3=P26, CAL4=P27).
  4. Đóng kín cửa máy và đặt lại chai lên băng chuyền để nạp lại.
- **Từ khóa:** virtuo, bactalert-virtuo, 7, dropped, robot, gripper, p24, roi chai

### [Code 8] Chai cấy máu đã hết hạn sử dụng được nạp vào máy
- **Tên gốc EN:** A currently expired bottle has been loaded
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 174
- **Mô tả lỗi:** Máy phát hiện chai vừa nạp đã quá hạn sử dụng (Expiry Date) in trên mã vạch 2D; kết quả xét nghiệm có thể không đáng tin cậy.
- **Nguyên nhân:** 1. Lấy nhầm chai cấy máu hết hạn trong kho/khoa lâm sàng.
- **Cách xử lý từng bước:**
  1. Quyền LabSuper đánh giá lâm sàng: chọn Cancel Test để hủy và tự động xuất chai hết hạn ra ngoài (khuyến nghị), HOẶC chọn Continue Test nếu bắt buộc phải cứu mẫu máu quý của bệnh nhân (lưu ý bioMérieux không đảm bảo chất lượng trên chai hết hạn).
  2. Kiểm tra rà soát hạn dùng các hộp chai cấy máu tồn kho tại khoa lâm sàng.
- **Từ khóa:** virtuo, bactalert-virtuo, 8, expired, het han, 8

### [Code 9] Chai để quên quá lâu trong khay lấy chai (Retrieval Area)
- **Tên gốc EN:** Bottle(s) left in the bottle retrieval area beyond the configured time period
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 174
- **Mô tả lỗi:** Có chai dương tính hoặc chai bị trả lại nằm quá thời gian cấu hình trong khay lấy chai, gây tắc nghẽn không xả thêm chai khác được.
- **Nguyên nhân:** 1. Chưa lấy chai khỏi khay Retrieval Area kịp thời.
- **Cách xử lý từng bước:**
  1. Lấy ngay các chai ra khỏi khay Bottle Retrieval Area để máy tiếp tục xả các chai khác đang chờ.
- **Từ khóa:** virtuo, bactalert-virtuo, 9, retrieval area, left, 9

### [Code 10] Lỗi đặt chai vào hốc đo (Chai cắm chưa sát hoặc hốc ngừng hoạt động)
- **Tên gốc EN:** A bottle was placed in a cell that has become non-operational
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 182
- **Mô tả lỗi:** Báo động Bottle Placement Failure [10]: chai không được đặt sát hoàn toàn vào hốc hoặc hốc đo chuyển sang trạng thái không hoạt động khi đang ủ.
- **Nguyên nhân:** 1. Chai bị cấn nhãn hoặc kẹp Robot đặt chưa hết độ sâu hốc. 2. Hốc đo bị lỗi phần cứng/nhiễu cơ-điện trong lúc đang chạy.
- **Cách xử lý từng bước:**
  1. Mở Bottle Status Information để xem chính xác mã hốc (Cell location).
  2. Nếu chai đã tự đẩy ra máng trả chai (Return chute) -> đặt lên băng chuyền nạp lại.
  3. Nếu chai vẫn kẹt trong hốc -> chọn Unload hoặc mở cửa máy rút chai ra khỏi hốc đó, đóng cửa rồi đặt chai lên băng chuyền nạp vào hốc khác.
  4. Nếu xuất hiện cảnh báo Subculture [47] sau khi nạp lại -> tiến hành cấy chuyển kiểm tra. Nếu lặp lại trên cùng 1 hốc -> báo kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 10, cell, non-operational, placement, 10

### [Code 11] Chai đặt vào hốc có chế độ lắc (Agitation) không phù hợp
- **Tên gốc EN:** Bottle(s) placed in a cell with the incorrect agitation
- **Phân hệ:** Thermal / Agitation | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 174
- **Mô tả lỗi:** Chai được đặt vào một hốc đang chạy chế độ lắc không khớp với yêu cầu của loại chai đó.
- **Nguyên nhân:** 1. Chai nạp thủ công vào sai khay/khu vực cấu hình lắc.
- **Cách xử lý từng bước:**
  1. Chọn Unload trên màn hình để xuất chai ra.
  2. Đặt chai lên băng chuyền (Conveyor) để máy tự động xếp vào hốc có chế độ lắc phù hợp.
- **Từ khóa:** virtuo, bactalert-virtuo, 11, agitation, incorrect, 11

### [Code 12] Mã vạch chai trùng với Bottle ID của chai khác đang có trong hệ thống
- **Tên gốc EN:** The barcode(s) on the listed bottle(s) match the Bottle ID of other bottle(s) in the system
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 174
- **Mô tả lỗi:** Mã vạch quét được trên chai trùng khớp với một hoặc nhiều Bottle ID khác đang tồn tại trong cơ sở dữ liệu (Xem thêm CSN 4777-1).
- **Nguyên nhân:** 1. Dán nhãn trùng lặp hoặc dùng mã Alternate Bottle ID trùng nhau giữa 2 chai.
- **Cách xử lý từng bước:**
  1. Xuất chai (Unload) khỏi hệ thống.
  2. Kiểm tra cơ sở dữ liệu đảm bảo Bottle ID không trùng với chai khác; dán lại nhãn mã vạch duy nhất (Relabel) trước khi nạp lại.
  3. Tham khảo thêm tài liệu CSN 4777-1 (Handling Duplicate Bottle IDs) trong mục FSCA & CSN.
- **Từ khóa:** virtuo, bactalert-virtuo, 12, duplicate, barcode, csn 4777, 12

### [Code 13] Chai cắm chưa khít hốc và máy không thể tự đẩy chỉnh lại
- **Tên gốc EN:** Bottle(s) not properly seated in the cell and the instrument was not able to reposition
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 182
- **Mô tả lỗi:** Cảm biến phát hiện chai đặt lệch/nhô ra khỏi hốc và Robot đã thử chỉnh lại nhưng không thành công.
- **Nguyên nhân:** 1. Nhãn dán trên chai quá dày/nhăn/bong mép gây kẹt cấn trong hốc. 2. Dị vật trong hốc đo.
- **Cách xử lý từng bước:**
  1. Nhấn Unload trên màn hình để máy tự rút chai.
  2. Nếu máy không tự rút được: kiểm tra mã hốc trong Bottle Status Information, mở cửa máy lấy chai trực tiếp ra khỏi hốc.
  3. Kiểm tra gọn gàng nhãn dán trên chai, đóng cửa và đặt chai lên băng chuyền nạp lại.
- **Từ khóa:** virtuo, bactalert-virtuo, 13, seated, reposition, cell, 13

### [Code 14] Chai đã hủy (Canceled) không thể tự động xả ra ngoài
- **Tên gốc EN:** Canceled bottle(s) could not be unloaded automatically
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 174
- **Mô tả lỗi:** Chai bị hủy xét nghiệm đúng lúc mất giao tiếp giữa bo điều khiển MCB và PC nhúng nên chưa tự động xả ra.
- **Nguyên nhân:** 1. Mất kết nối tạm thời giữa MCB và Embedded PC đúng lúc hủy chai.
- **Cách xử lý từng bước:**
  1. Khôi phục kết nối giao tiếp giữa MCB và Embedded PC.
  2. Chọn Details -> Search để mở Bottle Details -> bấm Unload để xuất chai.
  3. Nếu không xả được -> liên hệ đại diện bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 14, canceled, unload, mcb, 14

### [Code 15] Hiệu chuẩn hốc đo thất bại — Hốc đã tự động bị loại khỏi vận hành
- **Tên gốc EN:** Cell calibration failed and the cell was removed from service
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 182
- **Mô tả lỗi:** Một hốc đo tự động chạy hiệu chuẩn quang học bị trượt và hệ thống tự khóa (Remove from service) hốc đó.
- **Nguyên nhân:** 1. Bụi bẩn hoặc hơi ẩm bám trên mắt đọc quang học của hốc. 2. Suy giảm đèn LED/Photodetector tại hốc đo.
- **Cách xử lý từng bước:**
  1. Ghi nhận vị trí hốc bị loại khỏi vận hành (máy vẫn tiếp tục hoạt động bình thường với các hốc còn lại).
  2. Nếu có nhiều hốc bị báo lỗi [15] và loại khỏi vận hành -> liên hệ kỹ sư dịch vụ bioMérieux để vệ sinh & kiểm tra quang học.
- **Từ khóa:** virtuo, bactalert-virtuo, 15, cell calibration, removed, optical, 15

### [Code 16] Thiếu hoặc đặt sai vị trí thanh chuẩn hiệu chuẩn (Calibration Standards)
- **Tên gốc EN:** One or more of the calibration standards is missing or located in the wrong reserved cells
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 182
- **Mô tả lỗi:** Hệ thống không tìm thấy đủ 4 thanh chuẩn quang học (CAL 1–4) tại đúng các hốc dự phòng.
- **Nguyên nhân:** 1. Thanh chuẩn bị lấy nhầm ra ngoài hoặc cắm sai thứ tự hốc P24–P27.
- **Cách xử lý từng bước:**
  1. Mở cửa thiết bị VIRTUO.
  2. Kiểm tra đủ 4 thanh chuẩn hiệu chuẩn nằm đúng vị trí mặc định trên Rack P: CAL 1 = P24, CAL 2 = P25, CAL 3 = P26, CAL 4 = P27 (đẩy sát vào hốc).
  3. Đóng kín cửa thiết bị để hệ thống xác nhận lại.
- **Từ khóa:** virtuo, bactalert-virtuo, 16, calibration standards, p24, p25, p26, p27, 16

### [Code 17] Băng chuyền nạp chai (Conveyor) hoạt động bất thường
- **Tên gốc EN:** Conveyor is not functioning properly
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 182
- **Mô tả lỗi:** Băng chuyền nạp chai không chạy, chạy gián đoạn hoặc không đưa được chai vào bộ phân chia (Indexer).
- **Nguyên nhân:** 1. Vật cản rơi xuống rãnh băng chuyền hoặc kẹt bánh xe Indexer. 2. Hỏng dây đai băng chuyền hoặc động cơ băng chuyền.
- **Cách xử lý từng bước:**
  1. Tháo nắp đậy bộ phân chia (Indexer cover) và lấy tất cả chai đang nằm trên băng chuyền & bộ Indexer ra ngoài.
  2. Kiểm tra kỹ băng chuyền xem có dị vật, mảnh nhãn hay hư hại vật lý nào không.
  3. Nếu không thấy hư hại -> lắp lại nắp Indexer cover và đặt chai nạp lại.
  4. Nếu lỗi [17] vẫn tiếp diễn -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 17, conveyor, bang chuyen, 17

### [Code 18] Cửa thiết bị mở quá lâu (> 2 phút)
- **Tên gốc EN:** Instrument door open too long
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 183
- **Mô tả lỗi:** Còi báo động và màn hình báo [18] do cửa chính hoặc nắp chốt cửa mở quá 2 phút, gây thất thoát nhiệt và gián đoạn đọc chai.
- **Nguyên nhân:** 1. Quên đóng cửa máy sau khi thao tác xử lý kẹt/bảo trì hoặc đóng chưa sập hết chốt.
- **Cách xử lý từng bước:**
  1. Đóng kín cửa thiết bị ngay lập tức và kiểm tra chốt cửa đã khớp hoàn toàn.
  2. Theo dõi nhiệt độ buồng ủ hồi phục về ngưỡng cài đặt (37°C / setpoint). Lưu ý: để cửa mở kéo dài có thể gây mất điểm đọc và phải cấy chuyển (subculture) chai.
- **Từ khóa:** virtuo, bactalert-virtuo, 18, door, open, 2 minutes, 18

### [Code 19] Bottle ID của chai mới nạp trùng với chai đã từng lưu trên máy (hoặc nạp lại sau > 10 ngày)
- **Tên gốc EN:** The Bottle ID for a recently loaded bottle matches the Bottle ID of a bottle previously known to the instrument
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 175
- **Mô tả lỗi:** Chai vừa nạp có Bottle ID trùng với chai trước đó đã lưu trong hệ thống, hoặc là chai cũ được nạp lại sau khi xuất quá 10 ngày.
- **Nguyên nhân:** 1. Trùng mã Bottle ID với chai cũ vẫn còn trong thời hạn lưu giữ dữ liệu. 2. Nạp lại một chai đã Unload quá 10 ngày.
- **Cách xử lý từng bước:**
  1. Mở Bottle Status Information cho chai vừa nạp để xác định nguyên nhân.
  2. Thực hiện Unload chai ra khỏi máy (nếu nạp lại sau > 10 ngày, cảnh báo sẽ tự xóa sau khi rút chai).
  3. Nếu là chai mới bị trùng ID -> cấp mã Bottle ID mới, dán nhãn mới rồi mới nạp lại (CẢNH BÁO: không xử lý trùng ID sẽ dẫn tới gộp dữ liệu và sai kết quả!).
- **Từ khóa:** virtuo, bactalert-virtuo, 19, duplicate, previously known, 10 days, 19

### [Code 20] Bản tin từ PC không vượt qua kiểm tra hợp lệ và bị máy từ chối
- **Tên gốc EN:** A message from the PC failed validation and was rejected by the instrument
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 183
- **Mô tả lỗi:** Phần cứng VIRTUO từ chối một gói tin lệnh gửi từ máy tính nhúng (Embedded PC).
- **Nguyên nhân:** 1. Lỗi đồng bộ gói tin tạm thời giữa PC nhúng và bo mạch MCB.
- **Cách xử lý từng bước:**
  1. Nhấn Dismiss để tắt cảnh báo.
  2. Nếu có chai bị đẩy trả ra máng lấy chai -> đặt lên băng chuyền nạp lại (và cấy chuyển nếu xuất hiện cảnh báo Subculture).
  3. Báo cho đại diện kỹ thuật bioMérieux nếu lỗi [20] xuất hiện lặp lại.
- **Từ khóa:** virtuo, bactalert-virtuo, 20, validation, pc, message, 20

### [Code 21] Camera quét ảnh thông minh (Bottle Imager) không hoạt động
- **Tên gốc EN:** The Bottle Imager is not functioning
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 183
- **Mô tả lỗi:** Hệ thống Smart Scanning / Camera chụp ảnh 360° & đo mức máu không hoạt động; mọi chai nạp tự động lúc này sẽ biến thành chai vô danh (Anonymous).
- **Nguyên nhân:** 1. Lỗi phần cứng cụm Camera Imager, đèn chiếu sáng hoặc cáp kết nối dữ liệu ảnh.
- **Cách xử lý từng bước:**
  1. KHÔNG nạp lại hoặc nạp thêm chai mới vào băng chuyền trong khi báo động [21] đang hiển thị.
  2. Liên hệ ngay kỹ sư dịch vụ bioMérieux để kiểm tra và khắc phục cụm Bottle Imager.
- **Từ khóa:** virtuo, bactalert-virtuo, 21, imager, camera, smart scanning, blood level, 21

### [Code 22] Kẹt bánh xe phân chia chai (Bottle Indexer Jammed)
- **Tên gốc EN:** The Bottle Indexer is jammed on the listed instrument(s)
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 183
- **Mô tả lỗi:** Cụm bánh xe chia chai (Bottle Indexer) tại cửa nạp bị kẹt cứng không quay được.
- **Nguyên nhân:** 1. Chai bị đổ nghiêng hoặc chèn kẹt giữa băng chuyền và bánh xe Indexer. 2. Nắp Indexer cover bị vênh/hỏng.
- **Cách xử lý từng bước:**
  1. Kiểm tra tất cả các chai trên băng chuyền đang đứng thẳng.
  2. Tháo nắp Indexer cover và kiểm tra không có chai nào bị chèn kẹt giữa băng chuyền với Indexer.
  3. Lắp lại nắp Indexer cover chắc chắn (KHÔNG dùng nắp bị nứt/hỏng) và kiểm tra cảnh báo đã xóa chưa.
  4. Nếu chưa hết -> kiểm tra biểu tượng Robot Activity trên màn hình nhỏ (Small Display); nếu không hiện Robot Activity thì mở rồi đóng nắp xanh (blue flap).
  5. Nếu vẫn kẹt -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 22, indexer, jam, conveyor, 22

### [Code 23] Bộ phân chia chai (Bottle Indexer) không hoạt động
- **Tên gốc EN:** The Bottle Indexer is not functioning on the listed instrument(s)
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 183
- **Mô tả lỗi:** Động cơ hoặc cảm biến của cụm Bottle Indexer ngừng hoạt động dù không thấy kẹt rõ ràng.
- **Nguyên nhân:** 1. Kẹt nhẹ ở cơ cấu Indexer hoặc nắp Indexer cover đóng chưa khớp cảm biến. 2. Hỏng motor/cảm biến Indexer.
- **Cách xử lý từng bước:**
  1. Kiểm tra chai đứng thẳng trên băng chuyền, tháo nắp Indexer cover kiểm tra vật cản giữa băng chuyền và Indexer.
  2. Lắp lại nắp Indexer cover chắc chắn.
  3. Kiểm tra biểu tượng Robot Activity trên Small Display; nếu không hiển thị thì mở và đóng lại nắp xanh (blue flap).
  4. Nếu lỗi [23] vẫn còn -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 23, indexer, malfunction, 23

### [Code 28] Mất kết nối truyền thông với thiết bị (Không nhận được dữ liệu — Code 28)
- **Tên gốc EN:** Communication has been lost with the listed instrument(s) [Receive]
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 190
- **Mô tả lỗi:** PC nhúng mất kết nối giao tiếp với Firmware thiết bị trong cùng Bank/Site; màn hình lớn có thể không cập nhật kịp dữ liệu mới nhất.
- **Nguyên nhân:** 1. Lỏng cáp mạng nội bộ giữa các máy/PC nhúng hoặc treo Firmware thiết bị.
- **Cách xử lý từng bước:**
  1. Chọn Display Bank kiểm tra trạng thái PC Status và Instrument Status (Unknown = mất kết nối; Resync = đang đồng bộ lại).
  2. Kiểm tra dây cáp mạng và kiểm tra màn hình nhỏ (Small Display) xem máy có còn phản hồi không.
  3. Lưu ý: Ở chế độ chờ yêu cầu xuất chai, nếu mất kết nối > 15 phút máy sẽ tự xả chai dương ra máng lấy chai và chai âm xuống thùng rác.
  4. Nếu kết nối không tự đồng bộ lại -> khởi động lại máy (Reboot via Small Display); nếu vẫn lỗi -> gọi kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 28, communication, bank, resync, 28

### [Code 29] Mất kết nối truyền thông với thiết bị (Không gửi được dữ liệu — Code 29)
- **Tên gốc EN:** Communication has been lost with the listed instrument(s) [Send]
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 190
- **Mô tả lỗi:** PC nhúng không thể nhận dữ liệu gửi lên từ Firmware thiết bị VIRTUO.
- **Nguyên nhân:** 1. Đứt/lỏng cáp mạng nội bộ hoặc Firmware/PC bị treo.
- **Cách xử lý từng bước:**
  1. Chọn Display Bank kiểm tra PC Status & Instrument Status, kiểm tra dây mạng và độ phản hồi trên Small Display.
  2. Chờ dữ liệu tự đồng bộ lại (Resync) khi kết nối khôi phục.
  3. Nếu không phục hồi -> khởi động lại hệ thống theo quy trình chuẩn; nếu vẫn lỗi -> gọi kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 29, communication, send, 29

### [Code 30] Lỗi phần mềm chung trên hệ thống MYLA®
- **Tên gốc EN:** MYLA general software error
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 190
- **Mô tả lỗi:** Phát sinh lỗi phần mềm chung từ phía máy chủ Middleware MYLA® (cấu hình Site).
- **Nguyên nhân:** 1. Lỗi ngoại lệ phần mềm hoặc dịch vụ trên máy chủ MYLA®.
- **Cách xử lý từng bước:**
  1. Liên hệ kỹ sư hỗ trợ kỹ thuật bioMérieux để kiểm tra log máy chủ MYLA®.
- **Từ khóa:** virtuo, bactalert-virtuo, 30, myla, software, 30

### [Code 31] Mất kết nối với máy chủ MYLA®
- **Tên gốc EN:** Communication has been lost with MYLA
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 190
- **Mô tả lỗi:** VIRTUO mất liên lạc với phần mềm Middleware MYLA®.
- **Nguyên nhân:** 1. Dịch vụ MYLA® vừa mới khởi động lại hoặc mạng LAN giữa VIRTUO và máy chủ MYLA® bị gián đoạn.
- **Cách xử lý từng bước:**
  1. Chờ 15 phút để dịch vụ MYLA® khởi động hoàn tất (cảnh báo sẽ tự động tắt khi MYLA® kết nối lại).
  2. Kiểm tra dây mạng LAN; nếu sau 15 phút vẫn mất kết nối -> khởi động lại PC nhúng (Rebooting the Internal PC trên Large Display).
  3. Nếu vẫn không kết nối -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 31, myla, communication, 31

### [Code 32] Nạp lại chai đã kết thúc ÂM TÍNH (Negative Bottle Reloaded)
- **Tên gốc EN:** Negative bottle(s) was reloaded
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 175
- **Mô tả lỗi:** Một chai đã hoàn tất đủ thời gian ủ âm tính (Final Negative) được nạp trở lại vào máy.
- **Nguyên nhân:** 1. Nhân viên muốn kéo dài thời gian ủ (VD: nghi ngờ vi khuẩn mọc chậm HACEK/Brucella) nhưng chưa tăng thời gian ủ tối đa.
- **Cách xử lý từng bước:**
  1. Vào chỉnh sửa tăng thời gian ủ tối đa (Changing the Maximum Test Time) ngay trong vòng < 15 phút — nếu chậm quá 15 phút máy sẽ tự động xả chai xuống thùng rác!
  2. Nhấn Dismiss để tắt cảnh báo.
- **Từ khóa:** virtuo, bactalert-virtuo, 32, negative, reloaded, extend, 32

### [Code 33] Chưa có mã bệnh phẩm (Accession ID) gắn cho chai
- **Tên gốc EN:** No accession ID assigned for the bottle
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 175
- **Mô tả lỗi:** Chai đã nạp vào máy nhưng không đọc hoặc không gắn được mã Accession ID bệnh nhân.
- **Nguyên nhân:** 1. Chai chưa dán mã vạch Accession ID. 2. Mã vạch Accession ID dán nằm ngang (BẮT BUỘC phải dán theo chiều DỌC để Camera Imager đọc được!). 3. Nhãn không khớp mẫu định dạng Accession ID hoặc có >1 nhãn cùng khớp mẫu.
- **Cách xử lý từng bước:**
  1. Mở màn hình Bottle Edit trên PC để nhập bổ sung mã Accession ID còn thiếu (hoặc xem ảnh chụp 360° kiểm tra danh sách mã vạch quét được).
  2. Nếu cần dán lại nhãn: rút chai, dán nhãn Accession ID theo CHIỀU DỌC (vertical orientation) không đè lên mã bioMérieux rồi nạp lại.
  3. Nếu nhiều nhãn khớp hoặc sai mẫu -> cập nhật cấu hình định dạng Accession ID Pattern.
- **Từ khóa:** virtuo, bactalert-virtuo, 33, accession id, barcode, vertical, 33

### [Code 35] Nạp lại chai đã báo DƯƠNG TÍNH (Positive Bottle Reloaded)
- **Tên gốc EN:** Positive bottle(s) have been reloaded
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 176
- **Mô tả lỗi:** Chai đã có kết quả Positive được nạp trở lại máy (VD: nhuộm Gram âm tính, muốn ủ tiếp kiểm chứng).
- **Nguyên nhân:** 1. Người vận hành chủ động nạp lại chai dương tính hoặc nạp nhầm chai dương tính.
- **Cách xử lý từng bước:**
  1. Chọn OK nếu muốn tiếp tục nạp ủ lại (LƯU Ý: trạng thái có thể đổi sang Negative-to-Date và gắn cờ Unconfirmed Positive).
  2. Chọn Cancel nếu nạp nhầm — chai sẽ giữ nguyên trạng thái Positive và tự động đẩy ra khay lấy chai.
- **Từ khóa:** virtuo, bactalert-virtuo, 35, positive, reloaded, 35

### [Code 36] Nạp lại chai không khớp gây tạo bản ghi trùng lặp (Duplicate Bottle Record)
- **Tên gốc EN:** Unmatched reloaded bottle has resulted in a duplicate bottle record
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 176
- **Mô tả lỗi:** Chai được nạp thủ công không quét (Anonymous) khi quét lại tạo ra 2 bản ghi trùng cho cùng 1 chai làm chia cắt đường cong dữ liệu.
- **Nguyên nhân:** 1. Nạp thủ công chai vô danh rồi cho máy quét lại (rescan) tạo bản ghi trùng.
- **Cách xử lý từng bước:**
  1. Ghi lại mã hốc (Cell ID) và xuất chai (Unload) khỏi máy.
  2. Tiến hành cấy chuyển (Subculture) chai ngay vì dữ liệu đọc đã bị tách làm 2 bản ghi.
  3. Trên báo cáo Anonymous Bottle (cấu hình Site), tìm đúng Cell ID và bấm biểu tượng thùng rác để xóa bản ghi thừa; liên hệ bioMérieux nếu cần hỗ trợ.
- **Từ khóa:** virtuo, bactalert-virtuo, 36, duplicate record, anonymous, subculture, 36

### [Code 37] Mất điện nguồn chính — Đang chạy bằng UPS (Code 37)
- **Tên gốc EN:** Power was lost in the listed instrument(s)
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 184
- **Mô tả lỗi:** Thiết bị mất nguồn điện lưới AC và đang chuyển sang sử dụng bộ lưu điện UPS.
- **Nguyên nhân:** 1. Mất điện phòng xét nghiệm, nhảy cầu dao hoặc lỏng phích cắm dây nguồn chính.
- **Cách xử lý từng bước:**
  1. Kiểm tra ngay dây nguồn và ổ cắm cấp điện AC cho VIRTUO và UPS.
  2. Khôi phục nguồn điện lưới nhanh nhất có thể. CẢNH BÁO: Nếu mất nguồn quá 2 giờ có nguy cơ gây kết quả ÂM TÍNH GIẢ (False Negative) và cần xem xét cấy chuyển.
  3. Nếu điện lưới bình thường nhưng máy vẫn báo [37] -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 37, power, ups, nguon, 37

### [Code 38] Tiến trình dọn dẹp dữ liệu cũ (Purge) chưa hoàn tất thành công
- **Tên gốc EN:** Purge old data has not recently completed successfully
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 190
- **Mô tả lỗi:** Hệ thống không thể tự dọn dữ liệu quá hạn — nếu để lâu sẽ làm chậm PC, phình lớn file cơ sở dữ liệu và gây lỗi Backup.
- **Nguyên nhân:** 1. Tiến trình tự động dọn dữ liệu bị gián đoạn hoặc lỗi quyền ghi ổ đĩa.
- **Cách xử lý từng bước:**
  1. Chạy sao lưu thủ công (Manual Data Backup) để kích hoạt lại tiến trình dọn dữ liệu (Purge).
  2. Nếu cảnh báo [38] vẫn xuất hiện -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 38, purge, database, backup, 38

### [Code 39] Khay lấy chai (Bottle Retrieval Area) đã đầy
- **Tên gốc EN:** Bottle retrieval area is full for listed instrument(s)
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 184
- **Mô tả lỗi:** Khu vực khay trả chai dương tính/cần lấy ra đã đầy; máy tạm dừng xuất thêm chai mới cho đến khi được dọn.
- **Nguyên nhân:** 1. Chưa lấy hết các chai dương tính hoặc chai bị trả lại khỏi khay Retrieval area.
- **Cách xử lý từng bước:**
  1. Lấy toàn bộ các chai đang nằm trong khay lấy chai (Bottle Retrieval Area) ra xử lý theo quy trình phòng xét nghiệm.
  2. Xác nhận báo động [39] tự động tắt để máy tiếp tục đẩy các chai còn lại.
- **Từ khóa:** virtuo, bactalert-virtuo, 39, retrieval area, full, unload, 39

### [Code 40] Lỗi hiệu chuẩn cánh tay Robot (Robot Calibration Failure)
- **Tên gốc EN:** A robot calibration failure has occurred in the listed instrument(s)
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 184
- **Mô tả lỗi:** Cánh tay Robot bên trong buồng ủ không vượt qua chu trình tự hiệu chuẩn tọa độ trục.
- **Nguyên nhân:** 1. Vật cản/chai rơi làm lệch hành trình tìm điểm gốc của Robot. 2. Lỏng dây đai trục X/Y/Z hoặc hỏng cảm biến quang học Robot.
- **Cách xử lý từng bước:**
  1. Mở cửa thiết bị VIRTUO.
  2. Thực hiện quy trình gỡ kẹt Robot (Unjamming the Robot: kiểm tra đáy máy, kẹp Robot, đảm bảo ngàm kẹp nằm ngang ở vị trí an toàn).
  3. Đóng cửa thiết bị và chờ khoảng 15 phút để Robot tự hiệu chuẩn lại tới khi biểu tượng Robot Activity biến mất khỏi Small Display.
  4. Nếu lỗi [40] vẫn lặp lại -> liên hệ kỹ sư dịch vụ bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 40, robot, calibration, 40

### [Code 41] Kẹt cánh tay Robot bên trong máy (Robot Jam — Code 41)
- **Tên gốc EN:** A robot jam has occurred in the listed instrument(s)
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 184
- **Mô tả lỗi:** Cánh tay Robot bị kẹt dừng giữa chu trình di chuyển chai bên trong buồng VIRTUO.
- **Nguyên nhân:** 1. Chai rơi xuống sàn máy, chai nhô ra khỏi hốc Rack hoặc kẹp Robot đang giữ chai bị vướng.
- **Cách xử lý từng bước:**
  1. Mở cửa thiết bị VIRTUO (KHÔNG dùng lực ép mạnh lên trục Robot khi máy đang bật).
  2. Thực hiện quy trình gỡ kẹt Robot (Unjamming the Robot): kiểm tra kỹ sàn buồng máy tìm chai rơi, gỡ chai khỏi kẹp Robot nếu có, đưa ngàm kẹp về tư thế nằm ngang gọn trong khung.
  3. Kiểm tra không còn chai nào nhô lệch khỏi các Rack rồi đóng kín cửa máy.
  4. Nếu không thể xử lý hết kẹt -> liên hệ ngay kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 41, robot, jam, 41, ket robot

### [Code 42] Lỗi chức năng cánh tay Robot (Robot Malfunction)
- **Tên gốc EN:** A robot malfunction has occurred in the listed instrument(s)
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 184
- **Mô tả lỗi:** Hệ thống phát hiện lỗi điều khiển hoặc sai lệch bước trên cánh tay Robot.
- **Nguyên nhân:** 1. Cản trở cơ khí hoặc lỗi động cơ/cảm biến trục Robot.
- **Cách xử lý từng bước:**
  1. Mở cửa thiết bị và thực hiện quy trình kiểm tra/gỡ kẹt Robot (Unjamming the Robot).
  2. Đóng kín cửa để Robot tự khởi tạo lại.
  3. Nếu báo động [42] vẫn tồn tại -> liên hệ kỹ sư dịch vụ bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 42, robot, malfunction, 42

### [Code 43] Thể tích máu trong chai vượt ngoài dải chuẩn (Blood Level Out of Range)
- **Tên gốc EN:** Sample volume is out of the configured range for the listed bottle(s)
- **Phân hệ:** Blood Level Sensing | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 176
- **Mô tả lỗi:** Cảm biến đo thể tích máu thông minh (Blood Level Sensing) phát hiện thể tích máu hút vào chai quá ít hoặc quá nhiều so với dải cấu hình (thường 8–10 mL cho người lớn).
- **Nguyên nhân:** 1. Lấy máu chưa đủ thể tích chuẩn hoặc quá nhiều máu tại khoa lâm sàng. 2. Nhãn dán che khuất vùng quan sát mức chất lỏng của chai.
- **Cách xử lý từng bước:**
  1. Kiểm tra hình ảnh chai và thể tích đo được trên màn hình để ghi nhận/phản hồi chất lượng lấy mẫu cho khoa lâm sàng (Sample Volume Variation).
  2. Nhấn Dismiss để tắt cảnh báo (chai vẫn tiếp tục được ủ và theo dõi bình thường).
- **Từ khóa:** virtuo, bactalert-virtuo, 43, sample volume, blood level, the tich mau, 43

### [Code 44] Sao lưu hệ thống theo lịch thất bại (Scheduled Backup Failed)
- **Tên gốc EN:** Scheduled backup failed
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 191
- **Mô tả lỗi:** Tiến trình sao lưu cơ sở dữ liệu tự động sang USB (ổ F) hoặc thư mục mạng không thành công.
- **Nguyên nhân:** 1. Ổ USB sao lưu (Drive F) bị lỗi/mất ánh xạ hoặc thư mục chia sẻ mạng (Network backup) không truy cập được.
- **Cách xử lý từng bước:**
  1. Vào Start -> Computer kiểm tra xem ổ USB sao lưu (Drive F) hoặc ổ đĩa mạng (Network mapped drive) có đang hiện diện và mở truy cập được không (LƯU Ý: không tự ý tháo USB gắn bên trong PC nhúng).
  2. Nếu ổ đĩa truy cập bình thường -> nhấn Dismiss và chạy thử Manual Backup.
  3. Nếu không thấy ổ đĩa hoặc backup vẫn thất bại -> liên hệ kỹ sư bioMérieux / IT bệnh viện.
- **Từ khóa:** virtuo, bactalert-virtuo, 44, backup, drive f, network, 44

### [Code 45] PC từ chối bản tin từ thiết bị do lỗi kiểm tra hợp lệ
- **Tên gốc EN:** Messages failed validation and were rejected
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 191
- **Mô tả lỗi:** Một gói tin từ phần cứng VIRTUO gửi lên bị phần mềm PC từ chối vì không hợp lệ.
- **Nguyên nhân:** 1. Lỗi định dạng/truyền dẫn bản tin giữa Firmware và phần mềm PC.
- **Cách xử lý từng bước:**
  1. Ghi lại thời điểm phát sinh và liên hệ kỹ sư bioMérieux kiểm tra log truyền thông.
- **Từ khóa:** virtuo, bactalert-virtuo, 45, validation, rejected, 45

### [Code 46] Phát sinh lỗi phần mềm ngoài dự kiến (Unexpected Software Error)
- **Tên gốc EN:** An unexpected software error has occurred
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 191
- **Mô tả lỗi:** Phần mềm điều khiển VIRTUO gặp lỗi ngoại lệ nội bộ.
- **Nguyên nhân:** 1. Lỗi ngoại lệ tiến trình phần mềm trên PC nhúng.
- **Cách xử lý từng bước:**
  1. Chụp lại màn hình chi tiết lỗi và liên hệ kỹ sư bioMérieux để thu thập log và khắc phục.
- **Từ khóa:** virtuo, bactalert-virtuo, 46, software error, 46

### [Code 47] Khuyến cáo CẤY CHUYỂN (Subculture) chai do gián đoạn đọc >= 2–4 giờ
- **Tên gốc EN:** bioMérieux recommends subculture of the bottle(s)
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 177
- **Mô tả lỗi:** Hệ thống cảnh báo chai có khoảng trống gián đoạn đọc ít nhất 4 giờ (hoặc 2 giờ nếu biên độ thay đổi lớn), có nguy cơ bỏ lỡ pha tăng trưởng dương tính.
- **Nguyên nhân:** 1. Chai bị lấy ra ngoài quá lâu, mất điện kéo dài hoặc máy dừng đọc do lệch nhiệt độ.
- **Cách xử lý từng bước:**
  1. Thực hiện Unload (xuất) các chai được liệt kê.
  2. Tiến hành cấy chuyển (Subculture) lên đĩa thạch và nhuộm Gram theo quy trình phòng xét nghiệm.
  3. Nạp lại chai vào máy (Reload) để tiếp tục theo dõi nếu cần (CẢNH BÁO: bắt buộc cấy chuyển trước khi kết luận âm tính để tránh âm tính giả).
- **Từ khóa:** virtuo, bactalert-virtuo, 47, subculture, cay chuyen, gap, 47

### [Code 48] Nhiệt độ buồng ủ lệch khỏi dải chuẩn (> 1°C trong hơn 20 phút)
- **Tên gốc EN:** Temperature is out of range for the listed instrument(s)
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 184
- **Mô tả lỗi:** Nhiệt độ bên trong VIRTUO lệch hơn 1°C so với điểm cài đặt liên tục trên 20 phút (máy có thể ngừng đọc chai nếu kéo dài — xem thêm [80]).
- **Nguyên nhân:** 1. Cửa máy đóng không kín (nếu nhiệt độ thấp). 2. Nhiệt độ phòng xét nghiệm quá nóng vượt thông số môi trường (nếu nhiệt độ cao). 3. Lỗi bộ gia nhiệt/quạt đối lưu hoặc cảm biến nhiệt.
- **Cách xử lý từng bước:**
  1. Nếu nhiệt độ THẤP: kiểm tra cửa máy đã đóng kín chốt hoàn toàn chưa và theo dõi nhiệt độ tăng dần trở lại.
  2. Nếu nhiệt độ CAO: kiểm tra điều hòa nhiệt độ phòng xét nghiệm nằm đúng dải môi trường khuyến cáo và kiểm tra lưới lọc gió.
  3. Nếu nhiệt độ không tự ổn định về chuẩn -> liên hệ ngay bioMérieux Customer Service.
- **Từ khóa:** virtuo, bactalert-virtuo, 48, temperature, out of range, nhiet do, 48

### [Code 49] Đồng hồ thiết bị mất đồng bộ thời gian với PC
- **Tên gốc EN:** Time is out of synchronization with the PC in the listed instrument(s)
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 191
- **Mô tả lỗi:** Thời gian trên PC đã bị thay đổi dẫn đến lệch đồng bộ với đồng hồ phần cứng VIRTUO (có thể ảnh hưởng tính thời gian cho chai nạp lại).
- **Nguyên nhân:** 1. Thay đổi giờ hệ thống thủ công hoặc máy chủ NTP lệch giờ đột ngột.
- **Cách xử lý từng bước:**
  1. Không tự chỉnh giờ nhiều lần khi đang có chai ủ; liên hệ kỹ sư bioMérieux để đồng bộ lại thời gian hệ thống an toàn.
- **Từ khóa:** virtuo, bactalert-virtuo, 49, time, sync, clock, 49

### [Code 50] Ắc quy bộ lưu điện UPS bị hỏng (UPS Battery Bad)
- **Tên gốc EN:** The UPS battery is bad in the listed instrument(s)
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 185
- **Mô tả lỗi:** Hệ thống chẩn đoán phát hiện ắc quy của bộ lưu điện UPS đã hỏng/chai và không còn khả năng dự phòng điện.
- **Nguyên nhân:** 1. Ắc quy UPS hết tuổi thọ hoặc lỗi cell pin bên trong UPS.
- **Cách xử lý từng bước:**
  1. Liên hệ kỹ sư dịch vụ bioMérieux / Vietmedical để thay thế ắc quy UPS sớm nhất nhằm đảm bảo an toàn khi mất điện.
- **Từ khóa:** virtuo, bactalert-virtuo, 50, ups, battery, bad, 50

### [Code 51] Mức pin ắc quy UPS thấp (UPS Battery Low)
- **Tên gốc EN:** The UPS battery is low in the listed instrument(s)
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 185
- **Mô tả lỗi:** Dung lượng ắc quy UPS xuống mức thấp, nguy cơ tắt máy nếu mất điện.
- **Nguyên nhân:** 1. UPS chưa cắm chắc vào nguồn điện lưới AC hoặc vừa trải qua mất điện dài. 2. Mạch sạc UPS hoặc ắc quy bị lỗi.
- **Cách xử lý từng bước:**
  1. Kiểm tra phích cắm nguồn AC của UPS đã cắm chắc vào ổ điện có điện.
  2. Nếu không có sự cố mất điện và dây cắm bình thường nhưng vẫn báo [51] -> liên hệ kỹ sư bioMérieux. CẢNH BÁO: Mất điện quá 2 giờ có nguy cơ âm tính giả.
- **Từ khóa:** virtuo, bactalert-virtuo, 51, ups, battery, low, 51

### [Code 52] Cửa thùng thải mở hoặc thiếu thùng đựng chai thải (Waste Container)
- **Tên gốc EN:** Waste container door is open or the waste container is missing in the listed instrument(s)
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 185
- **Mô tả lỗi:** Cảm biến báo cửa thùng rác đang mở hoặc chưa lắp thùng đựng chai âm tính; máy sẽ ngừng tự động xả chai âm tính.
- **Nguyên nhân:** 1. Quên đặt lại thùng thải sau khi đổ rác hoặc đóng cửa thùng rác chưa sát.
- **Cách xử lý từng bước:**
  1. Đặt thùng chứa chai thải (Waste Container) đúng khớp bên trong khoang rác và đóng kín cửa thùng rác.
  2. Nếu cảnh báo vẫn còn -> liên hệ kỹ sư bioMérieux kiểm tra cảm biến cửa/thùng rác.
- **Từ khóa:** virtuo, bactalert-virtuo, 52, waste, door, missing, 52

### [Code 53] Thùng đựng chai âm tính đã đầy (Waste Container Full)
- **Tên gốc EN:** Waste container is full in instrument(s)
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 185
- **Mô tả lỗi:** Cảm biến trọng lượng/mức đầy báo thùng rác đã đầy; máy không thể tự xả thêm chai âm tính cho tới khi đổ rác.
- **Nguyên nhân:** 1. Số lượng chai âm tính xả vào thùng rác đã đạt mức tối đa.
- **Cách xử lý từng bước:**
  1. Đeo đồ bảo hộ, mở ngăn rác và đổ sạch thùng chứa chai thải theo quy trình chất thải lây nhiễm (Emptying the Waste Container).
  2. Lắp lại túi rác mới, đặt thùng rác đúng vị trí cảm biến cân và đóng cửa.
  3. Nếu đã đổ sạch mà vẫn báo [53] -> liên hệ kỹ sư kiểm tra cảm biến cân thùng rác.
- **Từ khóa:** virtuo, bactalert-virtuo, 53, waste, full, thung rac, 53

### [Code 54] Thùng đựng chai thải sắp đầy (Waste Container Near Full)
- **Tên gốc EN:** Waste container is near full in the listed instrument(s)
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 185
- **Mô tả lỗi:** Cảnh báo sớm thùng chứa chai âm tính sắp đầy.
- **Nguyên nhân:** 1. Lượng chai xả trong thùng rác sắp chạm ngưỡng tối đa.
- **Cách xử lý từng bước:**
  1. Chủ động đổ thùng chứa chai thải sớm nhất có thể để tránh gián đoạn chu trình tự xả chai âm tính (Alarm 53).
- **Từ khóa:** virtuo, bactalert-virtuo, 54, waste, near full, 54

### [Code 55] Lỗi toàn vẹn cơ sở dữ liệu (Database Integrity Error)
- **Tên gốc EN:** An unexpected database integrity error has occurred
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 191
- **Mô tả lỗi:** Phần mềm phát hiện sai lệch hoặc lỗi toàn vẹn bản ghi trong cơ sở dữ liệu.
- **Nguyên nhân:** 1. Lỗi ghi dữ liệu do mất điện bất ngờ hoặc xung đột phần mềm cơ sở dữ liệu.
- **Cách xử lý từng bước:**
  1. Liên hệ ngay kỹ sư dịch vụ bioMérieux để kiểm tra và sửa chữa toàn vẹn cơ sở dữ liệu, sau đó nhấn Dismiss.
- **Từ khóa:** virtuo, bactalert-virtuo, 55, database, integrity, 55

### [Code 56] Mã Alternate Bottle ID vừa nạp trùng với mã đã từng lưu trên máy
- **Tên gốc EN:** The Alternate Bottle ID for a recently loaded bottle matches one previously known
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 177
- **Mô tả lỗi:** Chai mới nạp có mã Alternate Bottle ID trùng với một chai trước đó trong khoảng thời gian lưu giữ dữ liệu.
- **Nguyên nhân:** 1. In/dán trùng mã vạch Alternate Bottle ID giữa 2 chai khác nhau.
- **Cách xử lý từng bước:**
  1. Xuất chai (Unload) khỏi máy.
  2. Cấp và dán một mã Alternate Bottle ID mới duy nhất cho chai rồi nạp lại.
- **Từ khóa:** virtuo, bactalert-virtuo, 56, alternate bottle id, duplicate, 56

### [Code 57] Chai được nạp lại dựa trên nhãn không phải của bioMérieux
- **Tên gốc EN:** Bottle(s) reloaded based on non-bioMérieux bottle label
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 177
- **Mô tả lỗi:** Chai nạp lại được nhận diện thông qua nhãn phụ không phải nhãn chuẩn bioMérieux.
- **Nguyên nhân:** 1. Sử dụng nhãn tự in/Alternate label khi nạp lại chai.
- **Cách xử lý từng bước:**
  1. Nếu sử dụng có chủ đích -> nhấn Dismiss.
  2. Nếu không chủ đích -> chọn Details kiểm tra nhãn và xuất chai nếu cần (CẢNH BÁO: nếu nhãn đã bị thay đổi trước khi nạp lại, phải xuất chai và cấy chuyển).
- **Từ khóa:** virtuo, bactalert-virtuo, 57, non-biomerieux, label, reloaded, 57

### [Code 58] Số lượng chai không phải bioMérieux sắp chạm giới hạn tối đa
- **Tên gốc EN:** The number of non-bioMérieux bottles loaded is approaching the maximum allowed
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 177
- **Mô tả lỗi:** Cảnh báo số chai nạp vào máy không được nhận diện là chai bioMérieux chuẩn đang tiệm cận ngưỡng cho phép.
- **Nguyên nhân:** 1. Nạp chai hãng khác hoặc mã vạch 2D bioMérieux trên chai bị che khuất/hư hại khiến máy nhận nhầm là chai non-bioMérieux.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem có dùng chai không chính hãng hay nhãn bệnh viện dán che mất mã 2D bioMérieux không.
  2. Liên hệ đại diện bioMérieux để được hỗ trợ kiểm tra.
- **Từ khóa:** virtuo, bactalert-virtuo, 58, non-biomerieux, limit, 58

### [Code 59] Sự cố chai bị đổ/nghiêng trên băng chuyền nạp
- **Tên gốc EN:** Problem with a bottle(s) on the conveyor of the listed instrument(s)
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 185
- **Mô tả lỗi:** Cảm biến phát hiện chai đặt không đúng tư thế hoặc bị đổ nằm trên băng chuyền nạp.
- **Nguyên nhân:** 1. Chai đặt nghiêng, đổ ngã hoặc va vào nhau trên băng chuyền nạp.
- **Cách xử lý từng bước:**
  1. Dựng thẳng lại chai bị đổ hoặc lấy bớt chai ra khỏi khu vực băng chuyền nạp.
  2. Nếu báo động [59] chưa tự xóa -> mở rồi đóng lại nắp cửa nạp (door flap).
  3. Nếu vẫn lỗi -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 59, conveyor, fallen bottle, 59

### [Code 60] Lỗi phần cứng chung của thiết bị (General Hardware Fault)
- **Tên gốc EN:** A general hardware fault has occurred on the listed instrument(s)
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 186
- **Mô tả lỗi:** Hệ thống phát hiện một lỗi phần cứng nội bộ ảnh hưởng đến quá trình vận hành.
- **Nguyên nhân:** 1. Lỗi linh kiện điện tử/bo mạch hoặc cảm biến nội bộ.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác thời điểm và chi tiết lỗi trên màn hình.
  2. Liên hệ ngay kỹ sư dịch vụ bioMérieux (KHÔNG trì hoãn vì có thể gây chậm kết quả hoặc âm tính giả và buộc phải cấy chuyển mẫu).
- **Từ khóa:** virtuo, bactalert-virtuo, 60, hardware, general fault, 60

### [Code 62] Kẹt chai tại máng lấy chai (Bottle Retrieval Area Jammed)
- **Tên gốc EN:** The bottle retrieval area is jammed on the listed instrument(s)
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 186
- **Mô tả lỗi:** Khu vực máng trả chai ra ngoài bị tắc nghẽn khiến Robot không đẩy thêm chai ra được.
- **Nguyên nhân:** 1. Chai bị kẹt chéo bên trong máng trượt trả chai (Bottle return chute).
- **Cách xử lý từng bước:**
  1. Lấy hết các chai có thể tiếp cận từ bên ngoài khay Retrieval area.
  2. Mở cửa chính thiết bị và lấy thủ công các chai đang kẹt bên trong máng trượt trả chai (Bottle return chute).
  3. Đóng kín cửa máy; nếu không khắc phục được -> gọi kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 62, retrieval area, chute, jam, 62

### [Code 63] Lỗi phần cứng tại khay/giá đỡ Rack (Instrument Rack Fault)
- **Tên gốc EN:** An instrument rack fault has occurred on the listed instrument rack(s)
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 186
- **Mô tả lỗi:** Một Rack cụ thể bên trong VIRTUO gặp lỗi phần cứng/giao tiếp.
- **Nguyên nhân:** 1. Lỗi bo mạch Rack hoặc mất kết nối tín hiệu tới Rack đó.
- **Cách xử lý từng bước:**
  1. Thực hiện rút thủ công (Manual Unload) toàn bộ các chai đang nằm trên Rack bị báo lỗi.
  2. Đặt các chai vừa rút lên băng chuyền để máy nạp lại vào các Rack khác đang hoạt động bình thường.
  3. Liên hệ kỹ sư bioMérieux để kiểm tra/thay thế Rack lỗi (không bỏ qua lỗi để tránh âm tính giả).
- **Từ khóa:** virtuo, bactalert-virtuo, 63, rack fault, rack, 63

### [Code 65] Phần mềm nhúng (Firmware) của máy đã khởi động lại
- **Tên gốc EN:** The embedded software has rebooted on the listed instrument(s)
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** info | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 186
- **Mô tả lỗi:** Thông báo xuất hiện sau khi người dùng khởi động lại Firmware qua Small Display hoặc sau khi mất điện.
- **Nguyên nhân:** 1. Thao tác Reboot chủ động hoặc sụt áp/mất điện thoáng qua.
- **Cách xử lý từng bước:**
  1. Nhấn Dismiss để tắt cảnh báo.
  2. Nếu Firmware tự ý khởi động lại nhiều lần bất thường -> liên hệ kỹ sư bioMérieux kiểm tra nguồn và bo MCB.
- **Từ khóa:** virtuo, bactalert-virtuo, 65, reboot, firmware, embedded, 65

### [Code 67] Lỗi cơ cấu xoay chai 360° (Spinner Malfunction)
- **Tên gốc EN:** A spinner malfunction has occurred on the listed instrument(s)
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 187
- **Mô tả lỗi:** Cụm xoay chai tại trạm quét ảnh thông minh (Spinner) bị lỗi hoạt động.
- **Nguyên nhân:** 1. Chai kẹt giữa băng chuyền và Indexer hoặc lỗi motor/cảm biến Spinner.
- **Cách xử lý từng bước:**
  1. Kiểm tra các chai đứng thẳng trên băng chuyền, tháo nắp Indexer cover kiểm tra không có chai kẹt giữa băng chuyền và Indexer.
  2. Lắp lại nắp Indexer cover chắc chắn và xem cảnh báo đã hết chưa.
  3. Nếu còn lỗi -> kiểm tra biểu tượng Robot Activity trên Small Display; nếu không có thì mở rồi đóng lại nắp xanh (blue flap).
  4. Nếu vẫn lỗi -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 67, spinner, malfunction, 67

### [Code 68] Kẹt cơ cấu xoay chai 360° (Spinner Jam)
- **Tên gốc EN:** A spinner jam has occurred on the listed instrument(s)
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 187
- **Mô tả lỗi:** Cụm Spinner xoay chai để chụp nhãn và đo thể tích máu bị kẹt cơ khí.
- **Nguyên nhân:** 1. Nhãn chai bong rách cuốn vào trục xoay hoặc chai đặt lệch kẹt ở vùng Indexer/Spinner.
- **Cách xử lý từng bước:**
  1. Kiểm tra chai đứng thẳng, tháo nắp Indexer cover, gỡ chai/nhãn kẹt giữa băng chuyền và Indexer.
  2. Lắp lại nắp Indexer cover, kiểm tra biểu tượng Robot Activity trên Small Display; nếu không thấy thì mở và đóng nắp xanh (blue flap).
  3. Nếu lỗi [68] vẫn tiếp diễn -> gọi kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 68, spinner, jam, 68

### [Code 69] Kẹt băng chuyền nạp chai (Conveyor Jammed)
- **Tên gốc EN:** The conveyor is jammed on the listed instrument(s)
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 187
- **Mô tả lỗi:** Băng chuyền nạp chai bị kẹt dừng khi kéo chai vào máy.
- **Nguyên nhân:** 1. Chai kẹt ngang, nắp chai hoặc vật lạ chèn vào dây đai băng chuyền.
- **Cách xử lý từng bước:**
  1. Tháo nắp Indexer cover và lấy toàn bộ chai trên băng chuyền & Indexer ra ngoài.
  2. Kiểm tra kỹ mặt băng chuyền loại bỏ dị vật và kiểm tra hư hỏng dây đai.
  3. Lắp lại nắp Indexer cover và thử nạp lại chai; nếu tái diễn -> gọi kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 69, conveyor, jam, 69

### [Code 70] Lỗi cơ cấu chuyển chai liên máy (Transfer Mechanism Malfunction)
- **Tên gốc EN:** The instrument transfer mechanism inside the indexer cover has malfunctioned
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 187
- **Mô tả lỗi:** Cơ cấu đẩy chuyển chai nối giữa các máy A/B bên trong nắp Indexer gặp sự cố.
- **Nguyên nhân:** 1. Chai đổ hoặc vật cản nằm ở vùng chuyển giao giữa 2 máy liền kề trong Bank.
- **Cách xử lý từng bước:**
  1. Tháo nắp Indexer cover của máy báo lỗi, gỡ vật cản, dựng thẳng chai rồi lắp lại nắp.
  2. Nếu không thấy chai ở đó -> tháo nắp băng chuyền (Conveyor cover) của máy liền kề bên phải, gỡ vật cản và lắp lại nắp.
  3. Đặt lại chai lên băng chuyền để nạp; nếu lỗi tiếp diễn -> gọi kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 70, transfer mechanism, bank, 70

### [Code 71] Kẹt cơ cấu chuyển chai liên máy bên trong nắp Indexer
- **Tên gốc EN:** The instrument transfer mechanism inside the indexer cover has jammed
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 187
- **Mô tả lỗi:** Cần gạt chuyển chai (Transfer arm) giữa các máy trong cụm Bank bị kẹt cứng.
- **Nguyên nhân:** 1. Chai bị vướng vào cần gạt chuyển chai giữa máy trái và máy phải.
- **Cách xử lý từng bước:**
  1. Tháo nắp Indexer cover của máy báo lỗi và kiểm tra khu vực cần gạt Transfer arm.
  2. Gỡ bỏ vật cản/chai kẹt, dựng thẳng chai và lắp lại nắp Indexer cover.
  3. Nếu không thấy chai kẹt -> tháo nắp Conveyor cover của máy bên phải để kiểm tra và gỡ kẹt, sau đó nạp lại chai.
- **Từ khóa:** virtuo, bactalert-virtuo, 71, transfer mechanism, jam, 71

### [Code 72] Cần dán nhãn mã vạch Bottle ID cho chai này
- **Tên gốc EN:** A label needs to be applied to this bottle
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 177
- **Mô tả lỗi:** Hệ thống yêu cầu dán nhãn mã vạch định danh Bottle ID lên thân chai trước khi nạp lại.
- **Nguyên nhân:** 1. Chai bị mất/rách nhãn mã vạch gốc hoặc đã sửa mã ID trên phần mềm nhưng chưa dán nhãn tương ứng lên chai.
- **Cách xử lý từng bước:**
  1. In và dán lại nhãn mã vạch khớp đúng với Bottle ID đã nhập (hoặc nhãn mã vạch generic hợp lệ) lên thân chai trước khi nạp lại.
  2. Liên hệ hỗ trợ bioMérieux nếu gặp khó khăn.
- **Từ khóa:** virtuo, bactalert-virtuo, 72, label, barcode, 72

### [Code 73] Thể tích máu gần chạm ngưỡng trên hoặc ngưỡng dưới
- **Tên gốc EN:** Sample volume is near the upper or lower threshold for the listed bottle(s)
- **Phân hệ:** Blood Level Sensing | **Mức độ:** info | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 178
- **Mô tả lỗi:** Cảm biến thể tích máu ghi nhận lượng máu trong chai nằm sát biên trên hoặc biên dưới của dải thể tích tối ưu.
- **Nguyên nhân:** 1. Lượng máu lấy vào chai hơi ít hoặc hơi đầy so với thể tích chuẩn.
- **Cách xử lý từng bước:**
  1. Ghi nhận theo dõi trong báo cáo Sample Volume Variation (chai vẫn tiếp tục ủ bình thường).
- **Từ khóa:** virtuo, bactalert-virtuo, 73, sample volume, threshold, blood level, 73

### [Code 74] Nạp lại chai đã bị hủy xét nghiệm (Canceled Bottle)
- **Tên gốc EN:** Canceled bottle(s) was reloaded
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 178
- **Mô tả lỗi:** Một chai trước đó đã bị bấm Cancel không thể nạp lại vào VIRTUO và sẽ bị đẩy trả về khay lấy chai.
- **Nguyên nhân:** 1. Đặt nhầm chai đã hủy trở lại băng chuyền nạp.
- **Cách xử lý từng bước:**
  1. Lấy chai đã hủy ra khỏi khay lấy chai (Bottle Retrieval Area).
- **Từ khóa:** virtuo, bactalert-virtuo, 74, canceled, reloaded, 74

### [Code 75] Loại chai không được VIRTUO hỗ trợ — Không thể nạp
- **Tên gốc EN:** Bottle(s) of an unsupported type will not be loaded
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 178
- **Mô tả lỗi:** Chai bioMérieux vừa đặt lên băng chuyền thuộc dòng không được hỗ trợ trên cấu hình VIRTUO (VD: chai đặc thù/mycobacteria không hỗ trợ); máy tự đẩy ra khay Retrieval Area.
- **Nguyên nhân:** 1. Nạp nhầm loại chai không nằm trong danh mục hỗ trợ của VIRTUO.
- **Cách xử lý từng bước:**
  1. Lấy chai ra khỏi khay Bottle Retrieval Area.
  2. Nhấn Dismiss để tắt cảnh báo và xử lý/ủ chai theo phương pháp thủ công hoặc trên thiết bị phù hợp (VD: BACT/ALERT 3D).
- **Từ khóa:** virtuo, bactalert-virtuo, 75, unsupported, bottle type, 75

### [Code 76] Xung đột dữ liệu giữa mã vạch quét được và bản ghi chai
- **Tên gốc EN:** There was a conflict between data from a scanned barcode and data in the bottle record
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 178
- **Mô tả lỗi:** Dữ liệu quét từ nhãn mã vạch trên chai mâu thuẫn với thông tin đã lưu sẵn trong hồ sơ chai.
- **Nguyên nhân:** 1. Thông tin nhập tay/LIS khác với mã vạch thực tế in trên chai.
- **Cách xử lý từng bước:**
  1. Mở hồ sơ chai xem ảnh chụp chai cùng danh sách các mã vạch quét được để xác định giá trị chính xác.
  2. Chỉnh sửa lại hồ sơ chai (Edit) cho thống nhất.
- **Từ khóa:** virtuo, bactalert-virtuo, 76, conflict, barcode, record, 76

### [Code 77] Một mã bệnh phẩm (Accession ID) đang gắn với nhiều hơn 1 bệnh nhân
- **Tên gốc EN:** Accession ID associated with more than one patient
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 178
- **Mô tả lỗi:** Cảnh báo trùng lặp/sai khớp hành chính khi 1 số Accession ID liên kết tới 2 Patient ID khác nhau.
- **Nguyên nhân:** 1. Dán nhầm mã bệnh phẩm giữa 2 bệnh nhân hoặc lỗi đồng bộ chỉ định từ LIS.
- **Cách xử lý từng bước:**
  1. Tìm kiếm (Search) theo mã Accession ID bị cảnh báo.
  2. Đối chiếu hồ sơ bệnh án/LIS để xác nhận đúng bệnh nhân và hiệu đính lại ngay tránh nhầm lẫn trả kết quả.
- **Từ khóa:** virtuo, bactalert-virtuo, 77, accession id, patient, duplicate, 77

### [Code 78] Chai trùng Bottle ID với chai đang ủ đã bị đẩy trả về khay lấy chai
- **Tên gốc EN:** A bottle with a duplicate bottle ID of another loaded bottle was unloaded to the retrieval area
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 178
- **Mô tả lỗi:** Hệ thống phát hiện chai mới nạp trùng Bottle ID với một chai khác đang ủ và đã tự động đẩy trả ra khay Retrieval Area.
- **Nguyên nhân:** 1. Trùng mã Bottle ID giữa hai chai.
- **Cách xử lý từng bước:**
  1. Xử lý triệt để việc trùng mã (đối chiếu và cấp/dán nhãn mới duy nhất) trước khi nạp lại — nếu không sẽ dẫn tới gộp bản ghi và sai kết quả.
- **Từ khóa:** virtuo, bactalert-virtuo, 78, duplicate, unloaded, retrieval area, 78

### [Code 79] Nhiệt độ môi trường phòng vượt quá giới hạn cho phép
- **Tên gốc EN:** The ambient temperature is above the recommended specifications
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 188
- **Mô tả lỗi:** Cảm biến phát hiện nhiệt độ phòng xét nghiệm cao hơn thông số môi trường khuyến cáo cho VIRTUO.
- **Nguyên nhân:** 1. Điều hòa phòng xét nghiệm hỏng/tắt hoặc máy đặt gần nguồn tỏa nhiệt.
- **Cách xử lý từng bước:**
  1. Hạ ngay nhiệt độ phòng xét nghiệm về đúng dải quy định (Environmental Characteristics).
  2. CẢNH BÁO: Nếu nhiệt độ nội bộ máy lệch > 1°C quá 20 phút, máy sẽ TỰ NGỪNG ĐỌC CHAI (Code 80) và chỉ đọc lại sau khi về < 0.5°C trong 30 phút.
  3. Liên hệ kỹ sư bioMérieux nếu nhiệt độ phòng bình thường nhưng máy vẫn báo [79].
- **Từ khóa:** virtuo, bactalert-virtuo, 79, ambient temperature, nhiet do phong, 79

### [Code 80] Máy ngừng đọc chai do nhiệt độ bên trong lệch chuẩn (Code 80)
- **Tên gốc EN:** Bottle readings are not being taken because the temperature within the instrument is out of range
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 188
- **Mô tả lỗi:** Hệ thống tạm ngừng ghi nhận điểm đọc quang học cho toàn bộ chai vì nhiệt độ buồng ủ lệch > 1°C quá 20 phút.
- **Nguyên nhân:** 1. Cửa máy hở lâu, phòng quá nóng hoặc sự cố hệ thống điều nhiệt của máy.
- **Cách xử lý từng bước:**
  1. Kiểm tra cửa thiết bị đã đóng kín hoàn toàn và nhiệt độ phòng ổn định.
  2. Theo dõi nhiệt độ trên màn hình có đang tiến về Setpoint không (máy tự đọc lại khi đạt trong khoảng ±0.5°C liên tục 30 phút); nếu không -> gọi ngay kỹ sư bioMérieux.
  3. Nếu tình trạng ngừng đọc kéo dài hơn 4 giờ -> tiến hành cấy chuyển (subculture) các chai theo chỉ định.
- **Từ khóa:** virtuo, bactalert-virtuo, 80, readings stopped, temperature, subculture, 80

### [Code 81] Cập nhật Firmware thiết bị thất bại
- **Tên gốc EN:** Update of instrument firmware has failed
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 188
- **Mô tả lỗi:** Tiến trình nâng cấp Firmware cho VIRTUO không hoàn tất thành công.
- **Nguyên nhân:** 1. Mất kết nối giữa PC và bo mạch trong lúc nâng cấp hoặc gói file Firmware lỗi.
- **Cách xử lý từng bước:**
  1. Nhấn Dismiss để xác nhận thông báo.
  2. Liên hệ kỹ sư hỗ trợ bioMérieux để kiểm tra phiên bản Firmware và thực hiện cập nhật lại đúng quy trình.
- **Từ khóa:** virtuo, bactalert-virtuo, 81, firmware, update, 81

### [Code 82] Phát hiện chênh lệch nhiệt độ quá lớn giữa các vùng trong buồng ủ
- **Tên gốc EN:** An excessive temperature gradient was detected across the instrument
- **Phân hệ:** Thermal / Agitation | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 188
- **Mô tả lỗi:** Sự chênh lệch nhiệt độ giữa các cảm biến ở các khu vực khác nhau bên trong VIRTUO vượt giới hạn cho phép.
- **Nguyên nhân:** 1. Cửa máy đóng không kín gây lọt khí lạnh cục bộ. 2. Quạt đối lưu không khí trong buồng ủ suy yếu hoặc ngừng quay.
- **Cách xử lý từng bước:**
  1. Kiểm tra chắc chắn cửa chính thiết bị đã đóng khít hoàn toàn.
  2. Liên hệ kỹ sư dịch vụ bioMérieux để kiểm tra hệ thống quạt tuần hoàn và các cảm biến nhiệt độ.
- **Từ khóa:** virtuo, bactalert-virtuo, 82, temperature gradient, nhiet do, fan, 82

### [Code 83] Robot không thể rút chai ra khỏi hốc đo
- **Tên gốc EN:** Bottle unable to be removed from cell
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 179
- **Mô tả lỗi:** Cánh tay Robot không rút được chai (hoặc thanh chuẩn) khỏi một hốc đo được liệt kê.
- **Nguyên nhân:** 1. Nhãn dán thừa/dính keo làm chai bị kẹt chặt trong hốc đo. 2. Có dị vật kẹt bên trong hốc.
- **Cách xử lý từng bước:**
  1. Mở cửa thiết bị VIRTUO và lấy thủ công chai (hoặc thanh chuẩn Calibration Standard) ra khỏi hốc được liệt kê.
  2. Kiểm tra bên trong hốc xem có mảnh nhãn/dị vật không và làm sạch.
  3. Nếu là chai cấy máu: bóc gọn phần nhãn thừa/bị bong, đóng cửa và đặt chai lên băng chuyền nạp lại.
  4. Nếu là thanh chuẩn: kiểm tra vị trí các thanh chuẩn (mặc định Rack P), đặt lại vào đúng hốc trống quy định rồi đóng cửa.
- **Từ khóa:** virtuo, bactalert-virtuo, 83, unable to remove, cell, stuck, 83

### [Code 84] Phát hiện còn chai nằm trong ngàm kẹp Robot khi khởi động máy
- **Tên gốc EN:** A bottle was found in the gripper when the instrument was started
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 179
- **Mô tả lỗi:** Khi khởi động máy (sau mất điện/tắt đột ngột), cảm biến thấy vẫn còn chai bị giữ trong tay kẹp Robot (Gripper).
- **Nguyên nhân:** 1. Máy bị tắt/mất điện đúng lúc cánh tay Robot đang gắp di chuyển chai.
- **Cách xử lý từng bước:**
  1. Mở cửa thiết bị VIRTUO.
  2. Lấy chai ra khỏi tay kẹp Robot (Gripper).
  3. Xoay/đặt ngàm kẹp Robot về tư thế an toàn (hai ngàm nằm ngang, không thò quá khung giá đỡ).
  4. Đóng kín cửa máy, sau đó đặt chai lên băng chuyền để nạp lại.
- **Từ khóa:** virtuo, bactalert-virtuo, 84, gripper, robot, startup, 84

### [Code 85] Nguồn đèn chiếu sáng của Camera quét ảnh (Imager) không hoạt động
- **Tên gốc EN:** The light source for the imager is not working
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 188
- **Mô tả lỗi:** Đèn chiếu sáng cho trạm quét hình ảnh 360° & đo mức máu bị hỏng/tắt.
- **Nguyên nhân:** 1. Cháy cụm đèn LED chiếu sáng Imager hoặc lỏng cáp nguồn đèn.
- **Cách xử lý từng bước:**
  1. Hạn chế nạp chai tự động (do không chụp rõ mã vạch & thể tích máu) và liên hệ ngay kỹ sư dịch vụ bioMérieux thay thế nguồn sáng Imager.
- **Từ khóa:** virtuo, bactalert-virtuo, 85, light source, imager, led, 85

### [Code 86] Rút nhầm chai đang âm tính khi đang xuất thủ công chai dương tính
- **Tên gốc EN:** A negative to date bottle was removed in error while manually unloading positive bottles
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 179
- **Mô tả lỗi:** Trong lúc thực hiện xuất thủ công các chai dương tính, người dùng đã vô tình rút nhầm một chai đang ủ âm tính (Negative-to-Date).
- **Nguyên nhân:** 1. Rút nhầm hốc kế bên khi thao tác Emergency Manual Unloading.
- **Cách xử lý từng bước:**
  1. Nhấn Dismiss để tắt cảnh báo.
  2. Nạp lại ngay chai vừa rút nhầm theo quy trình Emergency Manual Loading Bottles (hoặc nạp qua băng chuyền khi máy vận hành tự động trở lại).
- **Từ khóa:** virtuo, bactalert-virtuo, 86, manual unload, negative to date, 86

### [Code 87] Đầu đọc mã vạch cầm tay còn để quên bên trong máy
- **Tên gốc EN:** The handheld scanner was left inside the instrument
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 188
- **Mô tả lỗi:** Hệ thống phát hiện máy quét cầm tay (dùng cho chế độ nạp thủ công khẩn cấp) vẫn đang cắm/để bên trong buồng máy.
- **Nguyên nhân:** 1. Quên rút và lấy đầu đọc cầm tay ra ngoài sau khi thực hiện Emergency Manual Loading.
- **Cách xử lý từng bước:**
  1. Mở cửa thiết bị VIRTUO.
  2. Rút cáp kết nối và lấy đầu đọc mã vạch cầm tay ra khỏi khoang máy.
  3. Đóng kín cửa thiết bị để Robot hoạt động an toàn.
- **Từ khóa:** virtuo, bactalert-virtuo, 87, handheld scanner, manual loading, 87

### [Code 88] Chai nạp thủ công thuộc loại không hỗ trợ hoặc bị trùng mã
- **Tên gốc EN:** A bottle was manually loaded and determined to have an unsupported bottle type or to be a duplicate
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 179
- **Mô tả lỗi:** Sau khi nạp thủ công, hệ thống phát hiện chai thuộc loại không hỗ trợ hoặc bị trùng Bottle ID.
- **Nguyên nhân:** 1. Nạp thủ công nhầm loại chai không hỗ trợ hoặc trùng mã vạch.
- **Cách xử lý từng bước:**
  1. Thực hiện xuất chai đó ra theo quy trình Emergency Manual Unloading Positive/Anonymous Bottles và kiểm tra lại đúng loại chai/mã vạch.
- **Từ khóa:** virtuo, bactalert-virtuo, 88, manual load, unsupported, duplicate, 88

### [Code 89] Có chai bị rút thủ công trong lúc đang thao tác nạp thủ công
- **Tên gốc EN:** A bottle was manually unloaded during the manual loading process
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 179
- **Mô tả lỗi:** Cảm biến ghi nhận một chai đang ủ bị lấy ra khỏi hốc khi máy đang ở chế độ nạp thủ công.
- **Nguyên nhân:** 1. Vô tình rút nhầm chai khác trong lúc đang nạp thủ công khẩn cấp.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem chai đó có đúng là chai cần xuất không.
  2. Nhấn Dismiss trên màn hình; nếu là rút nhầm -> nạp lại chai đó ngay theo quy trình Emergency Manual Loading.
- **Từ khóa:** virtuo, bactalert-virtuo, 89, manual unload, manual load, 89

### [Code 90] Chai nằm trong hốc không hoạt động đã được đẩy ra khay lấy chai
- **Tên gốc EN:** A bottle found in a non-operational cell was unloaded to the bottle retrieval area
- **Phân hệ:** Robotics / Transfer Arm | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 180
- **Mô tả lỗi:** Robot phát hiện chai (hoặc thanh chuẩn đặt hờ sau Alarm [7]) trong hốc không khả dụng và đã đẩy ra khay Retrieval Area.
- **Nguyên nhân:** 1. Chai bị nạp thủ công vào hốc không hoạt động. 2. Chai/thanh chuẩn cắm chưa sát sau khi đóng cửa xử lý Alarm [7].
- **Cách xử lý từng bước:**
  1. Nếu là chai cấy máu: tiến hành cấy chuyển (Subculture) nếu đã quá 4 giờ từ lúc nạp thủ công hoặc không rõ thời gian nạp, sau đó đặt chai vào khu vực nạp để ủ lại.
  2. Nếu là thanh chuẩn hiệu chuẩn (Calibration Standard): mở cửa máy và đặt lại vào đúng hốc dự phòng (mặc định Rack P: P24–P27), rồi đóng cửa.
- **Từ khóa:** virtuo, bactalert-virtuo, 90, non-operational, retrieval area, subculture, 90

### [Code 91] Nắp đậy bộ chia chai (Indexer Cover) bị thiếu hoặc lắp chưa khít
- **Tên gốc EN:** The bottle indexer cover is missing or not seated properly
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 188
- **Mô tả lỗi:** Cảm biến liên động báo nắp Indexer Cover chưa được lắp đúng khớp.
- **Nguyên nhân:** 1. Quên lắp lại nắp sau khi gỡ kẹt hoặc nắp đặt lệch khớp nam châm/cảm biến.
- **Cách xử lý từng bước:**
  1. Đặt lại nắp Bottle Indexer Cover đúng khớp hoàn toàn (cảnh báo: bỏ qua lỗi có thể gây sai lệch kết quả hoặc kẹt cơ khí).
- **Từ khóa:** virtuo, bactalert-virtuo, 91, indexer cover, missing, 91

### [Code 92] Mã Bottle ID bioMérieux xung đột với mã đã quét thủ công
- **Tên gốc EN:** The bioMérieux bottle ID conflicts with the bottle ID manually scanned
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 180
- **Mô tả lỗi:** Mã chai Camera tự chụp được không khớp với mã đã quét bằng đầu đọc cầm tay khi nạp thủ công — dấu hiệu nạp sai quy trình.
- **Nguyên nhân:** 1. Quét mã chai A nhưng lại đặt chai B vào hốc lúc Emergency Manual Loading.
- **Cách xử lý từng bước:**
  1. Đối chiếu mã Bottle ID trên ảnh chụp (Bottle Image) với bản ghi trên máy.
  2. Nếu khác nhau: xuất chai ra và tiến hành CẤY CHUYỂN (Subculture) ngay (không được nạp lại trực tiếp) để tránh sai kết quả bệnh nhân.
  3. Liên hệ đại diện bioMérieux để được hỗ trợ kiểm tra hồ sơ.
- **Từ khóa:** virtuo, bactalert-virtuo, 92, conflict, manual scan, subculture, 92

### [Code 93] Không xác nhận được chai đã chuyển sang máy kế tiếp trong Bank
- **Tên gốc EN:** The instrument could not confirm that the bottle was successfully transferred to the next instrument
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 189
- **Mô tả lỗi:** Khi chuyển chai từ máy A sang máy B (hoặc giữa các máy B), máy gửi không nhận được tín hiệu xác nhận chai đã qua cổng nối.
- **Nguyên nhân:** 1. Chai bị đổ/kẹt tại đường hầm chuyển chai giữa 2 máy liền kề.
- **Cách xử lý từng bước:**
  1. Tháo nắp Conveyor cover của máy nhận đang báo lỗi, gỡ vật cản và dựng thẳng chai.
  2. Nếu không thấy chai -> tháo nắp Indexer cover của máy chuyển ở bên trái, gỡ vật cản rồi lắp lại nắp.
  3. Nếu không khắc phục được -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 93, transfer, bank, conveyor, 93

### [Code 94] Thiếu nắp đậy băng chuyền (Conveyor Cover Missing)
- **Tên gốc EN:** The conveyor cover is missing
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 189
- **Mô tả lỗi:** Cảm biến phát hiện nắp bảo vệ băng chuyền của máy B chưa được đậy.
- **Nguyên nhân:** 1. Chưa lắp lại nắp băng chuyền sau khi nạp thủ công trên máy B hoặc gỡ kẹt.
- **Cách xử lý từng bước:**
  1. Lắp lại nắp Conveyor Cover đúng vị trí chốt cảm biến.
- **Từ khóa:** virtuo, bactalert-virtuo, 94, conveyor cover, missing, 94

### [Code 95] Cấu hình một máy trong cụm Bank không chính xác
- **Tên gốc EN:** One of the instruments in the Bank has been configured incorrectly
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 189
- **Mô tả lỗi:** Hệ thống phát hiện xung đột hoặc sai lệch cấu hình liên kết giữa các máy A/B trong cùng một cụm Bank.
- **Nguyên nhân:** 1. Sai thứ tự/địa chỉ cấu hình Bank sau khi lắp đặt, bảo trì hoặc nâng cấp phần mềm.
- **Cách xử lý từng bước:**
  1. Liên hệ kỹ sư dịch vụ bioMérieux để kiểm tra và cấu hình lại tham số cụm Bank.
- **Từ khóa:** virtuo, bactalert-virtuo, 95, bank, configuration, 95

### [Code 96] Cổng chuyển chai liên máy (Transfer Gate) đang mở
- **Tên gốc EN:** The transfer gate is open and must be closed to continue
- **Phân hệ:** Loading Conveyor / Sensors | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 189
- **Mô tả lỗi:** Cổng chuyển giữa các máy trong cụm Bank bị kẹt mở, cần đóng lại để hệ thống vận hành tiếp.
- **Nguyên nhân:** 1. Chai hoặc vật lạ chèn kẹt làm cánh cổng Transfer Gate không đóng kín được.
- **Cách xử lý từng bước:**
  1. Tháo nắp Conveyor Cover của máy đang báo động.
  2. Kiểm tra và gỡ sạch vật cản tại vị trí cổng chuyển, đảm bảo cổng Transfer Gate đã đóng kín rồi lắp lại nắp.
- **Từ khóa:** virtuo, bactalert-virtuo, 96, transfer gate, open, 96

### [Code 97] Phát hiện chai lạ không có trong phần mềm PC — Máy đã tự đẩy chai ra
- **Tên gốc EN:** An unexpected bottle has been discovered and unloaded by the instrument
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 189
- **Mô tả lỗi:** Phần cứng phát hiện một chai nằm trong hốc nhưng không có bản ghi tương ứng trên phần mềm PC (hoặc trùng mã với máy khác — đi kèm [99]) và đã tự động xả ra khay trả chai.
- **Nguyên nhân:** 1. Khôi phục máy tính bằng System Image mà chưa phục hồi bản sao lưu dữ liệu gần nhất. 2. Chai trùng Bottle ID giữa hai máy khác nhau.
- **Cách xử lý từng bước:**
  1. Lấy chai vừa bị đẩy ra và nạp lại (Reload) sớm nhất có thể sau khi kiểm tra không bị trùng ID.
  2. Nếu lỗi xảy ra ngay sau khi khôi phục ảnh hệ thống (System Image) -> liên hệ ngay kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 97, unexpected bottle, system image, 97, 99

### [Code 98] Phiên bản Firmware không tương thích với phiên bản phần mềm PC
- **Tên gốc EN:** Firmware version is incompatible with software version
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 192
- **Mô tả lỗi:** Phần mềm PC phát hiện thiết bị đang chạy phiên bản Firmware khác chuẩn yêu cầu.
- **Nguyên nhân:** 1. Đang dở dang quá trình nâng cấp phần mềm/Firmware giữa các máy trong cụm Bank.
- **Cách xử lý từng bước:**
  1. Nếu đang tiến hành nâng cấp hệ thống: hoàn tất cập nhật Firmware cho tất cả các máy kết nối (cảnh báo sẽ tự tắt).
  2. Nếu không có thao tác nâng cấp -> thu thập toàn bộ log phần mềm & Firmware và liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 98, firmware, incompatible, version, 98

### [Code 99] Phát hiện chai trùng Bottle ID trên một máy VIRTUO khác
- **Tên gốc EN:** Duplicate bottle was detected in another instrument
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 180
- **Mô tả lỗi:** Hai máy VIRTUO kết nối chung hệ thống phát hiện có 2 chai trùng Bottle ID (máy kia sẽ hiện kèm Alarm [97]).
- **Nguyên nhân:** 1. Nạp 2 chai trùng mã Bottle ID vào 2 máy khác nhau trong cùng mạng/Site.
- **Cách xử lý từng bước:**
  1. Xuất chai bị trùng từ máy kia và đảm bảo mỗi chai có một mã Bottle ID duy nhất.
  2. Nếu không xử lý được -> liên hệ đại diện bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 99, duplicate, another instrument, 99, 97

### [Code 100] Đã nhập bộ cơ sở tri thức (Knowledge Base) mới
- **Tên gốc EN:** A new Knowledge Base has been imported
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** info | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 192
- **Mô tả lỗi:** Thông báo xác nhận hệ thống vừa cập nhật thành công bộ Knowledge Base mới.
- **Nguyên nhân:** 1. Sau thao tác nhập bản cập nhật Knowledge Base mới.
- **Cách xử lý từng bước:**
  1. Nhấn Dismiss để xác nhận thông báo.
- **Từ khóa:** virtuo, bactalert-virtuo, 100, knowledge base, imported, 100

### [Code 102] Phát hiện chai không phải của bioMérieux được nạp vào máy
- **Tên gốc EN:** A non-bioMérieux bottle has been loaded
- **Phân hệ:** Smart Scanning / Vision | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 180
- **Mô tả lỗi:** Máy xác định chai vừa nạp không mang mã xác thực chai bioMérieux hợp lệ; bioMérieux không đảm bảo độ chính xác kết quả.
- **Nguyên nhân:** 1. Sử dụng chai không chính hãng hoặc mã 2D bioMérieux bị che khuất hoàn toàn.
- **Cách xử lý từng bước:**
  1. Kiểm tra nhãn chai xem có bị dán đè lên mã vạch gốc bioMérieux không.
  2. Liên hệ đại diện bioMérieux để được hỗ trợ.
- **Từ khóa:** virtuo, bactalert-virtuo, 102, non-biomerieux, 102

### [Code 103] Phát sinh lỗi ngoài dự kiến trên phần mềm BCI CONNECT
- **Tên gốc EN:** Unexpected error occurred in BCI CONNECT
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 192
- **Mô tả lỗi:** Phần mềm kết nối trung gian BCI CONNECT gặp lỗi bất thường khi trao đổi dữ liệu LIS.
- **Nguyên nhân:** 1. Lỗi dịch vụ hoặc bản tin trên BCI CONNECT.
- **Cách xử lý từng bước:**
  1. Mở giao diện BCI CONNECT để xem chi tiết thông báo lỗi.
  2. Liên hệ kỹ sư bioMérieux / IT hỗ trợ kiểm tra kết nối LIS.
- **Từ khóa:** virtuo, bactalert-virtuo, 103, bci connect, lis, 103

### [Code 104] Lưu trữ dữ liệu (Archive) thất bại
- **Tên gốc EN:** Archive failed
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 192
- **Mô tả lỗi:** Hệ thống không thể ghi tệp lưu trữ dữ liệu (Archive) vào đường dẫn đã thiết lập.
- **Nguyên nhân:** 1. Đường dẫn thư mục Archive không tồn tại, đầy ổ cứng hoặc thiếu quyền ghi (Writable).
- **Cách xử lý từng bước:**
  1. Kiểm tra đường dẫn Archive path còn hợp lệ, còn dung lượng trống và có quyền ghi dữ liệu (Writable) hay không.
- **Từ khóa:** virtuo, bactalert-virtuo, 104, archive, path, 104

### [Code 105] Mất kết nối với phần mềm BCI CONNECT
- **Tên gốc EN:** Communication has been lost with BCI CONNECT
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 192
- **Mô tả lỗi:** VIRTUO mất kết nối truyền thông với BCI CONNECT (ảnh hưởng truyền kết quả sang LIS).
- **Nguyên nhân:** 1. Phần mềm/dịch vụ BCI CONNECT bị dừng, lỗi hoặc mất kết nối mạng.
- **Cách xử lý từng bước:**
  1. Mở ứng dụng BCI CONNECT kiểm tra trạng thái dịch vụ và các lỗi hiển thị.
  2. Liên hệ kỹ sư bioMérieux để khôi phục kết nối BCI CONNECT.
- **Từ khóa:** virtuo, bactalert-virtuo, 105, bci connect, communication, lis, 105

### [Code 106] Chai có khả năng bị ghép nhầm với chỉ định xét nghiệm (Test Order)
- **Tên gốc EN:** A bottle has been matched to a potentially incorrect test order
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 192
- **Mô tả lỗi:** Cảnh báo chai được ghép với một chỉ định (Order) đã quá cũ hoặc chai nạp cách thời điểm chỉ định > 30 ngày.
- **Nguyên nhân:** 1. Trùng số Accession ID cũ từ LIS hoặc dán nhầm mã chỉ định cũ.
- **Cách xử lý từng bước:**
  1. Kiểm tra kỹ mã Accession Number xem chai đã khớp đúng chỉ định bệnh nhân hiện tại chưa.
  2. Nếu ghép nhầm -> xuất chai ra, dán đúng mã vạch Accession hiện hành rồi nạp lại.
- **Từ khóa:** virtuo, bactalert-virtuo, 106, test order, lis, accession, 106

### [Code 107] Không thể gửi dữ liệu chai sang BCI CONNECT
- **Tên gốc EN:** Bottle(s) were unable to be sent to BCI CONNECT
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 192
- **Mô tả lỗi:** Kết quả hoặc thông tin của chai cấy máu chưa truyền sang được phần mềm BCI CONNECT.
- **Nguyên nhân:** 1. Gián đoạn kết nối tạm thời giữa VIRTUO và BCI CONNECT.
- **Cách xử lý từng bước:**
  1. Mở hồ sơ chai (Bottle Record) bị ảnh hưởng và thao tác gửi lại dữ liệu (Send bottle data again).
  2. Nếu vẫn không gửi được -> kiểm tra trạng thái BCI CONNECT và báo kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 107, bci connect, send, 107

### [Code 108] Vượt quá số chai tối đa cho phép trên cùng một mã Accession ID
- **Tên gốc EN:** The maximum number of bottles allowed per Accession ID has been exceeded
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 192
- **Mô tả lỗi:** Số lượng chai gắn cùng một mã bệnh phẩm Accession ID vượt mức tối đa đã cấu hình.
- **Nguyên nhân:** 1. Dán trùng một mã Accession cho quá nhiều chai (nhầm mẫu bệnh nhân khác).
- **Cách xử lý từng bước:**
  1. Kiểm tra danh sách các chai thuộc mã Accession đó, hiệu đính lại các liên kết bị dán/nhập nhầm.
  2. Nhấn Dismiss để tắt cảnh báo.
- **Từ khóa:** virtuo, bactalert-virtuo, 108, accession id, maximum, 108

### [Code 109] Lỗi phần mềm chung trên hệ thống MAESTRIA™
- **Tên gốc EN:** MAESTRIA General Software Error
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 193
- **Mô tả lỗi:** Hệ thống ghi nhận lỗi phần mềm chung từ phía Middleware MAESTRIA™ (cấu hình Site).
- **Nguyên nhân:** 1. Lỗi ngoại lệ dịch vụ phía máy chủ MAESTRIA™.
- **Cách xử lý từng bước:**
  1. Liên hệ kỹ sư hỗ trợ bioMérieux để kiểm tra log máy chủ MAESTRIA™.
- **Từ khóa:** virtuo, bactalert-virtuo, 109, maestria, software, 109

### [Code 110] Mất kết nối với phần mềm Middleware MAESTRIA™
- **Tên gốc EN:** MAESTRIA loss of communication
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** critical | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 193
- **Mô tả lỗi:** VIRTUO mất liên lạc với máy chủ MAESTRIA™.
- **Nguyên nhân:** 1. Dịch vụ MAESTRIA™ vừa được khởi động lại hoặc gián đoạn mạng LAN.
- **Cách xử lý từng bước:**
  1. Chờ 15 phút để dịch vụ MAESTRIA™ khởi tạo hoàn tất (cảnh báo sẽ tự động tắt khi kết nối lại).
  2. Nếu sau 15 phút vẫn mất kết nối -> kiểm tra dây mạng LAN và khởi động lại PC nhúng (Reboot Internal PC).
  3. Nếu vẫn không kết nối -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** virtuo, bactalert-virtuo, 110, maestria, communication, 110

### [Code 111] Lỗi phần mềm Trung tâm thông báo (Notification Center)
- **Tên gốc EN:** Notification Center Software Error
- **Phân hệ:** Unloading Chute / Software | **Mức độ:** warning | **Tài liệu:** BACT/ALERT VIRTUO System User Manual Rel 3.1 (050574-02) — Trang 193
- **Mô tả lỗi:** Phát sinh lỗi phần mềm ở tính năng Notification Center (cấu hình Standalone).
- **Nguyên nhân:** 1. Lỗi cấu hình email/dịch vụ gửi thông báo hoặc ngoại lệ phần mềm.
- **Cách xử lý từng bước:**
  1. Liên hệ kỹ sư bioMérieux kiểm tra cấu hình Notification Center, sau đó nhấn Dismiss.
- **Từ khóa:** virtuo, bactalert-virtuo, 111, notification center, 111


---

# Kho Mã lỗi Troubleshooting — BIOFIRE® FILMARRAY® Torch & VIDAS® KUBE™
> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: 2026-12-18

## HỆ THỐNG: BIOFIRE® FILMARRAY® (80 mã lỗi)

### [Code 1005-Lua] Lỗi đồng bộ đồng hồ hệ thống / hàng đợi (1005-Lua Set Clock Failed — CRM CA32)
- **Tên gốc EN:** Lua 1005 Execution Error: Set Clock Failed / Experiment Processing Queue System [055852: CA32]
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Instrument Clock / Queue (CA8) | **Mức độ:** critical | **Tài liệu:** 055852 Rev 06.A (2026-02, CA8 — CA32 & AA8 — C570)
- **Mô tả lỗi:** Chuỗi lỗi đầy đủ chứa "1005-Lua", "Set Clock Failed" hoặc "Experiment Processing Queue System" (CRM CA32).
- **Nguyên nhân:** Lỗi đồng bộ thời gian giữa máy tính Windows và thiết bị FilmArray 2.0, sai cấu hình ngày giờ/vùng (C570) hoặc lỗi pin đồng hồ/firmware thiết bị.
- **Cách xử lý từng bước:**
  1. Kiểm tra ngày giờ, múi giờ và định dạng vùng (Date/Time & Regional Settings — C570) trên máy tính Windows của FilmArray 2.0.
  2. Tắt phần mềm BIOFIRE 2.0, tắt nguồn thiết bị FilmArray 2.0 và khởi động lại cả máy tính lẫn thiết bị.
  3. Nếu 1005-Lua vẫn lặp lại -> xuất Data Bundle + Windows Logs, mở Case CRM mã CA32 (Profile CA8) gửi L2 BIOFIRE Support.
- **Từ khóa:** 1005-lua, 1005, lua, set clock, ca32, c570, 055852

### [Code 1007 / 8030 / 8200 / FC_StartCamera] Lỗi Core Software: 1007 Another Protocol (D249), Matlab 8030/8200 (D88), FC_StartCamera (D248)
- **Tên gốc EN:** 1007 Another Protocol Is Running (D249), Matlab 8030/8200 (D88), FC_StartCamera (D248)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Core Software (055852 AA8) | **Mức độ:** critical | **Tài liệu:** 055852 Rev 06.A (2026-02, Catalog Profile AA8 — ERRAA801)
- **Mô tả lỗi:** Phần mềm báo mã "1007" (Another Protocol Is Running — D249), "8030"/"8200"/"Matlab"/"Could not create meta-analysis" (D88), hoặc "FC_StartCamera" (D248).
- **Nguyên nhân:** 1. Xung đột tiến trình phần mềm lõi BIOFIRE khi mở/chạy giao thức song song (1007). 2. Lỗi thư viện phân tích Matlab khi tạo phân tích tổng hợp (8030/8200) hoặc lỗi driver khởi động Camera trên Windows (FC_StartCamera).
- **Cách xử lý từng bước:**
  1. Ghi lại nguyên văn toàn bộ thông báo lỗi trên màn hình và trong System Log.
  2. Đóng hoàn toàn phần mềm BIOFIRE 2.0 (Exit), tắt nguồn thiết bị FilmArray 2.0 và khởi động lại máy tính Windows.
  3. Kiểm tra RAM/Virtual Memory (C099) và đảm bảo không chạy phần mềm ngoài không được duyệt trên máy tính BIOFIRE (ITI0025-11 Chương 9).
  4. Nếu lỗi lặp lại -> tạo Data Bundle & xuất Windows Logs, mở Case CRM theo Profile AA8 đúng mã (D249 / D88 / D248) gửi hỗ trợ kỹ thuật.
- **Từ khóa:** 1007, 8030, 8200, matlab, fc_startcamera, d249, d88, d248, aa8

### [Code 1011] Nắp thiết bị chưa được đóng kín (1011 — Lid not Closed)
- **Tên gốc EN:** Lid not Closed
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Lid Latch / Interlock | **Mức độ:** warning | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 1011 (Lid not Closed).
- **Nguyên nhân:** Nắp khoang đặt túi chưa đóng khớp hoàn toàn, túi Pouch bị cấn mép nắp hoặc cảm biến vị trí nắp không nhận diện.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 1011, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Mở nắp kiểm tra túi Pouch đã nằm khớp hoàn toàn trong khoang chưa, sau đó ấn chắc nắp xuống cho đến khi chốt khóa vào khớp.
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 1011, lid, cover, interlock

### [Code 1012] Không phát hiện túi hóa chất trong máy (1012 — Pouch Not Present)
- **Tên gốc EN:** Pouch Not Present [055852: C572]
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Pouch Sensor | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 1012 (Pouch Not Present).
- **Nguyên nhân:** Túi hóa chất chưa được đẩy vào hết hành trình hoặc cảm biến phát hiện túi (Pouch Sensor — C572) không nhận diện sự hiện diện của túi.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 1012 (Mã CRM 055852: C572), số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Đẩy nắp máy lùi hết ra phía sau, kiểm tra lắp lại túi đúng khớp rồi khởi động lại thiết bị và máy tính.
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 1012, c572, pouch, sensor, c572

### [Code 1012] Không phát hiện túi hóa chất trong Module
- **Tên gốc EN:** Pouch Not Present
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch Loading / Sensor | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** System Log hoặc thông báo chẩn đoán báo mã lỗi 1012 (Pouch Not Present) — Module không ghi nhận sự hiện diện của túi hóa chất khi nạp hoặc bắt đầu chạy.
- **Nguyên nhân:** 1. Túi hóa chất chưa được đẩy vào hết hành trình hoặc bị lệch khay. 2. Cảm biến phát hiện túi (Pouch sensor) bị treo trạng thái hoặc lỗi truyền thông nội bộ Module.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi 1012, số Serial của System Base, số Serial của Module bị lỗi và số Lot túi hóa chất.
  2. Mở nắp mặt trước gắn nam châm (magnetic front cover) của Module bị ảnh hưởng.
  3. Nhấn và giữ nút Reset trên mặt Module cho đến khi đèn LED trạng thái tắt hoàn toàn.
  4. Quan sát đèn trắng (White Solid) sáng báo hiệu Module đang khởi tạo — quá trình này có thể mất tối đa 2 phút.
  5. Khi đèn chuyển Xanh dương sáng liên tục (Blue Solid — Available), nạp lại túi hóa chất đúng chiều. Nếu lỗi 1012 vẫn lặp lại, xuất Data Bundle từ System Log và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 1012, diagnostic, pouch not present, sensor, reset

### [Code 1013] Lưu dữ liệu chu trình chạy thất bại (1013 — Failed To Store Run Data)
- **Tên gốc EN:** Failed To Store Run Data
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Instrument Memory / Storage | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 1013 (Failed To Store Run Data).
- **Nguyên nhân:** Bộ nhớ nội bộ thiết bị FilmArray 2.0 hoặc đường truyền ghi dữ liệu gặp lỗi khi lưu kết quả chu trình.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 1013, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 1013, store, run data, memory

### [Code 1014] Không tìm thấy dữ liệu chu trình chạy (1014 — Failed to Find Run Data)
- **Tên gốc EN:** Failed to Find Run Data
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Instrument Memory / Storage | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 1014 (Failed to Find Run Data).
- **Nguyên nhân:** Chu trình chạy bị gián đoạn trước khi hoàn tất lưu hoặc phần mềm không truy xuất được gói dữ liệu từ bộ nhớ thiết bị.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 1014, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 1014, find, run data, missing

### [Code 1014] Không tìm thấy dữ liệu chu trình chạy
- **Tên gốc EN:** Failed to Find Run Data
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Module Storage / Data | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Mã lỗi chẩn đoán 1014 (Failed to Find Run Data) xuất hiện trong System Log khi phần mềm cố gắng truy xuất dữ liệu lượt chạy từ Module.
- **Nguyên nhân:** 1. Chu trình chạy bị gián đoạn bất thường trước khi lưu xong gói dữ liệu trên Module. 2. Bộ nhớ đệm/truyền thông giữa Module và System Base gặp lỗi đồng bộ.
- **Cách xử lý từng bước:**
  1. Ghi nhận mã lỗi 1014 cùng Serial System Base, Serial Module và số Lot túi hóa chất.
  2. Tháo nắp từ tính mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn tắt hoàn toàn.
  3. Chờ tối đa 2 phút trong khi đèn Trắng sáng liên tục để Module khởi tạo lại.
  4. Nếu không có dữ liệu hợp lệ cho mẫu bệnh nhân, cần chuẩn bị túi hóa chất mới để chạy lại mẫu (không bao giờ chạy lại túi đã sử dụng).
  5. Nếu lỗi 1014 tái diễn, xuất System Log / Data Bundle và gửi cho kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 1014, diagnostic, run data, failed to find

### [Code 1015] Đọc dữ liệu chu trình chạy thất bại (1015 — Failed to Read Run Data)
- **Tên gốc EN:** Failed to Read Run Data
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Instrument Memory / Storage | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 1015 (Failed to Read Run Data).
- **Nguyên nhân:** Gói dữ liệu đọc từ thiết bị FilmArray 2.0 về máy tính bị lỗi truyền thông USB hoặc hỏng bộ nhớ.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 1015, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 1015, read, run data

### [Code 1015] Đọc dữ liệu chu trình chạy thất bại
- **Tên gốc EN:** Failed to Read Run Data
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Module Storage / Data | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Mã lỗi chẩn đoán 1015 (Failed to Read Run Data) — System Base tìm thấy tệp nhưng không thể đọc nội dung dữ liệu chu trình từ Module.
- **Nguyên nhân:** 1. Dữ liệu chu trình lưu trên Module bị hỏng hoặc đứt gói trong quá trình truyền về System Base. 2. Lỗi phần cứng bộ nhớ trong Module hoặc cáp kết nối Module – Base.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi 1015, số Serial System Base, số Serial Module và Lot túi.
  2. Tháo nắp từ tính mặt trước của Module và nhấn giữ nút Reset đến khi đèn LED tắt.
  3. Chờ đèn Trắng sáng khởi tạo hoàn tất (tối đa 2 phút) đến khi Module chuyển về trạng thái Available.
  4. Kiểm tra lại kết nối cáp giữa Module và System Base nếu lỗi xuất hiện nhiều lần.
  5. Xuất Data Bundle gửi hỗ trợ kỹ thuật bioMérieux nếu lỗi 1015 vẫn tiếp diễn.
- **Từ khóa:** filmarray, biofire, torch, 1015, diagnostic, run data, failed to read

### [Code 1016] Xóa dữ liệu chu trình cũ trên thiết bị thất bại (1016 — Failed to Erase Run Data)
- **Tên gốc EN:** Failed to Erase Run Data
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Instrument Memory / Storage | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 1016 (Failed to Erase Run Data).
- **Nguyên nhân:** Thiết bị không xóa được bộ nhớ đệm của lượt chạy trước để chuẩn bị cho lượt chạy mới.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 1016, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 1016, erase, run data

### [Code 1034] Lỗi lệnh giao tiếp hình ảnh quang học (1034 — ImageInterface command failure)
- **Tên gốc EN:** ImageInterface command failure
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Optics / Camera Interface | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 1034 (ImageInterface command failure).
- **Nguyên nhân:** Lỗi truyền lệnh giữa bộ điều khiển và giao diện thu nhận hình ảnh Camera huỳnh quang.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 1034, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 1034, imageinterface, camera, optics

### [Code 2003] Không phát hiện bo mạch nhiệt trong máy (2003 — Thermoboard Not Present)
- **Tên gốc EN:** Thermoboard is not present in the instrument
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Thermocycler Board | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 2003 (Thermoboard is not present in the instrument).
- **Nguyên nhân:** Bo mạch điều khiển nhiệt (Thermoboard) bị mất nguồn, lỏng kết nối nội bộ hoặc hỏng phần cứng.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 2003, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Nếu sau khi Power Cycle vẫn báo 2003 -> thiết bị cần cấp máy Loaner và gửi về Repair Center (CSN 2023-238-1).
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 2003, thermoboard, thermal, hardware

### [Code 2003] Không phát hiện bo mạch luân nhiệt (Thermoboard)
- **Tên gốc EN:** Thermoboard is not present
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Thermocycler / PCR | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 2003 (Thermoboard is not present) — Module tự kiểm tra không nhận diện được bo mạch điều khiển nhiệt PCR (Thermocycler/Thermoboard).
- **Nguyên nhân:** 1. Bo mạch Thermoboard bị treo nguồn hoặc mất giao tiếp nội bộ sau một chu trình chạy. 2. Hỏng phần cứng bo mạch Thermoboard hoặc lỏng dây nguồn/tín hiệu bên trong Module.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi 2003, Serial System Base, Serial Module và Lot túi hóa chất.
  2. Tháo nắp nam châm mặt trước của Module bị lỗi, nhấn giữ nút Reset đến khi đèn LED tắt.
  3. Chờ tối đa 2 phút (đèn Trắng sáng liên tục) để Module tự kiểm tra lại phần cứng.
  4. Nếu đèn vẫn báo Đỏ hoặc lỗi 2003 lặp lại: ngừng sử dụng Module đó (đánh dấu tạm ngưng), không tự tháo vỏ máy bên trong.
  5. Xuất Data Bundle và liên hệ kỹ sư bioMérieux để kiểm tra/đổi Module theo quy trình hoàn trả (Appendix A).
- **Từ khóa:** filmarray, biofire, torch, 2003, diagnostic, thermoboard, thermocycler, pcr

### [Code 2004] Không phát hiện bo mạch van khí nén trong máy (2004 — Valve Board Not Present)
- **Tên gốc EN:** Valve board is not present in the instrument
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Valve Board / Pneumatics | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 2004 (Valve board is not present in the instrument).
- **Nguyên nhân:** Bo mạch điều khiển van khí nén (Valve Board) không phản hồi hoặc lỗi phần cứng nội bộ.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 2004, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Nếu sau khi Power Cycle vẫn báo 2004 -> cấp máy Loaner và gửi về Repair Center (CSN 2023-238-1).
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 2004, valve board, pneumatic, hardware

### [Code 2004] Không phát hiện bo mạch điều khiển van (Valve Board)
- **Tên gốc EN:** Valve board is not present
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pneumatics / Valve Board | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 2004 (Valve board is not present) — Module không phát hiện được bo mạch điều khiển hệ thống van khí nén bơm dịch trong túi.
- **Nguyên nhân:** 1. Treo mạch điều khiển van khí nén trong Module. 2. Hỏng bo mạch Valve Board hoặc đứt kết nối nội bộ.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi 2004, Serial System Base, Serial Module và Lot túi.
  2. Tháo nắp nam châm mặt trước của Module và nhấn giữ nút Reset cho đến khi đèn LED tắt.
  3. Chờ tối đa 2 phút để đèn Trắng hoàn tất chu trình khởi tạo.
  4. Nếu lỗi 2004 vẫn tiếp diễn sau khi Reset -> ngừng chạy mẫu trên Module này, xuất Data Bundle và liên hệ kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 2004, diagnostic, valve board, pneumatics

### [Code 3001] Hết thời gian phản hồi từ bo mạch van (Valve Board Timeout)
- **Tên gốc EN:** Valve Board Response Timeout
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pneumatics / Valve Board | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 3001 (Valve Board Response Timeout) — Bộ điều khiển Module gửi lệnh đến Valve Board nhưng quá thời gian chờ không nhận được phản hồi.
- **Nguyên nhân:** 1. Bo mạch van khí bị treo firmware hoặc nhiễu tín hiệu tạm thời. 2. Lỗi giao tiếp nội bộ hoặc hỏng Valve Board.
- **Cách xử lý từng bước:**
  1. Ghi nhận mã lỗi 3001, Serial System Base, Serial Module và Lot túi (hủy bỏ túi đã chạy lỗi, không chạy lại).
  2. Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn tắt.
  3. Chờ đèn Trắng sáng liên tục hoàn tất khởi tạo (tối đa 2 phút).
  4. Nếu lỗi 3001 lặp lại ở lần chạy kế tiếp -> xuất Data Bundle và báo kỹ sư bioMérieux kiểm tra Module.
- **Từ khóa:** filmarray, biofire, torch, 3001, diagnostic, valve board, timeout

### [Code 3001 / 3002 / 3003] Lỗi giao tiếp / phản hồi bo mạch van khí nén (3001, 3002, 3003 — Valve Board)
- **Tên gốc EN:** Valve Board Response Timeout (3001) / Malformed Response (3002) / Command Error Response (3003)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Valve Board / Pneumatics | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 3001 / 3002 / 3003 (Valve Board Response Timeout (3001) / Malformed Response (3002) / Command Error Response (3003)).
- **Nguyên nhân:** Bo mạch van (Valve Board) quá thời gian phản hồi (3001), trả phản hồi sai định dạng (3002) hoặc báo lỗi thực thi lệnh (3003).
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 3001 / 3002 / 3003, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Kiểm tra cáp nguồn & USB ổn định, khởi động lại nguồn máy. Nếu lặp lại -> xuất Data Bundle và gửi Repair Center (Manifold/Valve service).
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 3001 / 3002 / 3003, 3001, 3002, 3003, valve board, timeout

### [Code 3002] Phản hồi sai cấu trúc từ bo mạch van (Valve Board)
- **Tên gốc EN:** Valve Board Malformed Response
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pneumatics / Valve Board | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 3002 (Valve Board Malformed Response) — Gói tín hiệu phản hồi từ Valve Board bị sai định dạng/lỗi truyền thông.
- **Nguyên nhân:** 1. Nhiễu điện từ hoặc lỗi tạm thời trên bus giao tiếp của Valve Board. 2. Hỏng mạch điện tử trên Valve Board.
- **Cách xử lý từng bước:**
  1. Ghi nhận mã lỗi 3002, Serial System Base, Serial Module và Lot túi.
  2. Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn tắt hẳn.
  3. Chờ tối đa 2 phút (đèn Trắng sáng liên tục) để khởi tạo lại Module.
  4. Nếu lỗi 3002 tiếp diễn -> xuất Data Bundle và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 3002, diagnostic, valve board, malformed

### [Code 3003] Bo mạch van trả về lỗi thực thi lệnh
- **Tên gốc EN:** Valve Board Command Error Response
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pneumatics / Valve Board | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 3003 (Valve Board Command Error Response) — Valve Board báo không thể thực thi lệnh điều khiển van khí/bơm dịch.
- **Nguyên nhân:** 1. Trạng thái lệnh van không đồng bộ do sự cố trong chu trình chạy. 2. Lỗi van điện từ hoặc hỏng bo mạch Valve Board.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi 3003, Serial System Base, Serial Module và Lot túi hóa chất.
  2. Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset đến khi đèn tắt.
  3. Chờ đèn Trắng hoàn tất khởi tạo (tối đa 2 phút).
  4. Nếu lỗi 3003 vẫn tiếp tục xảy ra -> tạm ngưng Module, xuất Data Bundle và liên hệ kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 3003, diagnostic, valve board, command error

### [Code 3004] Hết thời gian phản hồi từ bo mạch luân nhiệt PCR
- **Tên gốc EN:** Thermocycler Board Response Timeout
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Thermocycler / PCR | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 3004 (Thermocycler Board Response Timeout) — Bộ điều khiển không nhận được phản hồi đúng hạn từ bo mạch luân nhiệt PCR.
- **Nguyên nhân:** 1. Bo mạch luân nhiệt bị treo hoặc quá nhiệt do tắc lọc gió làm mát Module. 2. Hỏng phần cứng Thermocycler Board.
- **Cách xử lý từng bước:**
  1. Ghi nhận mã lỗi 3004, Serial System Base, Serial Module và Lot túi.
  2. Kiểm tra và vệ sinh/thay thế lưới lọc khí (air filter) của Module để đảm bảo tản nhiệt tốt (xem Chương 8).
  3. Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn LED tắt.
  4. Chờ đèn Trắng sáng khởi tạo xong (tối đa 2 phút). Nếu lỗi 3004 lặp lại -> xuất Data Bundle và liên hệ bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 3004, diagnostic, thermocycler, timeout, pcr

### [Code 3004 / 3005 / 3006] Lỗi giao tiếp / phản hồi bo mạch chu trình nhiệt PCR (3004, 3005, 3006 — Thermocycler)
- **Tên gốc EN:** Thermocycler Board Response Timeout (3004) / Malformed Response (3005) / Command Error Response (3006)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Thermocycler Board | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 3004 / 3005 / 3006 (Thermocycler Board Response Timeout (3004) / Malformed Response (3005) / Command Error Response (3006)).
- **Nguyên nhân:** Bo mạch chu trình nhiệt PCR (Thermocycler Board) quá thời gian phản hồi (3004), phản hồi sai định dạng (3005) hoặc báo lỗi lệnh (3006).
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 3004 / 3005 / 3006, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Kiểm tra khe tản nhiệt phía sau máy thông thoáng, nhiệt độ phòng 15–30°C; tắt bật lại nguồn máy. Nếu lặp lại -> gửi Repair Center.
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 3004 / 3005 / 3006, 3004, 3005, 3006, thermocycler, pcr, thermal

### [Code 3005] Phản hồi sai cấu trúc từ bo mạch luân nhiệt PCR
- **Tên gốc EN:** Thermocycler Board Malformed Response
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Thermocycler / PCR | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 3005 (Thermocycler Board Malformed Response) — Dữ liệu trả về từ bo mạch luân nhiệt PCR bị lỗi khung truyền.
- **Nguyên nhân:** 1. Nhiễu giao tiếp nội bộ hoặc lỗi tạm thời trên Thermocycler Board. 2. Hỏng phần cứng bo mạch luân nhiệt.
- **Cách xử lý từng bước:**
  1. Ghi nhận mã lỗi 3005, Serial System Base, Serial Module và Lot túi.
  2. Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset đến khi đèn tắt.
  3. Chờ đèn Trắng sáng liên tục tối đa 2 phút để khởi tạo lại.
  4. Nếu lỗi 3005 tái diễn -> tạm ngưng sử dụng Module, xuất Data Bundle và liên hệ kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 3005, diagnostic, thermocycler, malformed, pcr

### [Code 3006] Bo mạch luân nhiệt PCR trả về lỗi thực thi lệnh
- **Tên gốc EN:** Thermocycler Board Command Error Response
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Thermocycler / PCR | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 3006 (Thermocycler Board Command Error Response) — Bo mạch luân nhiệt báo lỗi khi thực hiện lệnh gia nhiệt/làm lạnh.
- **Nguyên nhân:** 1. Lỗi điều khiển khối nhiệt Peltier hoặc cảm biến nhiệt trong chu trình PCR. 2. Hỏng bo mạch Thermocycler.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi 3006, Serial System Base, Serial Module và Lot túi.
  2. Kiểm tra khe thông gió và lưới lọc khí (air filter) của Module có bị bụi bẩn gây nóng máy hay không.
  3. Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn LED tắt.
  4. Chờ tối đa 2 phút (đèn Trắng) hoàn tất khởi tạo. Nếu lỗi 3006 vẫn tiếp diễn -> xuất Data Bundle và liên hệ bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 3006, diagnostic, thermocycler, command error, pcr

### [Code 4001] Tạo áp suất khí nén thất bại (4001 — Pressurization failed)
- **Tên gốc EN:** Pressurization failed
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Pneumatics / Bladders | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 4001 (Pressurization failed).
- **Nguyên nhân:** Hệ thống khí nén/bơm/màng Bladder không đạt áp suất chuẩn hoặc túi Pouch rò rỉ/nắp đóng chưa kín.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 4001, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Kiểm tra túi Pouch có bị rò rỉ hay không và đóng chắc nắp máy. Nếu 4001 lặp lại trên túi mới -> gửi Repair Center kiểm tra Manifold Test.
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 4001, 4001, pressurization, pressure, bladder, manifold

### [Code 4001] Tăng áp hệ thống khí nén thất bại (Pressurization Failed)
- **Tên gốc EN:** Pressurization failed
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pneumatics / Bladder | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 4001 (Pressurization failed) — Module không đạt được áp suất khí nén yêu cầu để ép dịch qua các buồng phản ứng của túi hóa chất.
- **Nguyên nhân:** 1. Túi hóa chất bị rò rỉ hoặc đặt lệch trong buồng ép khí. 2. Hệ thống bơm khí nén, túi khí (bladder), gioăng kín hoặc cảm biến áp suất trong Module bị rò rỉ/hỏng.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi 4001, Serial System Base, Serial Module và Lot túi hóa chất.
  2. Kiểm tra kỹ túi hóa chất sau khi tháo ra xem có dấu hiệu rò rỉ dịch hay không — nếu có rò rỉ, PHẢI thực hiện ngay quy trình khử nhiễm Bleach 10% (Chương 7).
  3. Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn LED tắt.
  4. Chờ tối đa 2 phút (đèn Trắng) cho Module khởi tạo lại.
  5. Nếu lỗi 4001 lặp lại với túi mới -> ngưng dùng Module (khả năng rò khí/hỏng bơm áp suất), xuất Data Bundle và liên hệ kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 4001, diagnostic, pressurization, pneumatics, bladder, leak

### [Code 6001 / 6002] Lỗi chuỗi hàn kín / thanh hàn túi Pouch (6001, 6002 — Seal Seq / Seal Bar)
- **Tên gốc EN:** Seal Seq Failed (6001) / Seal Bar Command Error Response (6002) [055852: CA06]
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Seal Bar / Pouch Sealing | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 6001 / 6002 (Seal Seq Failed (6001) / Seal Bar Command Error Response (6002)).
- **Nguyên nhân:** Thanh hàn kín (Seal Bar) không hoàn tất chuỗi hàn các kênh vi lỏng của túi Pouch (6001) hoặc báo lỗi lệnh điều khiển thanh hàn (6002).
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 6001 / 6002 (Mã CRM 055852: CA06), số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Kiểm tra túi lấy ra có bị cong/kẹt không. Nếu 6001/6002 tái diễn -> ngưng dùng máy và gửi Repair Center.
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 6001 / 6002, ca06, 6001, 6002, seal seq, seal bar, ca06

### [Code 7001] Lỗi khởi tạo Camera quang học (Camera Initialization Error)
- **Tên gốc EN:** Camera Initialization Error
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Optics / Camera | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 7001 (Camera Initialization Error) — Module không thể khởi tạo cảm biến Camera đọc tín hiệu huỳnh quang mảng PCR2.
- **Nguyên nhân:** 1. Camera bị treo kết nối nội bộ trong Module. 2. Hỏng mô-đun Camera hoặc cáp kết nối quang học bên trong Module.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi 7001, Serial System Base, Serial Module và Lot túi.
  2. Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn tắt hoàn toàn.
  3. Chờ tối đa 2 phút (đèn Trắng sáng liên tục) để hệ thống khởi tạo lại Camera.
  4. Nếu lỗi 7001 vẫn tiếp diễn sau khi Reset -> ngừng sử dụng Module, xuất Data Bundle và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, 7001, diagnostic, camera, optics, fluorescence

### [Code 7001 / 7002] Lỗi khởi tạo Camera (7001) hoặc Không tìm thấy mặt nạ giếng PCR (7002)
- **Tên gốc EN:** Camera Initialization Error (7001) / Failed To Find Mask (7002)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Optics / Fluorescence Camera | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 7001 / 7002 (Camera Initialization Error (7001) / Failed To Find Mask (7002)).
- **Nguyên nhân:** Camera huỳnh quang không khởi tạo được (7001) hoặc hệ thống quang học không nhận diện được lưới mặt nạ giếng phản ứng (Mask — 7002) do túi đặt lệch, cửa sổ quang bẩn hoặc lỗi camera.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 7001 / 7002, số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Kiểm tra khoang quang học sạch sẽ và túi nạp đúng vị trí. Nếu 7001/7002 lặp lại -> gửi Repair Center để căn chỉnh quang học (Optic Test Adjustment).
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 7001 / 7002, 7001, 7002, camera, mask, optics

### [Code 7003] Kiểm tra nguồn sáng kích thích huỳnh quang thất bại (7003 — Failed Excitation Check)
- **Tên gốc EN:** Failed Excitation Check [055852: CA31]
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Optics / LED Excitation | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (2026-07) — Bản VI tr. 86 / Bản EN tr. 79
- **Mô tả lỗi:** System Log hoặc phần mềm BIOFIRE 2.0 báo mã lỗi chẩn đoán chính thức 7003 (Failed Excitation Check).
- **Nguyên nhân:** Đèn LED kích thích huỳnh quang yếu/hỏng, bẩn cửa sổ quang học hoặc lỗi hệ thống quang học trong bước kiểm tra trước PCR.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chẩn đoán 7003 (Mã CRM 055852: CA31), số Serial thiết bị FilmArray 2.0 (mặt sau máy) và số Lot túi hóa chất.
  2. Mở System Log trong menu phần mềm BIOFIRE 2.0 để xem đầy đủ dòng nhật ký lỗi (ngày giờ, loại sự kiện, S/N, Sample ID, loại túi, trạng thái chạy).
  3. Tắt nguồn thiết bị FilmArray 2.0 (chờ tối thiểu 10 giây) rồi bật lại (Power Cycle) theo hướng dẫn ITI0025-11 Chương 8.
  4. Tắt bật lại nguồn máy; nếu 7003 (CA31) tái diễn -> xuất Data Bundle và gửi Repair Center hiệu chuẩn/thay cụm quang học.
  5. Nếu lỗi vẫn tiếp diễn: vào tab Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" (ITI0025-11 EN tr. 82–83) hoặc gửi 1 chạm qua VILINK ("Send Data Bundle To Support") và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray 2.0, iti0025-11, diagnostic, 7003, ca31, 7003, excitation, led, optics, ca31

### [Code 7003] Kiểm tra nguồn sáng kích thích huỳnh quang thất bại
- **Tên gốc EN:** Failed Excitation Check
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Optics / LED Excitation | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 78
- **Mô tả lỗi:** Lỗi chẩn đoán 7003 (Failed Excitation Check) — Tự kiểm tra cường độ nguồn đèn LED kích thích huỳnh quang (đọc đường cong nóng chảy LC Green Plus) không đạt.
- **Nguyên nhân:** 1. Nguồn sáng LED kích thích huỳnh quang suy giảm/hỏng hoặc mạch điều khiển quang học gặp sự cố. 2. Bẩn/vật cản ở cửa sổ quang học hoặc lỗi khởi tạo tạm thời của Module.
- **Cách xử lý từng bước:**
  1. Ghi nhận mã lỗi 7003, Serial System Base, Serial Module và Lot túi.
  2. Tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset cho đến khi đèn LED tắt.
  3. Chờ tối đa 2 phút (đèn Trắng sáng liên tục) để Module khởi tạo và tự kiểm tra lại.
  4. Nếu lỗi 7003 tái diễn -> ngừng chạy mẫu trên Module đó, xuất Data Bundle gửi kỹ sư bioMérieux kiểm tra khối quang học.
- **Từ khóa:** filmarray, biofire, torch, 7003, diagnostic, excitation, optics, led, fluorescence

### [Code B230 / B231] Túi mất chân không trong bao (B231) / Không tự hút Hydration hoặc Mẫu (B230)
- **Tên gốc EN:** Loss of Vacuum in Bag (B231) & Failure to Hydrate (B230) — ITI0025-11 p.83
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Pouch Vacuum & Hydration (B46) | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (EN tr. 83) & 055852 (B46)
- **Mô tả lỗi:** Bao bì nhôm (Mylar bag) không ôm sát chặt hộp túi hoặc không nghe tiếng "xì/woosh" khi xé (B231); hoặc khi cắm lọ vào Pouch Loading Station, túi không tự hút Hydration Solution / Sample Mix (B230).
- **Nguyên nhân:** 1. Mất chân không trong bao bì túi (Loss of vacuum in pouch packaging/pouch). 2. Đóng gói/vận chuyển làm nứt hoặc thủng túi; hoặc thể tích Hydration/Sample Buffer bị bay hơi/rò rỉ (C894 / B366).
- **Cách xử lý từng bước:**
  1. Nếu chỉ thấy bao bì ngoài không ôm sát (B231): theo ITI0025-11 (EN tr. 83), có thể thử nạp dung dịch Hydration — nếu túi tự hút Hydration bình thường thì tiếp tục chạy; nếu KHÔNG hút thì thải bỏ ngay và dùng túi mới.
  2. Nếu túi KHÔNG tự hút Hydration Solution hoặc Sample Mix khi cắm vào Pouch Loading Station (B230): THẢI BỎ túi ngay (không cố dùng) và làm lại bằng túi mới.
  3. Nếu lọ Hydration Vial (C894) hoặc ống Sample Buffer (B366) bị thiếu thể tích/rò rỉ/bay hơi -> loại bỏ và lấy bộ mới.
  4. Ghi lại mã Lot túi & Pouch Serial Number để báo khiếu nại / yêu cầu bù túi (Pouch Credit) theo Profile B46 (mã B230 / B231).
- **Từ khóa:** b230, b231, c894, b366, vacuum, hydrate, pouch

### [Code B362 / B363 / F826] Thất bại Chứng nội (Control Failure B363 / Shifted Tm B362 / Nghi lỗi máy F826)
- **Tên gốc EN:** Failed Controls: RNA Process Control & PCR2 Control (ITI0025-11 & FAQ 16253)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Internal Controls (FAQ 16253) | **Mức độ:** warning | **Tài liệu:** BIOFIRE® Control Failure FAQ 16253 (Tr. 1–5), ITI0025-11 (EN tr. 83) & 055852
- **Mô tả lỗi:** Lượt chạy hoàn tất nhưng báo cáo Invalid do 1 hoặc cả 2 chứng nội (RNA Process Control và/hoặc PCR2 Control) thất bại (Failed); hoặc dịch chuyển đỉnh nhiệt nóng chảy (Shifted Tm — B362).
- **Nguyên nhân:** 1. Chưa nạp hoặc túi không hút đủ Hydration Solution / Sample Mix (ITI0025-11 EN tr. 83). 2. Bệnh phẩm chứa chất ức chế PCR, mất chân không đơn lẻ, thiếu viên hóa chất trong giếng túi (Missing Chemistry Pellet — B364). 3. Nếu xảy ra lặp lại trên nhiều túi/nhiều mẫu liên tiếp trên cùng 1 máy -> nghi lỗi nhiệt/quang học thiết bị (F826).
- **Cách xử lý từng bước:**
  1. Không trả kết quả bệnh nhân từ lượt chạy Invalid. Kiểm tra lại quy trình pha mẫu & nạp Hydration đúng thứ tự (Xanh trước, Đỏ sau) và chạy lại bệnh phẩm bằng một túi Pouch mới.
  2. Phân biệt lỗi đơn lẻ hay hệ thống theo FAQ 16253: kiểm tra đã xảy ra bao nhiêu ca thất bại, trong bao lâu, trên cùng 1 Lot túi hay nhiều Lot, trên cùng 1 máy hay nhiều máy.
  3. LƯU Ý FAQ 16253 (tr. 5): Khách hàng KHÔNG tự diễn giải đường cong nóng chảy (Melt Curve) — chỉ đại lý/kỹ sư bioMérieux dùng kết hợp phân tích nội bộ.
  4. Nếu chứng nội tiếp tục thất bại trên túi mới -> xuất Data Bundle (`.faz` / Create Data Bundle) và gửi L2 đánh giá (CRM B362 / B363 nếu do túi, hoặc F826 nếu nghi do máy).
- **Từ khóa:** b362, b363, b364, f826, control failure, shifted tm, invalid, faq 16253

### [Code BARCODE (C293)] Đầu đọc mã vạch không quét được & Hiệu chuẩn 9 mã vạch (C293 — Phụ lục B)
- **Tên gốc EN:** Barcode Reader Will Not Scan & Appendix B Calibration [055852: C293]
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Barcode Reader (Appendix B) | **Mức độ:** info | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 — EN tr. 78 & Appendix B tr. 87
- **Mô tả lỗi:** Đầu đọc mã vạch cầm tay USB đi kèm hệ thống BIOFIRE 2.0 không quét được mã vạch túi Pouch hoặc không điền vào phần mềm.
- **Nguyên nhân:** 1. Chưa đặt con trỏ chuột vào ô Lot Number / trường quét mã vạch. 2. Kính đầu đọc bị bẩn, cáp USB lỏng hoặc đầu đọc bị mất cấu hình giải mã.
- **Cách xử lý từng bước:**
  1. Đặt con trỏ chuột trực tiếp vào ô Lot Number trong hộp Pouch rồi thử quét lại; vệ sinh sạch mặt kính đầu đọc bằng khăn lau ống kính (lens cloth & lens cleaner).
  2. Kiểm tra đầu đọc mã vạch đã cắm chắc vào cổng USB của máy tính và phát âm thanh khởi động (start-up sound).
  3. Thực hiện Hiệu chuẩn đầu đọc (Appendix B — ITI0025-11 EN tr. 87): quét lần lượt theo ĐÚNG THỨ TỰ 9 mã vạch cấu hình từ (a) đến (i) — nếu bỏ sót 1 mã phải quét lại từ mã (a) để reset.
  4. Trong lúc chờ thay đầu đọc mới (nếu hỏng phần cứng — CRM C293), có thể nhập tay (Manual Input) Pouch Serial Number và Lot Number để không gián đoạn xét nghiệm.
- **Từ khóa:** barcode, scanner, c293, calibration, appendix b

### [Code C502 / C503 / F890 / F891] Nghi ngờ Dương tính giả (C503 / F890) hoặc Âm tính giả (C502 / F891)
- **Tên gốc EN:** Suspected False Positive / False Negative (Reagent B46 vs Instrument CA8)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** False Positive / False Negative (B46 / CA8) | **Mức độ:** warning | **Tài liệu:** 055852 Rev 06.A (2026-02, B46 & CA8) & ITI0025-11 Chapter 7
- **Mô tả lỗi:** Kết quả xét nghiệm bệnh nhân (C502/C503) hoặc mẫu xác nhận/QC (B233/B361) không tương đồng với lâm sàng / phương pháp đối chiếu, hoặc nghi ngờ do lỗi máy (F890/F891).
- **Nguyên nhân:** 1. Nhiễm chéo Amplicon trên bàn nạp mẫu / Pouch Loading Station gây dương tính giả. 2. Mẫu bệnh phẩm kém chất lượng, nồng độ dưới LoD, hoặc lỗi hiệu năng máy/hóa chất.
- **Cách xử lý từng bước:**
  1. Không trả kết quả bất thường khi chưa xác minh; kiểm tra kỹ quy trình tách biệt khu vực lấy mẫu – pha túi – chạy máy và kiểm tra khả năng rò rỉ túi ở các lượt chạy trước.
  2. Chạy lại mẫu gốc (nếu còn đủ) hoặc mẫu lấy lại trên túi Pouch mới; chạy thêm mẫu chứng âm nước vô trùng nếu nghi nhiễm chéo.
  3. Xuất Data Bundle (Browse Runs → Create Data Bundle) và gửi FAS bioMérieux phân tích chuyên sâu.
  4. Phân loại mã CRM theo 055852: lỗi hóa chất/mẫu dùng B46 (C502/C503 cho bệnh nhân, B233/B361 cho QC); nếu xác định do máy 2.0 dùng CA8 (F890/F891).
- **Từ khóa:** c502, c503, b233, b361, f890, f891, false positive, false negative

### [Code DB-8000 / RESTART] Cảnh báo đầy CSDL (giới hạn 8.000 lượt chạy) & Cảnh báo khởi động lại máy tính hàng tuần
- **Tên gốc EN:** Database Nearing Capacity (8,000 runs — G003) & System Restart Warning (ITI0025-11)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Database Archive & Weekly Restart | **Mức độ:** warning | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (EN tr. 77, 80–81 / VI tr. 87–89)
- **Mô tả lỗi:** Phần mềm hiển thị: "The FilmArray database is nearing capacity. Please use the Archive Selected Runs option..." hoặc "The FilmArray computer has not been restarted for <n> days. Please restart the computer soon."
- **Nguyên nhân:** 1. Cơ sở dữ liệu FILMARRAY 2.0 lưu trữ ổn định tối đa 8.000 lượt chạy (ITI0025-11 EN tr. 80) — chưa chạy Archive hàng tháng. 2. Máy tính vận hành liên tục nhiều ngày chưa được tắt/khởi động lại định kỳ hàng tuần (EN tr. 77).
- **Cách xử lý từng bước:**
  1. Khuyến nghị bảo trì phần mềm hàng tuần (ITI0025-11 EN tr. 77): đóng phần mềm bằng Exit → Shutdown và khởi động lại máy tính 1 lần/tuần (khi không có lượt chạy đang thực hiện).
  2. Khuyến nghị lưu trữ hàng tháng (Monthly Archive): vào tab Browse Runs → chọn các lượt chạy cũ → chuột phải chọn "Archive Selected Runs" (chạy ở chế độ nền, không làm gián đoạn việc chạy mẫu mới) và lưu file `.faz` sang vị trí lưu trữ an toàn.
  3. Nếu gặp lỗi khi Archive (CRM G003), lỗi thiếu RAM (C099) hoặc lỗi ánh xạ ổ đĩa mạng (C460) -> kiểm tra dung lượng ổ cứng & quyền truy cập mạng.
- **Từ khóa:** 8000, database, archive, g003, c099, c460, restart, weekly

### [Code E45 (DECON)] Rò rỉ / vỡ túi Pouch & Quy trình khử nhiễm chuẩn 3x Bleach 10% + 2x Nước cất + DNAZap
- **Tên gốc EN:** Pouch Leakage (E45) & Instrument / Loading Station Decontamination (ITI0025-11 Ch. 7)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Pouch Leakage & Decontamination (Ch. 7) | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 — Chapter 7 (EN tr. 73–75 / VI tr. 80–82)
- **Mô tả lỗi:** Túi hóa chất bị rò rỉ dịch hoặc thủng/vỡ (đặc biệt sau khi chạy PCR chứa lượng lớn Amplicon dễ gây dương tính giả hàng loạt các mẫu sau — E45).
- **Nguyên nhân:** Túi bị rách màng nhựa, va chạm hoặc rò rỉ tại khoang ép / Trạm nạp túi (Pouch Loading Station).
- **Cách xử lý từng bước:**
  1. Mặc PPE sạch mới (áo choàng, găng tay), phong tỏa tạm khu vực máy; bỏ ngay túi rò rỉ vào thùng rác thải sinh học (thay găng tay & áo choàng nếu nghi dính bẩn).
  2. Khử nhiễm khoang nạp túi & mặt ngoài máy (ITI0025-11 EN tr. 74–75): thấm khăn giấy với dung dịch Bleach 10% mới pha (1 phần Bleach : 9 phần nước) lau khoang trong, mặt dưới nắp & vỏ ngoài — lặp lại ĐỦ 3 LẦN (mỗi lần thay khăn & găng tay mới). Sau đó lau sạch lại bằng nước cất ĐỦ 2 LẦN.
  3. Khử nhiễm Pouch Loading Station (EN tr. 74): ngâm ngập hoàn toàn trong Bleach 10% suốt 15 phút, sau đó xả ngâm ngập lại 2 lần bằng nước cất (vệ sinh thường quy giữa mỗi lượt chạy: 1 lần Bleach 10% + 2 lần nước).
  4. Khử nhiễm mặt bàn: xịt Bleach 10% chờ tối thiểu 3 phút (lặp 3 lần) → lau nước cất → xịt DNAZap™ (hoặc tương đương) → tráng nước cất lau khô. CHẠY KIỂM TRA CHỨC NĂNG: chạy 1 túi Pouch với mẫu là nước cất/vô trùng (Negative Sample) — phải ra toàn bộ Âm tính mới được dùng lại máy!
- **Từ khóa:** e45, leak, bleach, dnazap, decontamination, negative control, amplicon

### [Code HW-CONN / LID / JAM] Phần mềm không kết nối máy (C019), Kẹt túi / Nắp khóa cứng (CA05 / CA03 / F827)
- **Tên gốc EN:** Software Will Not Connect (C019), Pouch Obstruction (CA05), Lid Locked / Stuck
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Connection / Lid / Pouch Bay | **Mức độ:** warning | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 — Bản VI tr. 84–85 / EN tr. 78
- **Mô tả lỗi:** Phần mềm không kết nối thiết bị (C019), không nhận diện túi khi nạp/lấy (C572), không nhận trạng thái đóng/mở nắp, khó nạp/lấy túi (CA05), túi không giữ cố định (CA03), lỗi Plunger (F827) hoặc nắp vẫn khóa sau khi chạy xong.
- **Nguyên nhân:** 1. Cáp kết nối USB/nguồn lỏng hoặc phần mềm/Windows cần khởi động lại. 2. Nắp thiết bị chưa đẩy hết ra phía sau khi nạp/lấy túi, hoặc cơ cấu giữ túi (ball plunger — CA03) / chốt nắp bị kẹt.
- **Cách xử lý từng bước:**
  1. Không kết nối thiết bị (C019): xác nhận máy đã bật → tắt máy và rút toàn bộ cáp → cắm lại chặt tất cả cáp và bật máy → tắt và khởi động lại máy tính.
  2. Khó nạp hoặc khó lấy túi sau khi chạy: đẩy nắp thiết bị lùi HẾT ra phía sau; nếu vẫn khó lấy túi sau chạy -> tắt nguồn máy rồi nhẹ nhàng rút túi ra.
  3. Nắp vẫn mở khóa khi đang chạy: ấn chắc nắp xuống. Nắp vẫn khóa cứng sau khi chạy xong: ấn chắc nắp xuống rồi thử mở lại; nếu vẫn khóa -> tắt nguồn máy rồi thử mở nắp lại.
  4. Nếu túi không nằm cố định sau khi lắp (lỗi Pouch Holder CA03 / Plunger F827) hoặc lỗi tái diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** c019, ca05, ca03, f827, pouch stuck, lid locked, connect

### [Code HW-CRASH] Phần mềm trên cụm điều khiển System Base bị treo/sập
- **Tên gốc EN:** Software on the System Base crashes
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** System Base / Software | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 77 / Bản EN trang 75
- **Mô tả lỗi:** Màn hình cảm ứng System Base bị đơ, đứng hình hoặc phần mềm BioFire Torch tự thoát/sập đột ngột.
- **Nguyên nhân:** 1. System Base chạy liên tục quá lâu không khởi động lại hàng tuần. 2. Cơ sở dữ liệu quá đầy (>5.000 lượt chưa Archive) hoặc lỗi phần mềm hệ điều hành.
- **Cách xử lý từng bước:**
  1. Lưu ý quan trọng: Các Module đang chạy mẫu sẽ TIẾP TỤC hoàn thành chu trình độc lập và tự tải dữ liệu về khi System Base khởi động lại xong.
  2. Nhấn nút Reset nằm ở mặt sau của cụm System Base (System Base Reset button) để khởi động lại hệ thống.
  3. Chờ màn hình tắt rồi bật nguồn lại (nếu thực hiện Shutdown hoàn toàn: nhấn nút Reset mặt sau -> chờ màn hình tối hẳn -> gạt công tắc nguồn Off rồi On).
  4. Sau khi lên lại, kiểm tra thực hiện Archive Runs định kỳ và khởi động lại Base mỗi tuần 1 lần. Nếu hay bị treo -> liên hệ bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, hw-crash, crash, freeze, system base, reset button

### [Code HW-EJECT-IMM] Túi hóa chất bị đẩy ngược ra ngay lập tức sau khi nạp
- **Tên gốc EN:** Pouch is ejected immediately after insertion
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch Loading / Mechanics | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 75
- **Mô tả lỗi:** Vừa đẩy túi vào khe nạp thì Module lập tức tự động nhả túi ra, không giữ túi để chạy.
- **Nguyên nhân:** 1. Chưa thực hiện bước quét mã vạch khởi tạo lượt chạy trên phần mềm (hoặc nạp nhầm sang Module khác không đang nhấp nháy Xanh dương). 2. Lỗi trạng thái cơ cấu nạp hoặc lỏng cáp kết nối Module.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem bạn đã quét mã vạch túi và nạp vào đúng Module đang nhấp nháy đèn Xanh dương (Blue Blink) hay chưa.
  2. Tháo nắp nam châm mặt trước của Module bị ảnh hưởng và nhấn giữ nút Reset cho đến khi đèn tắt.
  3. Kiểm tra và cắm chặt lại dây cáp kết nối giữa Module và System Base.
  4. Nếu túi vẫn liên tục bị đẩy ra ngay khi nạp -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, hw-eject-imm, ejected immediately, pouch eject, insertion

### [Code HW-HARD-INS] Khó đẩy túi hóa chất vào khe nạp Module
- **Tên gốc EN:** Pouch is difficult to insert into BioFire Torch Module
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch Loading / Mechanics | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 75
- **Mô tả lỗi:** Cảm giác vướng nặng, không đẩy mượt túi hóa chất vào khe nạp của Module.
- **Nguyên nhân:** 1. Cơ cấu kẹp bên trong Module đang ở vị trí đóng/chưa về vị trí mở chờ nạp. 2. Đặt ngược chiều túi hóa chất hoặc nhãn dán bị bong cộm.
- **Cách xử lý từng bước:**
  1. KHÔNG cố dùng sức ép mạnh túi vào khe để tránh làm rách hoặc kẹt túi.
  2. Kiểm tra đúng chiều nạp của túi hóa chất theo hình minh họa trên màn hình và mặt trước Module.
  3. Tháo nắp nam châm mặt trước của Module bị ảnh hưởng và nhấn giữ nút Reset đến khi đèn LED tắt để đưa cơ cấu về vị trí chờ mở.
  4. Chờ đèn Trắng -> Xanh dương rồi thử nạp lại nhẹ nhàng. Nếu vẫn vướng -> liên hệ bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, hw-hard-ins, difficult to insert, pouch loading, mechanics

### [Code HW-JAM] Kẹt túi hóa chất bên trong khe nạp Module (Pouch Jam)
- **Tên gốc EN:** Pouch jam in BioFire Torch Module
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch Loading / Mechanics | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 75
- **Mô tả lỗi:** Túi hóa chất bị kẹt trong khe Module, đèn LED nhấp nháy Vàng hoặc Đỏ, màn hình báo không nhận túi do kẹt (Pouch jam) và hiển thị biểu tượng Attention.
- **Nguyên nhân:** 1. Túi hóa chất bị cong vênh, nhãn barcode bong tróc/vướng hoặc đẩy lệch hướng vào khe nạp. 2. Kẹt cơ cấu kẹp/đẩy túi (ejector) bên trong Module.
- **Cách xử lý từng bước:**
  1. CẢNH BÁO AN TOÀN (CHƯƠNG 5): TUYỆT ĐỐI KHÔNG đưa bất kỳ vật sắc nhọn nào (kéo, panh, tua-vít...) vào khe nạp để cạy túi bị kẹt vì sẽ làm rách túi gây nhiễm chéo PCR nặng và hỏng Module!
  2. Làm chính xác theo các bước khôi phục (recovery) hiển thị trên màn hình phần mềm BioFire Torch.
  3. Nếu phần mềm yêu cầu reset Module: tháo nắp nam châm mặt trước và nhấn giữ nút Reset đến khi đèn tắt để cơ cấu tự nhả túi.
  4. Nếu túi vẫn bị kẹt cứng không lấy ra được -> ngừng tác động lực mạnh và liên hệ ngay kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, hw-jam, pouch jam, ket tui, jammed, sharp object, mechanics

### [Code HW-NO-EJECT] Túi hóa chất không tự nhả ra sau khi chạy xong
- **Tên gốc EN:** Pouch does not eject from Module after run
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch Loading / Ejector | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 75
- **Mô tả lỗi:** Chu trình xét nghiệm đã báo hoàn tất (Finished) nhưng túi hóa chất vẫn bị giữ bên trong Module, không tự đẩy ra ngoài.
- **Nguyên nhân:** 1. Cơ cấu nhả túi (ejector) bị treo lệnh sau khi kết thúc chu trình. 2. Module cần khởi động lại để đưa chốt kẹp về vị trí mở.
- **Cách xử lý từng bước:**
  1. Kiểm tra trên màn hình xác nhận chu trình đã thực sự kết thúc (không còn đang chạy hay đang ở trạng thái Abort — lưu ý Abort mất tới 5 phút).
  2. Tháo nắp nam châm mặt trước của Module bị ảnh hưởng.
  3. Nhấn và giữ nút Reset cho đến khi đèn LED tắt, sau đó chờ Module khởi tạo (đèn Trắng tối đa 2 phút) để tự nhả túi ra.
  4. KHÔNG dùng vật sắc nhọn kéo túi. Nếu túi vẫn không nhả ra -> liên hệ ngay hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, hw-no-eject, does not eject, after run, ejector, reset

### [Code HW-NOCONN] Phần mềm không kết nối được với Module BioFire Torch
- **Tên gốc EN:** Software will not connect to BioFire Torch Module
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Communication / Cables | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 75
- **Mô tả lỗi:** Trên Dashboard phần mềm báo biểu tượng Attention ("Module is initializing or is not connected") hoặc không nhận diện được Module.
- **Nguyên nhân:** 1. Cáp kết nối (USB/dữ liệu/nguồn) giữa Module và System Base bị lỏng hoặc tiếp xúc kém. 2. Cổng kết nối trên System Base hoặc Module bị treo sau thời gian dài chạy liên tục.
- **Cách xử lý từng bước:**
  1. Kiểm tra tất cả các đầu cắm cáp kết nối giữa Module và cụm System Base.
  2. Đợi các Module khác hoàn tất lượt chạy (nếu có), sau đó tắt nguồn toàn hệ thống.
  3. Rút toàn bộ cáp kết nối ra rồi cắm chặt lại đúng vị trí.
  4. Bật nguồn hệ thống lại và chờ phần mềm tự khởi động kết nối với các Module (đèn Trắng -> Xanh dương).
  5. Lưu ý: Nếu mất kết nối giữa chừng KHI ĐANG CHẠY mẫu, Module vẫn tự hoàn thành chu trình và tự động tải dữ liệu lên lại khi kết nối phục hồi. Nếu vẫn không kết nối được -> liên hệ bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, hw-noconn, connection, module, cable, dashboard, attention

### [Code HW-OVERTIME] Chu trình chạy vượt thời gian dự kiến (Overtime)
- **Tên gốc EN:** Dashboard Status: Overtime (Run exceeded expected time)
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Dashboard / Run Execution | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 44 / Bản EN trang 44
- **Mô tả lỗi:** Trên Dashboard, ô Module hiển thị trạng thái "Overtime" thay vì đếm ngược thời gian còn lại (Time Remaining).
- **Nguyên nhân:** 1. Chu trình nhiệt PCR hoặc bước phân tích kéo dài hơn thời gian tiêu chuẩn dự kiến của túi. 2. Module có thể đang xử lý chậm hoặc sắp bị treo (Stalled).
- **Cách xử lý từng bước:**
  1. Bấm vào ô Module trên Dashboard để xem chi tiết trạng thái tiến trình.
  2. Chờ thêm một khoảng thời gian ngắn xem chu trình có tự chuyển sang Finished hay báo lỗi cụ thể không.
  3. Nếu Module treo kéo dài (Stalled) và không thể tự hoàn tất: chọn Abort để dừng chu trình (lưu ý quá trình Abort có thể mất tới 5 phút; túi đã Abort phải hủy bỏ, không chạy lại).
  4. Reset Module sau khi lấy túi ra và kiểm tra System Log để xem có mã lỗi chẩn đoán (1012–7003) kèm theo không.
- **Từ khóa:** filmarray, biofire, torch, hw-overtime, overtime, stalled, dashboard, run time

### [Code HW-RESET] Yêu cầu tháo nắp mặt trước & nhấn nút Reset Module
- **Tên gốc EN:** Remove the magnetic front cover from the Module and press the Reset button
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Module Hardware / Recovery | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 77 / Bản EN trang 76
- **Mô tả lỗi:** Màn hình hiển thị hộp thoại lỗi: "Remove the magnetic front cover from the Module and press the Reset button. A white light on the Module indicates initialization which may take up to 2 minutes."
- **Nguyên nhân:** 1. Module tự chẩn đoán phát hiện trạng thái lỗi cần đặt lại phần cứng về ban đầu.
- **Cách xử lý từng bước:**
  1. Xác định đúng Module đang báo lỗi trên Dashboard.
  2. Dùng tay kéo tháo nhẹ nắp mặt trước gắn nam châm (magnetic front cover) của Module đó.
  3. Nhấn và giữ nút Reset nằm ngay phía sau nắp cho đến khi đèn LED trạng thái tắt hoàn toàn.
  4. Đậy lại nắp nam châm và chờ tối đa 2 phút trong khi đèn Trắng sáng liên tục (khởi tạo) cho tới khi chuyển Xanh dương (Available).
  5. Nếu thông báo vẫn xuất hiện lặp lại -> ghi nhận nội dung System Log và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, hw-reset, magnetic front cover, reset button, white light, 2 minutes

### [Code HW-RUN-ERR] Lỗi phát sinh trong chu trình chạy — Kết quả không hợp lệ (Invalid)
- **Tên gốc EN:** The FilmArray Torch encountered an error during the run. The test results are invalid.
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Run Execution / Self-Diagnostic | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 77 / Bản EN trang 76
- **Mô tả lỗi:** Màn hình báo: "The FilmArray Torch encountered an error during the run. The test results are invalid. Please see the System Log for details." Kèm đèn LED trên Module nhấp nháy Xanh lá nhanh (fast blinking green).
- **Nguyên nhân:** 1. Hệ thống tự chẩn đoán phát hiện lỗi phần cứng (van khí, áp suất, luân nhiệt, quang học) hoặc lỗi túi giữa chu trình.
- **Cách xử lý từng bước:**
  1. Khi đèn Module nhấp nháy Xanh lá nhanh, lấy túi hóa chất ra khỏi Module và hủy bỏ vào thùng rác thải sinh học (KHÔNG chạy lại túi này).
  2. Sau khi rút túi ra, Module sẽ tự chuyển về trạng thái Available.
  3. Vào Settings -> System Log -> bấm dấu cộng (+) tại dòng lỗi để xem mã lỗi chẩn đoán cụ thể (1012–7003) và tra cứu trong mục này.
  4. Chuẩn bị túi hóa chất mới để chạy lại mẫu bệnh phẩm trên Module đang ổn định.
  5. Nếu lỗi tiếp diễn -> xuất Data Bundle (Browse Runs -> View Report -> Actions -> Export Data Bundle) và gửi kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, hw-run-err, error during the run, invalid, system log, fast blinking green

### [Code HW-UNREC] Module không nhận diện khi nạp hoặc rút túi hóa chất
- **Tên gốc EN:** Pouch is not recognized when inserted into or removed from Module
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch Loading / Sensor | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 75
- **Mô tả lỗi:** Đã đẩy túi hóa chất vào khe Module (hoặc đã rút túi ra) nhưng màn hình phần mềm không cập nhật trạng thái nhận/trả túi.
- **Nguyên nhân:** 1. Cảm biến khe nạp túi bị treo trạng thái logic. 2. Túi nạp chưa khớp chốt cơ khí của Module.
- **Cách xử lý từng bước:**
  1. Kiểm tra trên màn hình xem đèn Module có đang nhấp nháy Xanh dương (chờ nạp túi) đúng ô Module vừa chọn trên Dashboard không.
  2. Nếu túi vẫn không được nhận diện: tháo nắp nam châm mặt trước của Module bị ảnh hưởng.
  3. Nhấn giữ nút Reset trên Module cho đến khi đèn LED tắt, sau đó chờ tối đa 2 phút (đèn Trắng) để khởi tạo lại.
  4. Nếu lỗi vẫn tiếp diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, hw-unrec, pouch not recognized, insertion, sensor, reset

### [Code LED (Tắt / Đỏ / Tím)] Đèn trạng thái thiết bị không sáng, nhấp nháy Đỏ hoặc nhấp nháy Tím
- **Tên gốc EN:** Instrument Status Lights Off (C004) / Blinking Red / Blinking Purple (ITI0025-11)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Power & Status LEDs | **Mức độ:** critical | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 — Bản VI tr. 83–84 / EN tr. 77
- **Mô tả lỗi:** • Đèn không sáng (C004): máy không lên nguồn. • Đèn nhấp nháy Đỏ (Blinking Red): lỗi kết nối/phần cứng thiết bị. • Đèn nhấp nháy Tím (Blinking Purple): lỗi nghiêm trọng liên quan lượt chạy/túi.
- **Nguyên nhân:** 1. Mất nguồn AC, lỏng dây nguồn/adapter hoặc hỏng ổ cắm. 2. Lỏng cáp USB/nguồn hoặc lỗi khởi tạo phần cứng (C517) / sự cố trong lượt chạy.
- **Cách xử lý từng bước:**
  1. Nếu đèn KHÔNG SÁNG: kiểm tra công tắc nguồn đã bật, kiểm tra dây nguồn/adapter và thử cắm sang ổ điện khác.
  2. Nếu đèn NHẤP NHÁY ĐỎ: tắt nguồn thiết bị → kiểm tra và cắm lại chặt tất cả cáp nguồn/USB → bật nguồn thiết bị lại.
  3. Nếu đèn NHẤP NHÁY TÍM: lấy túi hóa chất ra và thải bỏ (KHÔNG dùng lại) → tắt nguồn thiết bị và bật lại.
  4. Nếu sự cố vẫn tiếp diễn sau các bước trên -> ghi lại S/N máy, xuất Data Bundle và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** led, blinking red, blinking purple, power, c004, c517

### [Code LED-OFF] Đèn trạng thái trên Module Torch không sáng
- **Tên gốc EN:** BioFire Torch Module status lights are not on
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Power / Module Hardware | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 75
- **Mô tả lỗi:** Đèn LED trạng thái ở mặt trước của Module BioFire Torch tắt tối hoàn toàn, không hiển thị bất kỳ màu nào.
- **Nguyên nhân:** 1. Công tắc nguồn của Module đang tắt. 2. Dây nguồn bị lỏng, tuột khỏi ổ cắm hoặc ổ điện mất nguồn. 3. Lỗi bộ nguồn bên trong Module hoặc System Base.
- **Cách xử lý từng bước:**
  1. Kiểm tra và bật công tắc nguồn của Module BioFire Torch.
  2. Kiểm tra chặt lại dây nguồn cắm vào Module và ổ cắm tường/UPS.
  3. Thử cắm sang một ổ điện khác đang hoạt động tốt.
  4. Nếu đèn vẫn không sáng -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, led-off, led, power, no light, hardware

### [Code LED-PURPLE] Đèn trạng thái Module nhấp nháy Tím (Blinking Purple)
- **Tên gốc EN:** BioFire Torch Module status light is blinking Purple
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Module LED / Hardware | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 75
- **Mô tả lỗi:** Đèn LED mặt trước Module nhấp nháy màu Tím (Purple Blink) — báo lỗi cần người vận hành can thiệp và reset Module.
- **Nguyên nhân:** 1. Xảy ra sự cố cơ khí/phần cứng trên Module trong quá trình vận hành hoặc kết thúc lượt chạy.
- **Cách xử lý từng bước:**
  1. Lấy túi hóa chất ra khỏi Module và hủy bỏ túi vào thùng rác thải sinh học (không sử dụng lại túi này).
  2. Tháo nắp nam châm mặt trước (magnetic front cover) của Module bị ảnh hưởng.
  3. Nhấn và giữ nút Reset trên Module cho đến khi đèn LED tắt (hoặc tắt nguồn rồi bật lại Module).
  4. Chờ tối đa 2 phút đèn Trắng khởi tạo chuyển sang Xanh dương (Available). Nếu đèn Tím vẫn nhấp nháy -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, led-purple, led, purple, blinking purple, reset

### [Code LED-RED] Đèn trạng thái Module sáng Đỏ liên tục (Solid Red)
- **Tên gốc EN:** BioFire Torch Module status light is Red (Solid)
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Module LED / System Base | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 75
- **Mô tả lỗi:** Đèn LED mặt trước Module sáng Đỏ liên tục (Red Solid) — báo lỗi nghiêm trọng yêu cầu can thiệp bảo trì hoặc reset hệ thống.
- **Nguyên nhân:** 1. Module gặp lỗi phần cứng nội bộ hoặc mất đồng bộ nghiêm trọng với System Base. 2. Dây cáp kết nối giữa Module và System Base bị lỏng.
- **Cách xử lý từng bước:**
  1. Nếu chỉ riêng 1 Module bị đỏ: tháo nắp nam châm mặt trước của Module, nhấn giữ nút Reset đến khi đèn tắt, hoặc tắt rồi bật lại nguồn Module đó.
  2. Theo bảng Hardware Troubleshooting: nhấn nút Reset ở mặt sau cụm System Base để khởi động lại hệ thống (lưu ý không thực hiện khi các Module khác đang chạy mẫu quan trọng).
  3. Kiểm tra và cắm chặt lại toàn bộ dây cáp kết nối giữa các Module và System Base.
  4. Chờ đèn Trắng khởi tạo (tối đa 2 phút) chuyển về Xanh dương. Nếu đèn vẫn Đỏ -> ghi lại System Log và liên hệ kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, led-red, led, red, solid red, reset, hardware

### [Code LED-YELLOW] Đèn Module Vàng liên tục hoặc Nhấp nháy Vàng (Cảnh báo)
- **Tên gốc EN:** Module LED Yellow Solid or Yellow Blink (Warning)
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Module LED / Status | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 28 / Bản EN trang 28
- **Mô tả lỗi:** Đèn LED mặt trước Module sáng Vàng liên tục (Yellow Solid: Module chưa kết nối) hoặc Nhấp nháy Vàng (Yellow Blink: yêu cầu thao tác ngay như nạp túi lạ, nạp đúp 2 lần, hoặc kẹt túi).
- **Nguyên nhân:** 1. Yellow Solid: Module chưa kết nối với phần mềm System Base hoặc đang mất cáp. 2. Yellow Blink: Nạp túi chưa quét barcode (unknown insertion), nạp đúp (double insertion), hoặc kẹt túi (pouch jam).
- **Cách xử lý từng bước:**
  1. Nhìn lên màn hình cảm ứng System Base (Dashboard) và bấm vào ô Module có biểu tượng tam giác vàng (Attention) để đọc hướng dẫn cụ thể.
  2. Nếu là Yellow Solid (chưa kết nối): kiểm tra nguồn Module và dây cáp kết nối với System Base.
  3. Nếu là Yellow Blink (unknown/double insertion hoặc pouch jam): làm chính xác theo hướng dẫn hiển thị trên màn hình để đẩy/lấy túi ra (tuyệt đối không dùng vật sắc nhọn chọc vào khe túi).
  4. Sau khi xử lý, kiểm tra đèn chuyển Xanh dương (Blue Solid) mới bắt đầu quy trình quét mã vạch nạp mẫu lại.
- **Từ khóa:** filmarray, biofire, torch, led-yellow, led, yellow, warning, unknown insertion, double insertion

### [Code LIS / HL7 / XML (D251)] Thiết lập & xử lý lỗi kết nối LIS: HL7 (MLLP) & XML (SMB/FTP/SFTP/HTTP) — CRM D251
- **Tên gốc EN:** FA Link LIS Error (D251), 5-Step LIS Checklist (FLM2-PRT-0251-05) & HL7 Guide (BFR0001-2529)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** FilmArray Link & LIS (FLM2-PRT-0251) | **Mức độ:** warning | **Tài liệu:** FLM2-PRT-0251-05 (Tr. 1–3), BFR0001-2529 Rev 5 & 055852 (AA8 — D251/D254)
- **Mô tả lỗi:** Kết quả từ FilmArray 2.0 không tự động đổ sang LIS / MAESTRIA hoặc lỗi cài đặt FilmArray Link (D254).
- **Nguyên nhân:** 1. Chưa hoàn tất cấu hình BIOFIRE FILMARRAY Link Software / Electronic Report Modules hoặc sai mã ánh xạ Result Codes. 2. Tường lửa chặn cổng MLLP (HL7 1 chiều / 2 chiều) hoặc mất quyền ghi thư mục chia sẻ SMB/FTP/SFTP/HTTP(S) (XML).
- **Cách xử lý từng bước:**
  1. Đối chiếu đủ 5 bước chuẩn trong FLM2-PRT-0251-05: (1) Discovery chọn HL7 hay XML → (2) Security / MDS2 & mở cổng Firewall → (3) Cài BIOFIRE Link Software & LIS Driver + map Result Codes → (4) Validation gửi nhận mẫu thử theo chuẩn CLIA/ISO → (5) Go Live.
  2. Với HL7 qua MLLP: kiểm tra IP/Port MLLP, chế độ 1 chiều/2 chiều và cấu trúc MSH/PID/OBR/OBX theo BFR0001-2529 Rev 5.
  3. Với XML (SMB / FTP / SFTP / HTTP / HTTPS): kiểm tra quyền truy cập thư mục mạng chia sẻ và thông tin đăng nhập/chứng chỉ.
  4. Ghi nhận sự cố lên CRM theo Profile AA8 — mã D251 (FA Link LIS) hoặc D254 (lỗi cài đặt Link).
- **Từ khóa:** d251, d254, lis, hl7, mllp, xml, smb, sftp, flm2-prt-0251, bfr0001-2529

### [Code M012 / M022 / M035] Lỗi bộ điều khiển van (M012), Khóa nắp (M022) & Quạt tản nhiệt (M035)
- **Tên gốc EN:** M012 Valve Controller (CA25) / M022 Lid Lock (CA43) / M035 Fan Error (C508)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Valve Controller / Lid Lock / Fan (CA8) | **Mức độ:** critical | **Tài liệu:** 055852 Rev 06.A (2026-02, CA8 — CA25/CA43/C508) & ITI0025-11 (EN tr. 78)
- **Mô tả lỗi:** System Log báo một trong các mã phần cứng chữ M: "M012" (lỗi bộ điều khiển van — CA25), "M022" (lỗi cơ cấu khóa nắp — CA43) hoặc "M035" (lỗi quạt tản nhiệt — C508).
- **Nguyên nhân:** • M012: lỗi mạch/bộ điều khiển van khí nén. • M022: cơ cấu chốt khóa nắp bị kẹt hoặc hỏng cảm biến/solenoid khóa nắp. • M035: quạt tản nhiệt bị kẹt bụi, ngừng quay hoặc hỏng cảm biến tốc độ quạt.
- **Cách xử lý từng bước:**
  1. Với M022 (Lid Lock): ấn chắc nắp xuống rồi thử mở/đóng lại; tắt nguồn máy nếu nắp bị khóa cứng sau khi chạy xong (ITI0025-11 EN tr. 78).
  2. Với M035 (Fan Error): kiểm tra khe thông gió phía sau máy không bị che chắn/bụi bẩn và nghe xem quạt có quay khi bật nguồn không.
  3. Với M012 hoặc khi M022/M035 tái diễn sau khi Power Cycle -> xuất Data Bundle, lập Case CRM đúng mã (CA25 / CA43 / C508) và chuyển máy về Repair Center.
- **Từ khóa:** m012, m022, m035, ca25, ca43, c508, fan, lid lock, valve, 055852

### [Code NET-CRED] Lỗi ánh xạ ổ đĩa mạng — Sai tài khoản/mật khẩu miền (Credentials Invalid)
- **Tên gốc EN:** Map Network Drive Error: Credentials could not be validated
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Network / Shared Drive | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 78 / Bản EN trang 77
- **Mô tả lỗi:** Hộp thoại Map Network Drive Error báo: "Credentials could not be validated. Please verify path and credentials are valid."
- **Nguyên nhân:** 1. Nhập sai tên đăng nhập (domain username), mật khẩu (password) hoặc sai tên miền (domain) của thư mục chia sẻ mạng. 2. Tài khoản mạng đã hết hạn hoặc bị khóa bởi IT bệnh viện.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại chính xác đường dẫn mạng (UNC path), định dạng domain\username và mật khẩu (chú ý chữ hoa/thường).
  2. Nhập lại thông tin xác thực hợp lệ.
  3. Nếu vẫn từ chối đăng nhập -> liên hệ bộ phận IT bệnh viện xác minh quyền truy cập thư mục chia sẻ của tài khoản.
- **Từ khóa:** filmarray, biofire, torch, net-cred, network drive, credentials, map drive, password

### [Code NET-FW] Lỗi ánh xạ ổ đĩa mạng — Tường lửa (Firewall) chặn truy cập thư mục chia sẻ
- **Tên gốc EN:** Map Network Drive Error: Verify that your firewall allows shared folder access
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Network / Firewall | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 79 / Bản EN trang 77
- **Mô tả lỗi:** Hộp thoại Map Network Drive Error báo: "Unable to map to the specified network path. Please verify that your firewall allows shared folder access."
- **Nguyên nhân:** 1. Tường lửa (Firewall) trên máy chủ hoặc hệ thống mạng bệnh viện đang chặn giao thức chia sẻ tệp (SMB).
- **Cách xử lý từng bước:**
  1. Phối hợp với bộ phận IT bệnh viện kiểm tra và mở quyền truy cập thư mục chia sẻ (SMB/File Sharing) qua tường lửa cho địa chỉ IP của BioFire Torch.
  2. Sau khi tường lửa cho phép truy cập, thực hiện nhập lại thông tin ánh xạ ổ đĩa mạng.
- **Từ khóa:** filmarray, biofire, torch, net-fw, firewall, network drive, smb, shared folder

### [Code NET-MAPPED] Ổ đĩa mạng hoặc máy chủ đích đã được ánh xạ bằng tài khoản khác
- **Tên gốc EN:** Network Drive / Target server is already mapped with different credentials
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Network / Shared Drive | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 79 / Bản EN trang 77
- **Mô tả lỗi:** Thông báo: "The Network Drive is already mapped with different credentials. Remove the following mapped network drive(s)..." hoặc hộp thoại xác nhận "The target server is already mapped using different credentials. Do you want to replace the existing credentials?"
- **Nguyên nhân:** 1. Hệ điều hành Windows nhúng của System Base không cho phép đồng thời hai phiên đăng nhập khác nhau vào cùng một máy chủ chia sẻ mạng.
- **Cách xử lý từng bước:**
  1. Chọn một ổ đĩa mạng khác chưa được ánh xạ bằng tài khoản khác, HOẶC gỡ bỏ kết nối ổ đĩa mạng cũ đang liệt kê trong thông báo.
  2. Nếu hộp thoại Confirm hỏi có thay thế thông tin đăng nhập hiện có không: xác nhận cập nhật lại ổ đĩa hiện tại bằng bộ tài khoản thống nhất.
- **Từ khóa:** filmarray, biofire, torch, net-mapped, already mapped, different credentials, target server, network drive

### [Code NET-PATH] Lỗi ánh xạ ổ đĩa mạng — Đường dẫn máy chủ hoặc thư mục không tồn tại
- **Tên gốc EN:** Map Network Drive Error: One or more directories in the path do not exist
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Network / Shared Drive | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 78 / Bản EN trang 77
- **Mô tả lỗi:** Hộp thoại báo: "Unable to map to the specified network path as one or more directories in the path do not exist. Please verify the network path is valid."
- **Nguyên nhân:** 1. Nhập sai tên máy chủ (server name/IP) hoặc sai tên thư mục gốc chia sẻ. 2. Thư mục chia sẻ trên máy chủ đã bị đổi tên hoặc xóa.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại chính xác tên máy chủ/IP và tên thư mục chia sẻ còn tồn tại trên mạng LAN bệnh viện.
  2. Nhập lại đường dẫn hợp lệ (VD: \\ServerName\SharedFolder) cùng tài khoản/mật khẩu.
- **Từ khóa:** filmarray, biofire, torch, net-path, network path, directory does not exist, map drive, server

### [Code POUCH-ABORT] Hủy chu trình đang chạy (Abort) hoặc thoát quy trình nạp túi giữa chừng
- **Tên gốc EN:** Abort Run / Attempt to leave workflow warning
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Workflow / Run Control | **Mức độ:** info | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 41 / Bản EN trang 40
- **Mô tả lỗi:** Người vận hành cần dừng một lượt chạy đang thực hiện (Abort Run) hoặc màn hình cảnh báo: "An attempt to leave the workflow has been made. If a pouch has been inserted the pouch will be ejected..."
- **Nguyên nhân:** 1. Nhập nhầm Sample ID / phát hiện sai mẫu cần dừng khẩn cấp. 2. Chạm nút rời khỏi màn hình Run Setup trước khi bắt đầu chu trình chạy.
- **Cách xử lý từng bước:**
  1. THOÁT TRƯỚC KHI BẮT ĐẦU CHẠY (Run Setup): Bấm Yes để thoát workflow; nếu túi đã đẩy vào Module nhưng CHƯA bắt đầu chạy, Module sẽ nhả túi ra và túi đó VẪN CÓ THỂ dùng lại để bắt đầu quy trình nạp mới.
  2. HỦY CHU TRÌNH ĐANG CHẠY (Abort Run): Chọn Module trên Dashboard -> bấm Abort. Lưu ý quá trình Abort có thể mất tới 5 phút mới hoàn tất.
  3. QUAN TRỌNG: Mọi dữ liệu của lượt chạy bị Abort sẽ không thể phân tích, lượt chạy bị Abort KHÔNG THỂ khởi động lại và túi hóa chất đã bị Abort PHẢI hủy bỏ hoàn toàn (không bao giờ chạy lại).
- **Từ khóa:** filmarray, biofire, torch, pouch-abort, abort, leave workflow, cancel run, 5 minutes

### [Code POUCH-CTRL] Lỗi chứng nội trong túi (Failed Controls — Kết quả Invalid)
- **Tên gốc EN:** Failed Controls (RNA Process Control / PCR2 Control Failed)
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Internal Controls / QC | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 75 / Bản EN trang 74
- **Mô tả lỗi:** Báo cáo kết quả hiển thị Controls: "Failed" (RNA Process Control hoặc PCR2 Control không đạt) khiến toàn bộ kết quả tác nhân bị báo "Invalid".
- **Nguyên nhân:** 1. Dung dịch Hydration Solution chưa được nạp vào hoặc không được hút vào túi. 2. Hỗn hợp mẫu bệnh phẩm (Sample mix) chưa được nạp vào hoặc không được hút vào túi. 3. Chất ức chế PCR quá mạnh trong mẫu (máu đông, đờm quá đặc/nhầy không đúng hướng dẫn IFU Panel). 4. Lỗi túi hóa chất hoặc lỗi Module BioFire Torch.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại thao tác nạp mẫu & đúng loại bệnh phẩm/thể tích theo IFU của từng Panel (RP2.1plus, BCID2, GI, ME, JI, Pneumonia plus — mở nhanh ở nút IFU Hóa chất).
  2. Xác nhận đã nạp đủ cả Hydration Solution (cổng xanh dương) VÀ hỗn hợp Sample Buffer + bệnh phẩm (cổng đỏ), và nạp túi vào máy trong vòng 30 phút sau khi chuẩn bị.
  3. Sử dụng một túi hóa chất MỚI hoàn toàn để chạy lại mẫu bệnh phẩm.
  4. Vào View Control Results trên phần mềm để kiểm tra xu hướng Tm/Control của Module đó.
  5. Nếu chứng nội TIẾP TỤC thất bại ở lần chạy lại (đặc biệt trên cùng 1 Module) -> xuất Data Bundle và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, pouch-ctrl, failed controls, rna process control, pcr2 control, invalid, qc

### [Code POUCH-LEAK] Sự cố rò rỉ túi hóa chất & Quy trình khử nhiễm Bleach 10% + Kiểm tra mẫu âm
- **Tên gốc EN:** Pouch Leakage Decontamination & Negative Control Verification
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Biosafety / Decontamination | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 70 / Bản EN trang 69
- **Mô tả lỗi:** Phát hiện chất lỏng/hóa chất rò rỉ ra ngoài túi trong lúc nạp trên Pouch Loading Station hoặc bên trong/ngoài Module BioFire Torch (nguy cơ nhiễm chéo amplicon PCR dương tính giả cực cao!).
- **Nguyên nhân:** 1. Túi hóa chất bị rách, thủng, biến dạng hoặc vỡ niêm phong khi ép áp suất trong Module.
- **Cách xử lý từng bước:**
  1. Đeo đồ bảo hộ (PPE) sạch gồm áo choàng phòng lab và găng tay mới; lập tức ngăn không cho ai sử dụng Module và khu vực nghi nhiễm cho đến khi khử nhiễm xong.
  2. Hủy bỏ túi bị rò rỉ vào thùng rác thải sinh học; tháo bỏ găng tay & áo choàng có nguy cơ nhiễm và thay bộ PPE sạch hoàn toàn mới.
  3. CHỈ sử dụng dung dịch thuốc tẩy Bleach 10% mới pha (1 phần thuốc tẩy : 9 phần nước), nước cất và/hoặc DNAZap để khử nhiễm Module và trạm nạp Pouch Loading Station (Chương 7 — chỉ tháo nắp mặt trước để vệ sinh bên dưới khi có sự cố nhiễm bẩn/rò rỉ). Lau lại bằng nước cất sạch.
  4. KIỂM TRA CHỨC NĂNG SAU KHỬ NHIỄM (BẮT BUỘC): Chuẩn bị 1 túi mới sử dụng nước vô trùng / nước cấp phân tử (molecular grade water) làm mẫu âm tính để chạy kiểm tra trên Module vừa khử nhiễm.
  5. Nếu lượt chạy mẫu nước thành công và TẤT CẢ kết quả đều Âm tính -> được phép đưa Module vào sử dụng lại bình thường. Nếu xuất hiện dương tính bất thường hoặc chạy lỗi -> ngừng sử dụng và liên hệ ngay bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, pouch-leak, pouch leakage, ro ri, decontamination, bleach 10%, dnazap, negative check, contamination

### [Code POUCH-NOVAC] Túi hóa chất không tự hút dung dịch hoàn nguyên hoặc hỗn hợp mẫu
- **Tên gốc EN:** Pouch does not automatically draw Hydration Solution or sample mix into pouch when loading
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch / Vacuum Loading | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 74 / Bản EN trang 73
- **Mô tả lỗi:** Khi cắm ống tiêm Hydration Solution (cổng xanh dương) hoặc Sample Injection Vial (cổng đỏ) vào trạm nạp Pouch Loading Station, chất lỏng không được hút tự động vào túi.
- **Nguyên nhân:** 1. Túi hóa chất đã bị mất chân không bên trong (Loss of vacuum in pouch). 2. Thao tác ấn ống tiêm chưa nghe tiếng "tách" thủng màng niêm phong (seal).
- **Cách xử lý từng bước:**
  1. Kiểm tra xem ống tiêm/vial đã được ấn thẳng xuống dứt khoát hết hành trình để xuyên thủng màng seal cổng nạp chưa.
  2. Lưu ý: Tuyệt đối không dùng lực ép piston mạnh nếu túi thực sự đã mất chân không.
  3. Nếu túi đã mất chân không và không tự hút dung dịch -> HỦY BỎ ngay túi hóa chất này và sử dụng một túi hoàn toàn mới (kèm bộ Sample Buffer & Hydration mới) để xét nghiệm mẫu.
  4. Ghi lại số Lot túi bị mất chân không để phản hồi bioMérieux nếu xảy ra nhiều túi trong cùng hộp.
- **Từ khóa:** filmarray, biofire, torch, pouch-novac, loss of vacuum, hydration solution, sample mix, loading station

### [Code POUCH-PACK] Bao bì bọc ngoài hộp túi hóa chất không ôm kín (mất chân không vỏ)
- **Tên gốc EN:** Pouch packaging is not sealed tightly around pouch canister
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch / Vacuum Packaging | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 74 / Bản EN trang 73
- **Mô tả lỗi:** Khi lấy hộp túi hóa chất BioFire ra khỏi hộp kit, màng bọc chân không bên ngoài không bó sát vào hộp đựng túi (canister).
- **Nguyên nhân:** 1. Bao bì bảo vệ bên ngoài bị mất chân không trong quá trình vận chuyển hoặc bảo quản.
- **Cách xử lý từng bước:**
  1. Vẫn có thể thử nạp dung dịch hoàn nguyên (Hydration Solution) vào túi theo quy trình chuẩn.
  2. Quan sát xem túi có tự động hút sạch dung dịch hoàn nguyên vào bên trong không.
  3. Nếu bước hoàn nguyên (hydration) diễn ra thành công bình thường -> tiếp tục nạp mẫu và chạy xét nghiệm như bình thường.
  4. Nếu túi KHÔNG tự hút dung dịch hoàn nguyên -> hủy bỏ ngay túi đó và lấy một túi mới để chạy mẫu.
- **Từ khóa:** filmarray, biofire, torch, pouch-pack, pouch packaging, canister, vacuum, hydration

### [Code POUCH-SCAN] Máy quét mã vạch không đọc được barcode trên túi hóa chất
- **Tên gốc EN:** Barcode will not scan
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Barcode Scanner / Input | **Mức độ:** info | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 77 / Bản EN trang 75
- **Mô tả lỗi:** Đưa mã vạch túi hóa chất hoặc nhãn Sample ID vào máy quét nhưng hệ thống không nhận hoặc không kêu bíp.
- **Nguyên nhân:** 1. Nhãn mã vạch bị nhòe, rách, lóa sáng hoặc quét quá gần/quá xa. 2. Cáp máy quét mã vạch (USB) bị lỏng.
- **Cách xử lý từng bước:**
  1. Thử điều chỉnh khoảng cách/góc quét hoặc kiểm tra đầu cắm cáp máy quét mã vạch vào System Base.
  2. Nhập thủ công (Manually input) số Serial túi (Pouch Serial Number) và số Lô (Lot Number) in trên nhãn túi hóa chất trực tiếp trên màn hình cảm ứng.
  3. Nếu máy quét hoàn toàn không hoạt động với mọi mã vạch -> liên hệ kỹ thuật kiểm tra thay thế đầu đọc barcode.
- **Từ khóa:** filmarray, biofire, torch, pouch-scan, barcode, scanner, manual input, serial, lot

### [Code POUCH-USED] Túi hóa chất này đã từng được chạy trước đó (chỉ dùng 1 lần)
- **Tên gốc EN:** The pouch has already been run - a pouch can only be used once
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch / Barcode Tracking | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 75 / Bản EN trang 74
- **Mô tả lỗi:** Khi quét mã vạch túi hóa chất, phần mềm hiện cảnh báo: "The pouch has already been run - a pouch can only be used once."
- **Nguyên nhân:** 1. Nhầm lẫn lấy lại túi hóa chất đã chạy xong hoặc túi đã bị Abort trước đó. 2. Số Serial trên mã vạch túi đã tồn tại trong cơ sở dữ liệu hệ thống.
- **Cách xử lý từng bước:**
  1. Hủy bỏ ngay túi hóa chất đã sử dụng vào thùng rác thải sinh học nguy hại.
  2. Lấy một túi hóa chất hoàn toàn mới chưa bóc tem, quét lại mã vạch và chuẩn bị lại mẫu.
- **Từ khóa:** filmarray, biofire, torch, pouch-used, already been run, single use, barcode

### [Code POUCH-VOL] Thiếu thể tích trong ống Hydration Solution hoặc ống Sample Buffer
- **Tên gốc EN:** Inadequate volume in Hydration Solution or Sample Buffer vials/ampoules
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Reagents / Buffer Vials | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 75 / Bản EN trang 74
- **Mô tả lỗi:** Quan sát trước khi nạp thấy lượng dung dịch trong ống tiêm Hydration Solution hoặc ống Sample Buffer ít hơn bình thường rõ rệt hoặc gần cạn.
- **Nguyên nhân:** 1. Ống dung dịch bị bay hơi hoặc rò rỉ trong quá trình vận chuyển/lưu kho (bảo quản sai nhiệt độ phòng 15–25°C hoặc nứt ống).
- **Cách xử lý từng bước:**
  1. KHÔNG sử dụng ống Hydration Solution hoặc ống Sample Buffer bị thiếu thể tích để tránh gây lỗi Failed Controls.
  2. Hủy bỏ ngay các ống bị thiếu thể tích/rò rỉ.
  3. Lấy bộ ống mới nguyên vẹn (kiểm tra hạn dùng và điều kiện bảo quản 15–25°C) để chuẩn bị mẫu.
- **Từ khóa:** filmarray, biofire, torch, pouch-vol, inadequate volume, hydration, sample buffer, evaporation, leakage

### [Code REPAIR / PC-SWAP] Quy trình gửi Repair Center, Máy Loaner & Quy định BẮT BUỘC giữ lại PC/Ổ cứng hỏng
- **Tên gốc EN:** Offsite Repair Workflow, Loaner Pool & Patient Data Protection (CSN 2023-238-1)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Offsite Repair / PC Replacement (CSN 2023-238-1) | **Mức độ:** critical | **Tài liệu:** CSN 2023-238-1 (Tr. 2–4), 055852 (ERRCA802) & CSN 2024-739-2 (Tr. 6–7)
- **Mô tả lỗi:** Thiết bị FilmArray 2.0 hỏng phần cứng cần đổi máy sửa chữa tập trung, hoặc máy tính Windows 10 gặp lỗi BSOD (F828) / mất nguồn (D253) / hỏng phần cứng (C169).
- **Nguyên nhân:** Hầu hết sự cố phần cứng trên thiết bị FilmArray 2.0 không sửa chữa trực tiếp tại hiện trường (no field service), và máy tính 2.0 chứa dữ liệu bệnh nhân nhạy cảm.
- **Cách xử lý từng bước:**
  1. Gửi sửa thiết bị FilmArray 2.0 (CSN 2023-238-1, tr. 2–4): khu vực East Asia + PAC gửi về Salt Lake City Repair Center (riêng Úc/HK/Hàn/Macau/NZ/Singapore gửi Firenze Ý; Nhật gửi Tokyo). L2 Support: GCS-MOL-BIOFIRE@biomerieux.com.
  2. Cung cấp máy thay thế Loaner cho bệnh viện (khuyến nghị kho dự phòng địa phương = 20% Installed Base; nên chạy thử 1 túi Pouch đạt chuẩn trước khi giao cho khách hàng).
  3. QUY ĐỊNH BẮT BUỘC KHI HỎNG MÁY TÍNH (F828 BSOD / D253 / C169): TUYỆT ĐỐI KHÔNG gửi trả máy tính hoặc ổ cứng cũ ra khỏi bệnh viện để bảo vệ dữ liệu bệnh nhân — để lại PC hỏng tại khách hàng và cấp PC thay thế mới (P/N Win10 PC: 423682; Kit 2.0 mới: 424285; Kit trước 2022: FLM2-ASY-0003).
  4. Lưu ý bảo hành & đặt linh kiện: ASPAC đặt Spare Parts từ BioFire Diagnostics; trong bảo hành hãng chịu chi phí sửa & cước chiều về (cước chiều đi do LCS chịu); hết bảo hành áp dụng đơn giá sửa chữa trọn gói cố định.
- **Từ khóa:** repair, loaner, f828, bsod, d253, c169, 423682, 424285, flm2-asy-0003

### [Code SW-BUNDLE] Hướng dẫn xem System Log & Xuất gói Data Bundle gửi kỹ sư bioMérieux
- **Tên gốc EN:** Error Reporting Tools: View System Log & Export Data Bundle
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Diagnostics / Support Export | **Mức độ:** info | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 80 / Bản EN trang 79
- **Mô tả lỗi:** Cần thu thập tệp nhật ký lỗi (System Log) và gói dữ liệu thô nén (Data Bundle) của một lượt chạy lỗi để gửi chuyên viên kỹ thuật bioMérieux phân tích nguyên nhân sâu.
- **Nguyên nhân:** 1. Các sự cố mã lỗi chẩn đoán (1012–7003), Failed Controls lặp lại hoặc Run Error cần phân tích đường cong nhiệt/áp suất/huỳnh quang trong Data Bundle.
- **Cách xử lý từng bước:**
  1. XEM SYSTEM LOG: Vào Settings -> chọn System Log -> nhấn vào biểu tượng dấu cộng (+) bên cạnh dòng sự kiện để xem mã lỗi chi tiết và thời điểm xảy ra.
  2. GHI THÔNG TIN BẮT BUỘC: Ghi lại đầy đủ (1) Thông báo/Mã lỗi, (2) Serial của System Base, (3) Serial của Module bị lỗi, và (4) Số Lot túi hóa chất.
  3. XUẤT DATA BUNDLE: Cắm USB vào System Base -> chọn Browse Runs trên thanh công cụ -> chọn lượt chạy bị lỗi -> bấm View Report.
  4. Trong trang báo cáo, bấm Actions -> chọn Export Data Bundle -> chọn ổ đĩa USB/thư mục mạng đích -> bấm Save.
  5. Chờ thông báo xác nhận tạo gói nén (zipped error bundle) hoàn tất, sau đó gửi tệp zip này qua email cho kỹ sư/ứng dụng bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, sw-bundle, system log, data bundle, export, browse runs, support

### [Code SW-DB5000] Cơ sở dữ liệu vượt quá 5.000 lượt chạy — cần lưu trữ Archive
- **Tên gốc EN:** FilmArray Torch database has more than 5,000 runs on it
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Database / Archive | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 75 / Bản EN trang 74
- **Mô tả lỗi:** Màn hình hiển thị cảnh báo: "FilmArray Torch database has more than 5,000 runs on it. Please use the Archive feature within Settings to remove runs from the database..."
- **Nguyên nhân:** 1. Không thực hiện thao tác lưu trữ dữ liệu định kỳ hàng tháng (monthly archives) khiến cơ sở dữ liệu vượt ngưỡng 5.000 lượt chạy, làm chậm hoặc dễ treo phần mềm.
- **Cách xử lý từng bước:**
  1. Kết nối USB / ổ cứng ngoài hoặc kiểm tra đường dẫn thư mục mạng lưu trữ theo chính sách lưu hồ sơ của phòng xét nghiệm.
  2. Vào mục Settings trên thanh công cụ -> chọn tính năng Archive Runs.
  3. Chọn khoảng thời gian các lượt chạy cũ cần lưu trữ và thực hiện Archive (tính năng Archive chạy nền nên KHÔNG làm gián đoạn khả năng chạy mẫu trên các Module).
  4. Duy trì thói quen Archive định kỳ mỗi tháng 1 lần. Nếu cần hỗ trợ -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** filmarray, biofire, torch, sw-db5000, database, 5000 runs, archive, settings

### [Code SW-MSG (D250 / CA33)] Các thông báo lỗi phần mềm chuẩn trên màn hình BIOFIRE 2.0 (Serial đã dùng / Chưa cài Module / Error State)
- **Tên gốc EN:** Standard Software Error Messages: Used Pouch Serial, Missing Pouch Module, Instrument Error State
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Software Error Messages (ITI0025-11) | **Mức độ:** warning | **Tài liệu:** BIOFIRE® FILMARRAY® 2.0 Operator's Manual ITI0025-11 (EN tr. 80–81 / VI tr. 86–88) & 055852
- **Mô tả lỗi:** • "Pouch serial number has already been used." • "The module for the scanned pouch is not installed." (D250) • "Too many instruments with Lids Open and Pouches Inserted." • "The FilmArray instrument is in an error state / encountered an error during the run."
- **Nguyên nhân:** Quét nhầm túi đã chạy trước đó, chưa cài đúng Pouch Module cho Panel mới (D250), mở quá nhiều nắp máy cùng lúc, hoặc thiết bị vào trạng thái lỗi cần Power Cycle.
- **Cách xử lý từng bước:**
  1. Pouch serial đã sử dụng: kiểm tra lại đúng túi mới, thải bỏ mọi túi đã chạy trước đó.
  2. Chưa cài Pouch Module (D250): kiểm tra đúng phiên bản phần mềm & cài bổ sung Pouch Module tương ứng (Pouch Management — ITI0025-11 Chương 6).
  3. Quá nhiều máy mở nắp & nạp túi: lấy túi ra hoặc đóng nắp các máy được liệt kê trong ô Next Step của cửa sổ Instrument Configuration.
  4. Instrument Error State / Error during run: nếu đèn Xanh dương nhấp nháy báo lượt chạy đã dừng -> mở nắp lấy & thải bỏ túi (màn hình sẽ tự xóa trắng sẵn sàng cho lượt mới); nếu báo Error State -> tắt nguồn máy chờ 10 giây rồi bật lại và kiểm tra System Log.
- **Từ khóa:** d250, ca33, pouch module, error state, serial used, invalid

### [Code SW-NOPOUCHMOD] Chưa cài đặt hoặc đang tắt Pouch Module cho loại túi hóa chất vừa chạy
- **Tên gốc EN:** Run data was retrieved but cannot be analyzed because the <pouch type> pouch module was not installed
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Pouch Modules / Software | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 78 / Bản EN trang 77
- **Mô tả lỗi:** Màn hình báo: "Run data was retrieved but cannot be analyzed because the <pouch type> pouch module was not installed in the software."
- **Nguyên nhân:** 1. Gói phần mềm định nghĩa Panel (Pouch Module — VD: RP2.1plus, BCID2, GI, ME, JI, Pneumonia plus) chưa được cài trên System Base hoặc đang bị chuyển sang trạng thái Inactive. 2. Quét nhầm mã vạch của loại túi khác.
- **Cách xử lý từng bước:**
  1. Xác nhận lại đúng loại túi hóa chất (Panel) đang sử dụng và kiểm tra xem mã vạch vừa quét có chính xác không.
  2. Vào Settings -> Pouch Modules trên thanh công cụ để kiểm tra danh sách các Pouch Module đã cài.
  3. Nếu Pouch Module đã có trong danh sách nhưng đang tắt (Inactive) -> gạt công tắc trượt (Active slider) sang trạng thái Active.
  4. Nếu chưa được cài đặt -> cắm USB chứa bộ cài Pouch Module chính hãng từ bioMérieux vào cổng USB trên System Base -> chọn Install New Pouch -> bấm Install.
  5. Liên hệ kỹ sư bioMérieux nếu bạn chưa có file cài đặt Pouch Module tương ứng.
- **Từ khóa:** filmarray, biofire, torch, sw-nopouchmod, pouch module, not installed, inactive, usb, panel

### [Code SW-PRINT] Lỗi in tự động hoặc không thể in phiếu kết quả xét nghiệm
- **Tên gốc EN:** Auto Print Error / Printer Error. The report could not be printed
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Printer / Reporting | **Mức độ:** warning | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 75 / Bản EN trang 74
- **Mô tả lỗi:** Xuất hiện thông báo "Auto Print Error. There is an error auto printing reports. See the System Log for details of affected runs." hoặc "Printer Error. The report could not be printed."
- **Nguyên nhân:** 1. Phần mềm BioFire Torch không tìm thấy máy in mặc định (default printer). 2. Máy in mất nguồn, hết giấy, kẹt giấy, tuột cáp USB hoặc mất kết nối mạng LAN.
- **Cách xử lý từng bước:**
  1. Kiểm tra nguồn điện, giấy in và cáp kết nối USB/mạng LAN của máy in.
  2. Vào Settings -> Print Options trên thanh công cụ để chọn lại đúng máy in mặc định (default printer).
  3. Nếu máy in mới chưa được cài đặt: vào chế độ Admin Mode để thêm và thiết lập lại máy in mặc định.
  4. Mở System Log để xem danh sách các lượt chạy bị lỗi in tự động và tiến hành in lại báo cáo từ mục Browse Runs.
- **Từ khóa:** filmarray, biofire, torch, sw-print, printer, auto print, print options, report

### [Code SW-RECOVER] Dữ liệu khôi phục từ Module nhưng không thể xử lý
- **Tên gốc EN:** Data Recovered. Data has been recovered from a FilmArray Torch Module that could not be processed.
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** Data Recovery / System Log | **Mức độ:** critical | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 78 / Bản EN trang 77
- **Mô tả lỗi:** Màn hình thông báo: "Data Recovered. Data has been recovered from a FilmArray Torch Module that could not be processed. Please see the System Log for details."
- **Nguyên nhân:** 1. Module từng mất kết nối với System Base giữa chu trình chạy và khi kết nối lại, tệp dữ liệu thu hồi bị lỗi cấu trúc/không tương thích để phân tích.
- **Cách xử lý từng bước:**
  1. Vào Settings -> System Log -> nhấn dấu cộng (+) để xem chi tiết lỗi kỹ thuật kèm theo.
  2. Làm theo chỉ dẫn hiển thị trong thông báo lỗi trên màn hình.
  3. Xuất Data Bundle (nếu lượt chạy xuất hiện trong Browse Runs) và liên hệ hỗ trợ kỹ thuật bioMérieux để kiểm tra khả năng đọc dữ liệu.
  4. Chuẩn bị túi mới để chạy lại mẫu nếu cần trả kết quả lâm sàng kịp thời.
- **Từ khóa:** filmarray, biofire, torch, sw-recover, data recovered, could not be processed, system log

### [Code SW-RESTART] Cảnh báo cụm System Base chưa khởi động lại quá 15 ngày
- **Tên gốc EN:** The FilmArray Torch Base has not been restarted for <n> days
- **Model:** BIOFIRE® FILMARRAY® Torch
- **Phân hệ:** System Base / Maintenance | **Mức độ:** info | **Tài liệu:** BIOFIRE FilmArray Torch Manual — Bản VN trang 76 / Bản EN trang 74
- **Mô tả lỗi:** Cảnh báo định kỳ: "The FilmArray Torch Base has not been restarted for <n> days. Please restart the base soon." (xuất hiện từ ngày thứ 15 và lặp lại mỗi ngày cho đến khi khởi động lại).
- **Nguyên nhân:** 1. Hệ thống BioFire Torch chạy liên tục quá 15 ngày mà chưa thực hiện bảo trì khởi động lại hàng tuần theo khuyến cáo của hãng.
- **Cách xử lý từng bước:**
  1. Nhấn nút OK để đóng tạm hộp thoại cảnh báo.
  2. Khi các Module hoàn tất lượt chạy (trạng thái rảnh Available), thực hiện khởi động lại System Base (khuyến cáo định kỳ mỗi tuần 1 lần).
  3. Cách khởi động lại chuẩn: nhấn nút Reset ở mặt sau System Base (hoặc chờ màn hình tắt hẳn rồi gạt công tắc nguồn Off -> On).
- **Từ khóa:** filmarray, biofire, torch, sw-restart, restart, 15 days, weekly maintenance, system base

### [Code T032 / T034] Lỗi quá thời gian nhiệt độ (T032 — F823) & Điện trở cảm biến nhiệt quá thấp (T034 — F824)
- **Tên gốc EN:** Temperature Timeout Error (T032 / F823) & Temp Sense Resistance Too Low (T034 / F824)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Thermal Control (CA8) | **Mức độ:** critical | **Tài liệu:** 055852 Rev 06.A (2026-02, Catalog Profile CA8 — ERRCA801) & CSN 2023-238-1
- **Mô tả lỗi:** Chuỗi mã lỗi đầy đủ trong System Log chứa mã chữ-số "T032" (quá thời gian gia nhiệt/làm mát — CRM F823) hoặc "T034" (điện trở cảm biến nhiệt quá thấp — CRM F824).
- **Nguyên nhân:** 1. Quá nhiệt do khe gió bị bụi, đặt sát tường hoặc nhiệt độ phòng vượt ngưỡng 15–30°C. 2. Hỏng cảm biến nhiệt độ (thermistor) hoặc cụm gia nhiệt trên bo Thermocycler.
- **Cách xử lý từng bước:**
  1. Ghi lại chuỗi mã lỗi đầy đủ (T032 hoặc T034), mã CRM tương ứng (F823 hoặc F824) và số Serial thiết bị FilmArray 2.0.
  2. Kiểm tra nhiệt độ phòng (15–30°C) và vệ sinh thông thoáng khe tản nhiệt; tắt nguồn chờ 15 phút rồi bật lại.
  3. Nếu T032 hoặc T034 tái diễn (đặc biệt T034 lỗi phần cứng cảm biến nhiệt) -> xuất Data Bundle, cấp máy Loaner và gửi Repair Center kiểm tra nhiệt độ (CSN 2023-238-1).
- **Từ khóa:** t032, t034, f823, f824, temperature, thermistor, 055852, ca8

### [Code V019 / V030 / V039 / V041] Nhóm mã lỗi áp suất khí nén (V019, V030, V039, V041 — CRM CA01)
- **Tên gốc EN:** Pressure Errors: V019, V030, V039, V041 [055852: CA01]
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Pneumatics / Pressure (CA8) | **Mức độ:** critical | **Tài liệu:** 055852 Rev 06.A (2026-02, CA8 — CA01) & CSN 2023-238-1 (Tr. 3–4)
- **Mô tả lỗi:** Chuỗi mã lỗi đầy đủ chứa một trong các mã áp suất "V019", "V030", "V039" hoặc "V041" (Catalog Profile CA8 — mã CRM CA01).
- **Nguyên nhân:** Rò rỉ hệ thống khí nén/van/màng Bladder bên trong thiết bị FilmArray 2.0, lỗi cảm biến áp suất hoặc túi Pouch thủng gây tụt áp.
- **Cách xử lý từng bước:**
  1. Kiểm tra túi Pouch vừa lấy ra xem có vết rò dịch hay rách màng không (nếu có phải khử nhiễm ngay theo ITI0025-11 Chương 7).
  2. Khởi động lại thiết bị và chạy thử bằng 1 túi Pouch mới. Ghi lại chính xác mã V019 / V030 / V039 / V041.
  3. Nếu lỗi lặp lại -> mở Case CRM theo Profile CA8 mã CA01, đính kèm Data Bundle, cấp máy Loaner và gửi máy về Repair Center thực hiện Manifold Test.
- **Từ khóa:** v019, v030, v039, v041, ca01, pressure, manifold, 055852

### [Code V033 / V042 / V043] Nhóm mã lỗi thanh hàn túi Pouch (V033, V042, V043 — CRM CA06)
- **Tên gốc EN:** Seal Bar Errors: V033, V042, V043 [055852: CA06]
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Seal Bar (CA8) | **Mức độ:** critical | **Tài liệu:** 055852 Rev 06.A (2026-02, CA8 — CA06)
- **Mô tả lỗi:** Chuỗi mã lỗi đầy đủ chứa "V033", "V042" hoặc "V043" liên quan cụm thanh hàn túi (Seal Bar — CRM CA06).
- **Nguyên nhân:** Thanh hàn túi Pouch không đạt nhiệt độ/hành trình hàn, túi đặt lệch trong khoang hoặc hỏng cụm Seal Bar.
- **Cách xử lý từng bước:**
  1. Kiểm tra túi Pouch không bị kẹt/lệch và tắt bật lại nguồn thiết bị FilmArray 2.0.
  2. Nếu lỗi V033 / V042 / V043 lặp lại -> xuất Data Bundle, lập Case CRM mã CA06 (Profile CA8) và gửi máy về Repair Center.
- **Từ khóa:** v033, v042, v043, ca06, seal bar, 055852

### [Code V040] Kẹt động cơ rung phá vỡ tế bào (V040 — Bead Motor Stall / CRM CA04)
- **Tên gốc EN:** V040 Bead Motor Stall [055852: CA04]
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** Bead Beater Motor (CA8) | **Mức độ:** critical | **Tài liệu:** 055852 Rev 06.A (2026-02, CA8 — CA04)
- **Mô tả lỗi:** Chuỗi mã lỗi đầy đủ chứa "V040" hoặc thông báo kẹt động cơ Bead Motor (động cơ lắc bi phá vỡ màng tế bào vi sinh vật ở bước ly giải mẫu).
- **Nguyên nhân:** Động cơ Bead Beater bị kẹt cơ khí, lỏng ốc/cụm truyền động (F825) hoặc hỏng motor/mạch điều khiển motor.
- **Cách xử lý từng bước:**
  1. Lắng nghe xem máy có tiếng kêu cơ khí bất thường hay không; tắt nguồn máy, lấy túi ra và kiểm tra khoang đặt túi có dị vật không.
  2. Khởi động lại nguồn và thử chạy lại. Nếu V040 tái diễn -> không tự tháo máy tại hiện trường, xuất Data Bundle, mở Case CRM mã CA04 (Profile CA8) và gửi Repair Center.
- **Từ khóa:** v040, ca04, bead motor, stall, lysis, 055852

### [Code VILINK V5 / BUNDLE] Cấu hình VILINK® V5 (Poppy Release) & Xuất Data Bundle gửi L2 Support
- **Tên gốc EN:** VILINK® V5 Configuration (CSN 2024-739-2) & Create Data Bundle (ITI0025-11 p.82–83)
- **Model:** BIOFIRE® FILMARRAY® 2.0
- **Phân hệ:** VILINK® V5 & Data Bundle (CSN 2024-739-2) | **Mức độ:** info | **Tài liệu:** CSN 2024-739-2 (Tr. 2–7) & ITI0025-11 (EN tr. 82–83)
- **Mô tả lỗi:** Cần kết nối FilmArray 2.0 lên VILINK® V5 (hỗ trợ từ xa, giám sát dữ liệu XML hằng ngày, cập nhật phần mềm từ xa) hoặc cần xuất Data Bundle gửi phân tích sự cố.
- **Nguyên nhân:** Yêu cầu đúng phiên bản FA 2.0 IVD SW ≥ v2.2.3.0 (FSS 2023 trở lên cho Remote SW Update), khớp Part Number với SAP-CRM và thực hiện bước cài thủ công SIP của Poppy Release.
- **Cách xử lý từng bước:**
  1. Điều kiện VILINK® V5 (CSN 2024-739-2, tr. 2–7): FA 2.0 IVD SW ≥ v2.2.3.0 trên Windows 10 64-bit, License 421070 / Connection ref 2303801, khách hàng ký GMRC & mở Firewall tới VILINK EU server + GAS.
  2. Khai báo khớp chính xác Part Number trên VILINK Agent: Kit 2.0 trước 2022 = `FLM2-ASY-0003` (S/N KIT-MXL...); Kit 2.0 mới 2022 = `424285`; PC nâng cấp Win 10 riêng = `423682` (S/N MXL...).
  3. Poppy Release (Action #7, tr. 3 & 5): tải bộ cài VILINK V5 Agent từ GCS Portal ("VILINK installer") và thực hiện bước cấu hình thủ công FILMARRAY (SIP) sau khi cài Agent.
  4. Xuất Data Bundle (ITI0025-11 EN tr. 82–83): bấm 1 chạm "Send Data Bundle To Support" trên giao diện (nếu có VILINK), HOẶC vào Browse Runs → chuột phải vào lượt chạy → chọn "Create Data Bundle" lưu file zip gửi GCS-MOL-BIOFIRE@biomerieux.com.
- **Từ khóa:** vilink, v5, poppy, 421070, 2303801, data bundle, create data bundle, sip

## HỆ THỐNG: VIDAS® (56 mã lỗi)

### [Code C001] Lỗi Camera nhận diện khay & mã vạch (Camera Issue)
- **Tên gốc EN:** CAMERA ISSUE (Sub-codes: 313, 977, 992, 993)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Camera / Tray Vision | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.268
- **Mô tả lỗi:** Cảnh báo Alert nhóm C001 hiển thị trong menu Supervision (gồm các mã chi tiết: 313 Camera Alignment Missing, 977 Communication error with CAMERA, 992 Pattern calibration expired / Autocalibration timeout, 993 Pattern not recognized / Blob in slot).
- **Nguyên nhân:** 1. Khay đựng thanh thử (Tray) bị bẩn, vướng mảnh vỡ/dị vật (Blob) che khuất mẫu chuẩn nhận diện. 2. Mất cân chỉnh/hiệu chuẩn mẫu Camera hoặc gián đoạn kết nối tạm thời tới Camera.
- **Cách xử lý từng bước:**
  1. Mở cửa phân khoang khi rảnh và vệ sinh sạch toàn bộ bề mặt khay thanh thử (Trays), đảm bảo không có vết bẩn/dị vật trong các rãnh đặt thanh thử.
  2. Vào menu Supervision (Giám sát) -> chọn mô-đun -> thực hiện khởi chạy lại thiết bị (Reinitialize the instrument).
  3. Nếu lỗi 313 / 977 / 992 / 993 vẫn lặp lại sau khi vệ sinh khay và khởi chạy lại -> liên hệ kỹ sư bioMérieux để kiểm tra căn chỉnh Camera.
- **Từ khóa:** vidas, vidas kube, kube, c001, 313, 977, 992, 993, camera, tray, alignment, pattern

### [Code C002] Cảnh báo mô-đun: Quạt tản nhiệt giảm hiệu suất / Cảm biến nhiệt / Serial Masterboard
- **Tên gốc EN:** MODULE ALERT — Fan / Masterboard / Internal Sensor (Sub-codes: 310, 712, 961, 964, 965)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Module / Cooling Fans | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.268
- **Mô tả lỗi:** Cảnh báo Alert nhóm C002 trong Supervision: suy giảm tốc độ/hiệu suất quạt nguồn (961 Power Fan Fail), quạt phân khoang A/B (964, 965 Section A/B Fan Fail), lỗi cảm biến nhiệt nội bộ (712), hoặc thiếu số Serial Masterboard (310).
- **Nguyên nhân:** 1. Quạt làm mát bộ nguồn hoặc quạt phân khoang A/B bị bám bụi, khô bạc đạn hoặc sắp hỏng. 2. Cảm biến nhiệt độ nội bộ mất tín hiệu hoặc lỗi cấu hình bo mạch chủ.
- **Cách xử lý từng bước:**
  1. Kiểm tra các khe hút/thoát gió phía sau và hai bên mô-đun VIDAS® KUBE™ không bị chắn sát tường hay đóng bụi dày.
  2. Vào menu Supervision -> thử khởi chạy lại thiết bị (Reinitialize the instrument).
  3. Nếu cảnh báo quạt (961/964/965) hoặc cảm biến (712) vẫn còn -> tạm dừng phân khoang bị ảnh hưởng và gọi kỹ sư bioMérieux đến thay quạt/kiểm tra phần cứng.
- **Từ khóa:** vidas, vidas kube, kube, c002, 310, 712, 961, 964, 965, fan, masterboard, module alert

### [Code C003] Lỗi cài đặt mô-đun / Không khớp Serial NSH / Kernel / Spectralon
- **Tên gốc EN:** MODULE INSTALLATION ISSUE (Sub-codes: 165, 309, 311, 314, 315)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Masterboard / Firmware / NSH | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.268
- **Mô tả lỗi:** Báo động Alarm nhóm C003 (làm đứng máy): 165 Spectralon calibration/bracket failure, 309 Serial NSH không khớp Firmware, 311 thiếu Serial thiết bị, 314 Kernel không tương thích, 315 lỗi kiểm tra CRC ứng dụng.
- **Nguyên nhân:** 1. Lỗi cấu hình sau khi thay linh kiện/nâng cấp phần mềm hoặc hỏng dữ liệu cấu hình định danh trên Masterboard/NSH. 2. Không tìm thấy khung chuẩn Spectralon trong quá trình cài đặt.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác mã lỗi chi tiết (165 / 309 / 311 / 314 / 315) trong menu Supervision -> Error details.
  2. Không tự ý tháo linh kiện hoặc chạy tiếp trên mô-đun báo C003.
  3. Liên hệ ngay kỹ sư dịch vụ bioMérieux (FSE) để đồng bộ lại số Serial, Kernel/CRC hoặc căn chỉnh khung Spectralon theo Instrument Service Manual.
- **Từ khóa:** vidas, vidas kube, kube, c003, 165, 309, 311, 314, 315, spectralon, kernel, crc, installation

### [Code C004] Lỗi nghiêm trọng mô-đun (Đầu đọc NSH, Nhiệt độ nguồn, Động cơ NSH, EEPROM)
- **Tên gốc EN:** MODULE ISSUE — NSH / Power Temp / EEPROM / Motion (Sub-codes: 159, 350, 650, 656, 657, 666, 667, 707, 723, 724, 800, 812, 813, 933, 937, 972)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Module / NSH / Power Supply | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.268
- **Mô tả lỗi:** Báo động Alarm nhóm C004: lỗi mất kết nối NSH (972), lỗi chuyển động/mất bước/không tìm thấy Home của NSH (800, 812, 813), nhiệt độ bộ nguồn vượt dải/lỗi cảm biến (707, 723, 724), lỗi PreAmp/ADC/LED feedback/EEPROM của NSH (159, 650, 656, 666, 667, 933, 937), lỗi kiểm tra OPT (657) hoặc đầy vùng nhớ log (350).
- **Nguyên nhân:** 1. Kẹt cơ khí hoặc trượt bước trên cụm đầu đọc quang học NSH. 2. Bộ nguồn quá nhiệt do môi trường phòng nóng hoặc quạt nguồn yếu. 3. Lỗi mạch đọc quang học NSH, lỗi EEPROM hoặc hỏng cảm biến nguồn.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi chi tiết (VD: 800, 724, 972...) trong menu Supervision -> Error details.
  2. Kiểm tra nhiệt độ phòng xét nghiệm nằm trong dải 18°C – 30°C và khe thông gió bộ nguồn thông thoáng.
  3. Vào menu Supervision -> chọn mô-đun -> thực hiện khởi chạy lại thiết bị (Reinitialize the instrument).
  4. Nếu báo động C004 vẫn tiếp diễn sau khi khởi chạy lại -> ngưng vận hành mô-đun và gọi ngay kỹ sư bioMérieux.
- **Từ khóa:** vidas, vidas kube, kube, c004, 159, 350, 650, 656, 657, 666, 667, 707, 723, 724, 800, 812, 813, 933, 937, 972, nsh, eeprom, power supply

### [Code C005] Lỗi mạch điều khiển đèn LED trạng thái tổng của mô-đun
- **Tên gốc EN:** MODULE LED ISSUE (Sub-code: 990)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Module LED | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.27 / Instrument SM tr.268
- **Mô tả lỗi:** Cảnh báo Alert nhóm C005 (mã chi tiết 990: Failure on Global Led driver / LED communication failure).
- **Nguyên nhân:** 1. Mất giao tiếp tạm thời hoặc lỗi bo mạch điều khiển đèn LED báo trạng thái phía trước mô-đun.
- **Cách xử lý từng bước:**
  1. Vào menu Supervision -> khởi chạy lại thiết bị (Reinitialize the instrument).
  2. Nếu cảnh báo C005 (990) vẫn tái diễn -> liên hệ kỹ sư bioMérieux để kiểm tra cáp và mạch Global LED.
- **Từ khóa:** vidas, vidas kube, kube, c005, 990, led, global led

### [Code C006] Nhiệt độ bên trong mô-đun vượt giới hạn cao hoặc thấp
- **Tên gốc EN:** MODULE TEMPERATURE ISSUE (Sub-codes: 708, 713)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Thermal / Environment | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.268
- **Mô tả lỗi:** Cảnh báo Alert nhóm C006: nhiệt độ nội bộ mô-đun chạm ngưỡng cao (708 Internal Temperature high limit) hoặc ngưỡng thấp (713 Internal Temperature low limit).
- **Nguyên nhân:** 1. Nhiệt độ phòng xét nghiệm nằm ngoài dải vận hành cho phép (18°C – 30°C) hoặc máy đặt sát nguồn nhiệt/ánh nắng trực tiếp/cửa gió điều hòa. 2. Tắc bụi khe thông gió hoặc quạt làm mát mô-đun hoạt động kém.
- **Cách xử lý từng bước:**
  1. Kiểm tra ngay nhiệt độ phòng xét nghiệm đảm bảo nằm trong khoảng chuẩn 18°C đến 30°C.
  2. Kiểm tra khoảng trống tản nhiệt quanh mô-đun VIDAS® KUBE™ không bị bịt kín.
  3. Vào menu Supervision -> khởi chạy lại thiết bị (Reinitialize the instrument) sau khi môi trường ổn định.
  4. Nếu cảnh báo C006 (708/713) vẫn lặp lại -> dừng phân khoang và gọi kỹ sư bioMérieux kiểm tra quạt và cảm biến nhiệt nội bộ.
- **Từ khóa:** vidas, vidas kube, kube, c006, 708, 713, temperature, nhiet do, 18-30

### [Code C007] Cảnh báo nguy cơ nhiễm bẩn — Bắt buộc khử nhiễm phân khoang
- **Tên gốc EN:** NEEDED DECONTAMINATION (Sub-code: 823)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Section / Biosafety | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.268
- **Mô tả lỗi:** Báo động Alarm nhóm C007 (mã chi tiết 823: Caution: Risk of contamination / Protocol not completed due to Shutdown).
- **Nguyên nhân:** 1. Thiết bị bị mất điện đột ngột hoặc tắt máy bất thường giữa lúc phân khoang đang chạy xét nghiệm (đầu côn SPR vẫn đang chứa mẫu/hóa chất có thể nhỏ giọt gây nhiễm bẩn phân khoang).
- **Cách xử lý từng bước:**
  1. Đeo đầy đủ đồ bảo hộ cá nhân (PPE: găng tay, áo choàng phòng lab).
  2. Mở phân khoang cẩn thận, tháo bỏ toàn bộ đầu đựng pha rắn (SPR) và các dãy thuốc thử (Strips) bị gián đoạn vào thùng rác thải sinh học (các kết quả đang chạy đều bị hủy, phải chạy lại mẫu bằng bộ hóa chất mới).
  3. Thực hiện đầy đủ quy trình khử nhiễm phân khoang (Decontamination procedure) theo hướng dẫn trong User Manual Tiếng Việt trước khi đưa phân khoang hoạt động trở lại.
  4. Kiểm tra lại nguồn điện/UPS để tránh lặp lại sự cố mất điện đột ngột.
- **Từ khóa:** vidas, vidas kube, kube, c007, 823, decontamination, contamination, khu nhiem, shutdown

### [Code C008] Cần vệ sinh ống kính đầu đọc quang học NSH (Lệch chuẩn quang học)
- **Tên gốc EN:** NEEDED SCANNER HEAD CLEANING (Sub-codes: 160, 654)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Optical Scanner (NSH) | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.137 / Instrument SM tr.268
- **Mô tả lỗi:** Cảnh báo Alert nhóm C008 trong Supervision: độ trôi hiệu chuẩn vượt >3% (160 Calibration Drift is excessive) hoặc cảnh báo tự hiệu chuẩn chuẩn rắn nội bộ (654 Internal Solid Standard Auto calibration Alert).
- **Nguyên nhân:** 1. Ống kính đầu đọc quang học (NSH lens) bị bám bụi, hơi ẩm hoặc vết bẩn làm suy giảm tín hiệu huỳnh quang ELFA.
- **Cách xử lý từng bước:**
  1. Vào menu Supervision (Giám sát) / Maintenance (Bảo trì) trên phần mềm VIDAS® KUBE™ và làm theo hướng dẫn vệ sinh ống kính đầu đọc NSH (sử dụng bộ VIDAS® OPTIC CLEAN REF 424393 đúng phụ lục 060349-01).
  2. Sau khi vệ sinh ống kính sạch sẽ, thực hiện khởi chạy lại thiết bị (Reinitialize the instrument) để máy tự kiểm tra lại chuẩn quang học.
  3. Nếu cảnh báo C008 (160 / 654) vẫn xuất hiện -> liên hệ kỹ sư bioMérieux kiểm tra đầu đọc NSH.
- **Từ khóa:** vidas, vidas kube, kube, c008, 160, 654, scanner head, nsh, optic clean, lens, ve sinh ong kinh

### [Code C009] Lỗi hút mẫu: Phát hiện bọt khí hoặc thiếu thể tích mẫu (Air Detection)
- **Tên gốc EN:** PIPETTING ISSUE: AIR (Sub-code: 522)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** SPR Pipettor / Sample Volume | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.137 / Instrument SM tr.268
- **Mô tả lỗi:** Cảnh báo Warning nhóm C009 tại vị trí slot (mã chi tiết 522: Pressure Sensor: Air detected — 1st check / Air: Low Threshold). Kết quả mẫu tại vị trí đó không hợp lệ.
- **Nguyên nhân:** 1. Thể tích mẫu bệnh phẩm hút vào giếng mẫu của thanh thử ít hơn quy định trong IFU. 2. Có bọt khí lớn trong giếng mẫu hoặc đặt nhầm/hở phốt bơm SPR (cần kiểm tra QCV/thay phốt bơm).
- **Cách xử lý từng bước:**
  1. Kiểm tra lại chính xác thể tích mẫu bệnh phẩm yêu cầu trong IFU của xét nghiệm đang chạy (thường 100 µL hoặc 200 µL tùy loại test).
  2. Đảm bảo mẫu không có bọt khí trong giếng mẫu của thanh thử mới.
  3. Lấy thanh thử và SPR mới để chạy lại xét nghiệm.
  4. Nếu lỗi C009 (522) xảy ra lặp lại trên nhiều mẫu ở cùng 1 vị trí bơm -> kiểm tra kết quả QCV gần nhất (nghi rò phốt bơm Pump Seals) và liên hệ bioMérieux nếu vẫn tái diễn.
- **Từ khóa:** vidas, vidas kube, kube, c009, 522, air, bot khi, pipetting, sample volume, qcv, pump seal

### [Code C010] Lỗi hút mẫu: Phát hiện cục máu đông hoặc mẫu quá đặc (Clot Detection)
- **Tên gốc EN:** PIPETTING ISSUE: CLOT (Sub-code: 520)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** SPR Pipettor / Sample Quality | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.268
- **Mô tả lỗi:** Cảnh báo Warning nhóm C010 tại vị trí slot (mã chi tiết 520: Pressure Sensor: Clot Detection / Clot: High Threshold).
- **Nguyên nhân:** 1. Mẫu huyết thanh/huyết tương có cục máu đông, sợi fibrin, cặn lơ lửng hoặc quá nhớt làm tắc đầu hút SPR. 2. Mẫu chưa được ly tâm đạt chuẩn trước khi nạp vào giếng mẫu.
- **Cách xử lý từng bước:**
  1. Kiểm tra trực quan chất lượng mẫu bệnh phẩm (tìm cục đông fibrin, cặn tế bào hoặc độ nhớt bất thường).
  2. Ly tâm lại mẫu bệnh phẩm theo đúng khuyến cáo trong IFU để lấy phần huyết thanh/huyết tương trong sạch.
  3. Dùng thanh thử và đầu đựng pha rắn (SPR) hoàn toàn mới để chạy lại xét nghiệm.
  4. Nếu lỗi C010 (520) lặp lại ngay cả với mẫu trong sạch đạt chuẩn -> gọi kỹ sư bioMérieux kiểm tra cảm biến áp suất PIB/bơm.
- **Từ khóa:** vidas, vidas kube, kube, c010, 520, clot, cuc mau dong, fibrin, pipetting

### [Code C011] Lỗi thực thi lượt chạy — Cửa phân khoang mở hoặc sai lệnh phần cứng
- **Tên gốc EN:** RUN EXECUTION ISSUE — Section Door Open / Command Error (Sub-codes: 899, 900)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Section / Run Execution | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.268
- **Mô tả lỗi:** Lỗi nhóm C011 trong Supervision: 899 Section door open (cửa phân khoang mở trong khi chạy quy trình) hoặc 900 Unknown Command / parameter / Release not corresponding.
- **Nguyên nhân:** 1. Cửa phân khoang chưa đóng chặt hoặc cảm biến cửa bị hở giữa chu trình. 2. Lỗi đồng bộ phiên bản Firmware hoặc lệnh điều khiển từ Masterboard xuống phân khoang.
- **Cách xử lý từng bước:**
  1. Kiểm tra đóng chặt cửa phân khoang; không mở cửa khi đèn phân khoang đang sáng Xanh lá chạy.
  2. Vào menu Supervision -> kiểm tra chi tiết mã 899 hoặc 900 -> thử khởi chạy lại phân khoang.
  3. Nếu vẫn lỗi (đặc biệt mã 900) -> gọi ngay kỹ sư bioMérieux kiểm tra cảm biến cửa và phiên bản Firmware.
- **Từ khóa:** vidas, vidas kube, kube, c011, 899, 900, door open, run execution

### [Code C012] Báo động nghiêm trọng đầu đọc quang học NSH (Tín hiệu huỳnh quang / Không khí / Chuẩn rắn)
- **Tên gốc EN:** SCANNER HEAD ISSUE — NSH Optical Alarm (Sub-codes: 45, 124, 161, 312, 655, 668, 669)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Optical Scanner (NSH) | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.137 / Instrument SM tr.268
- **Mô tả lỗi:** Báo động Alarm nhóm C012 làm dừng đo quang học: 45/124 Out of Air inf/sup error limit, 161 Calibration Drift repetitions failure, 312 NSH Adjustment missing, 655 Internal Solid Std Auto calibration Error, 668 Reference signal out of range, 669 Fluorescence/OPT signal out of range.
- **Nguyên nhân:** 1. Ống kính đầu đọc NSH quá bẩn hoặc bị che khuất bởi mảnh vỡ/giọt dung dịch. 2. Đầu đọc NSH bị lệch hiệu chuẩn quang học hoặc hỏng đèn/photodiode bên trong NSH.
- **Cách xử lý từng bước:**
  1. Thực hiện vệ sinh ống kính đầu đọc quang học NSH cẩn thận bằng bộ VIDAS® OPTIC CLEAN (REF 424393) theo hướng dẫn trên phần mềm.
  2. Kiểm tra xem có giếng đọc quang học nào của thanh thử bị vỡ hoặc dính dịch tràn trong khoang hay không.
  3. Vào menu Supervision -> thực hiện khởi chạy lại thiết bị (Reinitialize the instrument).
  4. Nếu báo động C012 (45, 124, 161, 312, 655, 668, 669) vẫn tiếp diễn -> ngưng sử dụng mô-đun và gọi kỹ sư bioMérieux kiểm tra/căn chỉnh hoặc thay NSH.
- **Từ khóa:** vidas, vidas kube, kube, c012, 45, 124, 161, 312, 655, 668, 669, scanner head, nsh, fluorescence, optic clean

### [Code C013] Lỗi cài đặt thông số EEPROM của phân khoang hoặc bo mạch áp suất PIB
- **Tên gốc EN:** SECTION INSTALLATION ISSUE — EEPROM Parameters (Sub-codes: 929, 930, 940, 943)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Section Board / PIB EEPROM | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Báo động Alarm nhóm C013: lỗi checksum hoặc chưa thiết lập thông số EEPROM của Section board (929, 940) hay bo mạch cảm biến áp suất PIB (930, 943: pump home / sensor 1–6 gain & calibration pressure).
- **Nguyên nhân:** 1. Dữ liệu hiệu chuẩn xuất xưởng trong EEPROM của Section board hoặc PIB board bị lỗi/chưa nạp sau khi thay bo mạch.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi chi tiết (929, 930, 940 hoặc 943) và tên phân khoang (Section A/B) trong menu Supervision.
  2. Không chạy mẫu trên phân khoang báo C013 vì hệ số bơm/áp suất chưa được hiệu chuẩn hợp lệ.
  3. Gọi ngay kỹ sư bioMérieux (FSE) để nạp lại tham số EEPROM / hiệu chuẩn lại bo mạch PIB hoặc Section board.
- **Từ khóa:** vidas, vidas kube, kube, c013, 929, 930, 940, 943, eeprom, pib, section installation

### [Code C014] Lỗi phần cứng nội bộ phân khoang (Bo mạch Section, Điện áp, PIB, Bơm, Cảm biến NTC, Gia nhiệt)
- **Tên gốc EN:** SECTION ISSUE — FPGA / Voltage / PIB / Pump / Heaters / Bus (Sub-codes: 258–283, 658, 706, 709, 814, 818–834, 903, 939, 957–960, 973, 979)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Section Board / PIB / Pump | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Báo động Alarm nhóm C014 dừng phân khoang, gồm: lỗi FPGA (258–262), offset bo áp suất PIB kênh 1–6 (268–273), điện áp nguồn Section 5V/3.3V/1.2V/24V (274–279), lỗi NTC/dòng gia nhiệt SPR & Tray (280–283, 706, 709), lỗi OPT chưa chỉnh (658), lỗi Pump Home/driver/giao tiếp động cơ (814, 818, 819, 826, 827, 830–834), lệch cảm biến cửa (822), đồng bộ/tải protocol (824, 903, 939), lỗi bus QSPI/I2C/ADC/Reset Section (957–960, 973, 979).
- **Nguyên nhân:** 1. Treo trạng thái phần cứng tạm thời trên bo mạch phân khoang (Section board / PIB board). 2. Hỏng mạch nguồn, mạch driver động cơ bước, cảm biến nhiệt NTC, thanh gia nhiệt hoặc mất giao tiếp nội bộ.
- **Cách xử lý từng bước:**
  1. Ghi lại chính xác số mã chi tiết (VD: 274, 282, 814, 973...) và vị trí phân khoang trong Supervision -> Error details.
  2. Kiểm tra xem cửa phân khoang có đóng kín hoàn toàn không (nhất là mã 822) và không có vật cản bên trong.
  3. Vào menu Supervision -> chọn phân khoang bị lỗi -> thử khởi chạy lại phân khoang (Reinitialize the section).
  4. Nếu báo động C014 tiếp tục tái diễn -> bất hoạt phân khoang đó (các phân khoang khác vẫn chạy bình thường) và liên hệ kỹ sư bioMérieux kèm mã lỗi chi tiết.
- **Từ khóa:** vidas, vidas kube, kube, c014, 258, 259, 260, 261, 262, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 658, 706, 709, 814, 818, 819, 822, 824, 826, 827, 830, 831, 832, 833, 834, 903, 939, 957, 958, 959, 960, 973, 979, fpga, pib, voltage, pump, section board

### [Code C015] Lỗi mạch điều khiển đèn LED báo trạng thái phân khoang
- **Tên gốc EN:** SECTION LED ISSUE (Sub-code: 762)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Section LED | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.28 / Instrument SM tr.269
- **Mô tả lỗi:** Cảnh báo Alert nhóm C015 (mã chi tiết 762: Failure on Section Led Driver — LED1/LED2/LED3 error).
- **Nguyên nhân:** 1. Lỗi mạch điều khiển đèn LED báo trạng thái phía trên phân khoang.
- **Cách xử lý từng bước:**
  1. Vào menu Supervision -> chọn phân khoang -> khởi chạy lại phân khoang (Reinitialize the section).
  2. Nếu lỗi C015 (762) vẫn tiếp diễn -> liên hệ kỹ sư bioMérieux kiểm tra thanh đèn LED phân khoang.
- **Từ khóa:** vidas, vidas kube, kube, c015, 762, section led, led driver

### [Code C016] Nhiệt độ khối ủ SPR hoặc khay thanh thử (Tray) vượt ngoài dải chuẩn
- **Tên gốc EN:** SECTION TEMPERATURE ISSUE — SPR / Tray Out of Range (Sub-codes: 702, 703, 704, 705)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Thermal Block / Incubator | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Báo động Alarm nhóm C016 dừng phân khoang: 702/703 SPR Temp out of Range High/Low; 704/705 Tray Temp out of Range High/Low.
- **Nguyên nhân:** 1. Nhiệt độ phòng xét nghiệm vượt ngoài khoảng 18°C – 30°C hoặc cửa phân khoang bị mở lâu. 2. Thiết bị chưa đủ thời gian ổn định nhiệt độ sau khi bật máy, hoặc lỗi khối gia nhiệt/cảm biến nhiệt độ SPR/Tray.
- **Cách xử lý từng bước:**
  1. Kiểm tra nhiệt độ phòng xét nghiệm đảm bảo nằm trong khoảng chuẩn 18°C – 30°C và đóng kín cửa phân khoang.
  2. Chờ vài phút cho nhiệt độ khối ủ ổn định, sau đó vào Supervision -> khởi chạy lại phân khoang (Reinitialize the section).
  3. Nếu lỗi C016 (702–705) vẫn lặp lại -> dừng phân khoang bị lỗi và gọi kỹ sư bioMérieux kiểm tra khối gia nhiệt SPR/Tray.
- **Từ khóa:** vidas, vidas kube, kube, c016, 702, 703, 704, 705, spr temp, tray temp, nhiet do, incubator

### [Code C017] Lỗi chuyển động khối đầu đựng pha rắn SPR (Mất bước / Không tìm thấy vị trí Home)
- **Tên gốc EN:** SPR MOTION ISSUE (Sub-codes: 806, 825)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** SPR Pipettor / Motion | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Báo động Alarm nhóm C017: 806 SPR Home step lost hoặc 825 SPR Home not found.
- **Nguyên nhân:** 1. Đầu đựng pha rắn (SPR) bị đặt lệch, cong vênh hoặc vướng vật cản trong khối kẹp SPR. 2. Kẹt trục cơ khí hoặc lỗi cảm biến vị trí gốc (Home sensor) của cụm SPR.
- **Cách xử lý từng bước:**
  1. Mở cửa phân khoang và kiểm tra kỹ bên trong xem có đầu côn SPR nào bị rơi, đặt lệch, gãy hoặc dị vật cản trở hành trình cụm SPR không.
  2. Tháo bỏ các SPR/thanh thử đang kẹt hoặc lỗi, đóng kín cửa phân khoang.
  3. Vào menu Supervision -> khởi chạy lại phân khoang (Reinitialize the section).
  4. Nếu lỗi C017 (806 / 825) vẫn lặp lại -> ngưng phân khoang và gọi kỹ sư bioMérieux.
- **Từ khóa:** vidas, vidas kube, kube, c017, 806, 825, spr motion, spr home, step lost

### [Code C018] Lỗi chuyển động tháp trục đứng Tower (Không tìm thấy Home / Mất bước)
- **Tên gốc EN:** TOWER MOTION ISSUE (Sub-codes: 807, 829)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Tower / Z-Axis Motion | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Báo động Alarm nhóm C018: 807 Tower Home not found hoặc 829 Tower Home step lost.
- **Nguyên nhân:** 1. Thanh thử (Strip) đặt kênh không phẳng hoặc đầu SPR bị mắc vướng cản trở hành trình lên/xuống của cụm Tower. 2. Kẹt trục vít me/dây đai hoặc hỏng cảm biến Home của Tower.
- **Cách xử lý từng bước:**
  1. Mở cửa phân khoang và kiểm tra toàn bộ khay thanh thử + cụm SPR tìm vật cản (thanh thử đặt kênh, màng nhôm chưa bóc/bị vướng, SPR lệch).
  2. Gỡ bỏ thanh thử/SPR lỗi và vệ sinh khu vực khay nếu có vết dính.
  3. Đóng cửa, vào Supervision -> khởi chạy lại phân khoang (Reinitialize the section).
  4. Nếu lỗi C018 (807 / 829) vẫn tái diễn -> dừng phân khoang và liên hệ kỹ sư bioMérieux.
- **Từ khóa:** vidas, vidas kube, kube, c018, 807, 829, tower motion, tower home, step lost

### [Code C019] Lỗi chuyển động khay thanh thử Tray (Không tìm thấy Home / Mất bước)
- **Tên gốc EN:** TRAY MOTION ISSUE (Sub-codes: 805, 817)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Tray / Strip Carrier | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Báo động Alarm nhóm C019: 805 / 817 Tray Home not found / Tray Motor steps lost.
- **Nguyên nhân:** 1. Thanh thuốc thử (Strip) bị đặt ngược, đặt không lọt rãnh hoặc có dị vật/giấy nhãn kẹt dưới ray trượt khay Tray. 2. Kẹt cơ khí ray trượt khay hoặc hỏng cảm biến Home của Tray.
- **Cách xử lý từng bước:**
  1. Mở cửa phân khoang, tháo hết thanh thử và kiểm tra kỹ dưới rãnh khay tìm dị vật, mảnh giấy nhãn hoặc vết dung dịch khô gây dính.
  2. Đặt lại thanh thử phẳng, đúng chiều và khớp hoàn toàn vào rãnh khay.
  3. Đóng cửa, vào menu Supervision -> khởi chạy lại phân khoang (Reinitialize the section).
  4. Nếu lỗi C019 (805 / 817) tiếp diễn -> gọi kỹ sư bioMérieux kiểm tra cơ cấu trượt khay Tray.
- **Từ khóa:** vidas, vidas kube, kube, c019, 805, 817, tray motion, tray home, strip carrier

### [Code C020] Lệnh điều khiển bị mô-đun từ chối (Sai trạng thái / Đang ở chế độ bảo trì / Sai ID cửa)
- **Tên gốc EN:** REJECTED COMMAND / Maintenance Mode (Sub-codes: 202, 904–910, 948)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Module Command / Firmware | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Lỗi nhóm C020: 202 Scheduler failed, 904–907 sai tham số/lệnh/chưa đăng nhập, 908 trạng thái thiết bị không phù hợp/bị khóa, 909 không cho phép kết nối, 910 lệch bộ đếm đóng cửa, 948 đang ở chế độ bảo trì (Maintenance Mode).
- **Nguyên nhân:** 1. Mô-đun đang ở chế độ Maintenance Mode hoặc đang bận tác vụ khác khi nhận lệnh từ phần mềm. 2. Lỗi đồng bộ phiên kết nối phần mềm – mô-đun.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem mô-đun có đang ở chế độ Maintenance Mode (948) hay cửa phân khoang vừa đóng/mở bất thường (910) hay không.
  2. Thoát khỏi chế độ bảo trì (nếu đang mở) và kiểm tra trạng thái mô-đun trong menu Supervision.
  3. Thực hiện khởi chạy lại mô-đun trong Supervision; nếu vẫn lặp lại mã 202/904–910 -> liên hệ kỹ sư bioMérieux.
- **Từ khóa:** vidas, vidas kube, kube, c020, 202, 904, 905, 906, 907, 908, 909, 910, 948, rejected command, maintenance mode

### [Code C021] Lỗi nút bấm khởi chạy phân khoang bị kẹt nhấn liên tục
- **Tên gốc EN:** Section Start Run Button Issue (Sub-code: 898)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Section Front Button | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Cảnh báo Alert nhóm C021 (mã chi tiết 898: Section Start button always pressed).
- **Nguyên nhân:** 1. Nút bấm Start vật lý ở mặt trước phân khoang bị kẹt cơ học, dính hóa chất/nước lau hoặc bị vật đè lên. 2. Hỏng công tắc nút bấm.
- **Cách xử lý từng bước:**
  1. Kiểm tra bề mặt nút bấm Start phía trước phân khoang xem có bị kẹt, dính bẩn hay bị vật dụng chạm vào không.
  2. Vệ sinh nhẹ nhàng xung quanh nút bấm (không xịt chất lỏng trực tiếp vào khe nút).
  3. Vào menu Supervision -> khởi chạy lại phân khoang (Reinitialize the section). Nếu lỗi C021 (898) vẫn còn -> gọi kỹ sư bioMérieux.
- **Từ khóa:** vidas, vidas kube, kube, c021, 898, start button, always pressed

### [Code C022] Lượt chạy phân tích đã bị người dùng hủy (Run Aborted)
- **Tên gốc EN:** RUN ABORTED (Sub-code: 850)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Section / Run Control | **Mức độ:** info | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Thông báo C022 (mã chi tiết 850: Protocol Aborted by the user) — lượt chạy tại phân khoang đã bị dừng thủ công.
- **Nguyên nhân:** 1. Người vận hành chủ động dừng phân tích đang chạy từ màn hình phần mềm.
- **Cách xử lý từng bước:**
  1. Đợi phân khoang kết thúc quy trình dừng an toàn và mở cửa tháo bỏ toàn bộ SPR + thanh thử đã sử dụng (không bao giờ dùng lại thanh thử/SPR đã chạy dở).
  2. Nếu cần kết quả xét nghiệm, nạp thanh thử và SPR hoàn toàn mới để chạy lại mẫu.
- **Từ khóa:** vidas, vidas kube, kube, c022, 850, run aborted, protocol aborted

### [Code C023] Cập nhật phần mềm vi chương trình (Firmware) mô-đun thất bại
- **Tên gốc EN:** FW Update Failure (Sub-code: 890)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Masterboard / Firmware | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.272
- **Mô tả lỗi:** Cảnh báo Alert nhóm C023 (mã chi tiết 890: FW update failure — lỗi truyền tệp hoặc CRC không khớp).
- **Nguyên nhân:** 1. Mất kết nối mạng nội bộ giữa Gateway và mô-đun trong lúc truyền gói Firmware. 2. Tệp gói cập nhật bị hỏng CRC.
- **Cách xử lý từng bước:**
  1. Kiểm tra kết nối cáp mạng giữa mô-đun và máy tính/Gateway.
  2. Liên hệ kỹ sư bioMérieux để kiểm tra lại tệp gói cài đặt và thực hiện lại quy trình cập nhật (Update Procedure 137067-04).
- **Từ khóa:** vidas, vidas kube, kube, c023, 890, fw update, firmware, crc

### [Code C050] Cảnh báo thu thập bảo trì chủ động (Trôi Home động cơ, Tắt máy không đúng quy trình, Ngưỡng khí/cục đông lần 2)
- **Tên gốc EN:** COLLECT AND ALERT — Pro-active Maintenance Drift / Warning (Sub-codes: 126, 523, 524, 620, 622, 799, 804, 815, 816, 935, 963)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Pro-active Maintenance | **Mức độ:** info | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Nhóm sự kiện C050 (Collect and Alert) thu thập dữ liệu bảo trì dự phòng: trôi vị trí Home của NSH/Tray/Tower/Pump (799, 804, 815, 816), ngưỡng không khí quang học (126), áp suất phát hiện bọt khí/cục đông mức 2–3 (523, 524, 620, 622), tắt máy không qua quy trình Shutdown (963), lỗi ghi file bộ đếm (935).
- **Nguyên nhân:** 1. Hao mòn cơ khí dần theo thời gian (cần bảo trì định kỳ PM) hoặc người vận hành tắt công tắc nguồn trực tiếp không dùng lệnh tắt máy chuẩn. 2. Mẫu bệnh phẩm gần chạm ngưỡng bọt khí/cục máu đông.
- **Cách xử lý từng bước:**
  1. Với mã 963 (No shutdown procedure executed): luôn thực hiện tắt mô-đun đúng quy trình qua phần mềm trước khi gạt công tắc nguồn.
  2. Với các mã trôi Home (799, 804, 815, 816) hoặc khí quang học (126): ghi nhận để báo kỹ sư bioMérieux kiểm tra trong kỳ bảo trì phòng ngừa (PM 062663-08) gần nhất.
  3. Với các mã áp suất khí/cục đông (523, 524, 620, 622): kiểm tra lại thể tích và chất lượng ly tâm mẫu bệnh phẩm.
- **Từ khóa:** vidas, vidas kube, kube, c050, 126, 523, 524, 620, 622, 799, 804, 815, 816, 935, 963, collect and alert, home drift, pm

### [Code C100] Lỗi tín hiệu nền huỳnh quang cao bất thường (Background Issue)
- **Tên gốc EN:** Manage Analysis with Background Issue
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Reagent Strip / ELFA Optics | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Lỗi lượt chạy nhóm C100 (Software SM Section 12.1): giá trị nền huỳnh quang (Background reading) của thanh thử vượt ngưỡng cho phép, kết quả không được tính.
- **Nguyên nhân:** 1. Thanh thuốc thử (Strip) bị hỏng cơ chất (substrate bị thủy phân/nhiễm bẩn), bảo quản sai nhiệt độ (2–8°C) hoặc hết hạn dùng. 2. Bẩn ở cuvette đọc quang học của thanh thử hoặc bẩn ống kính NSH.
- **Cách xử lý từng bước:**
  1. Kiểm tra hạn sử dụng, điều kiện bảo quản (2–8°C) và ngoại quan cuvette quang học của thanh thuốc thử.
  2. Chạy lại mẫu bằng một thanh thuốc thử và SPR mới (nếu lỗi lặp lại trên cùng lô, kiểm tra sang lô khác hoặc kiểm tra bảo quản tủ lạnh).
  3. Nếu lỗi C100 xuất hiện trên nhiều xét nghiệm/lô khác nhau -> vệ sinh ống kính đầu đọc NSH bằng VIDAS® OPTIC CLEAN và kiểm tra QCV.
- **Từ khóa:** vidas, vidas kube, kube, c100, background, substrate, strip, elfa

### [Code C101] Tín hiệu huỳnh quang RFU/RFV vượt ngoài giới hạn Min hoặc Max
- **Tên gốc EN:** Analysis with Signal (RFU/RFV) Issue — Range Min / Max (Sub-codes: 2003, 2004)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Assay Signal / ELFA | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Lỗi lượt chạy nhóm C101: 2003 tín hiệu RFU/RFV thấp hơn giới hạn tối thiểu (Range min) hoặc 2004 vượt quá giới hạn tối đa (Range max).
- **Nguyên nhân:** 1. Nồng độ chất phân tích trong mẫu quá cao vượt dải đo tuyến tính (cần pha loãng theo IFU) hoặc giếng mẫu bị bỏ trống/thiếu mẫu. 2. Lỗi hóa chất, sai loại SPR/Strip hoặc suy giảm tín hiệu quang học.
- **Cách xử lý từng bước:**
  1. Kiểm tra khớp đúng tên xét nghiệm giữa SPR và thanh thử (Strip), kiểm tra đã nhỏ đúng thể tích mẫu vào giếng mẫu.
  2. Nếu là mã 2004 (vượt dải Max): kiểm tra IFU xem xét nghiệm có hỗ trợ pha loãng mẫu (dilution) hay không rồi chạy lại với tỷ lệ pha loãng phù hợp.
  3. Nếu là mã 2003 (dưới dải Min): kiểm tra lại thể tích mẫu, độ kín bơm (QCV) và chạy lại với thanh thử + SPR mới.
- **Từ khóa:** vidas, vidas kube, kube, c101, 2003, 2004, rfu, rfv, signal, range min, range max

### [Code C102] Lỗi hệ số pha loãng quá mức cho phép đối với xét nghiệm định lượng
- **Tên gốc EN:** Overdiluted error for quantitative assay without interpretation
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Assay Dilution / Calculation | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Lỗi nhóm C102: hệ số pha loãng khai báo vượt quá giới hạn quy định của xét nghiệm định lượng không có phiên giải định tính.
- **Nguyên nhân:** 1. Nhập hệ số pha loãng (Dilution factor) cao hơn mức tối đa được IFU của xét nghiệm đó hỗ trợ.
- **Cách xử lý từng bước:**
  1. Đối chiếu hệ số pha loãng tối đa được phép trong tờ hướng dẫn sử dụng (IFU) của xét nghiệm tương ứng.
  2. Chuẩn bị lại mẫu với tỷ lệ pha loãng hợp lệ và khai báo đúng hệ số pha loãng trên phần mềm VIDAS® KUBE™.
- **Từ khóa:** vidas, vidas kube, kube, c102, overdiluted, dilution, pha loang

### [Code C104] Lỗi tính toán kết quả trên động cơ phân tích (Computation Issue)
- **Tên gốc EN:** COMPUTE_ERROR — Computation Issue (Sub-code: 3502)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calculation Engine | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Lỗi nhóm C104 (mã chi tiết 3502: Computation of results is impossible / Failure while calculating the result — calculation engine exception).
- **Nguyên nhân:** 1. Ngoại lệ xảy ra trong bộ máy tính toán kết quả (Calculation Engine) hoặc dữ liệu thô bất thường.
- **Cách xử lý từng bước:**
  1. Ghi lại mã lỗi C104 (3502), tên xét nghiệm, số Lot và thời điểm xảy ra trong Supervision.
  2. Liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux để kiểm tra nhật ký hệ thống (kube-server.log) và xử lý động cơ tính toán.
- **Từ khóa:** vidas, vidas kube, kube, c104, 3502, compute error, computation, calculation engine

### [Code C105] Kết quả mẫu chứng nội kiểm (QC / C1 / C2) nằm ngoài dải cho phép
- **Tên gốc EN:** Control Out of Range
- **Model:** VIDAS® KUBE™
- **Phân hệ:** QC / Calibration | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Cảnh báo nhóm C105: kết quả chạy mẫu chứng (Control C1/C2 hoặc IQC) vượt ngoài giới hạn chấp nhận theo dữ liệu lô chuẩn MLE.
- **Nguyên nhân:** 1. Mẫu chứng bị hoàn nguyên sai thể tích, hết hạn sau mở nắp hoặc bảo quản sai nhiệt độ. 2. Nhầm lẫn vị trí giữa C1/C2/S1 hoặc hóa chất/hiệu chuẩn đã trôi.
- **Cách xử lý từng bước:**
  1. Kiểm tra hạn dùng, ngày mở nắp, điều kiện hoàn nguyên và nhiệt độ ổn định của lọ mẫu chứng (C1/C2) trước khi chạy.
  2. Xác nhận đã nhập đúng thẻ Master Lot Entry (MLE) cho đúng số Lot bộ kit đang sử dụng.
  3. Chạy lại mẫu chứng bằng thanh thử & SPR mới (dùng lọ Control mới nếu nghi ngờ hỏng).
  4. Nếu mẫu chứng vẫn ngoài dải -> tiến hành hiệu chuẩn lại (Recalibration) và kiểm tra QCV/bảo trì quang học.
- **Từ khóa:** vidas, vidas kube, kube, c105, control, out of range, qc, c1, c2, mle

### [Code C106] Lỗi độ đồng nhất giữa các lần lặp mẫu chuẩn (Standard Homogeneity Issue)
- **Tên gốc EN:** Standard Homogeneity Issue
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calibration / Standard | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Lỗi nhóm C106 khi thực hiện hiệu chuẩn: độ chênh lệch RFV giữa các giếng lặp của mẫu chuẩn S1 (duplicate/triplicate) vượt ngưỡng đồng nhất cho phép.
- **Nguyên nhân:** 1. Hút sai thể tích mẫu chuẩn S1 vào một trong các thanh thử lặp hoặc có bọt khí. 2. Mẫu chuẩn S1 chưa được trộn đều (vortex/lắc nhẹ) sau khi hoàn nguyên hoặc chưa đạt nhiệt độ phòng. 3. Sai lệch thể tích hút giữa các đầu bơm SPR (cần chạy QCV kiểm tra độ kín phốt bơm).
- **Cách xử lý từng bước:**
  1. Trộn đều nhẹ nhàng lọ mẫu chuẩn S1 (tránh tạo bọt), đảm bảo đã để cân bằng nhiệt độ phòng theo đúng IFU.
  2. Dùng pipet đã hiệu chuẩn chính xác để nhỏ đúng thể tích S1 vào các thanh thử mới, tránh bọt khí.
  3. Thực hiện chạy hiệu chuẩn lại. Nếu lỗi C106 vẫn tái diễn -> chạy kiểm tra QCV để đánh giá độ đồng đều giữa các kênh bơm và thay phốt bơm nếu QCV không đạt.
- **Từ khóa:** vidas, vidas kube, kube, c106, homogeneity, standard, s1, calibration, hieu chuan

### [Code C107] Hiệu chuẩn với mẫu chuẩn chưa đầy đủ (Incomplete Standard Calibration)
- **Tên gốc EN:** Calibration with Incomplete Standard (Sub-code: 2401)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calibration / Warning Activation | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ UM Tiếng Việt tr.136 / Software SM tr.205
- **Mô tả lỗi:** Cảnh báo nhóm C107 (mã 2401): hiệu chuẩn được thực hiện khi thiếu một phần số lần lặp mẫu chuẩn S1. Ngoài ra, theo Phụ lục B (UM tr.136), nếu trước đó đã bật tùy chọn "Computed with incomplete standard calibration" thì các hiệu chuẩn tạo ra trong lúc bật vẫn giữ nguyên cài đặt đó kể cả sau khi tắt tùy chọn.
- **Nguyên nhân:** 1. Một trong các thanh thử S1 bị lỗi giữa chừng (VD: lỗi hút bọt khí) trong khi phần mềm cho phép tính với hiệu chuẩn chưa hoàn tất.
- **Cách xử lý từng bước:**
  1. Kiểm tra cài đặt trong menu Warning Activation (Kích hoạt cảnh báo) -> mục "Computed with incomplete standard calibration".
  2. Thực hiện hiệu chuẩn lại đầy đủ số lần lặp mẫu chuẩn S1 theo đúng IFU cho các xét nghiệm bị ảnh hưởng để thay thế hiệu chuẩn chưa hoàn tất.
- **Từ khóa:** vidas, vidas kube, kube, c107, 2401, incomplete standard, calibration, hieu chuan

### [Code C108] Hiệu chuẩn thiếu mẫu chứng đi kèm (Missing Control)
- **Tên gốc EN:** Calibration with Missing Control
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calibration / QC | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Cảnh báo nhóm C108: quá trình hiệu chuẩn đã chạy mẫu chuẩn nhưng thiếu mẫu chứng (Control) bắt buộc theo quy định lô/xét nghiệm.
- **Nguyên nhân:** 1. Chưa nạp kèm mẫu chứng C1/C2 khi chạy hiệu chuẩn hoặc thanh thử mẫu chứng bị lỗi.
- **Cách xử lý từng bước:**
  1. Nạp và chạy bổ sung mẫu chứng (C1/C2) tương ứng của cùng số Lot xét nghiệm để hoàn tất xác nhận hiệu chuẩn.
- **Từ khóa:** vidas, vidas kube, kube, c108, missing control, calibration, mau chung

### [Code C109] Hiệu chuẩn có mẫu chứng vượt ngoài dải chấp nhận
- **Tên gốc EN:** Calibration with Control Out of Range
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calibration / QC | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Cảnh báo nhóm C109: giá trị mẫu chuẩn đạt nhưng mẫu chứng C1/C2 chạy kèm hiệu chuẩn rơi ra ngoài dải cho phép.
- **Nguyên nhân:** 1. Lọ mẫu chứng bị giảm chất lượng, sai thể tích hoàn nguyên hoặc nhầm lọ C1/C2. 2. Sai dữ liệu MLE của lô hóa chất.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại mã MLE đã nạp, hạn sử dụng và cách hoàn nguyên lọ mẫu chứng C1/C2.
  2. Chạy lại mẫu chứng (và chạy lại hiệu chuẩn nếu cần) bằng bộ thuốc thử & lọ Control đạt chuẩn.
- **Từ khóa:** vidas, vidas kube, kube, c109, control out of range, calibration, c1, c2

### [Code C110] Hiệu chuẩn không hợp lệ (Calibration Invalid)
- **Tên gốc EN:** Calibration Invalid
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calibration / MLE | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Lỗi nhóm C110: giá trị đo của mẫu chuẩn S1 nằm ngoài ngưỡng cho phép của Master Lot (MLE) khiến đường chuẩn bị đánh dấu Invalid.
- **Nguyên nhân:** 1. Nhầm lọ mẫu chuẩn S1 của xét nghiệm/lô khác, hoặc S1 bị biến chất/hết hạn. 2. Dữ liệu MLE chưa đúng với số Lot trên hộp hóa chất. 3. Bơm hút thiếu thể tích hoặc đầu đọc quang học bị bẩn.
- **Cách xử lý từng bước:**
  1. Kiểm tra khớp chính xác số Lot trên hộp kit, lọ S1, thanh thử, SPR và dữ liệu MLE đã nhập trên phần mềm.
  2. Kiểm tra hạn dùng và điều kiện bảo quản của lọ S1 (lấy lọ S1 mới nếu nghi ngờ hỏng).
  3. Thực hiện hiệu chuẩn lại; nếu vẫn Invalid -> chạy QCV kiểm tra bơm và vệ sinh ống kính quang học NSH.
- **Từ khóa:** vidas, vidas kube, kube, c110, calibration invalid, hieu chuan, s1, mle

### [Code C111] Hiệu chuẩn thất bại (Calibration Failed)
- **Tên gốc EN:** Calibration Failed
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calibration | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Lỗi nhóm C111: chu trình hiệu chuẩn thất bại hoàn toàn, không thể lưu đường chuẩn mới cho lô xét nghiệm.
- **Nguyên nhân:** 1. Các thanh thử chuẩn bị lỗi trong lúc chạy (mất khí, cục đông, lỗi phân khoang hoặc sai bộ hóa chất).
- **Cách xử lý từng bước:**
  1. Kiểm tra chi tiết sự cố đi kèm của từng thanh thử S1 trong màn hình kết quả/Supervision.
  2. Khắc phục nguyên nhân gốc (mẫu chuẩn, thể tích, hoặc lỗi phân khoang) rồi chạy lại quy trình hiệu chuẩn mới.
- **Từ khóa:** vidas, vidas kube, kube, c111, calibration failed, hieu chuan that bai

### [Code C116] Cảnh báo nhiệt độ Khay / Khối SPR / Nội bộ dao động ngoài dải chuẩn trong khi chạy
- **Tên gốc EN:** Section Tray / SPR Block / Internal Temperature Out of Nominal Range during Run
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Thermal / Run Warning | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205–206
- **Mô tả lỗi:** Cảnh báo Warning nhóm C116 (Software SM pp.205–206): nhiệt độ khay thanh thử (Tray), khối SPR hoặc nhiệt độ nội bộ từng vượt dải danh định trong quá trình chạy phân tích (rồi tự ổn định lại trước/sau khi kết thúc).
- **Nguyên nhân:** 1. Nhiệt độ phòng xét nghiệm thay đổi đột ngột (tắt điều hòa, nắng chiếu) hoặc mở cửa phân khoang gần sát lúc chạy. 2. Hệ thống gia nhiệt/tản nhiệt mô-đun có dấu hiệu không ổn định.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại điều kiện nhiệt độ môi trường phòng xét nghiệm (bắt buộc duy trì ổn định 18°C – 30°C).
  2. Đánh giá xem xét kết quả mẫu có cờ cảnh báo nhiệt độ C116 theo quy trình đảm bảo chất lượng phòng xét nghiệm (chạy kiểm tra lại bằng mẫu chứng QC nếu cần).
  3. Nếu cảnh báo C116 lặp lại thường xuyên -> liên hệ kỹ sư bioMérieux kiểm tra quạt và hệ thống điều nhiệt.
- **Từ khóa:** vidas, vidas kube, kube, c116, temperature, nominal range, tray, spr, nhiet do

### [Code C200] Kết quả được tính bằng hiệu chuẩn đã hết hạn (Expired Calibration)
- **Tên gốc EN:** Expired Calibration (Sub-code: 3405)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calibration Validity | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.136 / Instrument SM tr.269
- **Mô tả lỗi:** Cảnh báo Warning nhóm C200 (mã chi tiết 3405: Result computed using an expired valid calibration).
- **Nguyên nhân:** 1. Chu kỳ hiệu chuẩn của lô xét nghiệm (thường 14 hoặc 28 ngày tùy IFU) đã hết hạn nhưng mẫu bệnh nhân vẫn được chạy trước khi hiệu chuẩn lại.
- **Cách xử lý từng bước:**
  1. Thực hiện hiệu chuẩn lại (Recalibration) ngay bằng mẫu chuẩn S1 và mẫu chứng C1/C2 cho lô xét nghiệm đó.
  2. Rà soát/chạy lại các mẫu bệnh nhân có gắn cờ C200 theo quy định quản lý chất lượng của phòng xét nghiệm.
- **Từ khóa:** vidas, vidas kube, kube, c200, 3405, expired calibration, het han hieu chuan

### [Code C201] Kết quả bị hủy do không có hiệu chuẩn hồi cứu trong vòng 48 giờ
- **Tên gốc EN:** No Available Recal — Pending Calibration Invalidated after 48h (Sub-code: 9996)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calibration / A Posteriori | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.136 / Instrument SM tr.269
- **Mô tả lỗi:** Lỗi nhóm C201 (mã chi tiết 9996: Result invalidated due to no calibration performed a posteriori — quá 48 giờ không có hiệu chuẩn hợp lệ).
- **Nguyên nhân:** 1. Mẫu bệnh nhân được chạy ở trạng thái chờ hiệu chuẩn (pending calibration) nhưng trong 48 giờ tiếp theo phòng xét nghiệm không thực hiện hiệu chuẩn hợp lệ cho lô đó.
- **Cách xử lý từng bước:**
  1. Thực hiện hiệu chuẩn đầy đủ (S1 + Control) cho lô xét nghiệm trên mô-đun đang hoạt động.
  2. Tiến hành chạy lại (Perform again) các mẫu xét nghiệm đã bị đánh dấu hủy do mã C201 (9996).
- **Từ khóa:** vidas, vidas kube, kube, c201, 9996, no available recal, 48 hours, a posteriori, recalibration

### [Code C203] Kết quả được tính toán hồi cứu sau khi có hiệu chuẩn hợp lệ
- **Tên gốc EN:** Results Computed A Posteriori (Sub-code: 3501)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Calculation / Calibration | **Mức độ:** info | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.114 / Instrument SM tr.269
- **Mô tả lỗi:** Thông báo nhóm C203 (mã chi tiết 3501: Computation of result using a calibration performed "a posteriori" / Pending calibration validated within 48 hours).
- **Nguyên nhân:** 1. Mẫu bệnh nhân được chạy trước khi có hiệu chuẩn, và trong vòng 48 giờ phòng xét nghiệm đã chạy hiệu chuẩn thành công nên phần mềm tự động tính lại kết quả hồi cứu.
- **Cách xử lý từng bước:**
  1. Đây là thông báo trạng thái (Info/Warning) xác nhận kết quả đã được tính dựa trên hiệu chuẩn thực hiện sau đó trong vòng 48 giờ.
  2. Rà soát và phê duyệt kết quả theo quy trình kiểm duyệt của phòng xét nghiệm.
- **Từ khóa:** vidas, vidas kube, kube, c203, 3501, a posteriori, pending calibration

### [Code C210] Không khả dụng bộ máy tính toán (7105) hoặc xuất báo cáo kết quả KSET/BRICE (7106)
- **Tên gốc EN:** BRICE / KSET Calculation or Reporting Engine Unavailable (Sub-codes: 7105, 7106)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** BRICE / KSET Engine | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Báo động Alarm nhóm C210: 7105 (BRICE_UNAVAILABLE_ERROR — Computation KSET needed by software is unavailable) hoặc 7106 (BRICE_REPORTING_UNAVAILABLE_ERROR — Reporting KSET unavailable).
- **Nguyên nhân:** 1. Dịch vụ tính toán/xuất báo cáo BRICE (KSET) trên máy tính/Gateway bị treo hoặc chưa khởi động. 2. Lỗi cập nhật gói dữ liệu xét nghiệm (PTC / KSET).
- **Cách xử lý từng bước:**
  1. Khi các phân khoang đang chạy đã an toàn, thử khởi động lại máy tính/Gateway VIDAS® KUBE™.
  2. Kiểm tra lại trạng thái cảnh báo trong menu Supervision sau khi khởi động lại.
  3. Nếu lỗi C210 (7105 / 7106) vẫn còn -> liên hệ kỹ sư bioMérieux để kiểm tra dịch vụ BRICE/KSET và tệp nhật ký log.
- **Từ khóa:** vidas, vidas kube, kube, c210, 7105, 7106, brice, kset, calculation engine, reporting

### [Code C211] Mất hoặc bỏ qua bản tin JMS không hợp lệ từ thiết bị
- **Tên gốc EN:** LOST_JMS_MESSAGE (Sub-code: 9700)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Messaging / Software | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 205
- **Mô tả lỗi:** Báo động nhóm C211 (mã chi tiết 9700: LOST_JMS_MESSAGE — Invalid message from instrument ignored).
- **Nguyên nhân:** 1. Nhiễu/gián đoạn hàng đợi bản tin nội bộ (JMS) giữa mô-đun VIDAS® KUBE™ và máy chủ phần mềm.
- **Cách xử lý từng bước:**
  1. Kiểm tra tình trạng các phân khoang đang chạy trong menu Supervision xem dữ liệu kết quả có đầy đủ không.
  2. Kiểm tra dây cáp mạng LAN giữa mô-đun và máy tính/Gateway.
  3. Nếu cảnh báo C211 (9700) xuất hiện lặp lại -> khởi động lại máy tính khi rảnh và gửi log cho kỹ sư bioMérieux.
- **Từ khóa:** vidas, vidas kube, kube, c211, 9700, jms, lost jms message

### [Code C212] Cảnh báo chưa có bản sao lưu dữ liệu trong 48 giờ gần nhất
- **Tên gốc EN:** No Recent Backup (> 48 hours) (Sub-code: 6206)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Data Backup | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.1 trang 206
- **Mô tả lỗi:** Cảnh báo Warning nhóm C212 (mã chi tiết 6206: There is no data backup or data backup older than 48 hours in the E:\BMX-BACKUP folder).
- **Nguyên nhân:** 1. Chưa cắm USB/ổ lưu trữ sao lưu vào máy tính/Gateway (ổ E:\BMX-BACKUP). 2. Ổ đĩa sao lưu bị đầy, bị rút ra hoặc tác vụ sao lưu tự động bị gián đoạn quá 48 giờ.
- **Cách xử lý từng bước:**
  1. Kiểm tra USB / ổ cứng sao lưu chuyên dụng đã được cắm chặt vào máy tính/Gateway và nhận đúng phân vùng E:\BMX-BACKUP chưa.
  2. Kiểm tra dung lượng trống trên ổ đĩa sao lưu và thực hiện sao lưu dữ liệu thủ công (hoặc chờ lịch sao lưu tự động chạy lại).
  3. Nếu đã cắm đúng ổ nhưng vẫn không tạo được bản sao lưu mới -> liên hệ kỹ sư bioMérieux kiểm tra dịch vụ Backup.
- **Từ khóa:** vidas, vidas kube, kube, c212, 6206, backup, sao luu, 48 hours, bmx-backup

### [Code C301] Mô-đun không khả dụng (5004) hoặc Lệch đồng hồ hệ thống giữa các mô-đun (5103)
- **Tên gốc EN:** Module Unavailable (5004) / Clock Unsynchronized (5103)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Cluster / Network / Clock Sync | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Instrument SM tr.269 / Software SM tr.205
- **Mô tả lỗi:** Báo động Alarm nhóm C301: 5004 (INSTRUMENT_UNAVAILABLE_ERROR — Module is unavailable / không gửi được bản tin) hoặc 5103 (CLOCK_UNSYNCHRONIZED — phát hiện sai lệch đồng hồ lớn với mô-đun phụ).
- **Nguyên nhân:** 1. Mất kết nối mạng giữa máy tính/Gateway và mô-đun VIDAS® KUBE™ (tuột cáp Ethernet, mất nguồn switch/mô-đun). 2. Lỗi cấu hình đồng bộ thời gian hoặc treo dịch vụ truyền thông phần mềm.
- **Cách xử lý từng bước:**
  1. Kiểm tra nguồn điện và dây cáp mạng Ethernet kết nối giữa máy tính/Gateway, switch và các mô-đun VIDAS® KUBE™.
  2. Thực hiện khởi động lại máy tính (Restart the computer) theo khuyến nghị trong Section 10.2 (khi các lượt chạy hiện tại không bị ảnh hưởng).
  3. Nếu sau khi khởi động lại máy tính vẫn báo C301 (5004 hoặc 5103) -> gọi đại diện kỹ thuật bioMérieux kiểm tra cấu hình mạng và đồng bộ đồng hồ NTP/Gateway.
- **Từ khóa:** vidas, vidas kube, kube, c301, 5004, 5103, module unavailable, clock error, unsynchronized

### [Code C302] Lỗi bản tin chỉ định xét nghiệm từ hệ thống LIS (Sai trường dữ liệu / Sai mã test / Sai pha loãng)
- **Tên gốc EN:** LIS Request Issue (Sub-codes: 6000, 6001, 6002, 6003, 6004, 6005, 6017)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** LIS / BCI Interface | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Software SM tr.205 / BCI LIS (063182-06)
- **Mô tả lỗi:** Lỗi nhóm C302 (ghi nhận trong Alarms History của menu Supervision kèm thông báo người dùng): 6000 lỗi giải mã chung/trường tùy chọn, 6001 mã xét nghiệm không được hỗ trợ, 6002 thiếu trường bắt buộc, 6003 trường bắt buộc rỗng, 6004 hệ số pha loãng không hợp lệ, 6005 trường bắt buộc sai định dạng, 6017 xét nghiệm không cho phép pha loãng.
- **Nguyên nhân:** 1. Hệ thống LIS bệnh viện gửi bản tin chỉ định sai mã ánh xạ (Code Mapper), thiếu trường bắt buộc (Sample ID / Assay code) hoặc gửi hệ số pha loãng không được phép.
- **Cách xử lý từng bước:**
  1. Mở menu Supervision -> tab History (Lịch sử) để xem chính xác mã chi tiết (6000–6005 hoặc 6017) và Sample ID bị từ chối.
  2. Với mã 6001 (Assay not supported): kiểm tra lại cấu hình ánh xạ mã xét nghiệm trên LIS / Code Mapper Software (161150-1173-D).
  3. Với mã 6002/6003/6005: phối hợp IT bệnh viện kiểm tra lại định dạng bản tin LIS gửi sang BCI Connect.
  4. Với mã 6004/6017: kiểm tra lại hệ số pha loãng khai báo trên chỉ định LIS. Trong lúc chờ IT sửa, có thể nhập chỉ định thủ công trên VIDAS® KUBE™.
- **Từ khóa:** vidas, vidas kube, kube, c302, 6000, 6001, 6002, 6003, 6004, 6005, 6017, lis, bci, code mapper, dilution

### [Code C303] Mất kết nối gửi bản tin sang LIS / Hệ thống chạy không có LIS nhưng đang bật BCI
- **Tên gốc EN:** LIS_CONNECTION_FAILED — BCI Connect (Sub-code: 6007)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** LIS / BCI Connect | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ UM Tiếng Việt tr.136 / Software SM tr.205 / BCI LIS (063182-06)
- **Mô tả lỗi:** Cảnh báo Alert nhóm C303 (mã chi tiết 6007: Message sending to LIS is not possible / Connection with LIS unavailable) hiển thị trong menu Supervision.
- **Nguyên nhân:** 1. Theo Phụ lục B (UM Tiếng Việt tr.136): Hệ thống VIDAS® KUBE™ đang hoạt động KHÔNG có LIS nhưng tính năng BCI vẫn đang được bật trong phần mềm. 2. Nếu phòng xét nghiệm CÓ dùng LIS: đứt dây mạng LAN, máy chủ LIS/MYLA/MAESTRIA ngừng dịch vụ hoặc sai IP/Port.
- **Cách xử lý từng bước:**
  1. TRƯỜNG HỢP PHÒNG XÉT NGHIỆM KHÔNG KẾT NỐI LIS (Phụ lục B tr.136): Liên hệ đại diện bioMérieux tại địa phương để bất hoạt (disable) tính năng BCI trên phần mềm VIDAS® KUBE™.
  2. TRƯỜNG HỢP CÓ KẾT NỐI LIS: Kiểm tra cáp mạng LAN, tình trạng hoạt động của máy chủ LIS / Middleware (MYLA / MAESTRIA) và dịch vụ BCI Connect.
  3. Tham khảo tài liệu kỹ thuật BCI LIS – VIDAS KUBE (063182-06) để kiểm tra cổng kết nối và gửi lại các kết quả đang chờ.
- **Từ khóa:** vidas, vidas kube, kube, c303, 6007, lis, bci, bci connect, khong ket noi lis

### [Code C304] Lỗi giao tiếp BCI Connect (Trạng thái BCI Connect ở mức ERROR hoặc WARNING)
- **Tên gốc EN:** LIS_ERROR_STATUS — BCI Connect Status in ERROR or WARNING (Sub-code: 6018)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** LIS / BCI Connect | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Software SM tr.205 / BCI LIS (063182-06)
- **Mô tả lỗi:** Cảnh báo Alert nhóm C304 (mã chi tiết 6018: Error detected in communication with the LIS — BCI Connect status different from OK) xuất hiện trong Supervision.
- **Nguyên nhân:** 1. Dịch vụ BCI Connect gặp lỗi giao tiếp hoặc cảnh báo hàng đợi truyền nhận bản tin với LIS.
- **Cách xử lý từng bước:**
  1. Mở giao diện kiểm tra trạng thái BCI Connect và kết nối mạng tới máy chủ LIS.
  2. Kiểm tra xem máy chủ LIS có đang từ chối bản tin hoặc bị nghẽn kết nối không.
  3. Nếu trạng thái BCI Connect vẫn ở ERROR/WARNING -> liên hệ kỹ sư bioMérieux kiểm tra theo tài liệu BCI LIS – VIDAS KUBE (063182-06).
- **Từ khóa:** vidas, vidas kube, kube, c304, 6018, bci connect, lis error

### [Code LED-ALARM] Giải mã Đèn LED tổng / Đèn phân khoang (Cam, Đỏ) & Âm thanh cảnh báo/báo lỗi
- **Tên gốc EN:** Instrument / Section Status LEDs (Orange/Red) & Alarm/Alert Sounds
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Status LEDs / Audio Alarms | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.27 / Instrument SM tr.15
- **Mô tả lỗi:** Đèn LED tổng góc trên bên phải máy hoặc đèn phân khoang nhấp nháy Cam/Đỏ; biểu tượng menu Supervision chuyển Cam hoặc Đỏ; máy phát âm thanh cảnh báo (2 chuỗi 3 giây gồm 5 tiếng bíp, lặp mỗi 10 phút) hoặc báo lỗi (2 chuỗi 1 giây gồm 3 tiếng bíp, lặp mỗi 10 phút).
- **Nguyên nhân:** 1. Đèn CAM (sáng/nhấp nháy): Sự cố KHÔNG làm đứng máy — vẫn có thể chạy máy và bảo trì ở chế độ hiệu suất giảm. 2. Đèn ĐỎ (sáng/nhấp nháy): Sự cố LÀM ĐỨNG MÁY — không thể chạy máy/bảo trì cho đến khi giải quyết xong cảnh báo.
- **Cách xử lý từng bước:**
  1. Nhấp trực tiếp vào biểu tượng menu Supervision (Giám sát) đang đổi màu Cam hoặc Đỏ trên thanh tiêu đề phần mềm để xác nhận âm báo và xem chi tiết mã lỗi (C001–C304).
  2. Xem mục Current Events (sắp xếp từ cũ nhất đến mới nhất) và Error details để xác định mô-đun/phân khoang bị ảnh hưởng.
  3. Nếu là đèn phân khoang màu Đỏ dừng chạy: xem loại sự cố trong Supervision để biết có được phép khởi động lại lượt chạy hay phải tháo bỏ thanh thử.
  4. Tra cứu đúng mã Cxxx hiển thị trong Supervision ngay tại kho Troubleshooting này để thực hiện các bước khôi phục.
- **Từ khóa:** vidas, vidas kube, kube, led-alarm, led, cam, do, orange, red, beep, am bao, supervision

### [Code MAINT-SEAL] Cảnh báo thay phốt bơm (Pump Seals) & Các tình huống vận hành trong Phụ lục B
- **Tên gốc EN:** Pump Seals Replacement / Shared Calibration Lost / Lot Icon without Action (Appendix B)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Maintenance / Calibration Cluster | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.135 / Instrument SM tr.268
- **Mô tả lỗi:** Gồm các tình huống phổ biến trong Phụ lục B (UM Tiếng Việt tr.135–137): (1) Cảnh báo cần thay phốt bơm; (2) Đã hiệu chuẩn nhưng máy vẫn báo không có hiệu chuẩn khi bắt đầu chạy; (3) Lô xét nghiệm có biểu tượng nhưng không ghi "Cần thực hiện"; (4) Bàn phím ảo che mất ô nhập; (5) Ngày giờ bảo trì lệch múi giờ.
- **Nguyên nhân:** 1. Phốt bơm (Pump Seals) đến hạn bảo trì theo số lượt chạy hoặc suy giảm độ kín. 2. Thông tin hiệu chuẩn dùng chung (shared calibration) bị gián đoạn do mô-đun đã chạy hiệu chuẩn bị ngắt kết nối khỏi cụm (Cluster). 3. Xét nghiệm chỉ có mẫu chứng, không có mẫu chuẩn (VD: TXGA). Ngày/Giờ lịch sử bảo trì hiển thị mặc định theo giờ UTC.
- **Cách xử lý từng bước:**
  1. CẢNH BÁO THAY PHỐT BƠM: Vào menu Maintenance (Bảo trì) trên phần mềm và thực hiện đúng quy trình thay phốt bơm (Pump Seals), sau đó chạy QCV kiểm tra. Nếu cảnh báo vẫn còn -> gọi đại diện bioMérieux.
  2. MẤT HIỆU CHUẨN DÙNG CHUNG TRONG CỤM: Kết nối lại mô-đun đã thực hiện hiệu chuẩn vào cụm (Cluster) để thực hiện hiệu chuẩn lại.
  3. LÔ XÉT NGHIỆM CÓ BIỂU TƯỢNG NHƯNG KHÔNG GHI "CẦN THỰC HIỆN" (VD: TXGA): Thực hiện chạy mẫu chứng (Control) — sau khi chạy xong biểu tượng sẽ tự biến mất.
  4. BÀN PHÍM ẢO CHE TRƯỜNG NHẬP: Chạm và giữ thanh tiêu đề của bàn phím ảo để kéo sang vị trí khác. Kéo thả tạo nhóm phân tích: dùng tính năng sửa đổi nhóm nếu bị nhảy vào nhóm đầu tiên khi đang cuộn.
- **Từ khóa:** vidas, vidas kube, kube, maint-seal, pump seal, phot bom, shared calibration, txga, utc, ban phim ao, phu luc b

### [Code PWR-OFF] Thiết bị VIDAS® KUBE™ không bật nguồn được (Kiểm tra nguồn & Cầu chì)
- **Tên gốc EN:** The VIDAS KUBE instrument does not power on
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Power Supply / Fuses | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ — UM Tiếng Việt tr.135 / Instrument SM tr.268
- **Mô tả lỗi:** Nhấn khởi động nhưng thiết bị VIDAS® KUBE™ không có tín hiệu nguồn, toàn bộ đèn LED phía trước tắt.
- **Nguyên nhân:** 1. Phòng xét nghiệm bị mất điện hoặc ổ cắm/UPS ngắt. 2. Cáp nguồn chưa cắm chặt vào ổ điện hoặc vào sau máy. 3. Công tắc nguồn ở mặt sau thiết bị đang ở vị trí OFF (O). 4. Đứt cầu chì bảo vệ nguồn.
- **Cách xử lý từng bước:**
  1. Kiểm tra nguồn điện phòng xét nghiệm / UPS (nếu mất điện, liên hệ bộ phận bảo trì bệnh viện).
  2. Kiểm tra cắm chặt cáp nguồn vào cả phía sau máy lẫn ổ điện tường.
  3. Kiểm tra công tắc nguồn ở mặt sau thiết bị VIDAS® KUBE™ và bật sang vị trí ON (I), sau đó khởi động hệ thống.
  4. Nếu tất cả các bước trên đều bình thường nhưng máy vẫn không lên nguồn -> tiến hành thay cầu chì (Fuses) theo hướng dẫn trong User Manual Tiếng Việt rồi khởi động lại. Nếu vẫn không được -> gọi đại diện bioMérieux.
- **Từ khóa:** vidas, vidas kube, kube, pwr-off, power on, khong bat nguon, cau chi, fuse, off

### [Code SW-BOOT] Lỗi khởi động Windows rơi vào màn hình dòng lệnh EFI Shell (Gateway / PC)
- **Tên gốc EN:** Windows Boot Issue — System boots into EFI Shell (Software SM 12.6)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** OS / BIOS / Gateway | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.6 trang 208–211
- **Mô tả lỗi:** Sau khi khôi phục toàn bộ hệ thống (full system restore) hoặc khởi động lại, máy tính/Gateway VIDAS® KUBE™ không vào được Windows mà dừng ở màn hình đen EFI Shell.
- **Nguyên nhân:** 1. Thứ tự khởi động BIOS (Boot Option #1) bị đảo sang UEFI Built-in EFI Shell thay vì Windows Boot Manager.
- **Cách xử lý từng bước:**
  1. Nhấn tổ hợp phím Alt + Ctrl + Del để khởi động lại máy, đồng thời nhấn liên tục phím Delete hoặc Esc để vào BIOS.
  2. Chuyển sang tab Boot -> đặt Boot Option #1 là "Windows Boot Manager" và Boot Option #2 là "UEFI: Built-in EFI shell".
  3. Trường hợp Gateway MIO-5350 không thấy tùy chọn Windows Boot Manager: tắt nguồn KUBE, tháo tạm ổ SSD 128GB, bật vào EFI SHELL rồi tắt nguồn, gắn lại SSD 128GB rồi vào lại BIOS để chọn Windows Boot Manager.
  4. Nhấn F4 (Save & Exit) để lưu và khởi động lại vào Windows.
- **Từ khóa:** vidas, vidas kube, kube, sw-boot, efi shell, bios, windows boot, ssd, mio-5350

### [Code SW-CLUSTER] Không thể đổi tên mô-đun trong cụm (Cluster) không dùng máy tính ngoài
- **Tên gốc EN:** Module name cannot be changed in a cluster without external computer (Appendix B)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Cluster Configuration | **Mức độ:** info | **Tài liệu:** VIDAS® KUBE™ User Manual Tiếng Việt (058677-03) — Phụ lục B trang 136
- **Mô tả lỗi:** Theo Phụ lục B (UM Tiếng Việt tr.136): Trong cấu hình cụm VIDAS® KUBE™ không sử dụng máy tính ngoài (External PC), tên của mô-đun không tự cập nhật sau khi đổi.
- **Nguyên nhân:** 1. Cơ chế nhận diện tên mô-đun trong cụm không có máy tính ngoài yêu cầu gỡ mô-đun về vùng chưa phân bổ rồi gán lại.
- **Cách xử lý từng bước:**
  1. Trong menu Configuration (Cấu hình), nhấp chọn menu CLUSTER (CỤM).
  2. Kéo và thả mô-đun mang tên cũ từ trong cụm ra khu vực Unassigned modules (Mô-đun chưa phân bổ) — chờ vài giây để mô-đun cũ tự động bị xóa.
  3. Kéo và thả mô-đun với tên mới từ khu vực Unassigned modules trở lại đúng vị trí trong cụm (tên mới sẽ thay thế tên cũ).
  4. Đổi lại tên cụm một lần nữa theo mục Cấu hình cụm để lưu hoàn tất.
- **Từ khóa:** vidas, vidas kube, kube, sw-cluster, cluster, module name, unassigned modules, doi ten

### [Code SW-LIQUIBASE] Phần mềm VIDAS® KUBE™ không khởi động được do khóa CSDL (Liquibase LockException)
- **Tên gốc EN:** User Software Startup Issue — Liquibase LockException (Software SM 12.7)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Kube Server / Database | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.7 trang 211
- **Mô tả lỗi:** Khởi động phần mềm người dùng VIDAS® KUBE™ bị treo hoặc không vào được giao diện chính.
- **Nguyên nhân:** 1. Tắt máy đột ngột trong lúc phần mềm đang nâng cấp/khởi tạo cơ sở dữ liệu khiến bảng khóa Liquibase (change log lock) chưa được giải phóng.
- **Cách xử lý từng bước:**
  1. Mở tệp nhật ký tại đường dẫn: D:\bioMerieux\data\kube\logs\kube-server.log.
  2. Tìm kiếm chuỗi lỗi: "liquibase.exception.LockException: Could not acquire change log lock".
  3. Nếu phát hiện đúng chuỗi lỗi LockException này -> liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux để thực hiện quy trình mở khóa cơ sở dữ liệu an toàn.
- **Từ khóa:** vidas, vidas kube, kube, sw-liquibase, liquibase, lockexception, kube-server.log, startup

### [Code SW-NET] Mất cấu hình mạng của thiết bị VIDAS® KUBE™ trên Gateway
- **Tên gốc EN:** VIDAS KUBE Instrument Network Configuration Lost (Software SM 12.8)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Gateway / Network Config | **Mức độ:** critical | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.8 trang 211–212
- **Mô tả lỗi:** Phần mềm không tìm thấy hoặc không giao tiếp được với các mô-đun VIDAS® KUBE™ do cấu hình card mạng nội bộ trên Gateway bị mất/thay đổi.
- **Nguyên nhân:** 1. Cài đặt IP tĩnh nội bộ giữa Gateway và mạng thiết bị KUBE bị reset về mặc định hoặc bị thay đổi ngoài ý muốn.
- **Cách xử lý từng bước:**
  1. Kiểm tra trạng thái kết nối mạng vật lý giữa các mô-đun và Gateway.
  2. Thực hiện khôi phục lại cấu hình mạng mặc định trên Gateway theo đúng thông số hướng dẫn chi tiết ở Section 12.8 (Computer & Software Service Manual, trang 211–212).
  3. Khởi động lại phần mềm và kiểm tra kết nối mô-đun trong Supervision.
- **Từ khóa:** vidas, vidas kube, kube, sw-net, network configuration, gateway, ip, lost

### [Code SW-PRINT40] Lỗi "Print preview failed" khi in nhiều báo cáo & Lỗi "Unexpected error" ở tiêu đề báo cáo
- **Tên gốc EN:** Print preview failed (>40 reports) / Unexpected error on report header (Appendix B)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Reporting / Printing | **Mức độ:** info | **Tài liệu:** VIDAS® KUBE™ User Manual Tiếng Việt (058677-03) — Phụ lục B trang 136
- **Mô tả lỗi:** Theo Phụ lục B (UM Tiếng Việt tr.136): (1) Hiện thông báo "Print preview failed" (Không thể xem trước bản in) khi in báo cáo chi tiết; (2) Hiện "Unexpected error" (Lỗi ngoài dự kiến) khi cài đặt tiêu đề báo cáo.
- **Nguyên nhân:** 1. Chọn in quá nhiều báo cáo chi tiết cùng một lúc (vượt quá giới hạn 40 báo cáo/lần). 2. Nhấn phím Enter trực tiếp để xuống dòng trong ô tiêu đề báo cáo (phần mềm không cho phép phím Enter đơn).
- **Cách xử lý từng bước:**
  1. LỖI "Print preview failed": Giảm số lượng báo cáo chi tiết chọn in xuống tối đa 40 báo cáo mỗi đợt, sau đó bấm xem trước và in lại.
  2. LỖI "Unexpected error" KHI ĐẶT TIÊU ĐỀ BÁO CÁO: Khi muốn xuống dòng trong ô tiêu đề báo cáo, hãy dùng tổ hợp phím Shift + Enter thay vì phím Enter.
- **Từ khóa:** vidas, vidas kube, kube, sw-print40, print preview failed, 40, unexpected error, shift enter, report header

### [Code SW-RESTORE] Xử lý lỗi trong quá trình khôi phục cơ sở dữ liệu (Data Restore Troubleshooting)
- **Tên gốc EN:** Data Restore Troubleshooting — kube_db / bciconnect_db / codemapper_db / audittrail_db (Software SM 13.4.3)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Database Restore | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 13.4.3 trang 223–224
- **Mô tả lỗi:** Khi chạy công cụ khôi phục dữ liệu cho các cơ sở dữ liệu (kube_db, bciconnect_db, codemapper_db, audittrail_db), hộp thoại xuất hiện thông báo lỗi trong tiến trình restore.
- **Nguyên nhân:** 1. Xung đột quyền ACL hoặc thứ tự hoàn tất bước khôi phục cơ sở dữ liệu.
- **Cách xử lý từng bước:**
  1. Khi hộp thoại thông báo lỗi xuất hiện trong quá trình khôi phục -> nhấn OK để tiếp tục.
  2. Khi hộp thoại báo kết thúc tiến trình hiện lên -> nhấn OK.
  3. Khi hệ thống hỏi áp dụng ACL (ACL application) -> chọn NO.
  4. Khi hệ thống hỏi khởi động lại máy tính (Restart PC) -> chọn NO.
  5. Nhấn một phím bất kỳ theo hướng dẫn trên cửa sổ dòng lệnh để hoàn tất và kiểm tra lại dữ liệu theo Section 13.4.3 (trang 223–224).
- **Từ khóa:** vidas, vidas kube, kube, sw-restore, restore, database, kube_db, bciconnect_db, acl

### [Code SW-VAULT] Kiểm tra tình trạng khóa bảo mật Vault bị niêm phong (Vault is Sealed)
- **Tên gốc EN:** How to Determine if Vault is Sealed (Software SM 12.9)
- **Model:** VIDAS® KUBE™
- **Phân hệ:** Security / Vault Service | **Mức độ:** warning | **Tài liệu:** VIDAS® KUBE™ Computer & Software SM (062661-08) — Section 12.9 trang 212
- **Mô tả lỗi:** Dịch vụ phần mềm VIDAS® KUBE™ không thể truy cập thông tin xác thực nội bộ hoặc không khởi chạy bình thường do dịch vụ Vault đang bị khóa (sealed).
- **Nguyên nhân:** 1. Dịch vụ HashiCorp Vault nội bộ bị niêm phong (sealed) sau sự cố tắt nguồn đột ngột hoặc lỗi khởi động dịch vụ bảo mật.
- **Cách xử lý từng bước:**
  1. Trên máy tính/Gateway VIDAS® KUBE™, mở trình duyệt web và truy cập địa chỉ: http://localhost:15050/.
  2. Quan sát nội dung hiển thị: nếu trang báo "Vault is sealed" thì xác nhận Vault đang bị khóa.
  3. Liên hệ kỹ sư dịch vụ bioMérieux để thực hiện quy trình mở khóa (unseal) hoặc khôi phục dịch vụ bảo mật theo hướng dẫn FSE.
- **Từ khóa:** vidas, vidas kube, kube, sw-vault, vault, sealed, 15050, security


---

# Kho Mã lỗi Troubleshooting — VITEK® MS V3.3 & MAESTRIA™ 5.1.7
> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: 2026-12-18

## HỆ THỐNG: VITEK® MS (64 mã lỗi)

### [Code ACC-DUP] Không thể dùng trùng Accession ID cho 2 thẻ VITEK® 2 trong cùng 1 Cassette
- **Tên gốc EN:** Duplicate Accession ID for two VITEK 2 cards in the same cassette
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Workflow / VITEK 2 Integration | **Mức độ:** info | **Tài liệu:** VITEK® MS Workflow UM (161150-1304-F) — Appendix C trang 75
- **Mô tả lỗi:** Theo Workflow UM Appendix C tr.75: Hệ thống không cho phép gán cùng một mã bệnh phẩm (Accession ID) cho hai thẻ VITEK® 2 đặt trong cùng một cassette.
- **Nguyên nhân:** 1. Hai thẻ xét nghiệm mang trùng Accession ID đang được khai báo trong cùng 1 khay cassette VITEK® 2.
- **Cách xử lý từng bước:**
  1. Chuyển thẻ VITEK® 2 mang mã Accession ID trùng sang một khay cassette mới khác rồi tiếp tục quy trình.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, acc-dup, accession id, duplicate, cassette, vitek 2

### [Code AS001] Mất kết nối giữa VITEK® MS Software và thiết bị phân tích (AS001)
- **Tên gốc EN:** AS001 | Communication_Instrument
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / Network | **Mức độ:** critical | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 71
- **Mô tả lỗi:** Màn hình System Supervision hiển thị mã lỗi AS001|Communication_Instrument (biểu tượng Đỏ/Cam).
- **Nguyên nhân:** 1. Phần mềm Acquisition Station đang tắt hoặc bị treo. 2. Đứt kết nối mạng LAN giữa Acquisition PC và máy chủ VITEK® MS Software. 3. Dịch vụ nền (Service) trên máy chủ hoặc Acquisition PC bị dừng.
- **Cách xử lý từng bước:**
  1. Bước 1: Kiểm tra xem phần mềm Acquisition Station có đang mở và chạy bình thường không.
  2. Bước 2: Kiểm tra dây cáp mạng LAN, switch và khả năng ping giữa Acquisition PC với máy chủ VITEK® MS.
  3. Bước 3: Kiểm tra các dịch vụ nền (Windows Services) của VITEK® MS đang ở trạng thái Running.
  4. Bước 4: Nếu vẫn mất kết nối -> liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as001, as001, communication_instrument, supervision, network

### [Code AS002] Mất kết nối giữa VITEK® MS Software và bộ tính toán Computation Engine (AS002)
- **Tên gốc EN:** AS002 | Communication_CE
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / BRICE Server | **Mức độ:** critical | **Tài liệu:** VITEK® MS Software UM tr.71 / Service Manual Section 12.9 tr.214
- **Mô tả lỗi:** Màn hình System Supervision báo mã AS002|Communication_CE — phần mềm không liên lạc được với máy chủ tính toán phổ khối (Computation Engine / BRICE).
- **Nguyên nhân:** 1. Mất kết nối mạng tới máy chủ Computation Engine (BRICE) hoặc dịch vụ BRICE đã dừng.
- **Cách xử lý từng bước:**
  1. Kiểm tra kết nối mạng LAN và kiểm tra dịch vụ Computation Engine (BRICE) đang chạy bình thường.
  2. Kiểm tra tệp nhật ký tại D:\biomerieux\programs\brice\logs\ (brice.log, brice_serviceerr.log, msce.log) nếu là FSE.
  3. Nếu lỗi AS002 vẫn tiếp diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as002, as002, communication_ce, computation engine, brice

### [Code AS003] Mất kết nối giữa VITEK® MS Software và BCI Connect (AS003)
- **Tên gốc EN:** AS003 | Communication_BCI
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / BCI Connect | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM tr.71 / Service Manual Section 12.1 tr.204
- **Mô tả lỗi:** Màn hình System Supervision báo mã AS003|Communication_BCI — mất giao tiếp với cổng kết nối LIS BCI Connect.
- **Nguyên nhân:** 1. Dịch vụ BCI Connect bị dừng hoặc gián đoạn kết nối mạng giữa máy chủ VITEK® MS và BCI Connect.
- **Cách xử lý từng bước:**
  1. Kiểm tra kết nối mạng LAN và kiểm tra dịch vụ BCI Connect đang chạy (Running).
  2. Nếu lỗi AS003 vẫn tiếp diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux (tham khảo thêm SM 12.1 tr.204).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as003, as003, communication_bci, bci connect, lis

### [Code AS101] Có cảnh báo hoặc báo động từ thiết bị VITEK® MS (AS101)
- **Tên gốc EN:** AS101 | Instrument_Error
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / Instrument | **Mức độ:** critical | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 71
- **Mô tả lỗi:** Màn hình System Supervision trên VITEK® MS Software báo AS101|Instrument_Error.
- **Nguyên nhân:** 1. Thiết bị VITEK® MS đang phát sinh một cảnh báo (Alert) hoặc báo động (Alarm) về chân không, laser, nhiệt độ, cao áp hoặc cơ khí.
- **Cách xử lý từng bước:**
  1. Mở ngay phần mềm Acquisition Station trên máy tính đi kèm thiết bị để đọc chi tiết thông báo lỗi cụ thể từ Table B-1.
  2. Tra cứu đúng tên lỗi chi tiết trên Acquisition Station trong nhóm "Chân không, Laser & Phần cứng" tại đây để xử lý.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as101, as101, instrument_error, supervision

### [Code AS103] Có cảnh báo hoặc báo động trên phần mềm BCI Connect (AS103)
- **Tên gốc EN:** AS103 | BCIConnect_Error
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / BCI Connect | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 71
- **Mô tả lỗi:** Màn hình System Supervision báo AS103|BCIConnect_Error.
- **Nguyên nhân:** 1. Cổng BCI Connect đang gặp cảnh báo/lỗi truyền nhận dữ liệu với hệ thống LIS/HIS bệnh viện.
- **Cách xử lý từng bước:**
  1. Mở trực tiếp giao diện phần mềm BCI Connect để xem chi tiết mã lỗi truyền nhận với LIS.
  2. Kiểm tra trạng thái kết nối LIS, kênh FTP (SM 12.1.2) hoặc phối hợp IT bệnh viện/kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as103, as103, bciconnect_error, bci connect, lis

### [Code AS201] Sao lưu dữ liệu hệ thống thất bại (AS201)
- **Tên gốc EN:** AS201 | Backup_Failure
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / Backup | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 71
- **Mô tả lỗi:** Màn hình System Supervision báo AS201|Backup_Failure — không thể thực hiện tác vụ sao lưu dữ liệu.
- **Nguyên nhân:** 1. Thư mục / ổ đĩa sao lưu không truy cập được (mất kết nối ổ USB/NAS hoặc sai quyền) hoặc hết dung lượng trống.
- **Cách xử lý từng bước:**
  1. Bước 1: Kiểm tra khả năng truy cập và dung lượng trống của thư mục/ổ đĩa sao lưu (backup folder).
  2. Bước 2: Sau khi ổ đĩa khả dụng và đủ chỗ trống -> tạo bản sao lưu thủ công (manual backup) hoặc chờ lịch sao lưu tự động hằng ngày tiếp theo.
  3. Bước 3: Nếu lỗi AS201 vẫn lặp lại -> kiểm tra log BackupRestore-YYYY-MM-DD.log và liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as201, as201, backup_failure, sao luu

### [Code AS202] Cảnh báo ổ cứng máy chủ sắp hỏng (AS202 — Disk Failure)
- **Tên gốc EN:** AS202 | Disk_Failure
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / Server Hardware | **Mức độ:** critical | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72
- **Mô tả lỗi:** Màn hình System Supervision báo AS202|Disk_Failure — phát hiện ổ đĩa cứng trên máy chủ VITEK® MS gần hỏng (S.M.A.R.T / RAID alert).
- **Nguyên nhân:** 1. Một ổ cứng vật lý trên máy chủ/mảng RAID đang bị lỗi hoặc suy giảm tuổi thọ nghiêm trọng.
- **Cách xử lý từng bước:**
  1. Nếu hệ thống KHÔNG kết nối VILINK®: Liên hệ NGAY bộ phận hỗ trợ kỹ thuật bioMérieux hoặc nhà phân phối địa phương để thay ổ cứng kịp thời (và đảm bảo có bản sao lưu dữ liệu gần nhất).
  2. Nếu hệ thống CÓ kết nối VILINK®: bioMérieux đã được tự động thông báo qua VILINK® — không cần thao tác tay (tuy nhiên vẫn nên đảm bảo sao lưu an toàn).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as202, as202, disk_failure, o cung, raid, vilink

### [Code AS301] Lưu trữ dữ liệu (Data Archive) thất bại (AS301)
- **Tên gốc EN:** AS301 | Data_Archive_Failure
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / Archiving | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72
- **Mô tả lỗi:** Màn hình System Supervision báo AS301|Data_Archive_Failure — dữ liệu không thể chuyển lưu trữ vào thư mục Archive.
- **Nguyên nhân:** 1. Thư mục lưu trữ `<archive folder>` không truy cập được (mất mạng/quyền ghi) hoặc đã hết dung lượng trống.
- **Cách xử lý từng bước:**
  1. Kiểm tra quyền truy cập và dung lượng trống trong thư mục `<archive folder>`.
  2. Nếu thư mục đã sẵn sàng và đủ dung lượng -> chờ đợt lưu trữ tự động hằng ngày tiếp theo.
  3. Nếu lỗi AS301 vẫn tiếp diễn -> liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as301, as301, data_archive_failure, archive

### [Code AS302] Lưu trữ báo cáo nội kiểm (QC Reports Archive) thất bại (AS302)
- **Tên gốc EN:** AS302 | QCReport_Archive_Failure
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / Archiving | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72
- **Mô tả lỗi:** Màn hình System Supervision báo AS302|QCReport_Archive_Failure — không thể lưu trữ các báo cáo QC.
- **Nguyên nhân:** 1. Thư mục `<archive folder>` bị đầy, ngắt kết nối hoặc thiếu quyền ghi.
- **Cách xử lý từng bước:**
  1. Kiểm tra khả năng truy cập và dung lượng trống trong thư mục `<archive folder>`.
  2. Chờ đợt lưu trữ tự động hằng ngày tiếp theo; nếu vẫn báo AS302 -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as302, as302, qcreport_archive_failure, qc report, archive

### [Code AS303] Lưu trữ báo cáo giếng mẫu (Spot Reports Archive) thất bại (AS303)
- **Tên gốc EN:** AS303 | SpotReport_Archive_Failure
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / Archiving | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72
- **Mô tả lỗi:** Màn hình System Supervision báo AS303|SpotReport_Archive_Failure — không thể lưu trữ các báo cáo Spot.
- **Nguyên nhân:** 1. Thư mục `<archive folder>` bị đầy hoặc không truy cập được.
- **Cách xử lý từng bước:**
  1. Kiểm tra khả năng truy cập và dung lượng trống của `<archive folder>`.
  2. Chờ đợt lưu trữ tự động hằng ngày tiếp theo; nếu lỗi AS303 vẫn tái diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as303, as303, spotreport_archive_failure, spot report, archive

### [Code AS304] Lưu trữ báo cáo tần suất sử dụng (Usage Reports Archive) thất bại (AS304)
- **Tên gốc EN:** AS304 | UsageReport_Archive_Failure
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Supervision / Archiving | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72
- **Mô tả lỗi:** Màn hình System Supervision báo AS304|UsageReport_Archive_Failure — không thể lưu trữ báo cáo sử dụng.
- **Nguyên nhân:** 1. Thư mục `<archive folder>` bị đầy hoặc mất quyền truy cập.
- **Cách xử lý từng bước:**
  1. Kiểm tra khả năng truy cập và dung lượng trống của `<archive folder>`.
  2. Chờ đợt lưu trữ hằng ngày tiếp theo; nếu vẫn tiếp diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, as304, as304, usagereport_archive_failure, usage report, archive

### [Code CAL-BAD] Hiệu chuẩn nhóm đọc thất bại (Bad Calibration — toàn bộ nhóm không chạy)
- **Tên gốc EN:** Calibration — Bad calibration
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Calibration / Calibrant Spot | **Mức độ:** critical | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) tr.74 / Instrument UM tr.40, 50
- **Mô tả lỗi:** Software UM tr.74 báo "Bad calibration" (ô giếng Calibrant màu đỏ). Khi giếng hiệu chuẩn ban đầu của một nhóm đọc (acquisition group) thất bại, máy sẽ bỏ qua không đọc 16 giếng mẫu trong nhóm đó và chuyển sang nhóm tiếp theo.
- **Nguyên nhân:** 1. Quên phết chủng hiệu chuẩn E. coli ATCC 8739 (hoặc SmartCalibrant 423710) hay quên nhỏ dung dịch ma trận CHCA vào giếng giữa (E1/E2/E3). 2. Chủng E. coli quá cũ (>24h), phết quá dày/quá mỏng hoặc CHCA bị bay hơi/hết hạn.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem chủng hiệu chuẩn (E. coli ATCC 8739 tươi 18–24h hoặc SmartCalibrant) và 1 µL dung dịch CHCA đã được phết đúng và khô hoàn toàn trên giếng Calibrant của phiến VITEK® MS-DS chưa.
  2. Thử chạy thu nhận lại (repeat acquisition) toàn bộ các giếng trong nhóm đọc đó.
  3. Nếu vẫn báo "Bad calibration": phết mới lại giếng Calibrant (dùng chủng tươi + lọ CHCA mới) và cả nhóm mẫu rồi chạy lại.
  4. Nếu tái diễn liên tục trên các giếng phết chuẩn -> gọi hỗ trợ kỹ thuật bioMérieux kiểm tra Fine Tuning / Manual Calibration.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, cal-bad, bad calibration, calibrant, e. coli, 8739, smartcalibrant, chca

### [Code COMM-ICS] Mất giao tiếp với dịch vụ điều khiển thiết bị ICS (Instrument Control Service)
- **Tên gốc EN:** Instrument communication error (ICS problem)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Acquisition PC / ICS Service | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.71 / Service Manual Section 12.9 tr.213
- **Mô tả lỗi:** Table B-1 tr.71 báo: "Instrument communication error (ICS problem)" — dịch vụ Shimadzu Biotech Instrument Control đã dừng hoạt động.
- **Nguyên nhân:** 1. Dịch vụ nền ICS trên máy tính Acquisition Station bị treo hoặc dừng đột ngột.
- **Cách xử lý từng bước:**
  1. Đóng phần mềm Acquisition Station và khởi động lại máy tính Acquisition Station (Restart the PC).
  2. Kiểm tra log ICS tại D:\biomerieux\data\vitekms\logs\InstrumentControl\ICS-YYYY-MM-DD.log nếu cần chẩn đoán sâu.
  3. Nếu lỗi ICS vẫn lặp lại sau khi khởi động lại PC -> gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, comm-ics, ics, instrument control service, communication

### [Code COMM-ISS] Mất giao tiếp với dịch vụ trạng thái thiết bị ISS (Instrument Status Service)
- **Tên gốc EN:** Instrument communication error (ISS problem)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Acquisition PC / ISS Service | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.71 / Service Manual Section 12.9 tr.213
- **Mô tả lỗi:** Table B-1 tr.71 báo: "Instrument communication error (ISS problem)" — trạng thái thiết bị không khả dụng do mất liên lạc với dịch vụ ISS.
- **Nguyên nhân:** 1. Dịch vụ nền Shimadzu Biotech Instrument Status (ISS) trên PC bị dừng hoặc mất đồng bộ.
- **Cách xử lý từng bước:**
  1. Đóng ứng dụng và khởi động lại máy tính Acquisition Station (Restart the PC).
  2. Nếu cần gửi log kỹ thuật: kiểm tra tại D:\biomerieux\data\vitekms\logs\InstrumentStatus\ISS-YYYY-MM-DD.log.
  3. Nếu lỗi vẫn tiếp diễn sau khi khởi động lại PC -> gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, comm-iss, iss, instrument status service, communication

### [Code COMM-USB] Máy tính không giao tiếp được với máy VITEK® MS (Kiểm tra cáp USB & USB Driver)
- **Tên gốc EN:** VITEK MS cannot communicate with instrument / USB driver lost after reset
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** USB / PC Communication | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.73–74 / Service Manual Section 12.6 tr.210
- **Mô tả lỗi:** Table B-1 tr.74 báo: "VITEK® MS cannot communicate with the instrument" hoặc "The acquisition system reported an error". Sau một lần báo lỗi/reset, Windows có thể mất USB driver điều khiển máy (SM 12.6 tr.210).
- **Nguyên nhân:** 1. Cáp USB kết nối giữa máy tính Acquisition Station và thiết bị VITEK® MS bị lỏng/tuột. 2. Windows mất nhận diện trình điều khiển USB (USB driver) sau sự cố alarm/reset.
- **Cách xử lý từng bước:**
  1. Kiểm tra cắm chặt lại dây cáp USB kết nối giữa thiết bị VITEK® MS và máy tính Acquisition Station.
  2. Khởi động lại máy tính Acquisition Station (Restart the PC); nếu vẫn báo lỗi hệ thống thu nhận -> tắt rồi bật lại nguồn thiết bị theo quy trình.
  3. Nếu trình điều khiển USB bị mất sau alarm/reset (SM 12.6 tr.210): cài đặt lại USB driver điều khiển VITEK® MS (Windows sẽ tự động phát hiện khi khởi động lại). Nếu vẫn lỗi -> gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, comm-usb, usb, driver, cannot communicate, acquisition system

### [Code CTRL-BADID] Chứng kiểm soát nội bộ định danh sai hoặc độ phân biệt thấp
- **Tên gốc EN:** Control — Control bad identification
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Internal Control / Calibrant | **Mức độ:** critical | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 74
- **Mô tả lỗi:** Software UM tr.74 báo "Control bad identification" — định danh kém hoặc phân biệt thấp (low discrimination) đối với chủng hiệu chuẩn nội kiểm.
- **Nguyên nhân:** 1. Chủng E. coli ATCC 8739 bị ngoại nhiễm, quá già hoặc phết lẫn mẫu khác. 2. Lệch chuẩn khối lượng hoặc ma trận CHCA không đạt chất lượng.
- **Cách xử lý từng bước:**
  1. Chạy thu nhận lại toàn bộ các giếng trong nhóm đọc.
  2. Nếu vẫn lỗi: cấy kiểm tra độ thuần khiết chủng E. coli ATCC 8739 (hoặc dùng VITEK MS SmartCalibrant), phết lại toàn bộ nhóm đọc với CHCA mới và chạy lại.
  3. Nếu vẫn tái diễn -> gọi hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, ctrl-badid, control bad identification, low discrimination, calibrant

### [Code CTRL-NEGID] Chứng âm (chỉ nhỏ CHCA) bị lên tín hiệu/định danh giả (Negative Control ID)
- **Tên gốc EN:** Negative Control Identification — CHCA Matrix Issue (Service Manual 12.13.3)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** CHCA Matrix / Laser Optics | **Mức độ:** warning | **Tài liệu:** VITEK® MS V3.3 Service Manual — Section 12.13.3 tr.226 / IFU CHCA (411071)
- **Mô tả lỗi:** Theo Service Manual 12.13.3 tr.226: Giếng chứng âm chỉ nhỏ dung dịch CHCA lại xuất hiện đỉnh phổ cao (> 10 mV) hoặc ra định danh giả.
- **Nguyên nhân:** 1. Ống dung dịch CHCA bị hết hạn, bay hơi dung môi do đậy nắp không kín hoặc nhiễm bẩn vi sinh. 2. Công suất/độ lợi Laser bị đẩy quá cao (do lệch gương quang học) làm tạo đỉnh nhiễu ma trận CHCA.
- **Cách xử lý từng bước:**
  1. Kiểm tra ống VITEK® MS-CHCA (REF 411071): đảm bảo chưa hết hạn, không bị bay hơi/kết tủa và luôn đậy kín nắp ngay sau khi dùng — thử thay ống CHCA mới hoàn toàn.
  2. Kiểm tra kỹ kỹ thuật phết tránh dây khuẩn lạc từ giếng bên cạnh sang giếng chứng âm.
  3. Quy trình FSE (SM 12.13.3 tr.226): kiểm tra chế độ Processed view của giếng chỉ nhỏ CHCA phải < 10 mV trong khi E. coli >= 20 mV; tối ưu lại gương 1, gương 2 và gương trong buồng chân không để có thể hạ Laser Gain xuống mức tối ưu.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, ctrl-negid, negative control, chca, 10 mv, 411071, false id

### [Code CTRL-NOID] Chứng kiểm soát nội bộ (Calibrant sau nhóm) không định danh được
- **Tên gốc EN:** Control — Control no identification
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Internal Control / Calibrant | **Mức độ:** critical | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 74
- **Mô tả lỗi:** Software UM tr.74 báo "Control no identification" — không có định danh cho chủng hiệu chuẩn khi chạy bước kiểm tra nội bộ sau nhóm đọc.
- **Nguyên nhân:** 1. Chất lượng phết chủng E. coli ATCC 8739 kém, chủng già/nhiễm tạp hoặc CHCA kết tinh kém. 2. Suy giảm tín hiệu Laser/Detector giữa phiên đọc.
- **Cách xử lý từng bước:**
  1. Chạy thu nhận lại (repeat acquisition) toàn bộ các giếng trong nhóm đọc đó.
  2. Nếu vẫn báo lỗi: phết lại toàn bộ nhóm đọc trên vị trí mới (theo hướng dẫn VITEK® FLEXPREP™), đảm bảo chủng hiệu chuẩn E. coli tươi (18–24h) và được duy trì đúng chuẩn.
  3. Nếu vẫn lặp lại -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, ctrl-noid, control no identification, internal check, calibrant

### [Code CTRL-PROB] Giá trị độ tin cậy (Confidence Value) của chứng kiểm soát nội bộ quá thấp
- **Tên gốc EN:** Control — Control bad probability
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Internal Control / Calibrant | **Mức độ:** critical | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 74
- **Mô tả lỗi:** Software UM tr.74 báo "Control bad probability" — xác suất tin cậy định danh của chủng E. coli hiệu chuẩn dưới ngưỡng chấp nhận.
- **Nguyên nhân:** 1. Lớp khuẩn lạc E. coli phết chưa tối ưu (quá dày/mỏng), ma trận CHCA suy giảm hoặc máy cần Fine Tuning.
- **Cách xử lý từng bước:**
  1. Chạy thu nhận lại toàn bộ các giếng trong nhóm đọc.
  2. Nếu tiếp tục hiển thị: phết lại nhóm đọc với chủng E. coli tươi (18–24h) và CHCA đạt chuẩn rồi chạy lại.
  3. Nếu vẫn lặp lại -> liên hệ hỗ trợ kỹ thuật bioMérieux kiểm tra Fine Tuning.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, ctrl-prob, control bad probability, confidence, calibrant

### [Code DIST-BOARD] Lỗi giao tiếp bo mạch phân phối nội bộ (Distribution Board)
- **Tên gốc EN:** Distribution board communication error
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Electronics / Power | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 71–72
- **Mô tả lỗi:** Table B-1 tr.71 báo: "Distribution board communication error" hoặc "Instrument communication problem".
- **Nguyên nhân:** 1. Nguồn điện lưới chập chờn không ổn định (cần kiểm tra UPS). 2. Lỏng cáp nội bộ hoặc hỏng bo mạch PCB phân phối.
- **Cách xử lý từng bước:**
  1. Kiểm tra nguồn điện cấp và bộ lưu điện (UPS) của máy VITEK® MS có ổn định không.
  2. Thử khởi động lại PC và máy theo đúng quy trình nếu nguồn điện vừa bị dao động.
  3. Nếu lỗi vẫn tiếp diễn -> gọi ngay kỹ sư bioMérieux kiểm tra bo mạch phân phối (Distribution board) và dây cáp.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, dist-board, distribution board, pcb, mains power, communication

### [Code DOOR-ERR] Thao tác đóng hoặc mở cửa trước buồng mẫu thất bại
- **Tên gốc EN:** The Door operation has failed
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Front Door / Interlock | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 73
- **Mô tả lỗi:** Table B-1 tr.73 báo: "The Door operation has failed" — cửa trước buồng mẫu không mở ra hoặc không đóng khớp được.
- **Nguyên nhân:** 1. Cơ cấu chốt/đóng mở cửa trước bị vướng hoặc buồng chưa xả/hút chân không hoàn tất.
- **Cách xử lý từng bước:**
  1. Chờ cho đến khi máy tự thử hoàn tất thao tác đóng/mở cửa (không cạy cửa bằng sức).
  2. Kiểm tra mép cửa và gioăng cửa không bị kẹt vật lạ.
  3. Nếu cửa vẫn lỗi không đóng/mở được -> gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, door-err, door, front door, open, close

### [Code FT-LOW] Khó khăn khi Fine Tuning / Cảnh báo VILINK Low & Tiêu chuẩn phổ (Table F.1)
- **Tên gốc EN:** Fine Tuning Difficulties & Acceptance Criteria (Table F.1 / SM 12.13)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Fine Tuning / Detector / Laser | **Mức độ:** warning | **Tài liệu:** VITEK® MS V3.3 Service Manual — Section 12.13 tr.223–227 & Appendix F Table F.1 tr.292–294
- **Mô tả lỗi:** Chất lượng Fine Tuning suy giảm (VILINK báo "Low" hoặc "Low_Notification" 2 ngày liên tiếp), cường độ tín hiệu thấp, độ phân giải kém hoặc nhanh trôi (drifting too fast).
- **Nguyên nhân:** 1. Chủng E. coli ATCC 8739 quá già (>24h) hoặc phết kém / CHCA hỏng. 2. Chân không SAC chưa đạt (< 5.0e-6 mbar) hoặc nhiệt độ phòng > 28°C. 3. Detector tuyến tính (LD gain >= 3000–3200V, đạt 15–20 triệu shots) hoặc Laser (LP 150–160 / < 40–50 µJ) suy giảm.
- **Cách xử lý từng bước:**
  1. KIỂM TRA ĐẦU VÀO: Xác minh chủng E. coli ATCC 8739 cấy mới 18–24h ở 35°C±2°C (hoặc SmartCalibrant 423710), ma trận CHCA còn hạn, SAC < 5.0e-6 mbar, nhiệt độ khí vào < 28°C.
  2. ĐỐI CHIẾU TIÊU CHUẨN TABLE F.1 (SM tr.292–294): Cường độ >= 20 mV/profile (mục tiêu > 100 mV), trung bình >= 30 mV; tốc độ đọc ~30s (tối đa 45s/100 profiles); Độ phân giải > 700 (tối thiểu 600) tại 4000/5000/7000 Da; S/N >= 20; đủ các đỉnh E. coli 7872.1 Da, >10 kDa (10139/10300/10464 Da), 11220/11450 Da, 12200 Da; chứng âm CHCA <= 10 mV.
  3. QUY TẮC CHỈNH FSE (SM 12.13): Chỉnh Laser Power (LP) trước khi giữ cố định LD, KHÔNG BAO GIỜ chỉnh LP và LD cùng lúc. Nếu LD >= 3000V (>3200V) hoặc LP 150–160 (<40–50 µJ) -> lên kế hoạch thay Detector / Laser và vệ sinh bụi hộp quang học.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, ft-low, fine tuning, table f.1, ld, lp, 3000v, 3200v, vilink, resolution, intensity

### [Code HV-BURNT] Sự cố cháy phiến trượt / Đánh lửa cao áp trong buồng nguồn SAC (Burnt Slide)
- **Tên gốc EN:** Burnt Slide Issue — HV Breakdown / Arcing in SAC (Service Manual 12.12)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** SAC / High Voltage / Ion Optics | **Mức độ:** critical | **Tài liệu:** VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 12.12 trang 221–223
- **Mô tả lỗi:** Trên phiến mục tiêu VITEK® MS-DS xuất hiện vết cháy đen/phóng điện sau khi chạy, mất tín hiệu phổ hoặc kích hoạt lỗi cao áp (HV Breakdown / Arcing).
- **Nguyên nhân:** 1. Phết khuẩn lạc quá dày/nặng (too heavy) hoặc nạp phiến vào máy khi dung dịch CHCA/Formic Acid CHƯA KHÔ hoàn toàn (loaded wet). 2. Đọng ẩm hoặc có vết cháy bám bẩn bên trong buồng SAC (trên bàn mẫu Stage, thành SAC hoặc cụm Ion Optics).
- **Cách xử lý từng bước:**
  1. PHÒNG NGỪA THAO TÁC: Hướng dẫn kỹ thuật viên chỉ phết lớp khuẩn lạc thật MỎNG đều, đợi khô hoàn toàn sau khi nhỏ FA và CHCA trước khi nạp vào máy, và thay gói hút ẩm (desiccant) định kỳ.
  2. Nếu chỉ xảy ra 1 lần do nạp phiến còn ướt: hủy bỏ phiến bị cháy, chuẩn bị phiến mới thật khô để chạy lại.
  3. NẾU XẢY RA LẶP LẠI (Quy trình FSE — SM 12.12 tr.221–223): Gọi kỹ sư bioMérieux tháo kiểm tra và vệ sinh vết cháy trên Stage & Ion Optics (dùng Scotch-Brite® + Ethanol 90% cho chi tiết kim loại; thay trụ cách điện gốm/chi tiết phi kim nếu bị cháy đen), sau đó thực hiện quy trình High Voltage Conditioning.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, hv-burnt, burnt slide, arcing, hv breakdown, sac, ion optics, chay phien, wet

### [Code HV-INTERLOCK] Khóa liên động bảo vệ cao áp đã kích hoạt (High Voltage Interlock)
- **Tên gốc EN:** The high voltage interlock has operated
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** High Voltage / Safety Interlock | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.73 / Service Manual Section 12.12 tr.221
- **Mô tả lỗi:** Table B-1 tr.73 báo: "The high voltage interlock has operated". Nguồn cao áp (20 kV) bị ngắt tự động để bảo vệ thiết bị và người vận hành.
- **Nguyên nhân:** 1. Hệ thống chân không bị sụt áp đột ngột khiến mạch bảo vệ ngắt cao áp. 2. Lỗi mạch điện tử nguồn cao áp (HV supply), đánh lửa cao áp (arcing) trong buồng SAC hoặc nắp bảo vệ/khóa liên động bị hở.
- **Cách xử lý từng bước:**
  1. Ngưng ngay các thao tác thu nhận phổ trên máy.
  2. Kiểm tra xem có thông báo lỗi chân không hay hiện tượng cháy phiến (Burnt Slide) kèm theo trong Supervision không.
  3. Gọi ngay kỹ sư bioMérieux kiểm tra hệ thống chân không, buồng SAC và mạch nguồn cao áp (HV).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, hv-interlock, high voltage, hv, interlock, cao ap

### [Code ID-NOID-BACT] Không định danh được mẫu Vi khuẩn hoặc Nấm men (No Identification)
- **Tên gốc EN:** Sample — No identification (Bacteria and Yeasts)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Sample Preparation / ID | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM tr.74 / KB V3.3 / IFU FA (411072)
- **Mô tả lỗi:** Software UM tr.74 báo "No identification" (không tìm thấy hoặc có quá nhiều loài khớp) đối với mẫu Vi khuẩn hoặc Nấm men.
- **Nguyên nhân:** 1. Phết khuẩn lạc quá dày/quá mỏng, lấy khuẩn lạc quá già (>48h), phết lẫn thạch môi trường hoặc khuẩn lạc hỗn hợp nhiều loài. 2. Với Nấm men (Yeasts): quên bước nhỏ 0.5 µL VITEK® MS-FA (Formic Acid, REF 411072) và để khô hoàn toàn trước khi nhỏ CHCA. 3. Loài không nằm trong Knowledge Base V3.3.
- **Cách xử lý từng bước:**
  1. Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên chính giếng đã phết đó.
  2. Bước 2: Nếu vẫn "No identification" -> phết mới lại giếng (lớp mỏng đều từ khuẩn lạc thuần 18–24h; với nấm men BẮT BUỘC nhỏ 0.5 µL Formic Acid để khô rồi mới nhỏ 1 µL CHCA) và chạy lại.
  3. Bước 3: Nếu vẫn không định danh được -> tra cứu danh mục loài trong Knowledge Base V3.3 (161150-1502-A) và chuyển định danh bằng phương pháp thay thế (VITEK® 2, API, sinh hóa hoặc sinh học phân tử).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, id-noid-bact, no identification, bacteria, yeast, formic acid, kb 3.3

### [Code ID-NOID-EXT] Không định danh được mẫu chiết xuất (Mycobacterium, Nocardia, Nấm sợi Mould, Brucella)
- **Tên gốc EN:** Sample — No identification (Extraction: Mycobacterium, Nocardia, Moulds, Brucella)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Extraction Protocols / IFU | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM tr.74 / IFU Myco (415659) & Mould (415680)
- **Mô tả lỗi:** Software UM tr.74 báo "No identification" đối với mẫu cần quy trình chiết xuất (Mycobacterium, Nocardia, Streptomyces, Moulds) hoặc chuẩn bị đặc biệt (Brucella, Mycoplasma).
- **Nguyên nhân:** 1. Chưa thực hiện đúng từng bước bất hoạt/phá vách bằng hạt thủy tinh, ethanol, formic acid và acetonitrile trong bộ kit chiết xuất. 2. Nồng độ dịch chiết quá loãng/quá đặc hoặc chưa để khô hoàn toàn trước khi nhỏ CHCA.
- **Cách xử lý từng bước:**
  1. Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên chính giếng đã phết.
  2. Bước 2: Nếu vẫn báo lỗi -> phết lại giếng mới từ cùng ống dịch chiết đó và chạy lại.
  3. Bước 3: Nếu vẫn tái diễn -> thực hiện lại toàn bộ quy trình chiết xuất/chuẩn bị theo đúng IFU bộ kit VITEK® MS Mycobacterium/Nocardia (415659) hoặc VITEK® MS MOULD Kit (415680) rồi chạy lại.
  4. Bước 4: Nếu vẫn không ra định danh -> sử dụng phương pháp thay thế (sinh học phân tử).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, id-noid-ext, no identification, mycobacterium, nocardia, mould, brucella, extraction

### [Code ID-UNCLAIMED] Loài chưa được thẩm định lâm sàng trên VITEK® MITUBE™ (Unclaimed species)
- **Tên gốc EN:** VITEK MITUBE — Unclaimed species (Red confidence indicator)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Knowledge Base / MITUBE | **Mức độ:** info | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) tr.55–56 / KB V3.3 (161150-1502-A)
- **Mô tả lỗi:** Theo Software UM tr.55–56: Cột Message hiển thị "Unclaimed species" kèm chỉ báo độ tin cậy màu Đỏ — kết quả không thể gửi sang Middleware/LIS và chỉ có thể từ chối (Reject).
- **Nguyên nhân:** 1. Chủng vi sinh vật phát hiện nằm ngoài danh sách loài đã được thẩm định cho mục đích chẩn đoán lâm sàng (IVD Claimed) trong phiên bản Knowledge Base hiện tại.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem loài có thuộc danh mục IVD trong tài liệu VITEK® MS Knowledge Base V3.3 (161150-1502-A) không.
  2. Từ chối (Reject) kết quả Unclaimed species này trên giao diện VITEK® MS Software (không truyền kết quả chưa thẩm định ra LIS).
  3. Xác nhận định danh chủng bằng phương pháp chuẩn khác (VITEK® 2, sinh hóa, giải trình tự/PCR).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, id-unclaimed, unclaimed species, mitube, reject, kb 3.3

### [Code INST-FREEZE] Máy bị treo trong khi thu nhận phổ hoặc lỗi lệnh Start / Stop chu trình
- **Tên gốc EN:** Instrument freezes during acquisition / Start-Stop operation failed
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Acquisition Station | **Mức độ:** critical | **Tài liệu:** VITEK® MS Workflow UM Appendix C tr.74 / Instrument UM tr.68, 73
- **Mô tả lỗi:** Workflow UM Appendix C tr.74: máy bị treo đứng giữa quá trình đọc phổ; hoặc Table B-1 tr.73 báo "The start/stop operation on the acquisition has failed".
- **Nguyên nhân:** 1. Lỗi treo giao tiếp giữa Acquisition Station và thiết bị hoặc lỗi dừng/bắt đầu profile thu nhận.
- **Cách xử lý từng bước:**
  1. Nếu lỗi dừng đọc giữa chu trình (giếng đỏ): bấm nút Stop -> sau khi dừng xong, chọn lại giếng đỏ để đọc lại (re-acquire) (Instrument UM tr.68).
  2. Nếu phần mềm treo cứng hoàn toàn hoặc màn hình vẫn hiển thị giếng xanh dương nhạt (đang đọc) trong khi Supervision báo lỗi: khởi động lại máy tính Acquisition Station và thiết bị (Restart instrument and computer).
  3. Nếu lỗi Start/Stop tiếp tục lặp lại -> gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, inst-freeze, freeze, treo, start/stop, re-acquire

### [Code INST-RESET] Thiết bị vừa tự động khởi động lại (Reset) hoặc báo lỗi phần cứng tổng
- **Tên gốc EN:** Instrument has been reset / The instrument has reported an error
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Instrument Supervision | **Mức độ:** warning | **Tài liệu:** VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 72–73
- **Mô tả lỗi:** Table B-1 tr.72–73: "Instrument has been reset" (hiện sau một lỗi trước đó khi máy tự khắc phục) hoặc "The instrument has reported an error". Khi hết lỗi sẽ báo "The instrument indicates that there is no longer any problem".
- **Nguyên nhân:** 1. Thiết bị gặp một sự cố phần cứng/phần mềm trước đó và vừa tự reset để xóa lỗi.
- **Cách xử lý từng bước:**
  1. Mở Supervision kiểm tra lịch sử lỗi ngay trước thời điểm máy tự reset để xác định nguyên nhân gốc (nhiệt độ, chân không, cao áp...).
  2. Nếu lỗi đã tự xóa và máy chuyển trạng thái bình thường ("no longer any problem") -> có thể thử chạy lại 1 lượt kiểm tra.
  3. Nếu máy liên tục báo lỗi hoặc tự reset lặp lại -> gọi ngay kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, inst-reset, reset, reported an error, supervision

### [Code INST-UNAVAIL] Thiết bị không khả dụng, đang bị khóa phiên khác hoặc ứng dụng đang chạy sẵn
- **Tên gốc EN:** Instrument unavailable / Waiting for instrument / Application already running
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Acquisition Station Lock | **Mức độ:** warning | **Tài liệu:** VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 71, 72, 74
- **Mô tả lỗi:** Table B-1 tr.71–74: "Instrument unavailable" (không khóa được quyền điều khiển máy), "Waiting for instrument to become available", "Waiting for acquisition group to complete", hoặc "Application already running".
- **Nguyên nhân:** 1. Mở cùng lúc 2 cửa sổ Acquisition Station hoặc một tiến trình/người dùng khác (Engineering/nhóm đọc cũ) đang giữ khóa thiết bị.
- **Cách xử lý từng bước:**
  1. Nếu đang chạy dở nhóm đọc ("Waiting for acquisition group to complete"): chờ nhóm hiện tại chạy xong hoàn toàn.
  2. Nếu báo "Application already running": đóng toàn bộ các cửa sổ ứng dụng đang mở (kiểm tra Task Manager), nếu cần hãy khởi động lại máy tính.
  3. Nếu báo "Instrument unavailable": khởi động lại cả máy tính PC và thiết bị. Nếu vẫn lặp lại -> gọi kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, inst-unavail, instrument unavailable, already running, waiting, lock

### [Code LASER-ERR] Lỗi nguồn phát Laser hoặc lỗi hiệu chuẩn công suất Laser
- **Tên gốc EN:** Problem with the laser / Problem while calibrating the laser power
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Laser / Optics | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.72–73 / Service Manual Section 12.13 tr.223
- **Mô tả lỗi:** Table B-1 tr.72–73 báo: "Problem with the laser" hoặc "Problem while calibrating the laser power".
- **Nguyên nhân:** 1. Nguồn Laser Nitơ (337 nm) suy giảm năng lượng (< 40–50 µJ), gần hết tuổi thọ bắn hoặc hỏng mạch kích Laser. 2. Lỗi bộ suy hao công suất Laser (attenuator) hoặc bụi bẩn trong hộp quang học Laser.
- **Cách xử lý từng bước:**
  1. Ghi lại thông báo lỗi và số lần bắn Laser (shots count) nếu xem được trên phần mềm.
  2. Thử khởi động lại PC và máy 1 lần nếu mới xuất hiện lần đầu.
  3. Nếu thông báo vẫn tiếp diễn -> gọi kỹ sư bioMérieux kiểm tra năng lượng Laser (mục tiêu > 40–50 µJ, Laser Power 150–160), vệ sinh bụi hộp quang học hoặc thay bóng Laser (SM 12.13 tr.223–226).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, laser-err, laser, laser power, calibrating laser, optics

### [Code MAN-CAL] Khôi phục lỗi Hiệu chuẩn (700 -> 1500 ppm) & Quy trình Hiệu chuẩn thủ công (Manual Calibration)
- **Tên gốc EN:** Calibration Failure Recovery & Manual Calibration (Service Manual Appendix F)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Calibration / Engineering | **Mức độ:** warning | **Tài liệu:** VITEK® MS V3.3 Service Manual (161150-1649-M) — Appendix F trang 297–300
- **Mô tả lỗi:** Chỉ báo hiệu chuẩn màu Đỏ ở dung sai chuẩn 700 ppm trong Engineering Software (Appendix F tr.297–300).
- **Nguyên nhân:** 1. Độ lệch khối lượng (mass shift) vượt ngưỡng 700 ppm hoặc thiếu 1 đến nhiều đỉnh khối tham chiếu của E. coli.
- **Cách xử lý từng bước:**
  1. Bước 1: Tăng dung sai (Tolerance) từ 700 ppm lên 1500 ppm -> nếu chỉ báo chuyển Xanh lá -> đưa ngược lại 700 ppm và lưu.
  2. Bước 2: Nếu vẫn Đỏ -> kiểm tra số đỉnh tham chiếu bị thiếu: nếu chỉ thiếu ĐÚNG 1 đỉnh -> xóa đỉnh thiếu đó bằng dấu X đỏ rồi hiệu chuẩn lại.
  3. Bước 3: Nếu thiếu từ 2 đỉnh trở lên -> thử trên một lượt thu nhận khác HOẶC thực hiện Manual Calibration: chọn thủ công >= 3 đỉnh lớn quanh các mốc 4365, 5381, 6255, 7274 Da (có thể dịch tối đa 80–100 Da).
  4. Bước 4: Sau khi hiệu chuẩn thủ công đạt, nạp lại tệp tham chiếu chuẩn E. coli và bấm "Save to the rolling calibration".
- **Từ khóa:** vitek ms, vitekms, maldi, tof, man-cal, manual calibration, 700 ppm, 1500 ppm, 4365, 5381, 6255, 7274, rolling calibration

### [Code MZML-ERR] Tệp dữ liệu phổ khối mzML bị lỗi không thể đọc
- **Tên gốc EN:** Mzml not readable
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Computation Engine / mzML | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 75
- **Mô tả lỗi:** Software UM tr.75 báo "Mzml not readable" — tệp mzML gửi từ thiết bị sang máy chủ bị hỏng nên không phân tích được.
- **Nguyên nhân:** 1. Lỗi ghi tệp hoặc gián đoạn mạng trong lúc truyền tệp phổ khối mzML.
- **Cách xử lý từng bước:**
  1. Thực hiện thu nhận lại (repeat the acquisition) cho giếng bị lỗi.
  2. Nếu lỗi vẫn tái diễn -> tải tệp mzML từ Administration tasks > Download MZML from server (tr.73) và gọi hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, mzml-err, mzml, not readable, damaged

### [Code MZML-VER] Phiên bản tệp phổ khối mzML không được hỗ trợ
- **Tên gốc EN:** Mzml version not supported
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Computation Engine / mzML | **Mức độ:** critical | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) — Appendix A trang 75
- **Mô tả lỗi:** Software UM tr.75 báo "Mzml version not supported" — phân tích không được thực hiện.
- **Nguyên nhân:** 1. Phiên bản phần mềm trên thiết bị/Acquisition Station không tương thích với phiên bản Computation Engine (BRICE / KB).
- **Cách xử lý từng bước:**
  1. Ghi lại phiên bản phần mềm trên Acquisition Station và trên VITEK® MS Software.
  2. Liên hệ ngay bộ phận hỗ trợ kỹ thuật bioMérieux để kiểm tra tương thích và nâng cấp đồng bộ phiên bản.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, mzml-ver, mzml, version not supported, incompatible

### [Code OOM-ACQ] Phần mềm Acquisition Station bị tràn bộ nhớ và tự đóng giữa chu trình đọc
- **Tên gốc EN:** Software Out of Memory — Application closes during acquisition
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Acquisition Software Memory | **Mức độ:** warning | **Tài liệu:** VITEK® MS Workflow UM (161150-1304-F) — Appendix C trang 74
- **Mô tả lỗi:** Theo Workflow UM tr.74: Phần mềm Acquisition bị tràn bộ nhớ (Out of memory), tự đóng đột ngột trong khi đang thu nhận phổ và mọi phép đọc bị dừng.
- **Nguyên nhân:** 1. Ứng dụng Acquisition chạy liên tục nhiều ngày liền gây rò rỉ/đầy bộ nhớ RAM.
- **Cách xử lý từng bước:**
  1. Mở lại ứng dụng Acquisition Station.
  2. Chọn lại các giếng thuộc nhóm đọc đang dang dở (current acquisition group) để tiến hành thu nhận lại phổ (re-acquire spectra).
  3. PHÒNG NGỪA: Theo khuyến cáo chính thức của bioMérieux (Workflow UM tr.74), nên tắt và khởi động lại ứng dụng Acquisition mỗi ngày một lần.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, oom-acq, out of memory, tran bo nho, closes, daily restart

### [Code PHOTO-TIMEOUT] Dừng đọc phổ, giếng kẹt màu xanh dương nhạt & lỗi Timeout (Sự cố Photodiode)
- **Tên gốc EN:** Acquisition stopped, spot stays light blue + Hyperterminal timeout (Photodiode Issue)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Optics / Photodiode | **Mức độ:** critical | **Tài liệu:** VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 12.6 trang 210
- **Mô tả lỗi:** Theo Service Manual 12.6 tr.210: Quá trình thu nhận dừng lại, Supervision báo lỗi, giếng trên màn hình đứng yên màu xanh dương nhạt (light blue) và kiểm tra Hyperterminal báo timeout.
- **Nguyên nhân:** 1. Đường truyền tín hiệu của cảm biến Photodiode đồng bộ xung Laser bị che chắn, bẩn hoặc hỏng Photodiode.
- **Cách xử lý từng bước:**
  1. Khởi động lại phần mềm Acquisition Station (hoặc khởi động lại PC) và nạp lại phiến trượt thử 1 lần.
  2. Nếu tình trạng giếng kẹt xanh dương nhạt + timeout vẫn lặp lại (FSE — SM 12.6 tr.210): kiểm tra đường quang của Photodiode đảm bảo không bị che cản, thay thế Photodiode nếu cần, sau đó khởi động lại Acquisition SW và nạp lại phiến.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, photo-timeout, photodiode, light blue, hyperterminal, timeout

### [Code PM-DUE] Thông báo đến hạn bảo trì định kỳ cho thiết bị hoặc bàn mẫu (Sample Stage)
- **Tên gốc EN:** Routine maintenance is due (Instrument / Sample Stage)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Preventive Maintenance | **Mức độ:** info | **Tài liệu:** VITEK® MS Instrument UM tr.73 / PM Procedure (060554-03)
- **Mô tả lỗi:** Table B-1 tr.73 báo: "Routine maintenance is due to be performed on the instrument" hoặc "Routine maintenance is due to be performed on the instrument's sample stage".
- **Nguyên nhân:** 1. Bộ đếm thời gian/số lượt vận hành của thiết bị hoặc bàn mẫu đã chạm mốc bảo trì phòng ngừa định kỳ (PM).
- **Cách xử lý từng bước:**
  1. Liên hệ kỹ sư dịch vụ bioMérieux hoặc nhà phân phối ủy quyền để lên lịch thực hiện bảo trì phòng ngừa (Preventive Maintenance Procedure 060554-03).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, pm-due, routine maintenance, pm, sample stage, bao tri

### [Code ROLL-CAL] Chưa thiết lập đường hiệu chuẩn trượt (Rolling Calibration) trên máy
- **Tên gốc EN:** The rolling calibration is not set on the Instrument
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Calibration / Fine Tuning | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.73 / Service Manual Appendix F tr.297–300
- **Mô tả lỗi:** Table B-1 tr.73 báo: "The rolling calibration is not set on the Instrument" — thiết bị không có đường chuẩn khối lượng hợp lệ trước khi bắt đầu phiên chạy.
- **Nguyên nhân:** 1. Tệp hiệu chuẩn trượt bị mất/lỗi sau cài đặt lại hoặc hiệu chuẩn trước đó chưa được lưu.
- **Cách xử lý từng bước:**
  1. Kiểm tra xem giếng Calibrant (E. coli ATCC 8739) có được nạp đúng vị trí hay không.
  2. Nếu thông báo vẫn xuất hiện và không chạy được thí nghiệm -> gọi kỹ sư bioMérieux thực hiện Fine Tuning / Manual Calibration và bấm "Save to the rolling calibration" (Service Manual Appendix F tr.297–300).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, roll-cal, rolling calibration, hieu chuan truot

### [Code SLIDE-BC] Lỗi mã vạch phiến mục tiêu (Trùng barcode, Không nhận diện, Dữ liệu phiến không hợp lệ)
- **Tên gốc EN:** Duplicate bar code / Unknown bar code / Invalid slide data
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Target Slide / Barcode | **Mức độ:** warning | **Tài liệu:** VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 71, 72, 74
- **Mô tả lỗi:** Table B-1 tr.71, 72, 74: "Duplicate bar code" (đã nhập mã vạch này rồi), "Unknown bar code" (không nhận diện mã vạch phiến), hoặc "Invalid slide data" (dữ liệu phiến nhận về sai định dạng).
- **Nguyên nhân:** 1. Quét trùng một phiến trượt 2 lần hoặc lấy nhầm phiến đã dùng. 2. Mã vạch phiến VITEK® MS-DS chưa được lưu từ VITEK® FLEXPREP™ hoặc bị trầy xước/đọc sai ký tự.
- **Cách xử lý từng bước:**
  1. Với "Duplicate bar code": xóa dòng nhập phiến bị trùng (hoặc xóa toàn bộ danh sách đang nhập) rồi quét lại từng phiến.
  2. Với "Unknown bar code": xác nhận phiến đã được khai báo và Lưu (Save) trên VITEK® FLEXPREP™; xóa các mã vạch đã nhập và quét lại cẩn thận.
  3. Với "Invalid slide data" hoặc vẫn không nhận mã vạch -> liên hệ hỗ trợ kỹ thuật bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, slide-bc, duplicate bar code, unknown bar code, invalid slide data, slide

### [Code SLIDE-FLEX] Lỗi lấy dữ liệu phiến từ VITEK® FLEXPREP™ hoặc báo chưa xác thực trên FLEXPREP
- **Tên gốc EN:** Error retrieving slide data from VITEK FLEXPREP / Not authenticated on FLEXPREP
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** VITEK FLEXPREP / Certificates | **Mức độ:** warning | **Tài liệu:** VITEK® MS Instrument UM tr.71 / Service Manual Section 12.4 tr.208
- **Mô tả lỗi:** Table B-1 tr.71: "Error while retrieving slide data from the VITEK® FLEXPREP™". Hoặc SM 12.4 tr.208: Đã kết nối Portal nhưng FLEXPREP vẫn hiển thị chưa xác thực (not authenticated).
- **Nguyên nhân:** 1. Mất kết nối mạng giữa máy tính Acquisition Station, FLEXPREP và máy chủ VITEK® MS. 2. Tên máy chủ / địa chỉ IP VITEK® MS khai báo trên FLEXPREP không khớp với chứng chỉ bảo mật (platform certificates).
- **Cách xử lý từng bước:**
  1. Kiểm tra kết nối mạng LAN giữa trạm VITEK® FLEXPREP™, máy chủ VITEK® MS và Acquisition Station.
  2. Đảm bảo phiến đã được bấm lưu hoàn tất trên VITEK® FLEXPREP™.
  3. Nếu FLEXPREP báo chưa xác thực dù Portal vào được (SM 12.4 tr.208): mở FLEXPrep Advanced Configuration wizard để chỉnh lại chính xác Tên/IP máy chủ VITEK® MS khớp với chứng chỉ nền tảng, hoặc liên hệ kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, slide-flex, flexprep, slide data, authenticated, certificates

### [Code SPEC-BAD] Phổ khối xấu trong khi thu nhận (Bad Spectrum — Phân biệt Laser quá thấp / quá cao)
- **Tên gốc EN:** Bad spectrum (during acquisition) — GOOD vs BAD Spectrum (Appendix G)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Spectrum Quality / Laser Tuning | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM tr.75 / Service Manual Appendix G tr.331–333
- **Mô tả lỗi:** Software UM tr.75 báo "Bad spectrum (during acquisition)" — máy đánh giá phổ thu nhận không đạt yêu cầu (< 30 profiles đạt chuẩn trong mục tiêu 100 profiles).
- **Nguyên nhân:** 1. Phết mẫu không đồng đều, tinh thể CHCA xấu hoặc giếng bị cháy. 2. Laser quá thấp (Figure G.2 tr.331: cường độ rất thấp, ít đỉnh) HOẶC Laser quá cao (Figure G.3 tr.332: độ phân giải đỉnh rất xấu, đường nền dâng cao).
- **Cách xử lý từng bước:**
  1. Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên cùng giếng.
  2. Bước 2: Nếu vẫn báo "Bad spectrum" -> phết mới lại giếng đúng quy chuẩn mỏng đều + để khô hoàn toàn trước khi nạp.
  3. Bước 3: Nếu lặp lại trên nhiều giếng/cả giếng Calibrant -> đối chiếu hình mẫu GOOD vs BAD Spectrum trong Service Manual Appendix G (tr.331–333) và gọi kỹ sư bioMérieux chỉnh lại Laser Power / LD Gain.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, spec-bad, bad spectrum, good spectrum, laser too low, laser too high, 30 profiles

### [Code SPEC-FEW] Phổ khối không đủ số đỉnh cần thiết (Not enough peaks — không phân tích)
- **Tên gốc EN:** Sample or Calibration — Not enough peaks
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Spectrum Quality | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM tr.75 / Service Manual Appendix G tr.331
- **Mô tả lỗi:** Software UM tr.75 báo "Not enough peaks" — tệp mzML không có đủ số đỉnh phổ protein ribosom tối thiểu để định danh.
- **Nguyên nhân:** 1. Phết quá ít khuẩn lạc, quên nhỏ CHCA, chưa ly giải thành tế bào (quên Formic Acid với nấm men) hoặc lấy khuẩn lạc quá già. 2. Công suất Laser quá thấp (Figure G.2, SM tr.331) hoặc suy giảm Detector.
- **Cách xử lý từng bước:**
  1. Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên cùng giếng.
  2. Bước 2: Nếu vẫn báo "Not enough peaks" -> phết lại giếng mới đảm bảo đủ lượng sinh khối mỏng đều, bổ sung FA nếu là nấm men/nấm và nhỏ đủ 1 µL CHCA mới rồi chạy lại.
  3. Bước 3: Nếu lỗi xảy ra trên cả giếng Calibrant E. coli -> gọi kỹ sư bioMérieux kiểm tra Laser Power và Detector.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, spec-few, not enough peaks, mzml, spectrum, laser too low

### [Code SPEC-MANY] Phổ khối có quá nhiều đỉnh (Too many peaks — không phân tích)
- **Tên gốc EN:** Sample or Calibration — Too many peaks
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Spectrum Quality | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM tr.75 / Service Manual Appendix G tr.332
- **Mô tả lỗi:** Software UM tr.75 báo "Too many peaks" — tệp mzML gửi từ máy chứa quá nhiều đỉnh phổ nên hệ thống không thực hiện phân tích.
- **Nguyên nhân:** 1. Phết khuẩn lạc hỗn hợp hoặc quá dày, lẫn tạp chất môi trường nuôi cấy. 2. Công suất Laser quá cao gây nhiễu đỉnh nền hoặc lỗi tinh thể CHCA.
- **Cách xử lý từng bước:**
  1. Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên cùng giếng mẫu/hiệu chuẩn.
  2. Bước 2: Nếu vẫn báo "Too many peaks" -> phết lại giếng mới (lớp thật mỏng từ 1 khuẩn lạc đơn thuần khiết + 1 µL CHCA chuẩn) và chạy lại.
  3. Bước 3: Nếu xảy ra hàng loạt trên nhiều giếng -> liên hệ hỗ trợ kỹ thuật bioMérieux kiểm tra Laser Power / Fine Tuning.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, spec-many, too many peaks, mzml, spectrum, laser too high

### [Code SPEC-NOISY] Phổ khối bị nhiễu nền quá cao (Too noisy — không phân tích)
- **Tên gốc EN:** Sample or Calibration — Too noisy
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Spectrum Quality / Noise | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM tr.75 / Service Manual Table F.1 tr.293
- **Mô tả lỗi:** Software UM tr.75 báo "Too noisy" — tệp mzML có tỷ lệ tín hiệu trên nhiễu (S/N) kém / mức nhiễu quá cao nên không phân tích được.
- **Nguyên nhân:** 1. Nhiễu hóa học (Chemical noise — vùng 11000–13000 Da): nhiễm bẩn CHCA, tạp chất thạch/muối, phết quá dày. 2. Nhiễu điện tử (Electronic noise) hoặc công suất Laser quá cao.
- **Cách xử lý từng bước:**
  1. Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên cùng giếng.
  2. Bước 2: Nếu vẫn báo "Too noisy" -> phết lại giếng mới (tránh dính thạch/máu, dùng ống CHCA mới) và chạy lại.
  3. Bước 3: Nếu vẫn lặp lại trên nhiều giếng -> gọi kỹ sư bioMérieux kiểm tra Electronic vs Chemical noise (Table F.1 tr.293) và công suất Laser.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, spec-noisy, too noisy, noise, s/n, chemical noise, electronic noise

### [Code SPOT-COLOR] Giải mã màu sắc giếng mẫu trên Acquisition Station (Viền đỏ / Giếng đỏ nhưng Software xanh)
- **Tên gốc EN:** Acquisition Station Spot Progress Colors (Red/Green Border & Discrepancy)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Acquisition UI / Spot Status | **Mức độ:** info | **Tài liệu:** VITEK® MS Instrument UM tr.52 / Service Manual Section 12.6 tr.210
- **Mô tả lỗi:** Instrument UM tr.52 & SM 12.6 tr.210: Giếng Xanh lá viền Đỏ (đạt chất lượng nhưng chưa gửi được do lỗi mạng), Giếng Đỏ viền Xanh lá (không đạt chất lượng phổ nhưng vẫn gửi danh sách đỉnh sang Software -> đôi khi vẫn định danh Xanh trên VITEK MS Software/Middleware!), Giếng Đỏ viền Đỏ (vừa lỗi phổ vừa lỗi gửi).
- **Nguyên nhân:** 1. Viền ĐỎ: gián đoạn truyền thông tạm thời từ Acquisition Station sang VITEK® MS Software (hệ thống tự động gửi lại). 2. Giếng ĐỎ trên Acquisition nhưng XANH trên Software: số profile đạt chuẩn chưa đủ mục tiêu nhưng danh sách đỉnh vẫn đủ để Computation Engine định danh thành công.
- **Cách xử lý từng bước:**
  1. Với giếng có VIỀN ĐỎ (Green/Red with red border): kiểm tra kết nối mạng LAN tới máy chủ VITEK® MS Software; hệ thống sẽ tự động thử gửi lại (auto-retry).
  2. Với giếng ĐỎ VIỀN XANH (Red with green border): kiểm tra kết quả bên VITEK® MS Software — nếu đã ra định danh độ tin cậy cao thì vẫn hợp lệ; nếu báo No ID thì chọn lại giếng (màu vàng nhạt) để đọc lại (re-acquire).
  3. Ghi nhớ màu chuẩn: Xám = trống, Xanh dương đậm = chờ đọc, Xanh dương nhạt = đang đọc (mục tiêu 100 profiles, tối thiểu 30), Vàng nhạt = đang chọn đọc lại.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, spot-color, spot color, red border, green border, mau gieng, profiles

### [Code SPOT-SKIP] Hệ thống tự động bỏ qua một số giếng mẫu trong khi chạy (Skipped Spots)
- **Tên gốc EN:** Spots are skipped during the run (Workflow UM Appendix C)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Acquisition Station | **Mức độ:** warning | **Tài liệu:** VITEK® MS Workflow UM (161150-1304-F) — Appendix C trang 74
- **Mô tả lỗi:** Theo Workflow UM tr.74: Quá trình đọc dừng lại ở một giếng trong nhóm rồi nhảy cóc sang nhóm đọc tiếp theo (nếu có) trước khi chạy tiếp.
- **Nguyên nhân:** 1. Lỗi ngẫu nhiên của phần mềm Acquisition Station khi PC chạy liên tục lâu ngày không khởi động lại.
- **Cách xử lý từng bước:**
  1. Thoát ứng dụng Acquisition và khởi động lại máy tính Acquisition Station (Reboot PC).
  2. Mở lại ứng dụng Acquisition -> mở cửa buồng mẫu -> quét lại mã vạch tất cả các phiến mục tiêu trên khay adapter.
  3. Chọn thủ công tất cả các giếng bị bỏ qua (skipped spots) để đọc lại (re-acquire) rồi bấm Start.
  4. PHÒNG NGỪA: Theo khuyến cáo chính thức của hãng, nên khởi động lại máy tính Acquisition PC định kỳ 1 lần mỗi tuần.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, spot-skip, skipped spots, bo qua gieng, reboot, weekly

### [Code STAGE-ERR] Lỗi hiệu chuẩn bàn đặt phiến mẫu (Sample Stage) hoặc lỗi đưa về vị trí nạp
- **Tên gốc EN:** Problem while calibrating sample stage / sending stage to load location
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Sample Stage / Mechanics | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 72
- **Mô tả lỗi:** Table B-1 tr.72 báo: "Problem while calibrating the sample stage" hoặc "Problem while sending the stage to the load location".
- **Nguyên nhân:** 1. Bàn di chuyển mẫu X/Y (Sample stage) bị kẹt cơ khí, lắp khay adapter phiến trượt lệch hoặc hỏng động cơ/cảm biến hành trình stage.
- **Cách xử lý từng bước:**
  1. Nếu mở được cửa buồng mẫu, kiểm tra xem khay Adapter giữ phiến trượt có đặt đúng khớp hay bị kênh/vướng vật lạ không.
  2. Thử khởi động lại phần mềm Acquisition Station và thiết bị 1 lần.
  3. Nếu lỗi vẫn tiếp diễn -> gọi kỹ sư bioMérieux kiểm tra và hiệu chuẩn lại Sample Stage.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, stage-err, sample stage, load location, calibrating stage, adapter

### [Code SW-CERT] Vòng lặp tải vô hạn, Lỗi chứng chỉ bảo mật (Certificates) & Chặn Firewall khác lớp mạng
- **Tên gốc EN:** Infinite Loading Loop / Certificates Mismatch / WiFi Subnet Firewall (SM 12.4, 12.10–12.11)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Network / Certificates / Firewall | **Mức độ:** warning | **Tài liệu:** VITEK® MS V3.3 Service Manual — Section 12.4 tr.208 & 12.10–12.11 tr.214–221
- **Mô tả lỗi:** SM 12.4 & 12.10–12.11: Trang VITEK® MS / FSE lặp tải vô hạn, Portal không vào được bằng hostname, lỗi `PEM key file is password protected`, hoặc máy trạm khác lớp mạng WiFi bị chặn chia sẻ.
- **Nguyên nhân:** 1. Cấu hình IP/Hostname nền tảng không đồng nhất với chứng chỉ bảo mật (hoặc máy trạm khác subnet). 2. Windows Firewall chặn quy tắc `File and Printer Sharing (NB-Session-In / SMB-In)` qua lớp mạng khác.
- **Cách xử lý từng bước:**
  1. Nếu Portal không vào được bằng hostname: kiểm tra máy trạm cắm đúng cáp mạng Ethernet cùng subnet.
  2. Nếu bị vòng lặp tải vô hạn trên VITEK® MS / FSE Software: thực hiện quy trình `Reconfigure Network Addresses` và kiểm tra chứng chỉ qua `certificate-control-panel.cmd` / `certmgr.msc` (lưu ý Firefox dùng kho chứng chỉ riêng).
  3. Nếu báo lỗi tường lửa khi truy cập qua WiFi/khác subnet (SM 12.11 tr.219–221): mở quy tắc Windows Firewall `File and Printer Sharing (NB-Session-In / SMB-In)` cho dải IP hợp lệ.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, sw-cert, certificates, infinite loop, firewall, smb, hostname, pem

### [Code SW-DEGRADED] Kích hoạt Chế độ suy giảm (Degraded Mode) khi máy chủ Middleware/MYLA ngừng hoạt động
- **Tên gốc EN:** Degraded Mode — Middleware / MYLA Unavailable (Service Manual 11.10)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Middleware / MYLA / Degraded Mode | **Mức độ:** warning | **Tài liệu:** VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 11.10 trang 169–173
- **Mô tả lỗi:** Hệ thống Middleware (MYLA / MAESTRIA) bị gián đoạn không kết nối được nhưng phòng xét nghiệm vẫn cần tiếp tục phết phiến và thu nhận phổ trên VITEK® MS.
- **Nguyên nhân:** 1. Máy chủ Middleware bảo trì, hỏng mạng hoặc ngưng dịch vụ tạm thời.
- **Cách xử lý từng bước:**
  1. Mở công cụ `VitekMS-Software Configuration Wizard` theo hướng dẫn Service Manual Section 11.10 (tr.169–173).
  2. Tích chọn mục `VITEK MS Degraded network` để kích hoạt Chế độ suy giảm.
  3. LƯU Ý: Ở Chế độ suy giảm, người dùng chỉ có thể chuẩn bị phiến (preparation) và thu nhận phổ (acquisition); KHÔNG thể xem duyệt kết quả (review) cho đến khi Middleware được khôi phục lại.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, sw-degraded, degraded mode, middleware, myla, maestria

### [Code SW-LIS] Khắc phục lỗi kết nối LIS (Script tương thích 3.0 & Mất mật khẩu FTP sau Data Restore)
- **Tên gốc EN:** LIS Connectivity Issues — VitekMS 3.0 Compatibility & FTP after Data Restore (SM 12.1)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** LIS / BCI Connect / FTP | **Mức độ:** warning | **Tài liệu:** VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 12.1 trang 204–205
- **Mô tả lỗi:** Sau khi nâng cấp lên V3.3 hoặc sau khi khôi phục dữ liệu (Data Restore), bản tin định danh không gửi được sang LIS hoặc kênh FTP LIS báo lỗi.
- **Nguyên nhân:** 1. Chưa bật script tương thích `VitekMS 3.0 Compatibility` cho hệ thống LIS cũ. 2. Sau quá trình Data Restore, mật khẩu kênh FTP trong BCI Connect bị xóa trắng cần nhập lại.
- **Cách xử lý từng bước:**
  1. BẬT TƯƠNG THÍCH LIS 3.0 (SM 12.1.1 tr.204): Vào `BCI Connect > Configuration > Scripting > AI to LIS` -> bật script `VitekMS 3.0 Compatibility`.
  2. SỬA KÊNH FTP SAU DATA RESTORE (SM 12.1.2 tr.205): Vào `BCI Connect > Configuration > LIS > FTP LIS > Edit` -> nhập lại mật khẩu kênh FTP rồi lưu lại.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, sw-lis, lis, ftp, data restore, bci connect, compatibility

### [Code SW-LOCK] Không truy cập được phần mềm sau khi chỉnh nhầm ngày giờ tương lai (activemq_lock)
- **Tên gốc EN:** Software inaccessible after setting future date/time — activemq_lock (SM 12.4)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** PostgreSQL / ActiveMQ Lock | **Mức độ:** critical | **Tài liệu:** VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 12.4 trang 209
- **Mô tả lỗi:** Theo Service Manual 12.4 tr.209: Sau khi vô tình đặt ngày/giờ hệ thống sang tương lai rồi chỉnh lại, phần mềm VITEK® MS không thể khởi động/truy cập được.
- **Nguyên nhân:** 1. Bảng khóa `activemq_lock` trong cơ sở dữ liệu PostgreSQL `vitekms_db` vẫn lưu mốc thời gian tương lai khiến dịch vụ hàng đợi bị khóa cứng.
- **Cách xử lý từng bước:**
  1. Chỉnh lại chính xác ngày giờ và múi giờ hiện tại của máy chủ nền tảng VITEK® MS.
  2. Quy trình FSE (SM 12.4 tr.209): Kết nối vào cơ sở dữ liệu PostgreSQL (qua DBeaver/pgAdmin) -> mở bảng `vitekms_db/public/activemq_lock` -> xóa toàn bộ các dòng (clear all rows) trong bảng này.
  3. Khởi động lại toàn bộ nền tảng (restart platform) và kiểm tra truy cập lại Portal.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, sw-lock, activemq_lock, future date, postgres, inaccessible

### [Code SW-LOGIN] Lỗi đăng nhập, khóa chữ ký điện tử (e-signature) hoặc tên tài khoản bắt đầu bằng chữ số
- **Tên gốc EN:** Authentication / Login Error / E-Signature Failure / Username starts with digit
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** User Management / Security | **Mức độ:** warning | **Tài liệu:** VITEK® MS Software UM tr.76 / Instrument UM tr.71 / Service Manual tr.210
- **Mô tả lỗi:** Gồm các lỗi: "Authentication error" / "A problem was encountered while logging on" (Instrument UM tr.71), "Session will be closed due to e-signature failure" (Software UM tr.76), hoặc không thể đăng nhập Acquisition SW (SM 12.6 tr.210).
- **Nguyên nhân:** 1. Sai tên đăng nhập/mật khẩu hoặc nhập sai 3 lần ở chính sách bảo mật High (khóa e-signature). 2. Tên đăng nhập tạo trong User Management bắt đầu bằng một chữ số (không được phép trên Acquisition SW). 3. Mất kết nối tới dịch vụ xác thực mạng.
- **Cách xử lý từng bước:**
  1. Kiểm tra kỹ chữ hoa/thường, bộ gõ bàn phím (tắt Unikey/Telex) và nhập lại đúng tên đăng nhập + mật khẩu.
  2. Nếu bị khóa do sai e-signature 3 lần: yêu cầu quản trị viên (Admin) đặt lại mật khẩu rồi đăng nhập lại.
  3. Nếu tạo tài khoản mới nhưng không đăng nhập được Acquisition SW (SM 12.6 tr.210): kiểm tra đảm bảo username KHÔNG bắt đầu bằng chữ số (0–9).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, sw-login, login, authentication, e-signature, password, digit

### [Code SW-LOGS] Đường dẫn thu thập Nhật ký (Logs), Công cụ FSE & Xuất tệp mzML gửi hỗ trợ
- **Tên gốc EN:** Consulting Log Files, Service Tools & Exporting mzML (SM 12.9, 11.18)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** FSE Diagnostics / Logs | **Mức độ:** info | **Tài liệu:** VITEK® MS V3.3 Service Manual — Section 12.9 tr.212–214 & 11.18 tr.192
- **Mô tả lỗi:** Cần thu thập tệp nhật ký lỗi (lưu 35 ngày), báo cáo Fine Tuning hoặc tệp phổ mzML để gửi kỹ sư bioMérieux phân tích sự cố chuyên sâu.
- **Nguyên nhân:** 1. Yêu cầu điều tra nguyên nhân gốc từ hỗ trợ kỹ thuật cấp 2 / GCS bioMérieux.
- **Cách xử lý từng bước:**
  1. XUẤT TỪ GIAO DIỆN NGƯỜI DÙNG (Software UM tr.72–73): Vào `Administration tasks > Export system events` để xuất sự kiện, hoặc `Download MZML from server` để tải tệp phổ hiệu chuẩn/mẫu.
  2. LOG ACQUISITION STATION (lưu 35 ngày, SM 12.9 tr.213): `D:\biomerieux\data\vitekms\logs\` (gồm `MicrobiolIdentification`, `InstrumentControl\ICS`, `InstrumentStatus\ISS`, `BackupRestore`, `Engineering\DataAcquisition`) hoặc truy cập từ xa qua `http://[IP_Acquisition_Station]/vitekms_logs` & `/vitekms_fine_tuning_reports`.
  3. LOG BRICE & PREP STATION: BRICE tại `D:\biomerieux\programs\brice\logs\` (`brice.log`, `msce.log`); Prep Station tại `D:\Programs\biomerieux\VitekMSPrepStation\usbds`.
  4. CÔNG CỤ FSE (SM 11.18 tr.192): `C:\Program Files\Shimadzu Biotech MALDI solutions\Service Tools` (PHẢI dừng 2 dịch vụ `Shimadzu Biotech Instrument Control` và `Instrument Status` trước khi chạy).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, sw-logs, logs, mzml, brice.log, ics, iss, service tools

### [Code SW-SARAMIS] Khắc phục sự cố nâng cấp bản vá SARAMIS SQL Server 2022 & SSMS (Appendix I.6)
- **Tên gốc EN:** SARAMIS SQL Server 2022 Patch & SSMS Installation Troubleshooting (SM App I.6)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** SARAMIS / SQL Server 2022 | **Mức độ:** warning | **Tài liệu:** VITEK® MS V3.3 Service Manual (161150-1649-M) — Appendix I.6 trang 391–392
- **Mô tả lỗi:** Theo Service Manual Appendix I.6 tr.391–392: Quá trình chạy công cụ nâng cấp SARAMIS SQL Server 2022 hoặc cài đặt SSMS 2022 báo lỗi.
- **Nguyên nhân:** 1. Thiếu Microsoft Visual C++ Redistributable mới nhất, thiếu .NET 4.8 hoặc đang mở sẵn SARAMIS Premium/SSMS trong lúc chạy bản vá.
- **Cách xử lý từng bước:**
  1. Kiểm tra đầy đủ điều kiện tiên quyết trước khi chạy bản vá: đăng nhập tài khoản `bmx_admin`, dịch vụ `MSSQLSERVER` đang chạy, phiên bản KB 4.17, đã cài .NET 4.8 và ĐÓNG hoàn toàn SARAMIS Premium & SSMS.
  2. Nếu cài đặt SSMS 2022 báo lỗi: cài đặt bổ sung bản Microsoft Visual C++ Redistributable mới nhất rồi chạy lại.
  3. Kiểm tra chi tiết tệp nhật ký cài đặt tại thư mục: `D:\bioMerieux\programs\installer\saramis-migration-tool-1.0.1-0`.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, sw-saramis, saramis, sql server 2022, ssms, vc++, bmx_admin

### [Code SW-SERVER] Không kết nối được máy chủ bioMérieux hoặc lỗi giao tiếp cơ sở dữ liệu
- **Tên gốc EN:** Unable to connect to bioMérieux server / Database communication error
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Server / Database / webservices.ini | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.71, 73–74 / Service Manual Section 12.4 tr.208
- **Mô tả lỗi:** Table B-1 tr.71, 73, 74: "Unable to connect to the bioMérieux server", "Database communication error", "The database has reported an error".
- **Nguyên nhân:** 1. Mất kết nối mạng LAN tới máy chủ VITEK® MS Software. 2. Tệp cấu hình `webservices.ini` bị thiếu hoặc hỏng. 3. Dịch vụ cơ sở dữ liệu trên máy chủ gặp sự cố hoặc chưa khởi động xong.
- **Cách xử lý từng bước:**
  1. Kiểm tra kết nối mạng LAN giữa máy trạm/Acquisition PC và máy chủ VITEK® MS Software (nếu vừa khởi động lại máy chủ, chờ thêm 2–3 phút để toàn bộ dịch vụ lên hoàn tất).
  2. Nếu báo lỗi cơ sở dữ liệu ("The database has reported an error"): khởi động lại máy tính PC theo Table B-1 tr.73.
  3. Nếu báo "Unable to connect to bioMérieux server": phối hợp quản trị mạng / kỹ sư bioMérieux kiểm tra kết nối và tệp `webservices.ini`.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, sw-server, database, webservices.ini, server, network

### [Code SW-UI] Các lỗi giao diện phần mềm (Đã duyệt kết quả, Trùng số chủng, Lỗi in cắt chữ, Lỗi font CSV)
- **Tên gốc EN:** Software UI Errors — Already Reviewed / Isolate Validated / Print Truncation / CSV UTF-8
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Web UI / Reporting / CSV | **Mức độ:** info | **Tài liệu:** VITEK® MS Software UM (161150-1124-D) tr.75–78 / Workflow UM tr.75
- **Mô tả lỗi:** Software UM tr.75–78 & Workflow UM tr.75: "Already reviewed by <user>", "Isolate number is not allowed because validated", "Configuration is not valid", lỗi hiển thị web, in báo cáo bị cắt chữ bằng dấu chấm (...), lỗi ký tự đặc biệt khi mở file CSV bằng Excel.
- **Nguyên nhân:** 1. Hai người dùng cùng duyệt 1 kết quả hoặc dùng lại số isolate đã gửi LIS. 2. In trực tiếp từ trình duyệt web thay vì mở file PDF để in. 3. Mở thẳng file CSV xuất ra bằng Excel không chọn mã hóa UTF-8 và dấu phân cách "|".
- **Cách xử lý từng bước:**
  1. LỖI HIỂN THỊ WEB / LỖI KỸ THUẬT: Nhấn F5 tải lại trang (hoặc khởi động lại trình duyệt). Với "Configuration is not valid": bấm OK, sửa các mục tô đỏ rồi Save.
  2. TRÙNG ISOLATE ĐÃ DUYỆT LIS: Dùng một số thứ tự chủng (isolate number) khác.
  3. IN BÁO CÁO BỊ CẮT CHỮ (...): Xuất báo cáo ra PDF và in từ phần mềm đọc PDF (Adobe Reader/PDF viewer), KHÔNG in trực tiếp từ trình duyệt.
  4. LỖI FONT KHI MỞ CSV BẰNG EXCEL: Trong Excel chọn Data > From Text/CSV -> chọn File origin: Unicode (UTF-8), Delimiter: --Custom-- nhập dấu gạch đứng `|` -> lưu lại dạng `.xls/.xlsx`.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, sw-ui, already reviewed, isolate, csv, utf-8, print, f5

### [Code TEMP-HIGH] Nhiệt độ phòng hoặc nhiệt độ bên trong máy quá cao (Quá nhiệt / Tự ngắt bơm >= 33°C)
- **Tên gốc EN:** Instrument ambient / internal air temperature too high / overheating (>= 33°C shutdown)
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Thermal / Airflow / Cooling | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.69, 71–72 / Service Manual Section 12.5–12.6 tr.209–210
- **Mô tả lỗi:** Table B-1 tr.71–72 & SM 12.6 tr.210: "Instrument ambient temperature is too high", "Instrument internal air temperature is critical", "Instrument is overheating". Nếu nhiệt độ bên trong đạt >= 33°C quá 5 phút, máy tự ngắt bơm, tự reset và báo lỗi.
- **Nguyên nhân:** 1. Nhiệt độ phòng xét nghiệm vượt quá giới hạn cho phép (chuẩn vận hành 18°C – 26°C; ngưỡng báo lỗi > 28°C / > 30°C). 2. Máy đặt quá sát tường sau (cần khoảng trống tản nhiệt phía sau 200–350 mm) hoặc quạt tản nhiệt bị hỏng/bám bụi.
- **Cách xử lý từng bước:**
  1. Kiểm tra và hạ nhiệt độ phòng xét nghiệm xuống <= 26°C (dải chuẩn 18°C – 26°C).
  2. Kiểm tra khoảng cách phía sau máy đến tường tối thiểu 200–350 mm, đảm bảo luồng khí tản nhiệt và các quạt làm mát hoạt động thông thoáng.
  3. Nếu máy đã tự ngắt bơm do >= 33°C (SM 12.6 tr.210): bấm OK -> đóng Acquisition SW -> tắt nguồn Acquisition Station PC trước rồi tắt nguồn máy -> chờ vài giây -> bật nguồn máy trước rồi bật PC (kiểm tra cài lại USB driver nếu bị mất sau reset).
  4. Nếu phòng mát <= 26°C nhưng máy vẫn báo quá nhiệt -> gọi ngay kỹ sư bioMérieux kiểm tra quạt tản nhiệt và cảm biến nhiệt.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, temp-high, temperature, overheating, 26c, 33c, nhiet do, airflow, cooling fan

### [Code VAC-BACK] Lỗi bơm sơ cấp (Backing/Rotary Pump) hoặc cảm biến đo chân không (Gauge)
- **Tên gốc EN:** Problem with backing pump / backing gauge / source gauge / flight tube gauge
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Vacuum / Gauges & Rotary Pump | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 73
- **Mô tả lỗi:** Table B-1 tr.73 báo một trong các lỗi: "Problem with the backing pump", "Problem with the backing gauge", "Problem with the source gauge", hoặc "Problem with the flight tube gauge. The system will continue to pump."
- **Nguyên nhân:** 1. Hỏng bơm hút sơ cấp (Rotary backing pump), thiếu dầu bơm/rò rỉ đường ống backing line. 2. Hỏng cảm biến đo chân không (Backing gauge, Source gauge hoặc Flight tube gauge).
- **Cách xử lý từng bước:**
  1. Kiểm tra xem bơm sơ cấp (Backing/Rotary pump) bên dưới/cạnh máy còn chạy êm hay có tiếng kêu lạ, mất nguồn hoặc rò dầu không.
  2. Ghi lại chính xác loại cảm biến/bơm bị báo lỗi (Backing / Source / Flight tube).
  3. Liên hệ ngay kỹ sư bioMérieux (lưu ý: riêng lỗi Flight tube gauge hệ thống vẫn tiếp tục duy trì bơm hút để bảo vệ chân không trong khi chờ kỹ sư).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, vac-back, backing pump, rotary pump, backing gauge, source gauge, flight tube gauge

### [Code VAC-GATE] Lỗi đóng hoặc mở van cổng chân không (Gate Valve)
- **Tên gốc EN:** Problem while closing / Unable to open or close the gate valve
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Vacuum / Gate Valve | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.72, 74 / Service Manual tr.212
- **Mô tả lỗi:** Table B-1 tr.72 & 74 báo: "Problem while closing the gate valve", "Unable to close the gate valve", hoặc "Unable to open the gate valve".
- **Nguyên nhân:** 1. Van cổng cách ly giữa buồng nguồn (SAC) và ống bay (Flight tube) bị kẹt cơ khí, lỗi khí nén/motor hoặc hỏng cảm biến hành trình van.
- **Cách xử lý từng bước:**
  1. Chờ máy hoàn tất thao tác hiện tại, không tắt đột ngột nguồn máy.
  2. Ghi lại thời điểm phát sinh lỗi và gọi ngay kỹ sư bioMérieux kiểm tra cụm Gate Valve (lưu ý trong Engineering Module, lệnh Initialize Motors sẽ tự đóng FT Gate — cần chuyển Standby rồi Operate).
- **Từ khóa:** vitek ms, vitekms, maldi, tof, vac-gate, gate valve, ft gate, vacuum

### [Code VAC-LED] Giải mã Đèn mặt trước máy (Power, Operating, Vacuum) & Đèn Vacuum nhấp nháy
- **Tên gốc EN:** Front Panel Lights & Vacuum Light Flashing
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Front Panel / Vacuum Alert | **Mức độ:** warning | **Tài liệu:** VITEK® MS Instrument UM tr.32 & 69 / Service Manual Section 12.5 tr.209
- **Mô tả lỗi:** Mặt trước máy VITEK® MS có 4 đèn: Power (Xanh lá = có nguồn), Operating (Vàng = máy sẵn sàng thu nhận dữ liệu), Vacuum (Xanh lá sáng liên tục = mọi cảm biến chân không đã đạt ngưỡng thu nhận; NHẤP NHÁY = phần mềm phát hiện lỗi hệ thống chân không), Negative (không dùng).
- **Nguyên nhân:** 1. Đèn Vacuum nhấp nháy báo hiệu lỗi hệ thống chân không (rò khí cửa, lỗi bơm hoặc lỗi cảm biến chân không) kèm cảnh báo trên Supervision.
- **Cách xử lý từng bước:**
  1. Mở ngay phần mềm Acquisition Station -> kiểm tra hộp thoại Supervision để đọc chính xác thông báo lỗi chân không cụ thể.
  2. Kiểm tra cửa buồng mẫu và gioăng cửa trước nếu lỗi xảy ra ngay sau khi nạp phiến.
  3. Nếu đèn Vacuum vẫn tiếp tục nhấp nháy -> liên hệ kỹ sư bioMérieux kiểm tra Source Vacuum theo Instrument Service Manual.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, vac-led, vacuum light flashing, front panel lights, operating, power

### [Code VAC-PUMP] Không thể hút chân không sơ cấp hoặc bơm hút buồng nạp mẫu (Source Chamber)
- **Tên gốc EN:** Attempts to pump / unable to pump / unable to rough the sample chamber / source
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Vacuum System / Door Seal | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 71–72
- **Mô tả lỗi:** Acquisition Station báo một trong các thông báo (Table B-1): "Attempts to pump the sample chamber have failed", "Instrument was unable to pump the source", hoặc "Instrument was unable to rough the source". Đèn Vacuum có thể nhấp nháy.
- **Nguyên nhân:** 1. Gioăng cao su cửa trước buồng mẫu (Front door seal / O-ring) bị bẩn, dính sợi bụi, lắp lệch hoặc lão hóa gây rò khí. 2. Van xả khí (Vent valve) bị hở/lỗi không đóng kín.
- **Cách xử lý từng bước:**
  1. Mở cửa buồng mẫu (khi đã xả khí xong) và kiểm tra kỹ gioăng cao su cửa trước (Front door seal) xem có tóc, sợi vải, bụi, vết xước hoặc biến dạng không.
  2. Lau sạch gioăng cửa và bề mặt tiếp xúc kim loại bằng khăn không xơ khô/cồn nhẹ, đảm bảo không có vật cản kẹt mép cửa rồi đóng cửa lại.
  3. Thử chạy lại chu trình bơm hút chân không buồng mẫu.
  4. Nếu lỗi vẫn tái diễn -> khả năng hỏng van xả khí (Vent valve) hoặc rò rỉ đường chân không, liên hệ kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, vac-pump, vacuum, pump, rough, door seal, vent valve, chan khong

### [Code VAC-TURBO] Lỗi bơm chân không Turbo buồng phân tích (Analyser) hoặc buồng nguồn (Source)
- **Tên gốc EN:** Problem with one of the analyser turbo pumps / source turbo pump
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Vacuum / Turbo Pumps | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 73
- **Mô tả lỗi:** Báo lỗi "Problem with one of the analyser turbo pumps" hoặc "Problem with the source turbo pump" (Table B-1 tr.73). Máy dừng không thể đạt mức chân không cao (SAC < 5.0e-6 mbar).
- **Nguyên nhân:** 1. Bơm Turbo (Analyser hoặc Source turbo pump) bị lỗi vòng bi/bộ điều khiển. 2. Rò rỉ chân không trong buồng nguồn hoặc áp suất chân không tổng quá thấp không đủ điều kiện cho bơm Turbo hoạt động.
- **Cách xử lý từng bước:**
  1. Kiểm tra cửa buồng mẫu và gioăng cửa trước đã đóng kín hoàn toàn chưa.
  2. Kiểm tra đèn Vacuum trên mặt trước và trạng thái các bơm/áp suất trong sơ đồ Supervision.
  3. KHÔNG cố bật tắt nguồn máy liên tục nhiều lần để tránh hỏng cánh bơm Turbo đang quay tốc độ cao.
  4. Ghi lại chính xác tên bơm báo lỗi (Analyser hay Source turbo) và gọi ngay kỹ sư bioMérieux.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, vac-turbo, turbo pump, analyser, source turbo, vacuum

### [Code VAC-VENT] Không thể xả khí buồng nguồn hoặc không mở được cửa trước buồng mẫu
- **Tên gốc EN:** Instrument failed to vent the source / Front door cannot be opened
- **Model:** VITEK® MS (V3.2 / V3.3)
- **Phân hệ:** Vacuum System / Vent Valve | **Mức độ:** critical | **Tài liệu:** VITEK® MS Instrument UM tr.72 / V3.3 Service Manual Section 12.6 tr.210
- **Mô tả lỗi:** Hiển thị lỗi "Instrument failed to vent the source" (UM p.72) hoặc cửa trước buồng nạp phiến không thể mở ra (SM 12.6 p.210 — bơm sơ cấp và bơm turbo tự động tắt, van đóng kín, đôi khi không hiện thông báo lỗi).
- **Nguyên nhân:** 1. Cảm biến đo chân không (Vacuum gauge) hoặc van xả khí (Vent valve) bị lỗi. 2. Buồng nguồn chưa xả áp hoàn toàn về áp suất khí quyển.
- **Cách xử lý từng bước:**
  1. Tuyệt đối KHÔNG dùng lực cạy cưỡng bức cửa trước buồng mẫu khi buồng còn chân không.
  2. Mở sơ đồ trạng thái Supervision (Supervision status diagram) trên Acquisition Station để kiểm tra xem hệ thống đã báo "System vented" chưa.
  3. Nếu không xả khí được hoặc đã báo "System vented" nhưng cửa vẫn khóa -> liên hệ kỹ sư bioMérieux chẩn đoán qua phần mềm Engineering và kiểm tra Vent valve / Vacuum gauge.
- **Từ khóa:** vitek ms, vitekms, maldi, tof, vac-vent, vent, door cannot be opened, vacuum gauge, vent valve

## HỆ THỐNG: MAESTRIA™ (48 mã lỗi)

### [Code ACL-IGNORE] Các lỗi ACL Control Panel được phép bỏ qua & Quy định cấm Shared Folder (9.9 & 9.11.9)
- **Tên gốc EN:** ACL Control Panel Ignorable Errors & Forbidden Shared Folders (9.9 & 9.11.9)
- **Phân hệ:** Windows ACL / Permissions | **Mức độ:** info | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update — Section 9.9 tr.192 & Known Issue 9.11.9 tr.207
- **Mô tả lỗi:** Inst 9.9 pp.192–194 & 9.11.9 tr.207: Nhật ký ACL Control Panel (`D:\biomerieux\data\acl-control-panel\logs`) báo lỗi `Error on User Authenticated Users creation`, lỗi trên `F:\BMX-BACKUP`, hoặc lỗi trong thư mục tạm.
- **Nguyên nhân:** 1. Một số thông báo ACL trên `Authenticated Users`, `F:\BMX-BACKUP` và file tạm là hành vi đã biết không ảnh hưởng hệ thống. 2. Ngược lại, tạo Shared Folder nằm trong `BIOMERIEUX_PROGRAMS/DATA/DB/BACKUP` sẽ bị Consistency Check chặn cứng.
- **Cách xử lý từng bước:**
  1. Các lỗi `Error on User Authenticated Users creation`, lỗi ACL đối với `F:\BMX-BACKUP` (9.11.9) và lỗi tham chiếu file trong thư mục tạm có thể BỎ QUA an toàn.
  2. Tuyệt đối KHÔNG tạo Windows Shared Folder bên trong bất kỳ thư mục hệ thống nào thuộc `BIOMERIEUX_*`.
- **Từ khóa:** maestria, middleware, myla, acl-ignore, acl, authenticated users, bmx-backup, shared folders, 9.11.9

### [Code AD-SKEEPER] Lỗi tích hợp Active Directory trên Skeeper Control Panel & CAS (6.11.5)
- **Tên gốc EN:** Active Directory Integration Troubleshooting (Skeeper Control Panel & CAS)
- **Phân hệ:** Active Directory / Skeeper / CAS | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 6.11.5 trang 131–132
- **Mô tả lỗi:** Inst 6.11.5 pp.131–132: Skeeper báo `Unable to connect. Unknown host?`, `Unable to authenticate`, `unable to search for users`, `unable to find test user`, hoặc CAS báo `Unable to log`.
- **Nguyên nhân:** 1. Sai URL/Port Active Directory, sai Service Account DN/Password, sai User Base DN hoặc sai `users Filter` (`cn=` vs `sAMAccountName=`). 2. Quên khởi động lại dịch vụ `bMx Skeeper REST Server` sau khi lưu cấu hình.
- **Cách xử lý từng bước:**
  1. `Unable to connect`: kiểm tra Active Directory URL, mạng tới AD và số Port.
  2. `Unable to authenticate`: kiểm tra lại Service Account DN và Password.
  3. `Unable to search / find test user`: kiểm tra `User Base DN`, `users Filter` và xác nhận tài khoản test có tồn tại trên AD.
  4. `CAS Unable to log`: kiểm tra login khớp `cn=` hoặc `sAMAccountName=` theo cấu hình `User Filter` và không chứa ký tự cấm.
  5. BẮT BUỘC: Khởi động lại dịch vụ **`bMx Skeeper REST Server`** sau mọi thay đổi trong Skeeper Control Panel.
- **Từ khóa:** maestria, middleware, myla, ad-skeeper, active directory, skeeper, cas, samaccountname, ldap

### [Code AMQ-QUEUE] Tắc nghẽn hàng đợi ActiveMQ, dọn DLQ & Lỗi VM Quiesce ép dừng ActiveMQ (9.11.12)
- **Tên gốc EN:** ActiveMQ Queue Congestion, DLQ Purge & VM Quiesce Script Timeout (9.11.12)
- **Phân hệ:** ActiveMQ / Message Broker | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update — Section 7.2.7 tr.147 & Known Issue 9.11.12 tr.208
- **Mô tả lỗi:** Bản tin giữa các thiết bị/LIS bị chậm hoặc tồn đọng trên ActiveMQ (`ActiveMQ.DLQ`), hoặc ActiveMQ bị lỗi sau mỗi lần snapshot/backup máy ảo VM.
- **Nguyên nhân:** 1. Tồn đọng bản tin lỗi trong hàng đợi `ActiveMQ.DLQ` hoặc khóa thực thể (`Locks monitoring`). 2. Known Issue 9.11.12 (Inst tr.208): Script `C:\Windows\pre-post-script.ps1` chỉ chờ tắt ActiveMQ 10 giây không đủ khiến dịch vụ bị ép dừng hỏng dữ liệu.
- **Cách xử lý từng bước:**
  1. GIÁM SÁT & DỌN HÀNG ĐỢI (Inst 7.2.7 pp.147–148): Vào `MAESTRIA Service Software > Message monitoring > Queues monitoring` xem `Queue Size` / `Trend` và thực hiện `Purge` đối với `ActiveMQ.DLQ` khi cần; kiểm tra tab `Locks monitoring` tìm thực thể bị treo khóa.
  2. SỬA LỖI VM QUIESCE (Inst 9.11.12 tr.208): Mở tệp `C:\Windows\pre-post-script.ps1` và sửa dòng 43 từ `Start-Sleep 10` thành `Start-Sleep 90` để ActiveMQ có đủ thời gian dừng an toàn.
- **Từ khóa:** maestria, middleware, myla, amq-queue, activemq, dlq, purge, quiesce, pre-post-script, 9.11.12

### [Code AST-NORULE] Quy tắc AST / Selective Reporting không chạy hoặc kháng sinh bị ẩn vẫn gửi sang LIS
- **Tên gốc EN:** AST Rules / Selective Reporting Not Applied & Suppressed Antibiotics Still Sent to LIS
- **Phân hệ:** AST Rules / Selective Reporting | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ User Manual tr.186 / Configuration Guide V5.1 pp.16–20, 30
- **Mô tả lỗi:** UM tr.186 & Cfg Guide pp.16–20, 30: Quy tắc diễn giải/chọn lọc kháng sinh không được áp dụng trên kết quả AST, hoặc kháng sinh đã đánh dấu suppressed vẫn hiện trên LIS.
- **Nguyên nhân:** 1. Với Selective Reporting: chưa nhận LIS request trước khi có kết quả AST, hoặc mã Clinical Context không khớp chính xác mã LIS gửi. 2. Tiêu chí dùng kháng sinh suy luận (deduced drug) hoặc dùng nhóm vi sinh vật (Organism group) đang bị rỗng trong Knowledge Base. 3. Quy tắc AST mới không tự áp dụng hồi tố cho kết quả cũ. 4. Chưa bật rule ẩn kháng sinh suppressed trong BCI Connect.
- **Cách xử lý từng bước:**
  1. Đảm bảo LIS request đến trước kết quả AST và mã Clinical Context khớp 100% ký tự LIS gửi.
  2. KHÔNG dùng *Organism groups* rỗng trong tiêu chí Breakpoints / Selective Reporting (chọn trực tiếp theo loài/họ) và không đặt tiêu chí trên deduced drug.
  3. Để ẩn kháng sinh *suppressed* khi gửi sang LIS (Cfg Guide tr.20): kiểm tra và BẬT quy tắc lọc suppressed tương ứng bên trong **BCI Connect**.
- **Từ khóa:** maestria, middleware, myla, ast-norule, ast rules, selective reporting, suppressed, organism group, clinical context

### [Code AV-EXCL] Cấu hình loại trừ Antivirus tránh treo/chậm máy chủ MAESTRIA™ & CLARION™
- **Tên gốc EN:** Antivirus Folder Exclusions for MAESTRIA & CLARION Qlik
- **Phân hệ:** Server Performance / Antivirus | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ User Manual tr.22 / CLARION UM Appendix B tr.17
- **Mô tả lỗi:** Hệ thống MAESTRIA™ hoặc CLARION™ phản hồi rất chậm, khóa tệp cơ sở dữ liệu, lỗi backup/archive hoặc treo dịch vụ do phần mềm diệt virus quét thời gian thực (real-time scan).
- **Nguyên nhân:** 1. Chưa cấu hình loại trừ (exclusions) các thư mục dữ liệu, cơ sở dữ liệu và Qlik trong phần mềm diệt virus của bệnh viện.
- **Cách xử lý từng bước:**
  1. Cấu hình loại trừ các thư mục MAESTRIA theo hướng dẫn mục Antivirus Setup trong User Manual (tr.22).
  2. Với máy chủ có cài CLARION™ Lab Analytics (CLARION UM Appendix B tr.17): bắt buộc loại trừ `%ProgramData%\Qlik`, `%ProgramFiles%\Qlik\Sense`, thư mục share cài đặt, `D:\Labanalytics`, và tắt giao thức SMB v1.
- **Từ khóa:** maestria, middleware, myla, av-excl, antivirus, exclusions, qlik, slow, performance

### [Code BC-EARLY] Cảnh báo chai dỡ trước hạn, Chai vô danh (?) & Chai dỡ sớm không hiện trong Load List
- **Tên gốc EN:** Bottle Unloaded Too Early / Anonymous Bottle / Not in Load List
- **Phân hệ:** Blood Culture Workflow | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ User Manual (161150-1677 C) — Trang 157 & 185
- **Mô tả lỗi:** Synoptic hiển thị biểu tượng `?` (Anonymous bottle) hoặc tam giác cam (Bottle unloaded too early); chai dỡ trước hạn không xuất hiện lại trong mục Load List (UM pp.157, 185).
- **Nguyên nhân:** 1. Chai được nạp không có thông tin chỉ định (Anonymous) hoặc bị lấy ra khỏi máy ủ trước ngày/giờ kết thúc chu kỳ ủ. 2. Load List chỉ hiển thị các chai CHƯA TỪNG được nạp lần nào.
- **Cách xử lý từng bước:**
  1. Với chai vô danh (`?`): mở counter `Anonymous bottles` trên Activity Dashboard để gán đúng thông tin bệnh nhân/mẫu.
  2. Để theo dõi các chai bị dỡ sớm (không hiện trong Load List): tạo một Counter riêng với điều kiện `Load status = Unloaded` VÀ `Result status = In progress` (UM tr.185).
- **Từ khóa:** maestria, middleware, myla, bc-early, anonymous bottle, unloaded too early, load list, counter

### [Code BC-MTT] Xung đột thời gian ủ tối đa chai cấy máu (Max Test Time Conflict — Đồng hồ đỏ)
- **Tên gốc EN:** Max Test Time (MTT) Conflict (Red Clock Icon)
- **Phân hệ:** Blood Culture Workflow | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ User Manual tr.106, 118, 157 / Install-Update 6.10.4 tr.127
- **Mô tả lỗi:** Trên Routine Activity Dashboard & Lab Routine Synoptic hiển thị biểu tượng đồng hồ màu đỏ (Max Test Time Conflict) trên chai cấy máu.
- **Nguyên nhân:** 1. Thời gian ủ tối đa gửi từ LIS hoặc chỉnh sửa trên MAESTRIA khác với giá trị trên máy ủ (VIRTUO / BACT/ALERT 3D). 2. Mất kết nối khiến máy ủ không nhận được lệnh cập nhật. 3. Người dùng sửa Max Test Time trực tiếp trên VIRTUO cùng lúc với MAESTRIA (VIRTUO ưu tiên giữ giá trị người dùng nhập đầu tiên và bỏ qua bản cập nhật từ MAESTRIA).
- **Cách xử lý từng bước:**
  1. Kiểm tra xem máy ủ có đang kết nối bình thường với MAESTRIA không để thiết bị tự đồng bộ lại giá trị đúng.
  2. Chỉnh sửa trực tiếp Max Test Time khớp nhau trên thiết bị ủ (VIRTUO/3D) hoặc nhận lại giá trị đúng từ LIS (hoặc dỡ chai khi hoàn tất).
- **Từ khóa:** maestria, middleware, myla, bc-mtt, max test time, mtt conflict, red clock, blood culture

### [Code BC-NOLINK] Không tính được liên kết chai & ngoại nhiễm giả định (Giới hạn 500 chai / bệnh nhân)
- **Tên gốc EN:** No Bottle Link Calculated / No Presumptive Contamination (>= 500 bottles)
- **Phân hệ:** Blood Culture / Contamination | **Mức độ:** info | **Tài liệu:** MAESTRIA™ User Manual (161150-1677 C) — Appendix C trang 188
- **Mô tả lỗi:** UM tr.188: Không có liên kết giữa các chai cấy máu của một bệnh nhân và không cảnh báo ngoại nhiễm giả định; hoặc liên kết chai thủ công tạo trên MYLA không hiển thị sau nâng cấp.
- **Nguyên nhân:** 1. Thuật toán tính liên kết chai & phát hiện ngoại nhiễm bị giới hạn cho bệnh nhân có dưới 500 chai (`< 500` bottles). 2. Các liên kết chai thủ công tạo trong MYLA cũ không được di chuyển sang giao diện MAESTRIA (chỉ còn lưu trong Stats & Reporting).
- **Cách xử lý từng bước:**
  1. Xác nhận hồ sơ bệnh nhân không vượt quá 500 chai cấy máu (VD: dùng chung 1 mã bệnh nhân giả/Test cho quá nhiều chai) -> luôn tách đúng mã bệnh nhân thật riêng biệt.
  2. Nếu cần tra cứu liên kết chai thủ công cũ từ MYLA trước khi nâng cấp: xem trong phân hệ **Stats & Reporting**.
- **Từ khóa:** maestria, middleware, myla, bc-nolink, bottle link, 500, contamination, myla migration

### [Code BC-RELOAD] Lỗi nạp nhầm chai sang hệ thống khác (Bottle Reload Error) & Chai dương tính chưa xác nhận
- **Tên gốc EN:** Bottle Reload Error & Unconfirmed Positive Bottle
- **Phân hệ:** Blood Culture Workflow | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ User Manual (161150-1677 C) — Trang 105, 157, 187
- **Mô tả lỗi:** Synoptic hiển thị biểu tượng hai mũi tên ngược chiều (Bottle reload error), hoặc chai mang cờ "Unconfirmed positive bottle" (UM pp.105, 157, 187).
- **Nguyên nhân:** 1. Bottle reload error: Chai đang ủ bị dỡ ra và nạp nhầm sang một hệ thống cấy máu khác -> mất đường cong tăng trưởng cũ và máy mới đếm lại từ T0 (NGUY CƠ ÂM TÍNH GIẢ!). 2. Unconfirmed positive bottle: Chai từng báo dương tính nhưng bị dỡ ra rồi nạp lại thành âm tính tạm thời/âm tính.
- **Cách xử lý từng bước:**
  1. Với Bottle reload error: kiểm tra ngay vị trí chai và thực hiện cấy chuyển (subculture) / nhuộm Gram đánh giá lâm sàng vì hệ mới đếm lại từ T0 có thể bỏ sót pha tăng trưởng.
  2. Với Unconfirmed positive bottle: kiểm tra bệnh phẩm theo quy trình dương tính (cờ sẽ tự biến mất nếu chai báo dương tính trở lại).
- **Từ khóa:** maestria, middleware, myla, bc-reload, bottle reload error, unconfirmed positive, false negative, t0

### [Code BITLOCKER] Lỗi mã hóa BitLocker / USB Recovery Key & Mã 0x80070017 sau Ghost Image Restore
- **Tên gốc EN:** BitLocker Encryption Errors & 0x80070017 after Ghost Image Restore (9.6.5 & 9.11.3)
- **Phân hệ:** Security / BitLocker Encryption | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update — Section 9.6.5 tr.178 & Known Issue 9.11.3 tr.204
- **Mô tả lỗi:** Inst 9.6.5 pp.178–179 & 9.11.3 pp.204–205: Lỗi không nhận USB Recovery Key, lỗi chip TPM, hoặc sau Ghost Image Restore `autounlock.bat` thất bại với mã **`0x80070017`** (`INIT CRITICAL ERROR -- Cannot use manage-bde`).
- **Nguyên nhân:** 1. Cắm nhiều hơn 1 USB hoặc USB chỉ đọc/đã dùng mã hóa máy khác; TPM tắt trong BIOS; thứ tự boot sai. 2. Khóa auto-unlock cũ của Ghost Image gây xung đột BitLocker (`0x80070017`).
- **Cách xử lý từng bước:**
  1. LỖI 0x80070017 SAU GHOST IMAGE RESTORE (9.11.3 tr.204–205): Mở Command Prompt (Administrator) và chạy lệnh: **`manage-bde -autounlock -clearallkeys c:`**.
  2. LỖI USB RECOVERY KEY / TPM (9.6.5 tr.178–179): Chỉ cắm DUY NHẤT 1 USB Recovery Key có quyền ghi (không rút khi reboot; ưu tiên thứ tự boot ổ cứng trước USB); kiểm tra đã bật TPM trong BIOS; kiểm tra log tại `D:\bioMerieux\programs\SysAdmin\BitLocker\Logs\`.
  3. Nếu USB báo đã dùng cho máy khác -> cắm đúng USB gốc của máy (hoặc liên hệ Support xóa tệp `serial.txt`).
- **Từ khóa:** maestria, middleware, myla, bitlocker, bitlocker, 0x80070017, manage-bde, tpm, recovery key, 9.11.3

### [Code CERT-SSL] Lỗi chứng chỉ SSL/TLS (`PEM password protected`) & Lỗi truy cập `http://` (9.11.10)
- **Tên gốc EN:** SSL/TLS Certificate Errors & HTTP Redirect Disabled (9.8.3.3 & 9.11.10)
- **Phân hệ:** Security / Certificates / HTTPS | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update — Section 9.8.3.3 tr.186 & 9.11.10 tr.207
- **Mô tả lỗi:** Inst 9.8.3.3 pp.186–190 & 9.11.10 tr.207: Trình duyệt báo lỗi chứng chỉ, báo `The PEM key file is password protected`, hoặc truy cập địa chỉ `http://...` không tự chuyển sang HTTPS mà báo lỗi.
- **Nguyên nhân:** 1. Chuyển hướng HTTP -> HTTPS bị tắt hoàn toàn vì lý do bảo mật (9.11.10). 2. Chứng chỉ thiếu Subject CN / SAN khớp hostname/IP, tệp PEM có mật khẩu, hoặc dùng chứng chỉ tự ký không đạt chuẩn X509 V3 SHA-256 RSA (`serverAuth` + `clientAuth`).
- **Cách xử lý từng bước:**
  1. Luôn truy cập MAESTRIA bằng giao thức **`https://`** (cổng 443), không dùng `http://`.
  2. Đảm bảo chứng chỉ SSL do CA ký đạt chuẩn X509 V3, SHA-256 RSA, có đủ cả `serverAuth` & `clientAuth`, có CN/SAN khớp chính xác Hostname & IP truy cập.
  3. Nếu gặp `The PEM key file is password protected`: cung cấp tệp khóa PEM không đặt mật khẩu, nạp lại và khởi động lại dịch vụ/máy chủ.
- **Từ khóa:** maestria, middleware, myla, cert-ssl, ssl, tls, certificate, pem, https, 9.11.10

### [Code CFG-BEST] Checklist cấu hình chuẩn tránh lỗi vận hành (Hạn mã mẫu 365 ngày, Deprecated Taxa, Consolidation)
- **Tên gốc EN:** Critical Configuration Rules (Specimen Expiration 365d, Deprecated Taxa, Consolidation)
- **Phân hệ:** Application Configuration V5.1 | **Mức độ:** info | **Tài liệu:** Configuration Guide for MAESTRIA™ V5.1 — Trang 3, 16–20, 30
- **Mô tả lỗi:** Phát sinh gộp nhầm mã bệnh phẩm dùng lại theo năm, lỗi Breakpoint sau nâng cấp 5.0 -> 5.1, hoặc quy tắc mới không áp dụng cho mẫu cũ.
- **Nguyên nhân:** 1. Thiết lập sai thông số lõi trong cấu hình chuyên viên ứng dụng (Configuration Guide V5.1).
- **Cách xử lý từng bước:**
  1. Nếu phòng xét nghiệm dùng lại LabID mỗi năm: đặt `Specimen Expiration Duration = 365 days` (Cfg Guide tr.3).
  2. Sau khi nâng cấp từ 5.0 lên 5.1: rà soát toàn bộ bảng Breakpoints & Selective Reporting để cập nhật các `deprecated / deactivated taxa` (Cfg Guide tr.16 & Inst 4.2.11).
  3. Không sử dụng *Organism groups* rỗng trong Breakpoints / Selective Reporting; nhớ bật `AST results consolidation` nếu cần đẩy MDRO sang LIS.
  4. Lưu ý: Mọi AST rule mới tạo chỉ áp dụng cho kết quả phát sinh về sau, không tự áp dụng hồi tố cho kết quả cũ (Cfg Guide tr.30).
- **Từ khóa:** maestria, middleware, myla, cfg-best, configuration, 365 days, deprecated taxon, consolidation

### [Code CLARION-ERR] Xử lý sự cố CLARION™ Lab Analytics (Error 500, Không đồng bộ >24h, Lỗi SSO & License)
- **Tên gốc EN:** CLARION Lab Analytics Issues (Error 500, >24h Refresh, SSO Login, License, BC Capacity)
- **Phân hệ:** CLARION Lab Analytics | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ CLARION™ UM (161150-1743-C) — Appendix A trang 16
- **Mô tả lỗi:** CLARION UM Appendix A tr.16: Hiện `Error 500`, dữ liệu cập nhật lần cuối > 24 giờ dù máy chạy bình thường, bị hỏi đăng nhập lại (lỗi SSO), báo chưa có license, hoặc biểu đồ BC System Capacity bị trống.
- **Nguyên nhân:** 1. Lỗi đồng bộ dữ liệu giữa MAESTRIA server và CLARION hoặc phiên SSO tạm gián đoạn. 2. Tài khoản chưa được cấp quyền/license (`LABANALYTICS_VIEWER` / `PRO`) hoặc chưa cấu hình tệp `BC System Capacity`.
- **Cách xử lý từng bước:**
  1. Với `Error 500` hoặc lỗi kết nối ngay sau lần đăng nhập đầu tiên: nhấn **`F5`** tải lại trang; nếu vẫn lỗi -> liên hệ bioMérieux.
  2. Với dữ liệu không đồng bộ > 24 giờ hoặc liên tục hỏi lại mật khẩu (lỗi SSO): liên hệ bộ phận IT support kiểm tra đồng bộ dịch vụ giữa MAESTRIA và CLARION.
  3. Với thông báo thiếu license hoặc trống biểu đồ BC System Capacity: liên hệ bioMérieux kiểm tra gán quyền `LABANALYTICS_VIEWER`/`PRO` và cấu hình tệp BC System Capacity.
- **Từ khóa:** maestria, middleware, myla, clarion-err, clarion, lab analytics, error 500, sso, license, 24 hours

### [Code CM-PSEUDO] Lỗi ánh xạ Pseudo Drug & Ký tự không hợp lệ trong Code Mapper
- **Tên gốc EN:** Pseudo Drug Mapping Error & Unsupported Characters in Code Mapper
- **Phân hệ:** Code Mapper | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ User Manual tr.187 / Install & Update tr.26
- **Mô tả lỗi:** UM tr.187 báo "A mapping error occured in the Pseudo drug entity", hoặc Consistency Check báo lỗi "Unsupported characters in Code mapper" (Inst tr.26).
- **Nguyên nhân:** 1. Có khoảng trắng ở đầu/cuối mã, hoặc chứa các ký tự bị cấm (`&`, `,`, `;`, `^`, `|`, `~`, ASCII `0x00–0x1F`) trong Code Mapper. 2. Xung đột ánh xạ hoặc trùng lặp trong bảng Pseudo drug.
- **Cách xử lý từng bước:**
  1. Kiểm tra và xóa mọi khoảng trắng thừa ở đầu/cuối và các ký tự đặc biệt (`& , ; ^ | ~`) trong danh mục Code Mapper.
  2. Với thông báo "A mapping error occured in the Pseudo drug entity" -> liên hệ đại diện kỹ thuật bioMérieux để xử lý bảng ánh xạ Pseudo drug an toàn.
- **Từ khóa:** maestria, middleware, myla, cm-pseudo, pseudo drug, code mapper, unsupported characters

### [Code CM-RESEND] Code Mapper Đỏ trên Supervision & Bắt buộc bấm Resend Mapped Results sau khi ánh xạ (9.11.11)
- **Tên gốc EN:** Code Mapper Red in Supervision / Implicit Codes Blocked / Manual Resend Required (9.11.11)
- **Phân hệ:** Code Mapper / BCI Connect | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ Install & Update 9.11.11 tr.207 / User Manual tr.187
- **Mô tả lỗi:** Code Mapper báo Đỏ trên Supervision (dù mở Code Mapper thấy Xanh), hoặc sau khi ánh xạ xong mã chưa nhận diện nhưng kết quả vẫn không tự chạy vào MAESTRIA.
- **Nguyên nhân:** 1. Chế độ pass-through (implicit codes) không còn được phép trên MAESTRIA 5.1 — mọi mã lạ đều bị chặn. 2. Nếu Code Mapper Xanh nhưng Supervision vẫn Đỏ -> lỗi mapping nằm trong BCI Connect (UM tr.187). 3. Theo Known Issue 9.11.11 (Inst pp.207–208): Sau khi ánh xạ thủ công trong Code Mapper, hệ thống KHÔNG tự động tích hợp lại kết quả vào MAESTRIA.
- **Cách xử lý từng bước:**
  1. Mở Code Mapper kiểm tra và ánh xạ đầy đủ các mã vi sinh vật/kháng sinh/bệnh phẩm chưa nhận diện.
  2. QUAN TRỌNG (9.11.11): Sau khi lưu ánh xạ xong, BẮT BUỘC thực hiện thao tác thủ công **Resend the Mapped Results** trong Code Mapper để đẩy lại kết quả vào MAESTRIA.
  3. Nếu Code Mapper đã Xanh nhưng Supervision vẫn báo Đỏ: mở BCI Connect kiểm tra và sửa lỗi ánh xạ trực tiếp bên trong BCI Connect.
- **Từ khóa:** maestria, middleware, myla, cm-resend, code mapper, resend, implicit codes, bci connect, 9.11.11

### [Code CONN-3RD] Sự cố kết nối thiết bị hãng thứ 3 (Adagio SMBv1, BIOMIC COM ảo, Sensititre dấu chấm Serial)
- **Tên gốc EN:** 3rd Party Instruments Issues (Adagio SMBv1, BIOMIC Virtual COM, Sensititre Serial Dot)
- **Phân hệ:** Instrument: Adagio / BIOMIC / Sensititre | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Connectivity pp.57–65 / Install-Update 9.11.4 tr.205
- **Mô tả lỗi:** Adagio không kết nối được; BIOMIC/Sensititre không thấy Virtual COM Port; hoặc BCI Connect báo lỗi `Value ... is not facet-valid with respect to pattern [\-_0-9A-Za-z]{1-40}` khi cấu hình Sensititre (Known Issue 9.11.4).
- **Nguyên nhân:** 1. Adagio chưa bật SMBv1 hoặc chưa reboot server sau khi bật. 2. Chưa restart MirthConnect sau khi tạo Virtual COM Port. 3. Serial Number của Sensititre có chứa dấu chấm (VD: `1.2.3`) hoặc cấu hình sai `EndBlockChar`.
- **Cách xử lý từng bước:**
  1. ADAGIO (Conn pp.57–58): Bật SMBv1 qua Instrument Setup và BẮT BUỘC khởi động lại MAESTRIA server.
  2. BIOMIC / SENSITITRE KHÔNG THẤY VIRTUAL COM PORT (Conn pp.63–65): Khởi động lại 2 dịch vụ `bMx MirthConnect` và `bMx MirthConnect Administrator` (hoặc khởi động lại server).
  3. SENSITITRE LỖI SERIAL NUMBER (Inst 9.11.4 tr.205): Bỏ toàn bộ dấu chấm trong Serial Number, chỉ dùng `[0-9][A-Z][-_]`. Lưu ý: KHÔNG bấm Disable instance Sensititre trên BCI Connect (muốn đổi tên phải xóa tạo lại); chỉnh `EndBlockChar = ETX` do kỹ sư Thermo Fisher thực hiện.
- **Từ khóa:** maestria, middleware, myla, conn-3rd, adagio, smbv1, biomic, sensititre, virtual com, serial number

### [Code CONN-APACHE] Trạng thái kết nối thiết bị không cập nhật lên MAESTRIA sau nâng cấp MYLA 4.9 (9.11.7)
- **Tên gốc EN:** Instrument connection status not sent to MAESTRIA after MYLA 4.9 upgrade (Known Issue 9.11.7)
- **Phân hệ:** Apache / Post-Upgrade | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.7 trang 206
- **Mô tả lỗi:** Theo Known Issue 9.11.7 (Inst tr.206): Sau khi nâng cấp từ MYLA 4.9 lên MAESTRIA, các thiết bị chạy bình thường nhưng trạng thái kết nối không được gửi lên MAESTRIA.
- **Nguyên nhân:** 1. Còn sót tệp cấu hình Apache cũ `vhost-https-bmx-bciconnect-XXXX-myla-driver.conf` trong thư mục `D:\biomerieux\data\apache\conf\extra`.
- **Cách xử lý từng bước:**
  1. Mở thư mục `D:\biomerieux\data\apache\conf\extra` trên máy chủ MAESTRIA.
  2. Tìm và xóa tệp thừa `vhost-https-bmx-bciconnect-XXXX-myla-driver.conf`.
  3. Khởi động lại dịch vụ `bMx Apache` và kiểm tra lại trạng thái kết nối thiết bị trong Supervision.
- **Từ khóa:** maestria, middleware, myla, conn-apache, apache, vhost, myla 4.9, connection status, 9.11.7

### [Code CONN-BTA3D] Đồng bộ lại chai đang ủ & Reset kết nối driver BACT/ALERT® 3D (B.50)
- **Tên gốc EN:** BACT/ALERT 3D Retrieve Loaded Bottles (bta_init_date.cmd) & Reset Driver (bta_reset_data.cmd)
- **Phân hệ:** Instrument: BACT/ALERT 3D | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 8.4–8.5 trang 45–46
- **Mô tả lỗi:** Cần lấy lại kết quả các chai đang ủ trên BACT/ALERT® 3D sau khi mất kết nối/mới nối vào MAESTRIA, hoặc cần reset driver sau khi reset máy BACT/ALERT 3D (lưu ý: phiên bản B.40 không hỗ trợ, chỉ hỗ trợ B.50 với Driver 2.1.1).
- **Nguyên nhân:** 1. Mất đồng bộ dữ liệu chai giữa BACT/ALERT 3D B.50 và instance driver trên BCI Connect.
- **Cách xử lý từng bước:**
  1. LẤY LẠI KẾT QUẢ CHAI ĐANG NẠP (Conn 8.4 tr.45–46): Tắt (stop) instance BTA trên BCI Connect -> chạy `D:\biomerieux\programs\bciconnect\drivers\maestria\scripts\bta\fse\bta_init_date.cmd <SystemName> YYYY-MM-DD` (chọn ngày lùi bằng thời gian ủ dài nhất, VD Mycobacteria 42 ngày; không lấy lại được mẫu đã archive) -> bật lại instance.
  2. RESET DRIVER KHI RESET MÁY BTA 3D (Conn 8.5 tr.46): BẮT BUỘC dừng (stop) kết nối instance BTA trên BCI Connect trước (nếu còn chạy script sẽ báo lỗi và dừng) -> chạy `C:\biomerieux\programs\bciconnect\drivers\maestria\scripts\bta\fse\bta_reset_data.cmd` -> bật lại instance.
- **Từ khóa:** maestria, middleware, myla, conn-bta3d, bact/alert 3d, bta_init_date, bta_reset_data, b50

### [Code CONN-FA] Lỗi kết nối BIOFIRE® FILMARRAY® với MAESTRIA (Chứng chỉ Trusted Root)
- **Tên gốc EN:** BIOFIRE FILMARRAY Connection & Certificate Export/Import
- **Phân hệ:** Instrument: BIOFIRE FilmArray | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 10 trang 53–56
- **Mô tả lỗi:** Hệ thống BIOFIRE® FILMARRAY® (2.0 >= 2.2.3 hoặc Torch >= 3.2.4, Driver 2.0.0) không gửi được kết quả về MAESTRIA™ sau khi cấu hình mới hoặc sau khi đổi Certificate/tên máy chủ MAESTRIA.
- **Nguyên nhân:** 1. Chưa restart `bMx Apache` sau khi cấu hình kết nối. 2. Máy tính BIOFIRE chưa cài đặt chứng chỉ gốc mới nhất của MAESTRIA vào kho Trusted Root Certification Authorities.
- **Cách xử lý từng bước:**
  1. Xác nhận phiên bản hỗ trợ: FilmArray 2.0 >= 2.2.3, Torch >= 3.2.4, BCID2 ERM v1.0.100, Driver 2.0.0.
  2. Sau khi cấu hình kết nối trên MAESTRIA: khởi động lại dịch vụ `bMx Apache`.
  3. Chạy script `security_exportCerCertificate` trên MAESTRIA để tạo tệp `F:\Security\MAESTRIA_certif_openssl.cer`.
  4. Chép tệp `.cer` này sang máy BIOFIRE và import vào mục `Trusted Root Certification Authorities`. (Lưu ý: mỗi khi thay đổi Certificate hoặc đổi hostname MAESTRIA đều phải thực hiện lại bước này).
- **Từ khóa:** maestria, middleware, myla, conn-fa, filmarray, biofire, certificate, apache, trusted root

### [Code CONN-IOLAN] Khắc phục lỗi bộ chuyển đổi nối tiếp IOLAN over SSL (Port 10001 & COM ảo)
- **Tên gốc EN:** IOLAN over SSL Troubleshooting (Port 10001 / Serial Traffic)
- **Phân hệ:** Hardware: IOLAN SSL | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Connectivity (142202-D) — Section 17.3 trang 80–82
- **Mô tả lỗi:** Thiết bị nối qua bộ chuyển đổi IOLAN (RS-232 sang mạng SSL/TLS) mất truyền nhận dữ liệu, cổng COM không hoạt động sau khi chuyển sang máy/VM khác.
- **Nguyên nhân:** 1. Chuyển IOLAN sang máy/VM mới nhưng chưa khởi động lại thiết bị IOLAN hoặc chưa restart máy tính. 2. Kết nối SSL/TLS cổng 10001 chưa ở trạng thái ESTABLISHED hoặc cáp nối tiếp RS-232 có vấn đề.
- **Cách xử lý từng bước:**
  1. Nếu vừa rút IOLAN từ máy/VM này sang máy/VM khác: BẮT BUỘC khởi động lại (restart) thiết bị IOLAN; nếu cổng COM vẫn chưa chạy -> khởi động lại máy tính.
  2. Đăng nhập giao diện web của IOLAN -> vào `Statistics > Network > Netstat` -> kiểm tra phải có phiên kết nối ở trạng thái `ESTABLISHED` trên port `10001` (mặc định).
  3. Nếu cổng COM đã kết nối nhưng không thấy dữ liệu nghiệp vụ vào MAESTRIA -> vào `Statistics > Serial Ports > Serial Port` kiểm tra bộ đếm byte truyền/nhận thực tế trên dây nối tiếp.
- **Từ khóa:** maestria, middleware, myla, conn-iolan, iolan, ssl, 10001, netstat, serial port, com

### [Code CONN-LIGHT] Sự cố Tháp đèn Patlite (NHB6 / NHL-3FB): Nhấp nháy xanh mất kết nối & Factory Reset
- **Tên gốc EN:** Patlite Light Tower (NHB6 / NHL-3FB) Disconnected, Blinking Green & Factory Reset
- **Phân hệ:** Hardware: Patlite Light Tower | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 18 trang 83–102
- **Mô tả lỗi:** Đèn xanh lá trên tháp đèn Patlite nhấp nháy liên tục (mất kết nối với MAESTRIA server thay vì sáng ổn định), hoặc tháp đèn không phản hồi cảnh báo từ Notification Center.
- **Nguyên nhân:** 1. Mất kết nối mạng LAN / Ping Monitoring thất bại tới máy chủ MAESTRIA. 2. Sai cấu hình IP/HTTP API trên tháp đèn Patlite NHB6 hoặc NHL-3FB.
- **Cách xử lý từng bước:**
  1. Kiểm tra nguồn và dây mạng LAN tới tháp đèn. Thử gửi lệnh HTTP test từ trình duyệt: `http://<LIGHTTOWER_IP>/api/control?led=11100`.
  2. FACTORY RESET PATLITE NHB6 (Conn pp.83–84): Ngắt nguồn -> gạt công tắc DIP `1,2 ON` và `3,4 OFF` -> cấp nguồn chờ LED chuyển từ Green sang Magenta -> ngắt nguồn -> gạt tất cả DIP về OFF -> cấp nguồn lại.
  3. FACTORY RESET PATLITE NHL-3FB (Conn pp.91–93): Ngắt nguồn -> gạt công tắc âm lượng OFF -> cấp nguồn đồng thời nhấn giữ nút `CLEAR` + `TEST` cho đến khi còi kêu -> thả tay và chờ toàn bộ đèn tắt hết.
- **Từ khóa:** maestria, middleware, myla, conn-light, patlite, light tower, nhb6, nhl-3fb, factory reset, flashing green

### [Code CONN-REVEAL] Kết quả kháng sinh đồ từ VITEK® REVEAL™ không hiển thị trong MAESTRIA™
- **Tên gốc EN:** VITEK REVEAL AST Results Not Available in MAESTRIA
- **Phân hệ:** Instrument: VITEK REVEAL | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ UM tr.188 / Connectivity Chapter 9 trang 47–52
- **Mô tả lỗi:** Theo UM Appendix C tr.188: Đã chạy xong thẻ AST trên VITEK® REVEAL™ nhưng kết quả không xuất hiện trên MAESTRIA™.
- **Nguyên nhân:** 1. Chạy chế độ "load&go" không nhập số thứ tự chủng (isolate) hoặc sai định dạng số chủng (MAESTRIA bắt buộc số chủng gồm 2 chữ số: `01`, `02`...). 2. Bật tùy chọn `Require Client Authentication` (không hoạt động từ REVEAL 1.2.5 trở lên) hoặc có giá trị trong `Specimen prefix`.
- **Cách xử lý từng bước:**
  1. Kiểm tra cấu hình kết nối VITEK® REVEAL™ (Conn pp.47–52): tắt `Require Client Authentication` (nếu REVEAL >= 1.2.5), để trống `Specimen prefix`, đặt `Default isolate suffix = 01`.
  2. Khi nạp chạy trên VITEK® REVEAL™, đảm bảo nhập đúng số thứ tự chủng 2 chữ số (`01`, `02`...).
  3. Thực hiện chạy lại phân tích trên VITEK® REVEAL™ với số chủng đúng hoặc liên hệ bioMérieux nếu cần hỗ trợ.
- **Từ khóa:** maestria, middleware, myla, conn-reveal, reveal, vitek reveal, isolate, load&go

### [Code CONN-SUP] Giải mã trạng thái Supervision (Connection / System / Code Mapper) & Rejected Messages
- **Tên gốc EN:** Supervision Status Icons, Alarms & Rejected Messages
- **Phân hệ:** Supervision / Monitoring | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ User Manual (161150-1677 C) — Chapter 10 trang 158–159
- **Mô tả lỗi:** Trong Ch.10 Supervision (UM pp.158–159): Biểu tượng Connection chuyển Xám (disconnected), System Status chuyển Cam (warning) / Đỏ (error), Code Mapper chuyển Đỏ (unrecognized code), hoặc có cảnh báo ở tab Alarms / REJECTED MESSAGES.
- **Nguyên nhân:** 1. Mất kết nối giữa thiết bị, BCI Connect và máy chủ MAESTRIA™. 2. Lưu ý quan trọng (UM tr.158): Khi mất kết nối giữa thiết bị và BCI Connect nhưng BCI Connect vẫn nối với MAESTRIA, biểu tượng Connection vẫn có thể hiển thị Xanh! 3. Nhận được mã xét nghiệm/vi sinh vật chưa được ánh xạ trong Code Mapper.
- **Cách xử lý từng bước:**
  1. Kiểm tra lần lượt cả 3 cột trên Supervision: Connection Status, System Status và Code Mapper Status.
  2. Mở tab REJECTED MESSAGES để xem chi tiết mã lỗi từng bản tin bị từ chối và mở tab Alarms (cho MAESTRIA, BACT/ALERT 3D, VIRTUO) xem thời điểm nhận đầu/cuối và số lần lặp.
  3. Nếu Code Mapper báo Đỏ: mở Code Mapper để ánh xạ mã chưa nhận diện, sau đó nhớ thực hiện Resend the Mapped Results (Inst 9.11.11 tr.207).
  4. Sau khi xử lý nguyên nhân gốc, Admin chọn dòng và nhấn Acknowledge để xóa cảnh báo (nếu chưa sửa gốc, cảnh báo sẽ tự xuất hiện lại).
- **Từ khóa:** maestria, middleware, myla, conn-sup, supervision, rejected messages, alarms, code mapper, disconnected

### [Code CONN-TIME] Lệch đồng hồ hệ thống giữa thiết bị phân tích và máy chủ MAESTRIA (> 1 phút)
- **Tên gốc EN:** Date & Time Synchronization Deviation (> 1 minute)
- **Phân hệ:** Time Sync / NTP | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 4 trang 10–14
- **Mô tả lỗi:** Mốc thời gian kết quả/ủ chai cấy máu bị lệch, phát sinh lỗi đồng bộ bản tin hoặc lỗi xác thực chứng chỉ SSL/TLS giữa máy xét nghiệm và MAESTRIA™.
- **Nguyên nhân:** 1. Chênh lệch thời gian giữa thiết bị kết nối và máy chủ MAESTRIA™ vượt quá giới hạn cho phép tối đa 1 phút. 2. Thay đổi ngày/giờ/múi giờ trực tiếp khi dịch vụ MAESTRIA™ đang chạy.
- **Cách xử lý từng bước:**
  1. Kiểm tra đồng bộ thời gian NTP trên toàn bộ máy phân tích (VITEK 2, VIRTUO, BTA 3D, VITEK MS, FilmArray) đảm bảo lệch tối đa <= 1 phút so với MAESTRIA server.
  2. QUAN TRỌNG TRƯỚC KHI ĐỔI NGÀY/GIỜ/MÚI GIỜ TRÊN MAESTRIA SERVER (Conn tr.10–14): Bắt buộc chạy trước script `D:\biomerieux\programs\common\scripts\admin\stop-all.cmd` (chờ 5–10 phút dừng hẳn toàn bộ dịch vụ) rồi mới chỉnh ngày giờ và khởi động lại.
- **Từ khóa:** maestria, middleware, myla, conn-time, date, time, sync, ntp, stop-all.cmd, 1 minute

### [Code CONN-V2] Lỗi kết nối VITEK® 2 (vitek-ldap-groups.exe, SSL DNS Name, phiên bản hỗ trợ)
- **Tên gốc EN:** VITEK 2 Connection Issues — LDAP Groups, SSL DNS Name & Supported Versions
- **Phân hệ:** Instrument: VITEK 2 | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 5 trang 15–26
- **Mô tả lỗi:** Không kết nối được VITEK® 2 với MAESTRIA™ 5.1.7, lỗi tạo group từ xa trên VITEK 2 >= 9.03 MR4 / 9.04 MR4 / >= 10.0.1, hoặc lỗi bắt tay chứng chỉ SSL.
- **Nguyên nhân:** 1. Phiên bản VITEK 2 7.01 / 8.01 / 8.02 không còn được hỗ trợ (9.01.1–9.04 dùng JMS; 10.0.x–11.3.x dùng BCI Connect driver 1.0.0). 2. Từ 9.03/9.04 MR4 và >= 10.0.1, script tạo group từ xa bị chặn vì lý do bảo mật (CSN 2023-437-0). 3. Chứng chỉ SSL của VITEK 2 thiếu DNS name (ngay cả khi kết nối bằng IP) hoặc Specimen reuse time trên MAESTRIA nhỏ hơn VITEK 2.
- **Cách xử lý từng bước:**
  1. Xác nhận phiên bản VITEK® 2 hợp lệ (9.01.1–9.04 qua JMS hoặc >=10.0.x qua BCI Connect) và đảm bảo `Specimen reuse time` trên MAESTRIA lớn hơn VITEK 2.
  2. Chạy công cụ `vitek-ldap-groups.exe` trực tiếp trên MAESTRIA server (CSN 2023-437-0) để tạo nhóm LDAP cho VITEK 2 >= 9.03/9.04 MR4 hoặc >= 10.0.1.
  3. Đảm bảo chứng chỉ SSL của VITEK 2 chứa đầy đủ DNS name kể cả khi cấu hình dùng IP.
  4. Chạy `D:\biomerieux\programs\common\scripts\security\certificate-control-panel.cmd` -> chọn `Check connection` và kiểm tra đèn Xanh trên Supervision.
- **Từ khóa:** maestria, middleware, myla, conn-v2, vitek 2, vitek-ldap-groups, ssl, dns, csn 2023-437-0

### [Code CONN-VIRTUO] Mất kết nối VIRTUO® R3.1 sau nâng cấp MAESTRIA 5.1, Đóng cổng OpenDJ 24h & Lỗi Growth Curve
- **Tên gốc EN:** BACT/ALERT VIRTUO Communication Lost after MAESTRIA 5.1 Migration / OpenDJ Port / VLAN
- **Phân hệ:** Instrument: VIRTUO | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 7 trang 34–43
- **Mô tả lỗi:** VIRTUO® R3.1 báo cảnh báo "Communication Lost with MAESTRIA™" sau khi nâng cấp lên MAESTRIA 5.1; không kết nối thêm được máy VIRTUO mới; bị Rejected messages khi nạp chai; hoặc không xem được đường cong tăng trưởng (growth curves).
- **Nguyên nhân:** 1. Từ MAESTRIA 5.1, toàn bộ VIRTUO R3.1 bắt buộc kết nối qua HTTPS/BCI Connect (Port 443, Driver 1.0.2; VIRTUO R2 không hỗ trợ). 2. Cổng OpenDJ Admin Port tự đóng sau 24 giờ hoặc sau khi reboot MAESTRIA. 3. Nhiều máy VIRTUO nằm sau Firewall ở VLAN khác khiến không lấy được đường cong tăng trưởng.
- **Cách xử lý từng bước:**
  1. MẤT KẾT NỐI SAU MIGRATION 5.1 (Conn 7.4 tr.41–43): Trên MAESTRIA Service Software bật `BACT/ALERT VIRTUO 3.1 and above connected to BCI` -> trên máy VIRTUO chạy `networkDeployment.cmd` (`Check Ports`, `PRIMARY VIRTUO INSTRUMENT`, `Add Firewall Rules`) -> reboot VIRTUO và chờ tối thiểu 5 phút.
  2. THÊM MÁY VIRTUO MỚI BỊ CHẶN OPENDJ (Conn 7.2.3.1 tr.40): Vào `MAESTRIA Service Software > Scripts > security_openOpenDJAdminPorts` để mở lại cổng quản trị OpenDJ.
  3. ĐỒNG BỘ LẠI CHAI ĐANG Ủ / REJECTED BOTTLE LOAD (Conn 7.3 tr.40–41): Chạy `D:\biomerieux\programs\simon\scripts\support\bmxmwBottleUploadTool.cmd` (R3.1) hoặc `mylaBottleUploadTool.cmd` (R3.0) trên máy VIRTUO.
  4. MẤT ĐƯỜNG CONG TĂNG TRƯỞNG: Kiểm tra hạ tầng mạng đảm bảo các máy VIRTUO không bị ngăn cách bởi Firewall khác VLAN.
- **Từ khóa:** maestria, middleware, myla, conn-virtuo, virtuo, communication lost, opendj, growth curve, bmxmwbottleuploadtool, networkdeployment

### [Code CONN-VMS] Lỗi kết nối VITEK® MS & VMS PRIME (Đăng xuất/treo Supervision ở user Labtech, lệch KB)
- **Tên gốc EN:** VITEK MS / VMS PRIME Connection Issues (Labtech Trusted Sites & KB Version)
- **Phân hệ:** Instrument: VITEK MS / PRIME | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 6 & 6.3 trang 32–33
- **Mô tả lỗi:** Theo Conn Section 6.3 tr.33: Trên trạm VMS PRIME đăng nhập bằng tài khoản `Labtech`, bấm Unload 1 slide bị log out, Unload all đóng màn hình acquisition, mở VMS PRIME Supervision bị treo lặp rồi đóng (không bị ở `bmx_admin`). Hoặc không kết nối do sai phiên bản KB/Driver.
- **Nguyên nhân:** 1. Cấu hình sai mục Trusted Sites trong Internet Explorer của user `Labtech` (chỉ có IP PRIME gây xung đột). 2. VITEK MS V3.0 / V3.1-KB3.2.0 không được hỗ trợ; hoặc KB của VITEK MS cao hơn KB của MAESTRIA (bắt buộc KB VITEK MS <= KB MAESTRIA).
- **Cách xử lý từng bước:**
  1. SỬA LỖI LABTECH TRÊN VMS PRIME (Conn 6.3 tr.33): Đăng nhập Windows bằng tài khoản `Labtech` -> mở Internet Explorer -> `Internet Options > Security > Trusted Sites > Sites` -> thêm đầy đủ URL của MAESTRIA vào Trusted Sites (hoặc xóa sạch danh sách site để tránh cấu hình thiếu).
  2. KIỂM TRA PHIÊN BẢN & DRIVER: Đảm bảo dùng VITEK MS V3.2/V3.3 với Driver `3.1.2` đi kèm Global Updater 5.1 (TUYỆT ĐỐI KHÔNG tự cài tay driver cũ hơn vì có thể làm hỏng cả server) và xác minh KB VITEK MS <= KB MAESTRIA.
- **Từ khóa:** maestria, middleware, myla, conn-vms, vitek ms, prime, labtech, trusted sites, kb

### [Code CSV-IMPORT] Lỗi không thể Import lại tệp `.csv` Breakpoints hoặc `.json` AST Rules
- **Tên gốc EN:** Error Importing CSV / JSON File (Controlled Key, Excel Save As, Forbidden Chars)
- **Phân hệ:** Import / Export Config | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ User Manual (161150-1677 C) — Appendix C trang 186–188
- **Mô tả lỗi:** UM pp.186–188: Báo lỗi khi import tệp `.csv` hoặc `.json` đã export ra trước đó; trong tệp có chuỗi lạ `d41d8cd98f00b204e9800998ecf8427e`.
- **Nguyên nhân:** 1. Xóa hoặc sửa chuỗi khóa kiểm soát (controlled key `d41d8cd98...`). 2. Dùng `Save as` trong Microsoft Excel làm biến đổi cấu trúc tệp. 3. Có chứa ký tự bị cấm (`\`, `<`, `>`, ...) trong tệp `.csv`.
- **Cách xử lý từng bước:**
  1. TUYỆT ĐỐI KHÔNG xóa hoặc chỉnh sửa chuỗi controlled key (`d41d8cd98f00b204e9800998ecf8427e`) trong tệp export.
  2. KHÔNG mở và bấm `Save as` qua Excel — chỉnh sửa bằng trình soạn thảo văn bản thuần (Notepad++ / UTF-8) nếu cần.
  3. Kiểm tra và loại bỏ các ký tự bị cấm (`\`, `<`, `>`, ...) khỏi tệp `.csv` rồi thử import lại.
- **Từ khóa:** maestria, middleware, myla, csv-import, csv, json, import, controlled key, excel, forbidden characters

### [Code ID-NO-V2] Không có thông tin Bệnh nhân/Mẫu hoặc không thấy ID xác nhận trên máy VITEK® 2
- **Tên gốc EN:** No Validated ID or Missing Patient/Specimen Info on VITEK 2 AST
- **Phân hệ:** ID / AST Integration | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ User Manual (161150-1677 C) — Appendix C FAQ trang 185
- **Mô tả lỗi:** UM tr.185: Đã duyệt định danh (ID) trên máy ID (VD VITEK MS) nhưng không hiện trên VITEK® 2, hoặc máy VITEK® 2 thiếu thông tin bệnh nhân/mẫu.
- **Nguyên nhân:** 1. Tên vi sinh vật duyệt trên hệ ID không nằm trong danh mục loài của VITEK® 2 -> MAESTRIA không chuyển sang VITEK 2. 2. MAESTRIA chưa nhận chỉ định LIS, chỉ định quá cũ đã bị archive trên VITEK 2, HOẶC chỉ định LIS thuộc quy trình BC nhưng ID chạy trước khi chai báo dương tính.
- **Cách xử lý từng bước:**
  1. Kiểm tra lại chỉ định LIS đã vào MAESTRIA chưa và loài vi sinh vật đã duyệt có nằm trong danh mục VITEK® 2 hay không.
  2. Nếu chạy ID cho quy trình Cấy máu trước khi chai dương tính: vào `SPECIMEN VIEW` -> bấm biểu tượng `Patient & Specimen` -> chọn **`Resend information to: ID/AST INSTRUMENTS`** để đẩy thông tin sang VITEK® 2.
- **Từ khóa:** maestria, middleware, myla, id-no-v2, vitek 2, patient info, resend information, validated identification

### [Code ID-NOSAVE] Bấm Lưu nhập kết quả Định danh (ID entry) không có phản hồi
- **Tên gốc EN:** Nothing happens when saving the ID entry
- **Phân hệ:** Manual ID / AST Entry | **Mức độ:** info | **Tài liệu:** MAESTRIA™ User Manual (161150-1677 C) — Appendix C trang 187
- **Mô tả lỗi:** UM tr.187: Bấm lưu thông tin nhập ID thủ công nhưng màn hình không lưu.
- **Nguyên nhân:** 1. Đang có một mục nhập AST dở dang chưa hoàn tất/hủy. 2. Chế độ nhập hàng loạt (batch entry) tự động điền sẵn vi sinh vật và phương pháp AST từ lần nhập trước.
- **Cách xử lý từng bước:**
  1. Nhấn vào biểu tượng dấu nhân màu đỏ (red cross icon) để hủy mục nhập AST đang dở dang.
  2. Xóa trống trường Organism và AST Method bị điền sẵn rồi thực hiện lưu lại ID entry.
- **Từ khóa:** maestria, middleware, myla, id-nosave, saving id, ast entry, batch entry

### [Code LIS-CANCEL] Quy tắc hủy chỉ định LIS & Giới hạn kết quả Observation không gửi lại cho LIS đến sau (9.11.1)
- **Tên gốc EN:** LIS Request Cancellation & Observation Results Not Resent (UM p.186 / Known Issue 9.11.1)
- **Phân hệ:** LIS / Order Workflow | **Mức độ:** info | **Tài liệu:** MAESTRIA™ Install & Update 9.11.1 tr.203 / User Manual tr.186
- **Mô tả lỗi:** Yêu cầu hủy chỉ định từ LIS không hủy trên máy ID/AST, hoặc kết quả Observation đã nhập trước khi có LIS request không tự gửi lại cho LIS vừa gửi chỉ định.
- **Nguyên nhân:** 1. Hủy chỉ định LIS trên MAESTRIA chỉ áp dụng cho chỉ định Cấy máu (Blood Culture), không áp dụng cho ID/AST (và nếu chai đã nạp/có kết quả thì lệnh hủy bị bỏ qua). 2. Theo Known Issue 9.11.1 (Inst pp.203–204): Khi LIS request đến sau, chỉ Manual ID/AST hoặc kết quả BC được gửi lại, kết quả Observation không tự gửi lại.
- **Cách xử lý từng bước:**
  1. Đảm bảo chỉ định LIS được truyền sang MAESTRIA trước khi lưu kết quả Observation nếu cần gửi về LIS yêu cầu.
  2. Với chỉ định Cấy máu bị hủy từ LIS trước khi nạp chai: MAESTRIA tự xóa chai khỏi danh sách chờ nạp nhưng giữ nguyên hồ sơ bệnh nhân/mẫu và không đẩy lệnh hủy xuống máy phân tích.
- **Từ khóa:** maestria, middleware, myla, lis-cancel, lis cancellation, observation, 9.11.1, blood culture

### [Code LIS-NAME20] Lỗi tên SharedFolder LIS dài quá 20 ký tự không tạo được trong MAESTRIA (9.11.6)
- **Tên gốc EN:** LIS Name Length Issue (> 20 characters) in BCI Connect and MAESTRIA (Known Issue 9.11.6)
- **Phân hệ:** LIS / BCI Connect | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.6 trang 206
- **Mô tả lỗi:** Theo Known Issue 9.11.6 (Inst tr.206): Tạo được SharedFolder LIS có tên > 20 ký tự trong BCI Connect nhưng không tạo được trong MAESTRIA; `horus.log` báo `not facet-valid with respect to maxLength '20' for type 'StringVersionXT'`.
- **Nguyên nhân:** 1. Ràng buộc độ dài tên LIS trong MAESTRIA tối đa 20 ký tự.
- **Cách xử lý từng bước:**
  1. Xóa cấu hình LIS bị quá độ dài đó trong BCI Connect.
  2. Tạo lại LIS với tên ngắn hơn 20 ký tự và đồng bộ lại với MAESTRIA.
- **Từ khóa:** maestria, middleware, myla, lis-name20, lis name, 20 characters, maxlength, sharedfolder, 9.11.6

### [Code LIS-STUCK] Kết quả định danh bị kẹt trong BCI Connect — Lỗi MirthJavascriptTransformerException (9.11.13)
- **Tên gốc EN:** Identification results stuck in BCI Connect — MirthJavascriptTransformerException (Known Issue 9.11.13)
- **Phân hệ:** LIS / BCI Connect / HL7 | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.13 trang 208–210
- **Mô tả lỗi:** Theo Known Issue 9.11.13 (Inst pp.208–210, CSN 2023-242-D): Bản tin định danh gửi sang LIS bị kẹt trên kênh `AI_to_LIS_HL7_cplis` với lỗi `TypeError: Cannot find function bmx_pivot_remove_suffix_in_identification_organism_code in object`.
- **Nguyên nhân:** 1. Tệp `LIS_predifinedFunction.json` vẫn còn gọi hàm JavaScript cũ của MYLA khi kết hợp với VITEK® MS KB 3.3.
- **Cách xử lý từng bước:**
  1. Mở giao diện cấu hình **BCI Connect**.
  2. Tắt (disable) toàn bộ các rule đang bật trong cấu hình LIS rồi bấm **Save** để hệ thống reset lại tệp `LIS_predifinedFunction.json`.
  3. Bật lại đúng các rule thực tế cần dùng rồi lưu lại (tham khảo CSN 2023-242-D) và kiểm tra bản tin định danh đã thông sang LIS.
- **Từ khóa:** maestria, middleware, myla, lis-stuck, bci connect, stuck, hl7, mirth, bmx_pivot_remove_suffix, csn 2023-242-d, 9.11.13

### [Code LOGS-HORUS] Đường dẫn thu thập Nhật ký hệ thống (horus.log, Daily Logs) & Danh sách dịch vụ nền
- **Tên gốc EN:** Application Logs (horus.log), Daily Logs & Service List Reference (Ch. 9)
- **Phân hệ:** Diagnostics / Logs / Services | **Mức độ:** info | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update — Section 9.1–9.15 trang 153–222
- **Mô tả lỗi:** Cần thu thập tệp nhật ký lỗi chuẩn (không chứa thông tin định danh bệnh nhân PHI) để chẩn đoán sự cố hoặc gửi hỗ trợ kỹ thuật bioMérieux.
- **Nguyên nhân:** 1. Phục vụ điều tra lỗi phần mềm, kết nối, nâng cấp, backup hoặc BitLocker.
- **Cách xử lý từng bước:**
  1. Core application log (không chứa PHI, Inst 9.1 tr.153): `D:\bioMerieux\data\horus\logs\horus.log`.
  2. Thu thập gói Daily Logs: mở **`MAESTRIA Service Software > Daily logs`** (Inst 9.2 tr.154).
  3. Các thư mục log chuyên biệt khác: Consistency Check (`F:\BMX-BACKUP\Consistency-Check_5.1.7_...`), RSBR (`F:\RSBR_V1\Log\` & `C:\RemoteServerBackupRestore\Log`), BitLocker (`D:\bioMerieux\programs\SysAdmin\BitLocker\Logs\`), ACL (`D:\biomerieux\data\acl-control-panel\logs`).
  4. Tra cứu đầy đủ tên các Windows Services và cổng TCP/IP (Ports) tại Section 9.7 (tr.180) & Section 9.15 (tr.221).
- **Từ khóa:** maestria, middleware, myla, logs-horus, horus.log, daily logs, services, ports, tcp

### [Code MDRO-3MRGN] Lỗi chỉnh sửa quy tắc MDRO 3MRGN PSEUDO & Điều kiện gửi cảnh báo MDRO sang LIS
- **Tên gốc EN:** MDRO 3MRGN PSEUDO Rule Edit Bug & Sending MDRO Results to LIS
- **Phân hệ:** MDRO Configuration | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ User Manual tr.188 / Configuration Guide V5.1 tr.18
- **Mô tả lỗi:** UM tr.188: Khi mở sửa quy tắc `3MRGN PSEUDO` hoặc `3MRGN PSEUDO EU` trong cấu hình MDRO, chỉ hiển thị duy nhất khối kháng sinh đầu tiên. Ngoài ra kết quả MDRO không gửi được sang LIS hoặc không gửi email.
- **Nguyên nhân:** 1. Quy tắc gốc chứa toán tử `OR` giữa cùng một loại tiêu chí (`Antibiotic`), MAESTRIA không hỗ trợ cập nhật gộp trong 1 quy tắc. 2. Chưa bật `AST results consolidation` nên MDRO không đẩy sang LIS; hoặc rule email dùng toán tử `equal` thay vì `contains` (Cfg Guide tr.18).
- **Cách xử lý từng bước:**
  1. LỖI SỬA 3MRGN PSEUDO: KHÔNG bấm sửa trực tiếp quy tắc gốc đó (sẽ làm mất các khối kháng sinh sau). Hãy tách và tạo thành **3 quy tắc riêng biệt** (mỗi quy tắc cho 1 khối kháng sinh).
  2. GỬI MDRO SANG LIS & EMAIL (Cfg Guide tr.18): Bật `AST results consolidation` để gửi kết quả MDRO sang LIS; trong Notification Center chọn toán tử **`contains`** (thay vì `equal`) khi lọc quy tắc email MDRO.
- **Từ khóa:** maestria, middleware, myla, mdro-3mrgn, mdro, 3mrgn, pseudo, consolidation, contains

### [Code NC-JMS] Lỗi kết nối kênh notificationCenter_JMS_Receiver (Connection Refused) trên BCI Connect
- **Tên gốc EN:** notificationCenter_JMS_Receiver Connection Refused & Channel Monitoring
- **Phân hệ:** Notification Center / BCI Connect | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ Install & Update 4.2.11.7 tr.42 / Notification Center UM tr.23
- **Mô tả lỗi:** Inst 4.2.11.7 tr.42 & NC UM tr.23: Kênh `notificationCenter_JMS_Receiver`, `notificationCenter_lightTower_sender` hoặc `notificationCenter_mail_sender` báo màu Đỏ trên AI Dashboard với lỗi `ConnectorTaskException: Failed to establish a JMS connection / Connection refused`.
- **Nguyên nhân:** 1. Dịch vụ ActiveMQ chưa được bật sau quá trình nâng cấp/migration. 2. Dịch vụ MirthConnect / BCI Connect cần khởi động lại để kết nối lại hàng đợi JMS.
- **Cách xử lý từng bước:**
  1. Kiểm tra dịch vụ **ActiveMQ** đã đang chạy chưa (nếu mới nâng cấp xong, chạy script `PostInstall_EnabledAndStart ActiveMQ` trong `MAESTRIA Service Software > Script`).
  2. Khởi động lại 2 dịch vụ Windows: `bMx MirthConnect Server` và `bMx BCI Connect Administrator server`.
  3. Mở `Administration > BCI Connect > AI Dashboard` kiểm tra cả 3 kênh Notification Center đều đã chuyển trạng thái xanh bình thường.
- **Từ khóa:** maestria, middleware, myla, nc-jms, notificationcenter_jms_receiver, connection refused, mirthconnect, activemq, ai dashboard

### [Code NC-RULE] Lỗi cấu hình Notification Center (Rule Alert/Alarm, thiếu SMTP, mất Mailing List sau nâng cấp)
- **Tên gốc EN:** Notification Center Rule Alert/Alarm, Missing SMTP, Target in Use & Migrated Mailing Lists
- **Phân hệ:** Notification Center | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ Notification Center UM pp.22–24 / Install-Update 9.11.5 tr.205
- **Mô tả lỗi:** NC UM pp.22–24 & Inst 9.11.5 tr.205: Rule báo trạng thái `Alert`/`Alarm`; không nhận được email báo cáo định kỳ sau khi nâng cấp MYLA; hoặc báo lỗi `No smtp server configured`, `selected target is currently used`, `email incorrect`, `event has been modified`.
- **Nguyên nhân:** 1. `Alert`: Target (mailing list/light tower) gắn trong rule đang bị tắt. `Alarm`: Cấu trúc event/thuộc tính đã thay đổi. 2. Mailing list từ MYLA cũ không được di chuyển tự động sang Notification Center (Known Issue 9.11.5).
- **Cách xử lý từng bước:**
  1. SAU NÂNG CẤP KHÔNG NHẬN EMAIL (9.11.5 tr.205): Tạo lại Mailing List trong MAESTRIA Notification Center và gán lại email trong cấu hình Scheduled Reports.
  2. RULE BÁO ALERT / ALARM: Bật lại Target bị tắt (với Alert) hoặc mở sửa cập nhật lại Rule khớp cấu trúc event mới (với Alarm) trước khi bật lại.
  3. LỖI CẤU HÌNH (NC UM tr.24): Liên hệ Admin cấu hình SMTP server (nếu báo `No smtp server`); gỡ Light Tower khỏi Strategy trước khi xóa; dùng tên Strategy / tên Mailing List / IP Light Tower duy nhất không trùng; kiểm tra đúng cú pháp email khi import.
- **Từ khóa:** maestria, middleware, myla, nc-rule, notification center, smtp, mailing list, strategy, 9.11.5

### [Code ROLLBACK-517] Quy trình khôi phục (Rollback) khi nâng cấp lỗi & Checklist bắt buộc sau nâng cấp 5.1.7
- **Tên gốc EN:** Migration Rollback & Post-Migration Mandatory Checks (4.2.11 & 4.2.16)
- **Phân hệ:** Upgrade / Rollback | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 4.2.11 & 4.2.16 trang 39–43
- **Mô tả lỗi:** Quá trình nâng cấp lên MAESTRIA™ 5.1.7 gặp lỗi nghiêm trọng cần quay về phiên bản cũ, hoặc sau nâng cấp thiếu hoạt động của ActiveMQ / Notification Center / FlexPrep ACL.
- **Nguyên nhân:** 1. Thiếu các bước Post-Migration bắt buộc (4.2.11) sau khi nâng cấp hoàn tất. 2. Cần kích hoạt quy trình Rollback (4.2.16) từ bản sao lưu RSBR.
- **Cách xử lý từng bước:**
  1. CHECKLIST BẮT BUỘC SAU MIGRATION (Inst 4.2.11 pp.39–43): Kiểm tra FlexPrep ACL, chứng chỉ SSL, quy tắc MDRO, Deactivated Taxa, chạy `PostInstall_EnabledAndStart ActiveMQ`, khởi động lại MirthConnect cho `notificationCenter_JMS_Receiver`, kiểm tra Code Mapper (không còn pass-through) và tài khoản Admin Win11.
  2. KHI CẦN ROLLBACK (Inst 4.2.16 tr.43): Không tự xóa/cài đè thủ công; thực hiện đúng quy trình Rollback bằng bản sao lưu RSBR đã tạo trước khi nâng cấp và kiểm tra danh sách dịch vụ tại Section 9.15 (tr.221).
- **Từ khóa:** maestria, middleware, myla, rollback-517, rollback, post-migration, upgrade, 5.1.7

### [Code RSBR-FAIL] Lỗi Sao lưu / Khôi phục RSBR (`Failed timeout >4h`, thiếu 100GB ổ F:, `Reset_Backup_Tool.cmd`)
- **Tên gốc EN:** RSBR Backup & Silent Restore Failure / Timeout (> 4h) & 100GB Free Space
- **Phân hệ:** Backup & Restore (RSBR) | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 9.5.3 trang 170–173
- **Mô tả lỗi:** Inst 9.5.3 pp.170–173: Quá trình Silent Restore báo `Failed timeout` (> 4 giờ) hoặc `Failure`, máy tự khởi động vào chế độ Maintenance System tương tác; hoặc tạo bản sao lưu RSBR thất bại.
- **Nguyên nhân:** 1. Ổ đĩa `F:` không đủ tối thiểu 100GB dung lượng trống hoặc chưa dừng toàn bộ dịch vụ trước khi sao lưu. 2. Lỗi ổ cứng hoặc tiến trình O&O DiskImage gặp sự cố.
- **Cách xử lý từng bước:**
  1. KHI SILENT RESTORE LỖI: Đăng nhập `bmx_admin` trong Maintenance System -> kiểm tra log tại `C:\RemoteServerBackupRestore\Log`, kiểm tra tình trạng ổ cứng và chạy lại restore.
  2. BẮT BUỘC SAU KHI KHÔI PHỤC LẠI THÀNH CÔNG (sau 1 lần fail): Chạy ngay **`F:\RSBR_V1\Reset_Backup_Tool.cmd`** từ MAESTRIA để đặt lại bộ đếm timeout!
  3. KHI TẠO BACKUP RSBR LỖI (9.5.3.4 tr.173): Đảm bảo ổ `F:` trống >= 100GB (hoặc chỉnh `PSBACKUPDriveFreeSpaceThreshold` trong `F:\RSBR_V1\ConfigurationFSE.ps1`), chạy `stop-and-kill-all.cmd` trước khi backup, kiểm tra log `F:\RSBR_V1\Log\` và tiến trình `O&O DiskImage (x64) / oodiag.exe`.
- **Từ khóa:** maestria, middleware, myla, rsbr-fail, rsbr, backup, restore, reset_backup_tool, 100gb, oodiag

### [Code SPEC-TRANS] Tên nhóm loại bệnh phẩm (Specimen Type Group) vẫn hiện tiếng Anh chưa dịch (9.11.2)
- **Tên gốc EN:** Specimen Type Group Text Is Not Translated (Known Issue 9.11.2)
- **Phân hệ:** Localization / Support Tools | **Mức độ:** info | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.2 trang 204
- **Mô tả lỗi:** Theo Known Issue 9.11.2 (Inst tr.204): Dù đã đổi ngôn ngữ giao diện MAESTRIA nhưng tên nhóm bệnh phẩm (Specimen type group) vẫn hiển thị tiếng Anh.
- **Nguyên nhân:** 1. Chưa chạy công cụ cập nhật bản dịch cho bảng Specimen Type Groups.
- **Cách xử lý từng bước:**
  1. Mở **`MAESTRIA Service Software > Support Tool > Update specimen Type Groups Translation`**.
  2. Chọn ngôn ngữ mong muốn và nhấn **`Process`** để cập nhật bản dịch.
- **Từ khóa:** maestria, middleware, myla, spec-trans, specimen type group, translation, 9.11.2

### [Code STATS-PDF] Stats & Reporting: Có báo cáo Web nhưng không tạo được `.pdf` (hoặc ngược lại)
- **Tên gốc EN:** Stats & Reporting: Web Page Report vs PDF Report Missing
- **Phân hệ:** Stats & Reporting | **Mức độ:** info | **Tài liệu:** MAESTRIA™ Stats & Reporting UM (161150-1782 A) — Appendix A trang 44
- **Mô tả lỗi:** Stats & Reporting UM Appendix A tr.44: (1) Xem được báo cáo dạng Web page nhưng không có bản `.pdf`; hoặc (2) Có bản `.pdf` nhưng không có bản Web page.
- **Nguyên nhân:** 1. Không sinh được `.pdf`: Dữ liệu báo cáo quá lớn / quá nhiều trang vượt khả năng tạo file PDF. 2. Không có bản Web page: Báo cáo cũ được di chuyển (migrate) từ phiên bản phần mềm trước.
- **Cách xử lý từng bước:**
  1. Trường hợp thiếu `.pdf`: Thu hẹp bộ lọc (filters — VD rút ngắn khoảng ngày) để giảm số trang rồi chạy lại, hoặc xem trực tiếp trên bản Web page report.
  2. Trường hợp thiếu Web page report: Mở chỉnh sửa (Edit) báo cáo đó và bấm chạy tạo lại báo cáo (`generate it again`).
- **Từ khóa:** maestria, middleware, myla, stats-pdf, stats, reporting, pdf report, web page report

### [Code UI-CONCUR] Các lỗi giao diện trình duyệt: Unexpected Error, Counter không hiện, Quá nhiều tab/filter, In mất nền
- **Tên gốc EN:** Web UI Issues: Unexpected Error, Counter Not Shown, Too Many Tabs/Filters, Print Background
- **Phân hệ:** Web Browser / UI | **Mức độ:** info | **Tài liệu:** MAESTRIA™ User Manual (161150-1677 C) — Appendix C trang 186–188
- **Mô tả lỗi:** UM pp.187–188: Hiện `Unexpected error` (truy cập đồng thời), Counter mới tạo không hiện, trang không tự làm mới, không mở thêm được tab mới, duyệt/in danh sách bị lỗi hoặc bản in mất màu nền.
- **Nguyên nhân:** 1. Hai người dùng thao tác cùng lúc trên cùng đối tượng (`Unexpected error`). 2. Cache trình duyệt, mở quá nhiều tab hoặc áp dụng quá nhiều bộ lọc (tới 8 filter) cùng lúc. 3. Chưa bật in đồ họa nền trên Chrome/Edge/Firefox.
- **Cách xử lý từng bước:**
  1. Với `Unexpected error`: nhấn `F5` làm mới, đăng xuất/đăng nhập lại hoặc đóng mở lại trình duyệt.
  2. Với Counter mới không hiện / trang không cập nhật: nhấn tổ hợp phím **`CTRL + F5`** để tải lại sạch cache.
  3. Với không mở được tab mới / lỗi danh sách: đóng bớt các tab không dùng và gỡ bớt bộ lọc (filters).
  4. Với bản in bị xấu/mất nền: trong hộp thoại Print của Chrome/Edge/Firefox, tích chọn mục **`Background graphics`**.
- **Từ khóa:** maestria, middleware, myla, ui-concur, unexpected error, ctrl+f5, counter, filters, background graphics

### [Code UPG-CONSIST] Xử lý các lỗi chặn Consistency Check khi cài đặt / nâng cấp MAESTRIA 5.1.7
- **Tên gốc EN:** Installation / Update Consistency Check [FATAL_ERROR] & [ERROR] List
- **Phân hệ:** Install / Update Pre-check | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 4.2.7 pp.25–30 & 5.3.5 pp.64–68
- **Mô tả lỗi:** Trình Consistency Check (log tại `F:\BMX-BACKUP\Consistency-Check_5.1.7._...`) báo `[FATAL_ERROR]` hoặc `[ERROR]` chặn không cho cài đặt/nâng cấp.
- **Nguyên nhân:** 1. `[FATAL_ERROR]`: PowerShell chưa Unrestricted, PostgreSQL dừng, Vault không phản hồi, Disk bị khóa, ngôn ngữ chưa phải English. 2. `[ERROR]`: Thiếu dung lượng (`C/D/E >= 5GB`, `F >= 30GB`), RAM `< 16GB`, hostname có `_` hoặc `>= 16` ký tự, còn mở DBeaver/pgAdmin, có Shared Folder trong `BIOMERIEUX_*`, đang chạy Sysmon, port 80 bận, pending reboot, Vacuum > 60 ngày, hoặc còn bản tin treo `jbm.msg`.
- **Cách xử lý từng bước:**
  1. Mở tệp log chi tiết tại `F:\BMX-BACKUP\Consistency-Check_5.1.7._YYYY-MM-DD-HH-MM-SS` để đọc chính xác mục nào bị `[FATAL_ERROR]` hoặc `[ERROR]`.
  2. Xử lý các lỗi thường gặp nhất: chạy PowerShell Admin `Set-ExecutionPolicy -ExecutionPolicy Unrestricted -Scope LocalMachine`; đóng DBeaver/pgAdmin/Sysmon; giải phóng trống `C/D/E >= 5GB` và `F >= 30GB`; xóa mọi Shared Folder nằm bên trong thư mục `BIOMERIEUX_*`; khởi động lại máy nếu có Pending Reboot; kiểm tra tài khoản Admin nằm ngoài nhóm `bMxServices`.
  3. Lưu ý khi CÀI MỚI trên PC/OVA (pp.64–65): 2 báo lỗi `DWH BI not initialized` và `No backup available` là bình thường và được phép xác nhận bỏ qua để tiếp tục.
- **Từ khóa:** maestria, middleware, myla, upg-consist, consistency check, fatal_error, powershell, sysmon, port 80, disk space

### [Code UPG-CRL] Consistency Check chậm bất thường (+25 phút do CRL offline) & Lỗi chữ ký số
- **Tên gốc EN:** Offline CRL Timeout (+25 min Consistency Check) & Digital Signature Failure
- **Phân hệ:** Install / Code Signing | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 4.2.2–4.2.4 trang 20–22
- **Mô tả lỗi:** Inst pp.20–22: Quá trình chạy Consistency Check trên máy chủ không có Internet bị kéo dài thêm ~25 phút (timeout 30s mỗi script), hoặc file setup báo lỗi chữ ký số (Digital Signature / thumbprint).
- **Nguyên nhân:** 1. Windows cố kết nối kiểm tra danh sách thu hồi chứng chỉ GlobalSign CRL khi máy chủ ngoại tuyến. 2. Tệp cài đặt bị hỏng/sửa đổi hoặc chứng chỉ CA GlobalSign bị thu hồi.
- **Cách xử lý từng bước:**
  1. XỬ LÝ CHẬM CRL OFFLINE (Inst tr.20): Vào `Internet Properties > Advanced > Security` -> bỏ chọn **`Check for publisher's certificate revocation`** (hoặc tạm mở truy cập tới `http://crl.globalsign.com`).
  2. LỖI CHỮ KÝ SỐ (Digital Signature): Không cố vượt qua — tải lại bộ cài gốc nguyên vẹn từ bioMérieux và kiểm tra lại checksum/chữ ký số.
- **Từ khóa:** maestria, middleware, myla, upg-crl, crl, globalsign, 25 min, digital signature, thumbprint

### [Code UPG-FIPS] Xung đột FIPS GPO & dịch vụ Qlik/Lab Analytics khi nâng cấp MAESTRIA
- **Tên gốc EN:** CLARION Lab Analytics FIPS GPO & Qlik Services Conflict during Upgrade
- **Phân hệ:** Upgrade / CLARION / FIPS | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Trang 20, 24 & 28
- **Mô tả lỗi:** Inst pp.20, 24: Consistency Check báo `Check Lab Analytics SSO service stopped`, `Check FIPS activation`, hoặc `ACL Failure - Lab Analytics SSO` khi có CLARION Lab Analytics 1.2/5.0.
- **Nguyên nhân:** 1. Các dịch vụ Qlik / Lab Analytics chưa được dừng và vô hiệu hóa trước khi nâng cấp, hoặc chính sách FIPS GPO xung đột với 3 tệp XML ACL của Lab Analytics.
- **Cách xử lý từng bước:**
  1. Dừng (Stop) và vô hiệu hóa (Disable) đầy đủ 7 dịch vụ Qlik / LabAnalytics trước khi chạy nâng cấp MAESTRIA.
  2. Nếu hệ thống có bật FIPS GPO với Lab Analytics 1.2/5.0: xóa 3 tệp `acl_labanalytics.xml`, `acl_sso_labanalytics.xml`, `acl_la_secondary_myla.xml` trong `D:\biomerieux\programs\labanalytics\acl\`.
  3. Chạy lại Consistency Check để xác nhận hết lỗi trước khi tiếp tục nâng cấp.
- **Từ khóa:** maestria, middleware, myla, upg-fips, fips, qlik, labanalytics, acl_labanalytics

### [Code UPG-OPENDJ] Cài Platform-ActiveMQ thất bại khi nâng cấp MYLA 4.9 -> MAESTRIA 5.1 do thiếu LDAP OpenDJ (9.11.14)
- **Tên gốc EN:** LDAP Structure Missing in OpenDJ during MYLA 4.9 -> MAESTRIA 5.1 Upgrade (9.11.14)
- **Phân hệ:** OpenDJ / LDAP / Upgrade | **Mức độ:** critical | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.14 trang 210
- **Mô tả lỗi:** Theo Known Issue 9.11.14 (Inst tr.210): Khi nâng cấp từ MYLA 4.9.X lên MAESTRIA 5.1.X, bước cài `Platform-ActiveMQ` thất bại hoặc Consistency Check báo thiếu `ou=MESSAGEBROKER,ou=Roles,dc=biomerieux,dc=com`.
- **Nguyên nhân:** 1. Cấu trúc nhánh LDAP dành cho Message Broker chưa tồn tại trong thư mục OpenDJ của bản MYLA 4.9 cũ.
- **Cách xử lý từng bước:**
  1. Mở Command Prompt (Administrator) và chuyển vào thư mục `D:\biomerieux\programs\opends\bat`.
  2. Chạy chính xác lệnh bổ sung cấu trúc LDAP: `ldapmodify.bat -v -a -f D:\biomerieux\programs\opends\ldif\MessageBrokerStructure.ldif -p 15389 -D cn=bmxManager -w bmxUM2010`.
  3. Chạy lại Consistency Check / tiến trình nâng cấp MAESTRIA 5.1.7.
- **Từ khóa:** maestria, middleware, myla, upg-opendj, opendj, ldap, messagebroker, ldapmodify, platform-activemq, 9.11.14

### [Code VILINK-OFF] Xử lý sự cố kết nối hỗ trợ từ xa VILINK® (Quá hạn 2 phút, Caps Lock & URL khi MYLA sập)
- **Tên gốc EN:** VILINK Remote Support Issues (2-min Timeout, Caps Lock, Emergency Kill, MYLA Down URL)
- **Phân hệ:** VILINK Remote Support | **Mức độ:** info | **Tài liệu:** VILINK® User Manual (043583-09) — Trang 7–13
- **Mô tả lỗi:** Phiên điều khiển từ xa Axeda Desktop bị lỗi, gõ sai chữ hoa/thường khi kỹ sư thao tác, cần ngắt phiên từ xa khẩn cấp, hoặc không vào được VILINK vì MYLA/Portal bị sập.
- **Nguyên nhân:** 1. Không bấm Accept lời mời Axeda Desktop trong vòng 2 phút. 2. Bật phím Caps Lock trên bàn phím cục bộ gây xung đột phím. 3. Quyền truy cập từ xa VILINK tự động hết hạn sau tối đa 1 tháng (chuyển về No).
- **Cách xử lý từng bước:**
  1. KHI NHẬN LỜI MỜI HỖ TRỢ: Bấm `Accept` trong vòng 2 phút và TẮT `Caps Lock` trên bàn phím máy trạm.
  2. CẤP QUYỀN TRUY CẬP TỪ XA: Vào biểu tượng VILINK® trên bioMérieux Portal để bật quyền (tối đa 1 tháng, tự tắt khi hết hạn).
  3. KHI MYLA®/PORTAL BỊ DỪNG HOẶC CRASH (VILINK UM tr.12–13): Mở trình duyệt truy cập trực tiếp địa chỉ dự phòng `https://mylahelps/vilink` (hoặc hỏi IT địa chỉ máy chủ).
  4. NGẮT PHIÊN KHẨN CẤP: Nhấp chuột phải vào biểu tượng UVNC trên khay hệ thống -> chọn `Kill All Clients` (nhớ báo trước cho kỹ sư bioMérieux).
- **Từ khóa:** maestria, middleware, myla, vilink-off, vilink, axeda, uvnc, mylahelps, remote support, caps lock

### [Code VIRTUO30-NPE] Lỗi hiển thị màn hình Instrument Setup khi kết nối VIRTUO 3.0 (NullPointerException — 9.11.8)
- **Tên gốc EN:** Display Issue on Instrument Setup Screen When Connecting VIRTUO 3.0 (Known Issue 9.11.8)
- **Phân hệ:** Instrument Setup / VIRTUO 3.0 | **Mức độ:** warning | **Tài liệu:** MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.8 trang 206–207
- **Mô tả lỗi:** Theo Known Issue 9.11.8 (Inst pp.206–207): Màn hình Instrument Setup gặp lỗi hiển thị khi kết nối VIRTUO 3.0 và `horus.log` ghi `java.lang.NullPointerException: Cannot invoke "java.util.List.iterator()" because "configurations" is null` tại `/bmxmwadmin`.
- **Nguyên nhân:** 1. Lỗi đã biết trong giao diện Instrument Setup của MAESTRIA 5.1.7 đối với cấu hình VIRTUO 3.0 (khuyến cáo nâng cấp VIRTUO lên R3.1 qua HTTPS/BCI Connect).
- **Cách xử lý từng bước:**
  1. Ghi nhận log `horus.log` xác nhận đúng lỗi 9.11.8 (`configurations is null`).
  2. Tham khảo Section 9.11.8 (tr.206–207) hoặc lên kế hoạch nâng cấp VIRTUO 3.0 lên bản R3.1 để kết nối chuẩn qua BCI Connect HTTPS.
- **Từ khóa:** maestria, middleware, myla, virtuo30-npe, virtuo 3.0, nullpointerexception, instrument setup, 9.11.8


---

# Thông báo An toàn FSCA / CSN / FCA bioMérieux (26 bản tin)
> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: 2026-12-18

## [CSN] CSN 2025-1098-1 — MAESTRIA™ — Phát hành máy tính MAESTRIA PC FlexPro Gen2 (Windows 11 LTSC 2024) & bắt buộc dùng công cụ BRT V2.0
- **Thiết bị:** MAESTRIA™
- **Mã tham chiếu phụ:** REF 425408 (PC G2) | 498065 (BRT V2.0) | Rev. 1
- **Ngày ban hành:** 2026-10-23 | **Hạn chót:** Không | **Mức độ:** info | **Trạng thái:** active
- **Các mốc thời gian:** Rev.1 (23-10-2026) bổ sung quy trình cài PC & cảnh báo cấm chạy script RSBR tạm thời | Bắt buộc cập nhật lên MAESTRIA 5.1.x mới nhất
- **Tóm tắt:** Công bố máy tính MAESTRIA™ PC FlexPro Gen2 (REF 425408: Intel Core i3-13100, 32GB DDR5, 2×1TB SSD, Windows 11 IoT Enterprise LTSC 2024 tăng cường bảo mật FDA STIGs, EOL 2034) cài sẵn MAESTRIA 5.1.3.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Cải thiện hiệu năng và bảo mật dài hạn đến 2034. LƯU Ý KỸ THUẬT: USB Master (REF 425409) không còn tự boot được — bắt buộc dùng công cụ Backup/Restore Tool BRT V2.0 (REF 498065) để boot và sao lưu/khôi phục hệ thống!
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `425408` — **MAESTRIA PC XPRO G2 (Windows 11 LTSC 2024)**: i3-13100 / 32GB DDR5 / 2x1TB SSD
  - `425409 / 498065` — **MAESTRIA V5.1 PCG2 Master USB & BRT V2.0 Tool**: Bắt buộc dùng BRT V2.0 để boot & backup
- **Hành động bắt buộc:**
  1. Khi lắp đặt mới PC FlexPro Gen2 (REF 425408), BẮT BUỘC nâng cấp từ bản 5.1.3 cài sẵn lên phiên bản MAESTRIA™ 5.1.x mới nhất (5.1.7).
  2. Sử dụng đúng công cụ BRT V2.0 (REF 498065) khi thực hiện Full System Backup/Restore hoặc nạp Master USB Stick (REF 425409).
  3. Tuân thủ lưu ý Rev.1 về việc tạm thời không chạy script RSBR trên PC Gen2.
- **Tài liệu PDF đính kèm:** CSN 2025-1098-1 - New MAESTRIA PC Gen2 Windows 11.pdf

## [CSN] CSN 2026-1286-1 — VIDAS® KUBE™ & VIDAS® 3 — Cập nhật chiến lược bảo dưỡng định kỳ (PM3 - 3 năm/lần): Thay thế gioăng O-Ring cảm biến áp suất bơm Smart Pump
- **Thiết bị:** VIDAS® | **Model:** VIDAS® KUBE™ / VIDAS® 3
- **Mã tham chiếu phụ:** P/N 6210230 (KUBE) / 6210080 (VIDAS 3) | Rev. 1
- **Ngày ban hành:** 2026-10-20 | **Hạn chót:** Không | **Mức độ:** info | **Trạng thái:** active
- **Các mốc thời gian:** Rev.1 (20-10-2026) bổ sung bước PM mới (~15–20 phút/máy, chu kỳ 3 năm) | KUBE S/N mới từ VK007620 (Pump S/N 014461)
- **Tóm tắt:** Cập nhật quy trình bảo dưỡng định kỳ (PM) cho VIDAS® KUBE™ và VIDAS® 3: bổ sung bước thay thế phòng ngừa 14 gioăng O-Ring cảm biến áp suất bên trong bơm Smart Pump thế hệ mới mỗi 3 năm (PM3) để ngăn lão hóa gioăng gây lỗi áp suất.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Hành động bảo dưỡng chủ động (~15–20 phút/máy) giúp duy trì hiệu năng bơm hút chính xác lâu dài và tránh phát sinh lỗi áp suất đột ngột trong quá trình chạy mẫu.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `423912 / 423905` — **VIDAS® KUBE™ Clinical & Industry**: Dùng bộ gioăng Ref 6210230 (14 cái/máy)
  - `412590 / R / U` — **VIDAS® 3 Analyser**: Dùng bộ gioăng Ref 6210080 (14 cái/máy)
- **Hành động bắt buộc:**
  1. Kiểm tra Serial Number máy: VIDAS® KUBE™ S/N < VK007620 (hoặc bơm dự phòng S/N < 014461) đang dùng O-Ring thế hệ cũ → BẮT BUỘC thay bộ gioăng mới (Ref 6210230 - túi 14 cái/máy) ngay ở kỳ PM gần nhất, sau đó lặp lại mỗi 3 năm.
  2. Máy VIDAS® KUBE™ S/N ≥ VK007620 (VIDAS 3 ≥ VN06984, Pump ≥ 020795) đã có O-Ring thế hệ mới → thực hiện thay định kỳ mỗi 3 năm (PM3).
  3. Đặt mã linh kiện chuẩn: Ref 6210230 cho VIDAS® KUBE™ (túi 14 gioăng) và Ref 6210080 cho VIDAS® 3 (túi 14 gioăng).
- **Tài liệu PDF đính kèm:** CSN 2026-1286-1 - VIDAS KUBE & VIDAS 3 Smart Pump Maintenance Update.pdf

## [CSN] CSN 2026-1456-0 — VITEK® COMPACT PRO — Kiểm tra lớp cách điện dây nguồn bơm chân không (Vacuum Pump Wiring Inspection)
- **Thiết bị:** VITEK® 2 / COMPACT PRO | **Model:** VITEK® COMPACT PRO
- **Mã tham chiếu phụ:** VITEK COMPACT PRO | P/N 6208834
- **Ngày ban hành:** 2026-10-19 | **Hạn chót:** Không | **Mức độ:** critical | **Trạng thái:** active
- **Các mốc thời gian:** Áp dụng bắt buộc cho FSE khi Lắp đặt máy mới & Bảo dưỡng định kỳ (PM) toàn bộ máy VITEK® COMPACT PRO
- **Tóm tắt:** Cảnh báo kỹ thuật cho FSE về tình trạng trầy xước/hỏng lớp cách điện dây nguồn bơm chân không (Vacuum Pump Power Cable) trên máy VITEK® COMPACT PRO do rung động vận chuyển hoặc rung khi bơm chạy, do các máy đã lắp chưa có cơ cấu cố định định tuyến dây mới.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Vận hành máy có dây nguồn bơm bị hỏng cách điện có thể gây chập mạch bên trong, làm cháy cầu chì 10A trên bo mạch phân phối nguồn AC (AC Power Distribution Board), hỏng bo mạch TRIAC, hỏng bơm chân không và làm nhảy aptomat/UPS phòng xét nghiệm.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `423465 / R / U` — **VITEK® COMPACT PRO (Clinical)**: Kiểm tra dây bơm chân không; thay P/N 6208834 nếu hỏng
  - `423468 / R / U` — **VITEK® COMPACT PRO - INDUSTRY**: Áp dụng cho cả máy mới, (R) và (U)
- **Hành động bắt buộc:**
  1. Kiểm tra trực quan toàn bộ lớp cách điện dây nguồn bơm chân không TRƯỚC khi cấp điện khởi động lần đầu cho mọi máy VITEK® COMPACT PRO mới lắp.
  2. Kiểm tra dây nguồn bơm chân không trong tất cả các đợt bảo dưỡng định kỳ (PM) sắp tới.
  3. Nếu phát hiện bất kỳ dấu hiệu mòn/rách lớp cách điện nào: TUYỆT ĐỐI KHÔNG VẬN HÀNH MÁY — thay ngay cụm bơm chân không (P/N 6208834) trước khi đưa máy vào sử dụng lại.
- **Tài liệu PDF đính kèm:** CSN 2026-1456-0 - VITEK COMPACT PRO Vacuum Pump Wiring Inspection.pdf

## [CSN] CRM 2024-835-H — MAESTRIA™ 5.1.7 Release — Lộ trình nâng cấp toàn cầu từ MYLA® 4.9.x / MAESTRIA™ 5.0.x / 5.1.x lên 5.1.7
- **Thiết bị:** MAESTRIA™
- **Mã tham chiếu phụ:** CRM: FA-057141 | MAESTRIA 5.1.7 Worldwide Release
- **Ngày ban hành:** 2026-10-01 | **Hạn chót:** 2027-11-01 | **Mức độ:** warning | **Trạng thái:** tracking
- **Các mốc thời gian:** Phát hành toàn cầu: 01-10-2026 (thay thế 2024-835-G) | Hạn di chuyển MYLA/MAESTRIA: 01-10-2027 | Đóng: 01-11-2027
- **Tóm tắt:** Thông báo phát hành toàn cầu MAESTRIA™ 5.1.7 kèm quy trình 8 bước nâng cấp chuẩn cho FIT/FSE (từ Consistency Check, Blank Migration Tool, Full System Backup, Microsoft Bundle đến Workflow Qualification; tổng thời gian ~6–7 giờ).
- **Ảnh hưởng lâm sàng / kỹ thuật:** Cảnh báo: Windows Server 2016 sẽ KHÔNG còn được hỗ trợ ở phiên bản lớn tiếp theo của MAESTRIA™. Khuyến nghị dùng Windows Server 2022 cho máy chủ và Windows 10 LTSC / Windows 11 cho PC.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `423875` — **MYLA® V4.9 Software (4.9.0–4.9.4)**: Nâng cấp trực tiếp lên MAESTRIA™ 5.1.7
  - `424158 / 424801` — **MAESTRIA™ V5.0.x & V5.1.0–5.1.6**: Cập nhật lên MAESTRIA™ 5.1.7
- **Hành động bắt buộc:**
  1. Xác nhận điều kiện tiên quyết: Máy đang chạy MYLA 4.9.x hoặc MAESTRIA 5.0.x/5.1.x trên phần cứng chuẩn (HP XPRO / XPRO Gen2, HP DL360 Gen10 hoặc VM).
  2. Thực hiện đủ 8 bước chuẩn: (1) Lên lịch KH → (2) Chạy Automatic Consistency Check (15p) → (3) Kiểm tra & sửa lỗi trong VILINK (15p) → (4) Đẩy gói update VILINK (30p) → (5) Chạy Blank Migration Tool (0.5–2h) → (6) Full System Backup (1h) → (7) Cài Microsoft Bundle (30p) → (8) Cập nhật & thẩm định quy trình với KH (3h).
- **Tài liệu PDF đính kèm:** CRM 2024-835-H - MAESTRIA 5.1.7 Release.pdf

## [CSN] CSN 2026-1405-0 — MAESTRIA™ — Phát hành công cụ MAESTRIA Vault Repair Tool & Hướng dẫn xử lý lỗi Vault
- **Thiết bị:** MAESTRIA™
- **Mã tham chiếu phụ:** GCS Portal | MAESTRIA Vault Repair Tool
- **Ngày ban hành:** 2026-08-15 | **Hạn chót:** Không | **Mức độ:** warning | **Trạng thái:** active
- **Các mốc thời gian:** Tài liệu FSE xử lý sự cố HashiCorp Vault / mật mã nội bộ trên máy chủ MAESTRIA™
- **Tóm tắt:** Thông báo hỗ trợ kỹ thuật phát hành công cụ MAESTRIA Vault Repair Tool cùng Software Release Note và hướng dẫn Troubleshooting chuyên sâu để khắc phục tình trạng lỗi Vault không khởi động hoặc hỏng chứng chỉ/khóa bí mật trên máy chủ MAESTRIA™.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Khi Vault bị lỗi, các dịch vụ lõi của MAESTRIA™ có thể không khởi chạy được, gây gián đoạn kết nối thiết bị và truyền kết quả LIS. Sử dụng công cụ Vault Repair Tool giúp khôi phục nhanh máy chủ mà không cần cài lại toàn bộ.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `MAESTRIA` — **MAESTRIA™ Server**: Vault Repair Tool & Troubleshooting Guide
- **Hành động bắt buộc:**
  1. Đọc kỹ Software Release Note để xác nhận phiên bản MAESTRIA™ tương thích trước khi chạy công cụ.
  2. Sao lưu máy chủ / snapshot VM MAESTRIA™ trước khi thực hiện sửa chữa Vault theo hướng dẫn trong CSN 2026-1405-0.
- **Tài liệu PDF đính kèm:** CSN 2026-1405-0 - MAESTRIA Vault Repair Tool.pdf ; MAESTRIA Vault Repair Tool - Software Release Note.pdf

## [FCA] PRS 5940 / PSS 5936 — BIOFIRE® FILMARRAY® — Theo dõi hiện tượng dương tính bất thường đích gen kháng thuốc KPC (Passing lots with KPC Assay Unexpected Positives)
- **Thiết bị:** BIOFIRE® FILMARRAY® | **Model:** Dùng chung (Panels IFU / LIS / VILINK)
- **Mã tham chiếu phụ:** CRM-FA-053116 | SIG NA009 | GCS Field Action Tracking
- **Ngày ban hành:** 2026-08-11 | **Hạn chót:** Không | **Mức độ:** critical | **Trạng thái:** tracking
- **Các mốc thời gian:** PSS 5936 ban hành: 15-06-2026 (Hạn 22-06-2026) | PRS 5940 Follow-up: 11-08-2026 (Trạng thái: Distributed trên GCS fa_list)
- **Tóm tắt:** Bản ghi theo dõi Field Action (PRS 5940 tiếp nối PSS 5936 / CRM-FA-053116) trên GCS Portal cảnh báo hiện tượng dương tính bất thường với đích gen KPC trên nhiều mã sản phẩm / nhiều lô túi Pouch BIOFIRE® FILMARRAY® (mục metadata theo dõi trên GCS, không có file PDF đính kèm riêng).
- **Ảnh hưởng lâm sàng / kỹ thuật:** Nguy cơ báo cáo dương tính giả gen kháng Carbapenemase (KPC) dẫn đến thay đổi phác đồ kháng sinh và cách ly kiểm soát nhiễm khuẩn không cần thiết. Cần đối chiếu kết quả nuôi cấy, kháng sinh đồ và kiểu hình sinh carbapenemase.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `Multiple Refs` — **BIOFIRE® FILMARRAY® Panels (chứa KPC Assay)**: Multiple Batches — Theo dõi theo PRS 5940 / PSS 5936
- **Hành động bắt buộc:**
  1. Theo dõi tỷ lệ dương tính bất thường của đích gen KPC trên các Panel BIOFIRE® (như BCID2, Pneumonia) tại phòng xét nghiệm.
  2. Khi nghi ngờ KPC dương tính bất thường không phù hợp lâm sàng/nuôi cấy, ghi nhận số Lot túi Pouch, chạy lặp hoặc đối chiếu kháng sinh đồ và mở Case báo về GCS theo mã tham chiếu CRM-FA-053116 / PRS 5940.

## [CSN] CSN 2026-1274-1 — MAESTRIA™ 5.0.x & CLARION™ Lab Analytics 5.0.x — Thông báo quản lý vòng đời & ngừng hỗ trợ (End of Support: 01/07/2029)
- **Thiết bị:** MAESTRIA™
- **Mã tham chiếu phụ:** MAESTRIA 5.0.x & CLARION 5.0.x EOS | Rev. 1
- **Ngày ban hành:** 2026-08-06 | **Hạn chót:** 2029-07-01 | **Mức độ:** info | **Trạng thái:** active
- **Các mốc thời gian:** Từ tháng 07/2026: Gỡ gói VILINK & ngừng cài mới/nâng cấp lên 5.0.x | Ngừng hỗ trợ chính thức (EOS): 01-07-2029
- **Tóm tắt:** Thông báo kế hoạch ngừng hỗ trợ (End of Support) cho MAESTRIA™ 5.0.x (5.0.0/5.0.1/5.0.3) và CLARION™ Lab Analytics 5.0.x từ ngày 01/07/2029. Từ tháng 07/2026 đã gỡ toàn bộ gói VILINK 5.0.x và không cho phép cài đặt/nâng cấp lên 5.0.x nữa.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Sau 01/07/2029, bioMérieux không còn hỗ trợ và không chịu trách nhiệm nếu khách hàng vẫn duy trì phiên bản 5.0.x. Mọi cài đặt mới hoặc di chuyển từ MYLA 4.9 phải lên thẳng MAESTRIA™ 5.1.x.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `424158` — **MAESTRIA™ V5.0 Software (5.0.0–5.0.3)**: Ngừng hỗ trợ từ 01/07/2029
  - `424932 / 424221` — **CLARION™ Lab Analytics 5.0.x**: Cập nhật đồng bộ lên 5.1.x
- **Hành động bắt buộc:**
  1. Lập kế hoạch nâng cấp toàn bộ hệ thống MAESTRIA™ 5.0.x (REF 424158) hiện có lên MAESTRIA™ 5.1.x.
  2. Nếu di chuyển từ MYLA 4.9, khuyến nghị lên tối thiểu MYLA 4.9.1 trước để chạy script kiểm tra kích thước Database, sau đó nâng thẳng lên MAESTRIA™ 5.1.x.
- **Tài liệu PDF đính kèm:** CSN 2026-1274-1 - MAESTRIA 5.0.X Lifecycle Management.pdf

## [CSN] CSN 2026-1321-0 — MAESTRIA™ Virtual Machine — Quy trình nâng cấp trực tiếp hệ điều hành từ Windows Server 2019 lên Windows Server 2022 (không cần cài lại MAESTRIA)
- **Thiết bị:** MAESTRIA™
- **Mã tham chiếu phụ:** REF 424188 | MAESTRIA VM | Win Server 2019 → 2022
- **Ngày ban hành:** 2026-08-06 | **Hạn chót:** Không | **Mức độ:** info | **Trạng thái:** active
- **Các mốc thời gian:** Áp dụng RIÊNG cho Máy ảo (VM — REF 424188) chạy MAESTRIA 5.0.x / 5.1.x | Thời gian downtime dự kiến: ~6 giờ
- **Tóm tắt:** Xác nhận MAESTRIA™ 5.0.x và 5.1.x chạy trên Máy ảo (VM) Windows Server 2019 đã được thẩm định cho phép nâng cấp tại chỗ (in-place upgrade) lên Windows Server 2022 mà KHÔNG cần cài lại toàn bộ ứng dụng MAESTRIA™.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Tăng cường an ninh mạng cho máy chủ bệnh viện và giảm thiểu thời gian gián đoạn (có thể tách phần cài bản vá Windows Server 2022 sang ban đêm do IT bệnh viện thực hiện).
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `424188` — **MAESTRIA™ Virtual Machine (Win Server 2019)**: Chỉ áp dụng cho VM (MAESTRIA 5.0.x / 5.1.x)
- **Hành động bắt buộc:**
  1. Bước 1 — Chuẩn bị: Tạo VM Snapshot (vài phút) hoặc Full System Backup (~45 phút).
  2. Bước 2 — Nâng cấp OS: Copy file ISO Windows Server 2022 lên VM và chạy nâng cấp (2.5–3.5 giờ).
  3. Bước 3 — Kiểm tra & Thẩm định hệ thống (30 phút); cài đặt các bản vá Windows Server 2022 (2–3 giờ, có thể dời sang ca đêm để giảm downtime).
- **Tài liệu PDF đính kèm:** CSN 2026-1321-0 - MAESTRIA VM Windows Server 2019 to 2022 Migration.pdf

## [CSN] CSN 2026-1398-0 — Thư gửi khách hàng VITEK® 2 — Cập nhật phiên bản mới Hướng dẫn sử dụng (IFU) các thẻ kháng sinh đồ & tuân thủ IVDR
- **Thiết bị:** VITEK® 2 / COMPACT PRO | **Model:** Dùng chung (Phần mềm & Thẻ ID/AST)
- **Mã tham chiếu phụ:** Ref.: BMX.2.030824
- **Ngày ban hành:** 2026-08-01 | **Hạn chót:** Không | **Mức độ:** info | **Trạng thái:** active
- **Các mốc thời gian:** Thông báo khách hàng tải phiên bản IFU mới trên bioMérieux Resource Center
- **Tóm tắt:** Thông báo cập nhật phiên bản mới của Hướng dẫn sử dụng (IFU) đối với 8 mã thẻ kháng sinh đồ VITEK® 2 bao gồm thay đổi liên quan đánh giá điểm gãy (breakpoints), phê duyệt của FDA và tuân thủ yêu cầu IVDR.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Phòng xét nghiệm cần cập nhật phiên bản IFU mới nhất vào hồ sơ quản lý tài liệu và đối chiếu thay đổi điểm gãy khi đọc kết quả AST.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `423928` — **AST-N413**: New IFU: 057227-02
  - `423933` — **AST-N414**: New IFU: 057228-02
  - `423934` — **AST-N415**: New IFU: 057229-02
  - `423864` — **AST-N405**: New IFU: 056670-02
  - `410770` — **AST-GP72**: New IFU: 046097-02
  - `22252` — **AST-P584**: New IFU: 046135-03
  - `22276` — **AST-P586**: New IFU: 045511-02
  - `22336` — **AST-P608**: New IFU: 046214-02
- **Hành động bắt buộc:**
  1. Gửi thư thông báo CSN 2026-1398-0 tới khách hàng đang dùng 1 trong 8 mã thẻ bị ảnh hưởng.
  2. Hướng dẫn khách hàng tải phiên bản IFU mới trên Resource Center (https://resourcecenter.biomerieux.com/).
- **Tài liệu PDF đính kèm:** CSN 2026-1398-0 - VITEK 2 IFU Updates VN.pdf

## [CSN] CSN 2025-1066-1 — BACT/ALERT® VIRTUO® — Sàng lọc thủ công đèn LED đỏ trên Rack gây dương tính giả sớm (~1.1 giờ) & cập nhật DN25-013A
- **Thiết bị:** BACT/ALERT® VIRTUO®
- **Mã tham chiếu phụ:** Design Note DN25-013A | INV-26722 | Rev. 1
- **Ngày ban hành:** 2026-06-30 | **Hạn chót:** Không | **Mức độ:** warning | **Trạng thái:** active
- **Các mốc thời gian:** Rev.1 (30-06-2026) cập nhật DN25-013A — Đính chính: Rack sản xuất từ Q4/2025 không có tem "tested" vẫn đạt chuẩn, KHÔNG được tiêu hủy!
- **Tóm tắt:** Điều tra INV-26722 phát hiện một số Rack (P/N 6202466) sản xuất năm 2024 chứa đèn LED đỏ phát bước sóng cao hơn bình thường, phản ứng mạnh với cảm biến màu vàng trên chai FA PLUS và PF PLUS gây báo dương tính giả sớm (~1.1 giờ) bởi thuật toán Early Reflectance trên VIRTUO R3.1 (lỗi này không bị phát hiện khi chạy Cell Calibration).
- **Ảnh hưởng lâm sàng / kỹ thuật:** Khách hàng có thể gặp dương tính giả sớm quanh mốc 1.1 giờ trên chai FA PLUS/PF PLUS. Khi gặp cần nhuộm Gram và cấy chuyển theo IFU; nếu Gram âm tính thì nạp lại chai vào máy và gửi log VIRTUO + Bottle ID lên GCS.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `411660 / 411661` — **BACT/ALERT® VIRTUO® A Unit & B Unit (R3.1)**: Dương tính giả sớm ~1.1h với chai FA PLUS / PF PLUS
  - `6202466` — **KIT VIRTUO RACK MOUNT OSRAM ASSY**: Sàng lọc lô 2024 theo DN25-013A; lô ≥ 2025-Q4 đạt chuẩn
- **Hành động bắt buộc:**
  1. Kiểm tra tồn kho Rack dự phòng (P/N 6202466 - KIT VIRTUO RACK MOUNT OSRAM ASSY) và thực hiện sàng lọc thủ công đèn LED đỏ theo quy trình Design Note DN25-013A (chỉ dùng cho khiếu nại dương tính giả LED đỏ).
  2. LƯU Ý QUAN TRỌNG REV. 1: Tem "tested" chỉ dán cho lô Rack 2024 đã sửa tại nhà máy. Toàn bộ Rack từ kho phân phối sản xuất từ Q4/2025 trở đi dù KHÔNG có tem "tested" đều đã được sàng lọc trước — KHÔNG được tiêu hủy!
- **Tài liệu PDF đính kèm:** CSN 2025-1066-1 - BACTALERT VIRTUO Rack Red LED Manual Screening (DN25-013A).pdf

## [CSN] CSN 2026-1352-0 — BIOFIRE® FILMARRAY® Torch — Phát hành Field Service Manual mới nhất cho Computer Base (069765 R05 A)
- **Thiết bị:** BIOFIRE® FILMARRAY® | **Model:** BIOFIRE® FILMARRAY® Torch
- **Mã tham chiếu phụ:** GCS Portal | 069765 R05 A | FilmArray Torch
- **Ngày ban hành:** 2026-06-18 | **Hạn chót:** Không | **Mức độ:** info | **Trạng thái:** active
- **Các mốc thời gian:** Cập nhật Service Manual chuẩn FSE cho BIOFIRE® FILMARRAY® Torch Base
- **Tóm tắt:** Phát hành phiên bản mới R05 A của tài liệu 069765 (HTFA Computer Base Field Service Manual) cho hệ thống BIOFIRE® FILMARRAY® Torch, bổ sung quy trình tháo lắp, thay thế linh kiện và chẩn đoán lỗi phần cứng Base.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Giúp kỹ sư hiện trường (FSE) tra cứu sơ đồ kết nối, danh mục linh kiện và quy trình bảo trì chuẩn cho Model FILMARRAY® Torch.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `069765 R05 A` — **BIOFIRE® FILMARRAY® Torch**: HTFA Computer Base Field Service Manual
- **Hành động bắt buộc:**
  1. Sử dụng bản 069765 R05 A đính kèm làm tài liệu tham chiếu chính thức khi bảo dưỡng hoặc sửa chữa phần cứng FILMARRAY® Torch Computer Base.
- **Tài liệu PDF đính kèm:** 069765 - HTFA Computer Base Field Service Manual R05 A.pdf ; CSN 2023-238-1 - BIOFIRE & FILMARRAY Instrument Failure Handling.pdf

## [CSN] CSN 2026-1315-0 — VITEK® 2 / COMPACT PRO — Áp dụng thay đổi Breakpoint CLSI M100-Ed36 (2026) & Hướng dẫn cấu hình AES (BMX.2.016821)
- **Thiết bị:** VITEK® 2 / COMPACT PRO | **Model:** VITEK® 2 Compact / VITEK® COMPACT PRO / Dùng chung (Phần mềm & Thẻ ID/AST)
- **Mã tham chiếu phụ:** CRM: FA-052800 | Customer Letter: BMX.2.016821 | SOP 068131 | CLSI M100-Ed36 (2026)
- **Ngày ban hành:** 2026-06-10 | **Hạn chót:** 2026-10-10 | **Mức độ:** warning | **Trạng thái:** tracking
- **Các mốc thời gian:** Xác định KH dùng Global CLSI-Based: 10-08-2026 | Cung cấp BMX.2.016821 (29tr) + Validation Guide + Ack Form & cập nhật CRM "CLSI NYV 2026": 10-10-2026
- **Tóm tắt:** Hướng dẫn triển khai thay đổi điểm gãy CLSI M100-Ed36 (2026) cho các phòng xét nghiệm dùng bộ tham số nguồn Global CLSI-Based trên VITEK® 2, VITEK® 2 COMPACT & VITEK® COMPACT PRO (phần mềm ≥ v8.01, toàn cầu trừ Hoa Kỳ):
• Bảng 2 — Sẵn sàng cấu hình NGAY trong AES (đã được bioMérieux đánh giá theo ISO 20776-2:2021): Acinetobacter với Amikacin (an03n: ≤8 S | 16 I | ≥32 R), Gentamicin (gm02n: ≤2 S | 4 I | ≥8 R), Tobramycin (tm02n: ≤2 S | 4 I | ≥8 R).
• Bảng 1 — Cần TỰ THẨM ĐỊNH TẠI CHỖ (On-site Validation, Att.1 SOP 068131) & ký Phiếu xác nhận (Acknowledgement Form, Att.2 SOP 068131) nếu áp dụng sớm: Trimethoprim/Sulfamethoxazole (sxt01n, thẻ ST) trên Streptococcus nhóm β-tan huyết (Skin, soft tissue): VITEK 2 ≤10 S | 20 I | ≥40 R (CLSI ≤0.5 S | 1 I | ≥2 R). bioMérieux sẽ đánh giá hiệu năng trong năm 2026.
• Bảng 3 — KHÔNG được bioMérieux đánh giá (phiên bản sắp ngừng lưu hành): Amikacin (an01n), Gentamicin (gm01n), Tobramycin (tm01n) trên thẻ GN.
- **Ảnh hưởng lâm sàng / kỹ thuật:** • Áp dụng ngay chuẩn CLSI M100-Ed36 (2026) cho Acinetobacter (an03n/gm02n/tm02n) không cần thẩm định bổ sung; mọi giới hạn hiệu năng hiện tại vẫn giữ nguyên. • Đối với TMP-SMX (sxt01n) trên Streptococcus β-hemolytic group: chỉ áp dụng cho bệnh phẩm Da & mô mềm (Skin, soft tissue) — BẮT BUỘC XÓA breakpoint tại Infection Site "Other" để tránh phiên giải sai vị trí nhiễm trùng; phải ký Acknowledgement Form & thực hiện On-site Validation nếu áp dụng sớm. • Lưu ý khi mở khóa tùy chỉnh AES: hệ thống sẽ tự động đăng xuất toàn bộ remote users và tạm dừng expertization/phiên giải trong suốt thời gian thao tác.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `sxt01n (ST / AST-ST02)` — **Trimethoprim/Sulfamethoxazole — Streptococcus β-hemolytic (Skin, soft tissue)**: Bảng 1 (Cần tự thẩm định): VITEK 2 ≤10 S / 20 I / ≥40 R (CLSI ≤0.5 / 1 / ≥2) + XÓA site Other
  - `an03n (GN)` — **Amikacin — Acinetobacter**: Bảng 2 (Áp dụng ngay — ISO 20776-2:2021): ≤8 S | 16 I | ≥32 R
  - `gm02n (GN)` — **Gentamicin — Acinetobacter**: Bảng 2 (Áp dụng ngay — ISO 20776-2:2021): ≤2 S | 4 I | ≥8 R
  - `tm02n (GN)` — **Tobramycin — Acinetobacter**: Bảng 2 (Áp dụng ngay — ISO 20776-2:2021): ≤2 S | 4 I | ≥8 R
  - `an01n / gm01n / tm01n (GN)` — **Amikacin / Gentamicin / Tobramycin (Phiên bản cũ)**: Bảng 3: Sắp ngừng lưu hành — KHÔNG được bioMérieux đánh giá
  - `413642–424574 / 423465` — **VITEK® 2 Systems PC (≥ v8.01) & VITEK® COMPACT PRO**: 423465, 423465R, 423465U (CRM: CLSI NYV 2026)
- **Hành động bắt buộc:**
  1. Kiểm tra hệ thống VITEK 2 / COMPACT PRO đang chạy phần mềm ≥ v8.01, sử dụng bộ tham số nguồn Global CLSI-Based và đã có Custom Parameter Set trong AES Configuration (Phụ lục 2, tr. 6–14).
  2. Với Bảng 2 (Sẵn sàng áp dụng ngay): chỉnh sửa breakpoint trong AES cho Acinetobacter trên thẻ GN gồm Amikacin (an03n: ≤8 S / 16 I / ≥32 R), Gentamicin (gm02n: ≤2 S / 4 I / ≥8 R) và Tobramycin (tm02n: ≤2 S / 4 I / ≥8 R).
  3. Với Bảng 1 (sxt01n trên thẻ ST — Streptococcus β-hemolytic group): gửi Customer Letter BMX.2.016821, Validation Guide (Att.1 SOP 068131) và thu hồi Acknowledgement Form đã ký (Att.2 SOP 068131) trước khi áp dụng sớm; cập nhật CRM trường "Breakpoints Version" thành "CLSI NYV 2026".
  4. Phụ lục 3 (tr. 29) — Cấu hình bắt buộc cho sxt01n: Thêm breakpoint cho Organism = Streptococcus β-hemolytic group | Antibiotic = Trimethoprim/Sulfamethoxazole | Card Class = Streptococcal Susceptibility | Infection Site = Skin, soft tissue | Version = sxt01n (≤10 S / 20 I / ≥40 R), SAU ĐÓ XÓA (DELETE) dòng breakpoint ở Infection Site = "Other".
  5. Sau khi lưu tùy chỉnh AES, vào biểu tượng Print → xuất và lưu "AES User Changes Report" (Phụ lục 2, tr. 27–28) cho hồ sơ kiểm định.
- **Quy tắc bioART / AES:** • CẤU HÌNH AES (Phụ lục 2 & 3 — Customer Letter BMX.2.016821, 29 trang):   1) Vào VITEK 2 Systems → AES Configuration → mở khóa (biểu tượng ổ khóa) → nếu chưa có Custom Parameter Set thì chọn bộ nguồn (VD: CLSI+Natural Resistance / Global CLSI-Based) → bấm NEW tạo Custom Parameter Set → chọn Breakpoints → bấm NEW tạo Custom MIC Interpretation Guideline.   2) Bảng 2 (Acinetobacter — thẻ GN, áp dụng ngay): sửa an03n (≤8 S / 16 I / ≥32 R), gm02n (≤2 S / 4 I / ≥8 R), tm02n (≤2 S / 4 I / ≥8 R).   3) Bảng 1 & Phụ lục 3 (Streptococcus β-hemolytic group — thẻ ST / AST-ST02, sau thẩm định tại chỗ): thêm dòng Infection Site = "Skin, soft tissue" cho phiên bản sxt01n (≤10 S / 20 I / ≥40 R, Comment: CLSI 2026) → BẮT BUỘC XÓA dòng Infection Site = "Other".   4) Quy tắc chung AES (tr. 24): khi tạo mới breakpoint cho Infection Site riêng (như Meningitis), phải tạo mức "Other" trước rồi mới tạo site cụ thể.   5) In lưu báo cáo "AES User Changes Report" (tr. 27–28).
- **Tài liệu PDF đính kèm:** Customer Letter BMX.2.016821 — CLSI 2026 Breakpoint Changes & AES Guide.pdf ; CSN 2026-1315-0 — Internal GCS Notice.pdf

## [CSN] CSN 2026-1213-1 — VITEK® Systems — Đánh giá theo ISO đối với Oxacillin và Cefoxitin Screen (Rev. 1 — Hủy & thay thế CSN 2026-1213-0)
- **Thiết bị:** VITEK® 2 / COMPACT PRO | **Model:** VITEK® 2 Compact / VITEK® COMPACT PRO / Dùng chung (Phần mềm & Thẻ ID/AST)
- **Mã tham chiếu phụ:** CRM: FA-051121 | Customer Letter: BMX.2.007546 Rev. 2 | Rev. 1
- **Ngày ban hành:** 2026-05-19 | **Hạn chót:** 2026-12-19 | **Mức độ:** warning | **Trạng thái:** tracking
- **Các mốc thời gian:** Rev.1 (19-05-2026) thay thế Rev.0 | Gửi Customer Letter BMX.2.007546 Rev.2: 19-07-2026 | Tùy chỉnh AES: 19-11-2026 | Đóng tổng thể: 19-12-2026
- **Tóm tắt:** Phiên bản Rev.1 (thay thế hoàn toàn 2026-1213-0) cập nhật thư khách hàng BMX.2.007546 Rev.2 do bản Rev.0 trước đó bị thiếu ảnh chọn bộ tham số EUCAST trong quy tắc bioART Oxacillin. Công bố hoàn tất đánh giá Oxacillin & Cefoxitin Screen theo chuẩn ISO trên toàn cầu (ngoài Hoa Kỳ); yêu cầu phần mềm VITEK 2 ≥ v8.01.
- **Ảnh hưởng lâm sàng / kỹ thuật:** • Khách hàng dùng EUCAST từng nhận bản Customer Letter gốc BẮT BUỘC phải nhận lại bản BMX.2.007546 Rev.2 và kiểm tra lại custom bioART rule (Hình 1). • Điểm gãy Oxacillin mới ảnh hưởng bộ tham số AES "Global CLSI-Based" và "VET: CLSI-Based"; đặc tính hiệu năng Cefoxitin Screen cập nhật ảnh hưởng TẤT CẢ phòng xét nghiệm ngoài Hoa Kỳ.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `413642 / 413862 / 418880` — **VITEK 2 HP RP5800 PC (XPE / WES7)**: Bản thường, (R), (U)
  - `420855 / 421648 / 423041` — **VITEK 2 HP RP5810 PC (V7.01–V9.02)**: Yêu cầu nâng cấp ≥ v8.01
  - `423584 / 424574` — **VITEK 2 V9.02 / V9.04 PC XPRO WIN10**: v9.04.4 hỗ trợ import AES/BIOART
  - `423465 / R / U` — **VITEK® COMPACT PRO**: 423465, 423465R, 423465U
- **Hành động bắt buộc:**
  1. Gửi lại Customer Letter BMX.2.007546 REV. 2 tới mọi đơn vị dùng thẻ VITEK 2 AST (đặc biệt các lab EUCAST đã nhận bản cũ — Hạn: 19/07/2026).
  2. Xác minh phiên bản phần mềm VITEK 2 ≥ v8.01 trước khi triển khai điểm gãy (chỉ hệ thống v9.04.4 được phép import trực tiếp file AES & BIOART xuất sẵn).
  3. Kiểm tra custom bioART rule Oxacillin trên lab EUCAST khớp đúng Hình 1 trong thư BMX.2.007546 Rev.2; cập nhật trường "Breakpoints Version" trên CRM (Hạn: 19/11/2026).
- **Quy tắc bioART / AES:** • CẢNH BÁO REV. 1 (EUCAST): Bản Customer Letter gốc trước đây bị thiếu bước chọn bộ tham số EUCAST trong ảnh chụp quy tắc bioART Oxacillin. Phải đối chiếu lại Hình 1 của BMX.2.007546 REV. 2! • IMPORT TỰ ĐỘNG (CHỈ v9.04.4): File import đi kèm tích hợp gộp toàn bộ thay đổi Breakpoint & bioART từ MAR 3917 đến CSN 2026-1211-1, nhưng KHÔNG tự vô hiệu hóa rule 5105.
- **Tài liệu PDF đính kèm:** CSN 2026-1213-1 - VITEK Systems Oxacillin & Cefoxitin Screen ISO Evaluation (Rev 1).pdf

## [CSN] CSN 2026-1272-0 — VITEK® 2 Systems — Triển khai thay đổi điểm gãy EUCAST 2026 chưa qua thẩm định hãng (Not Yet Validated — Tùy chọn)
- **Thiết bị:** VITEK® 2 / COMPACT PRO | **Model:** VITEK® 2 Compact / VITEK® COMPACT PRO / Dùng chung (Phần mềm & Thẻ ID/AST)
- **Mã tham chiếu phụ:** CRM: FA-050035 | Customer Letter: BMX.2.009499 | SOP 068131
- **Ngày ban hành:** 2026-04-17 | **Hạn chót:** 2026-09-17 | **Mức độ:** warning | **Trạng thái:** tracking
- **Các mốc thời gian:** Xác định KH có nhu cầu: 17-06-2026 | Gửi bộ tài liệu (Letter BMX.2.009499 + Validation Guide + Ack Form): 17-08-2026 | Hạn đóng: 17-09-2026
- **Tóm tắt:** Hướng dẫn triển khai tùy chọn (strictly optional) các thay đổi điểm gãy EUCAST 2026 đang chờ bioMérieux thẩm định trên hệ thống VITEK® 2 (bao gồm cả VITEK 2 Compact và VITEK COMPACT PRO). Áp dụng toàn cầu trừ Hoa Kỳ; yêu cầu phần mềm ≥ v8.01.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Cho phép phòng xét nghiệm áp dụng sớm điểm gãy EUCAST 2026 trước khi hãng hoàn tất thẩm định. Phòng xét nghiệm phải tự chịu trách nhiệm pháp lý & ký Phiếu xác nhận (Acknowledgement Form, Phụ lục 2 của SOP 068131).
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `413642–424574` — **VITEK® 2 Systems PC (v8.01 → v9.04)**: Yêu cầu ≥ v8.01
  - `423465 / R / U` — **VITEK® COMPACT PRO**: Tùy chọn triển khai EUCAST NYV 2026
- **Hành động bắt buộc:**
  1. Xác nhận phần mềm VITEK 2 tại phòng xét nghiệm đạt từ v8.01 trở lên.
  2. Cung cấp đủ 3 tài liệu cho KH có nhu cầu: Customer Letter BMX.2.009499, Global Antimicrobial Breakpoint Validation Guide (Att.1 SOP 068131), và Customer Acknowledgement Form (Att.2 SOP 068131).
  3. Lưu hồ sơ Phiếu xác nhận đã ký và cập nhật trường "Breakpoints Version" trên CRM thành "EUCAST NYV 2026".
- **Quy tắc bioART / AES:** Tham khảo hướng dẫn tùy chỉnh AES & bioART chi tiết trong thư BMX.2.009499 đính kèm trang 5 của CSN 2026-1272-0.
- **Tài liệu PDF đính kèm:** CSN 2026-1272-0 - VITEK 2 EUCAST 2026 Breakpoint Changes (NYV).pdf

## [CSN] CSN 2025-1050-1 — BIOFIRE® FILMARRAY® Torch — Hướng dẫn xử lý lỗi đầu đọc mã vạch (Barcode Scanner CR8073 / CR8013) & mã cấu hình mới CC004969_09
- **Thiết bị:** BIOFIRE® FILMARRAY® | **Model:** BIOFIRE® FILMARRAY® Torch
- **Mã tham chiếu phụ:** CRM: FA-049555 | FRU P/N 6209807 | Rev. 1
- **Ngày ban hành:** 2026-04-16 | **Hạn chót:** 2026-07-16 | **Mức độ:** warning | **Trạng thái:** tracking
- **Các mốc thời gian:** Rev.1 (16-04-2026) thay thế 2025-1050-0 | Gửi Customer Letter: 16-06-2026 | Hạn đóng: 16-07-2026
- **Tóm tắt:** Hướng dẫn FSE quy trình 2 bước xử lý dứt điểm lỗi đầu đọc mã vạch trên BIOFIRE® TORCH® Base (phân biệt CR8073 tia laser đỏ luôn sáng vs CR8013 chỉ sáng khi phần mềm gọi): tắt Fast Startup, quét mã cấu hình mới CC004969_09 hoặc thay cụm Faceplate FRU P/N 6209807.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Giúp khách hàng khôi phục nhanh thao tác quét mã vạch túi Pouch (trong lúc xử lý vẫn có thể nhập thông tin túi Pouch thủ công vào phần mềm Torch).
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `HTFA-ASY-0001` — **BIOFIRE® FILMARRAY® TORCH® Base**: Scanner CR8073 (laser luôn sáng) / CR8013
  - `6209807` — **FRU FACEPLATE ASSEMBLY, TIANMA**: Linh kiện thay thế nếu cấu hình lại thất bại
- **Hành động bắt buộc:**
  1. Bước 1 (Cấu hình lại): Tắt Windows Fast Startup theo Mục 4.6.4 của Torch Service Manual (069765) — nếu để Fast Startup, mã cấu hình mới sẽ kém hiệu quả.
  2. Trong phần mềm IVD, quét mã vạch cấu hình mới CC004969_09 (in trong PDF đính kèm — tia laser CR8073 tắt ~1 giây để reboot scanner), sau đó quét thử túi Pouch. Nếu vẫn lỗi, quét tiếp mã FilmArrayCR8000Config.
  3. Bước 2 (Thay linh kiện): Nếu cấu hình lại không hết, thay cụm Faceplate Assembly Tianma (P/N 6209807) theo Service Manual 069765 rồi quét lại mã CC004969_09.
- **Tài liệu PDF đính kèm:** CRM 2025-1050-1 - BIOFIRE TORCH Barcode Scanner Field Error Guidance.pdf

## [FCA] PSS 5928 — BIOFIRE® Joint Infection (JI) Panel (REF RFIT-ASY-0138) — Gia tăng bất thường đường cong nóng chảy (Increased melt) & tỷ lệ dương tính bất thường
- **Thiết bị:** BIOFIRE® FILMARRAY® | **Model:** Dùng chung (Panels IFU / LIS / VILINK)
- **Mã tham chiếu phụ:** RFIT-ASY-0138 | GCS Field Action Tracking
- **Ngày ban hành:** 2026-03-19 | **Hạn chót:** Không | **Mức độ:** warning | **Trạng thái:** active
- **Các mốc thời gian:** PSS 5928 ban hành: 19-03-2026 (Hạn phản hồi: 26-03-2026) — Trạng thái: Distributed trên GCS fa_list
- **Tóm tắt:** Thông báo sàng lọc an toàn sản phẩm (PSS 5928) trên GCS Portal liên quan đến bộ thuốc thử BIOFIRE® Joint Infection (JI) Panel (mã RFIT-ASY-0138) ghi nhận gia tăng tín hiệu nóng chảy (increased melt) và tỷ lệ dương tính bất thường.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Ảnh hưởng đến việc biện luận căn nguyên nhiễm khuẩn khớp (Joint Infection). Cần thận trọng kiểm tra đối chiếu với nhuộm Gram, cấy dịch khớp và lâm sàng khi gặp kết quả dương tính bất thường.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `RFIT-ASY-0138` — **BIOFIRE® Joint Infection (JI) Panel**: Increased melt & unexpected positive rate (PSS 5928)
- **Hành động bắt buộc:**
  1. Ghi nhận số Lot và báo cáo ngay mọi trường hợp BIOFIRE® JI Panel (RFIT-ASY-0138) có đường cong nóng chảy hoặc kết quả dương tính bất thường về hỗ trợ kỹ thuật hãng.
  2. Luôn đối chiếu kết quả phân tử JI Panel với kết quả cấy dịch khớp và biểu hiện lâm sàng bệnh nhân.

## [CSN] CSN 2026-1224-1 — VITEK® MS & VITEK® MS PRIME — Kế hoạch hành động thay thế hệ điều hành Windows 10 LTSB 2016 ngừng hỗ trợ (26/10/2026)
- **Thiết bị:** VITEK® MS | **Model:** VITEK® MS (V3.2 / V3.3) / VITEK® MS PRIME
- **Mã tham chiếu phụ:** Windows 10 LTSB 2016 EOL | Rev. 1
- **Ngày ban hành:** 2026-02-16 | **Hạn chót:** 2026-10-26 | **Mức độ:** warning | **Trạng thái:** tracking
- **Các mốc thời gian:** Microsoft ngừng vá bảo mật Windows 10 LTSB 2016 từ 26-10-2026 | Lộ trình nâng cấp Q1 → Q4/2026 cho RP5800 / RP5810 / FLEXPRO
- **Tóm tắt:** Lộ trình chính thức nâng cấp hệ điều hành (Windows 10 LTSC 2021 / Windows 11) hoặc thay thế máy tính cho cả Prep Station PC, Acquisition Station PC và MS Server trên hệ thống VITEK® MS (V3.3) và VITEK® MS PRIME trước mốc Windows 10 LTSB 2016 hết vòng đời ngày 26/10/2026.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Sau ngày 26/10/2026, máy tính chạy Windows 10 LTSB 2016 sẽ không còn nhận bản vá an ninh mạng từ Microsoft, gây rủi ro bảo mật hệ thống mạng bệnh viện.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `410895 / U / R` — **VITEK® MS (V3.3)**: Prep Station, Acquisition Station & MS Server (RP5800/5810)
  - `423281 / U / R` — **VITEK® MS PRIME**: Chuyển đổi FLEXPRO G1/G2 lên Win 10 LTSC 2021 / Win 11
- **Hành động bắt buộc:**
  1. Rà soát toàn bộ máy tính VITEK® MS (RP5800 / RP5810 / FLEXPRO G1): Lưu ý RP5800 & RP5810 KHÔNG tương thích Windows 11; chỉ nâng cấp lên Windows 10 LTSC 2021 hoặc đổi sang FLEXPRO.
  2. Lưu ý quan trọng cho Acquisition Station PC đang dùng RP5800: KHÔNG chuyển sang FLEXPRO G2 (vì cần cổng serial chuyên dụng chỉ có trên FLEXPRO G1).
  3. Lập kế hoạch dự báo đặt hàng PC hàng quý (12 tháng) cho chuỗi cung ứng và lên lịch nâng cấp phần mềm MS v3.3.1 / PRIME v1.3.
- **Tài liệu PDF đính kèm:** CSN 2026-1224-1 - VITEK MS & PRIME Windows 10 LTSB Obsolescence Plan.pdf

## [CSN] CSN 2026-1219-0 — MYLA® / MAESTRIA™ — Kế hoạch hành động thay thế Windows 10 LTSB 2016 (13/10/2026) & Windows Server 2016 (12/01/2027)
- **Thiết bị:** MAESTRIA™
- **Mã tham chiếu phụ:** CRM: FA-045896 | Win 10 LTSB & Win Server 2016 EOL
- **Ngày ban hành:** 2026-02-11 | **Hạn chót:** 2026-11-13 | **Mức độ:** warning | **Trạng thái:** tracking
- **Các mốc thời gian:** Microsoft ngừng vá Win 10 LTSB 2016: 13-10-2026 | Hoàn tất hành động sản phẩm: 13-10-2026 | Hạn đóng: 13-11-2026 | Win Server 2016 EOL: 12-01-2027
- **Tóm tắt:** Kế hoạch hành động toàn cầu thay thế PC/Server hoặc nâng cấp hệ điều hành cho toàn bộ hệ thống MYLA (< 4.9.4) và MAESTRIA (5.0.x) đang chạy trên HP RP5810, HP ML350, HP DL380 Gen8, HP DL360 Gen9 sử dụng Windows 10 LTSB 2016 hoặc Windows Server 2016.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Sau 13/10/2026 (Win 10 LTSB 2016) và 12/01/2027 (Win Server 2016), máy chủ Middleware sẽ không còn nhận bản vá an ninh mạng từ Microsoft, gây nguy cơ lỗ hổng bảo mật nghiêm trọng.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `422102 / 423445` — **MYLA® V4 CLI RP5810 & PC XPRO**: Windows 10 LTSB 2016 (EOL 13/10/2026)
  - `411402–423226` — **MYLA® Servers (ML350 / DL380 / DL360 Gen9-10 / VM)**: Windows Server 2016 (EOL 12/01/2027)
- **Hành động bắt buộc:**
  1. Rà soát toàn bộ máy chủ MYLA® / MAESTRIA™ đang sử dụng Windows 10 LTSB 2016 hoặc Windows Server 2016 theo bảng mã REF# bị ảnh hưởng.
  2. Lập kế hoạch thay thế phần cứng (PC XPRO Gen2 / Server HP DL360 Gen10 / VM Win Server 2022) hoặc nâng cấp OS theo thứ tự ưu tiên trước hạn 13/10/2026.
- **Tài liệu PDF đính kèm:** CRM 2026-1219-0 - MYLA MAESTRIA Windows 10 LTSB & Server 2016 Obsolescence.pdf

## [CSN] CSN 2025-1110-1 — BACT/ALERT® FA PLUS & BIOFIRE® BCID2 — Nhiễu axit nucleic vi khuẩn không sống (Enterobacterales) trên lô chai Lot 0004103586
- **Thiết bị:** BACT/ALERT® 3D | **Model:** Dùng chung (Chai cấy máu & Mã lỗi)
- **Mã tham chiếu phụ:** CRM: FA-045051 | CI-004240 | Rev. 1
- **Ngày ban hành:** 2026-01-29 | **Hạn chót:** 2026-04-29 | **Mức độ:** critical | **Trạng thái:** tracking
- **Các mốc thời gian:** Rev.1 (29-01-2026) thay thế Rev.0 | Gửi Customer Letter: 29-03-2026 | Đóng: 29-04-2026 | Khu vực: Philippines, Úc, Đài Loan, Thái Lan, Hàn Quốc
- **Tóm tắt:** Điều tra CI-004240 phát hiện gia tăng nguy cơ nhiễu axit nucleic không sống (non-viable nucleic acid interference) đối với nhóm Enterobacterales khi chạy xét nghiệm BIOFIRE® BCID2 Panel từ chai cấy máu BACT/ALERT® FA PLUS (P/N 410851) lô Lot 0004103586 (HSD: 18/07/2026).
- **Ảnh hưởng lâm sàng / kỹ thuật:** Chai FA PLUS vẫn phát hiện và nuôi cấy vi sinh vật bình thường, nhưng tồn dư DNA vi khuẩn chết trong môi trường nuôi cấy có thể gây kết quả DƯƠNG TÍNH GIẢ Enterobacterales trên BIOFIRE® BCID2 Panel nếu không đối chiếu nhuộm Gram và cấy chuyển.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `410851` — **BACT/ALERT® FA PLUS Culture Bottle**: Lot 0004103586 (HSD 18JUL2026)
  - `RFIT-ASY-0147 / 0148` — **BIOFIRE® BCID2 Panel (30 tests / 6 tests)**: Nguy cơ dương tính giả Enterobacterales khi dùng chung lô chai trên
- **Hành động bắt buộc:**
  1. Rà soát khách hàng nhận chai BACT/ALERT® FA PLUS P/N 410851 Lot 0004103586 VÀ có mua BIOFIRE® BCID2 Panel (RFIT-ASY-0147 / 0148) trong 12 tháng qua để gửi Customer Letter.
  2. Nhắc phòng xét nghiệm luôn phiên giải kết quả BIOFIRE® BCID2 kết hợp với nhuộm Gram (Gram stain) và cấy chuyển định danh chuẩn; lưu ý giới hạn phát hiện DNA không sống trong IFU BCID2.
- **Tài liệu PDF đính kèm:** CRM 2025-1110-1 - Non-Viable Nucleic Acid Interference BCID2 & BACTALERT FA PLUS.pdf

## [CSN] CSN 2025-1150-0 — VITEK® MS PRIME — Bản vá mở rộng dải nhận diện điểm chuẩn Fiducial khắc phục lỗi Error 86 khi khởi tạo / nạp đĩa
- **Thiết bị:** VITEK® MS | **Model:** VITEK® MS PRIME
- **Mã tham chiếu phụ:** VITEK MS PRIME | Error 86 | VILINK Patch
- **Ngày ban hành:** 2026-01-27 | **Hạn chót:** Không | **Mức độ:** warning | **Trạng thái:** active
- **Các mốc thời gian:** Áp dụng cho VITEK® MS PRIME phiên bản 1.0.6 / 1.1.1 / 1.1.2 / 1.2.0 gặp Error 86 thường xuyên | Gói VILINK V5 sẵn có
- **Tóm tắt:** Phát hành bản vá phần mềm qua VILINK (VITEK_MS_PRIME_Fiducial_Center_Detection_Tolerance_PATCH) mở rộng dung sai nhận diện tâm điểm chuẩn Fiducial từ 5 đến 20 pixel nhằm khắc phục triệt để các cảnh báo Error 86 phát sinh lúc khởi động hoặc sau khi nạp target slide (không ảnh hưởng tiêu chuẩn IVD).
- **Ảnh hưởng lâm sàng / kỹ thuật:** Giảm gián đoạn vận hành phải khởi động lại hệ thống khi máy VITEK® MS PRIME báo Error 86 lặp lại.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `423281 / U / R` — **VITEK® MS PRIME – CD5**: SW 1.0.6 / 1.1.1 / 1.1.2 / 1.2.0 gặp Error 86
- **Hành động bắt buộc:**
  1. Lọc tệp PROD logs của VITEK® MS PRIME theo từ khóa "| ERROR" để tìm chữ ký: "com.biomerieux.instrument.process.operations.autoalign.AutoAlignFiducial | checkAlignment".
  2. Nếu xuất hiện đúng chữ ký lỗi trên, thực hiện kiểm tra điều kiện sơ bộ (Preliminary system checks) trước khi cài đặt.
  3. Cài đặt gói vá trên VILINK V5: "VITEK_MS_PRIME_Fiducial_Center_Detection_Tolerance_PATCH" (tương thích v1.0.6, 1.1.1, 1.1.2, 1.2.0).
- **Tài liệu PDF đính kèm:** CSN 2025-1150-0 - VITEK MS PRIME Fiducial Detection Range Extension.pdf

## [FSCA] FA-TWD-000064 — Kết quả kháng giả (cza02n, ipm05n, ipr01n, mev01n, pb02n) trên thẻ AST GN VITEK® 2 với Enterobacterales và/hoặc Pseudomonas aeruginosa
- **Thiết bị:** VITEK® 2 / COMPACT PRO | **Model:** Dùng chung (Phần mềm & Thẻ ID/AST)
- **Mã tham chiếu phụ:** CRM: FA-043535 | INV-24494 / INV-30089 | Rev. 1
- **Ngày ban hành:** 2026-01-05 | **Hạn chót:** 2027-01-05 | **Mức độ:** critical | **Trạng thái:** tracking
- **Các mốc thời gian:** Hạn gửi thư khách hàng & báo cáo CQYT: 05-02-2026 | Delta Management (6 tháng): 05-07-2026 | Đóng FSCA: 05-01-2027
- **Tóm tắt:** Gia tăng khiếu nại liên quan đến kết quả QC vượt cao ngoài dải cho phép (Out-Of-Range High - OORH) và/hoặc kết quả kháng giả (MIC cao hơn thực tế) trên thẻ VITEK® 2 AST GN đối với Ceftazidime/Avibactam (cza02n), Imipenem (ipm05n), Imipenem/Relebactam (ipr01n), Meropenem/Vaborbactam (mev01n) và Polymyxin B (pb02n) khi thử nghiệm Enterobacterales và P. aeruginosa.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Hai nguy cơ chính: (1) QC không đạt (P. aeruginosa ATCC 27853 với ipm05n/pb02n; K. pneumoniae ATCC 700603 với cza02n); (2) Kết quả kháng giả trên chủng bệnh nhân dẫn đến đổi sang phác đồ kháng sinh kém hiệu quả hoặc độc tính cao hơn. Đánh giá rủi ro tổng thể: Minor (Mức hại bệnh nhân MDR-GNB: Serious/Critical).
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `423934` — **VITEK® 2 AST-N415**: ipm05n
  - `424320` — **VITEK® 2 AST-N428**: ipm05n
  - `424501` — **VITEK® 2 AST-N439**: cza02n / ipr01n / mev01n
  - `424541` — **VITEK® 2 AST-N443**: cza02n / ipm05n / ipr01n
- **Hành động bắt buộc:**
  1. Xác nhận lại bằng phương pháp thay thế khi chủng Enterobacterales hoặc P. aeruginosa có ý nghĩa lâm sàng cho kết quả Kháng (R) với cza02n, ipm05n, ipr01n, mev01n hoặc pb02n (Áp dụng khu vực EMEA, CANADA và ASPAC: YES).
  2. Cài đặt quy tắc bioART tùy chỉnh trên phần mềm VITEK 2 để tự động dừng đánh giá và tạo ghi chú trên Lab Report.
  3. Xem xét thực hiện rà soát hồi cứu các kết quả kháng có ý nghĩa lâm sàng trước đó theo quy định phòng xét nghiệm.
  4. Thu hồi Phiếu xác nhận (Phụ lục A - Mẫu xác nhận) bắt buộc từ khách hàng và gửi về CSKH Vietmedical (vy.trannguyenbao@vietmedical.com.vn).
- **Quy tắc bioART / AES:** • Nếu (If): Vi sinh vật là "Enterobacterales/Enterobacteriaceae" hoặc "P. aeruginosa" VÀ Kháng sinh là [DRUG VERSION] (cza02n, ipm05n, ipr01n, mev01n, pb02n), phiên giải: R (Kháng). • Thì (Then): Dừng để đánh giá + Tạo ghi chú trên Lab Report: "Theo FA-TWD-000064 FSCA, cần xác nhận kết quả kháng đối với [TÊN KHÁNG SINH] ([PHIÊN BẢN]) bằng phương pháp thay thế trước khi báo cáo; chỉ thực hiện khi có ý nghĩa lâm sàng." • Lưu ý phiên bản phần mềm VITEK 2: Phần mềm <= 9.03 dùng thuật ngữ "Enterobacteriaceae"; phần mềm >= 9.04 dùng thuật ngữ "Enterobacterales".
- **Tài liệu PDF đính kèm:** Customer Letter FA-TWD-000064 VN (Reviewed).pdf ; Field Action Notification FA-TWD-000064 EN.pdf

## [FSCA] FA-TWD-000045-1 / CSN 2025-1149-0 — VITEK® 2 — Theo dõi tiếp theo FA-TWD-000045-1: Kết luận điều tra kết quả Kháng giả Colistin (cs02n) trên 23 mã thẻ AST GN
- **Thiết bị:** VITEK® 2 / COMPACT PRO | **Model:** Dùng chung (Phần mềm & Thẻ ID/AST)
- **Mã tham chiếu phụ:** CRM: FA-043097 | Colistin (cs02n)
- **Ngày ban hành:** 2025-12-12 | **Hạn chót:** 2026-03-12 | **Mức độ:** critical | **Trạng thái:** tracking
- **Các mốc thời gian:** Gửi Customer Letter: 12-02-2026 | Hạn hoàn tất: 12-03-2026 | Hỗ trợ cài đặt bioART rule tùy chọn (~30 phút)
- **Tóm tắt:** Thông báo kết luận điều tra nguyên nhân và hướng dẫn tiếp theo của FSCA FA-TWD-000045-1 liên quan đến hiện tượng kết quả Kháng giả (False Resistant) đối với Colistin phiên bản cs02n trên 23 dòng thẻ kháng sinh đồ VITEK® 2 AST GN (bao gồm AST-N438, N439, N443, N444, N462, N475...).
- **Ảnh hưởng lâm sàng / kỹ thuật:** Nguy cơ báo cáo nhầm chủng nhạy cảm thành Kháng Colistin (cs02n) — kháng sinh dự trữ cuối cùng điều trị vi khuẩn Gram âm đa kháng (MDR-GNB). Cần thông báo ngay khách hàng và hỗ trợ tạo quy tắc bioART cảnh báo nếu khách hàng yêu cầu.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `424499 / 424501 / 424541` — **AST-N438 / AST-N439 / AST-N443**: Chứa Colistin cs02n
  - `423936 / 424196 / 424502` — **AST-N412 / AST-N427 / AST-N440**: Chứa Colistin cs02n
  - `424587 / 424620 / 424633` — **AST-N444 / AST-N447 / AST-N448**: Chứa Colistin cs02n
  - `424839–425019` — **AST-N462/463/465/475/476/477 & XN21/22/24/25/28/29/35/37**: Tổng cộng 23 mã thẻ bị ảnh hưởng
- **Hành động bắt buộc:**
  1. Gửi Customer Letter (đính kèm trong CSN 2025-1149-0) tới toàn bộ khách hàng đang sử dụng 1 trong 23 mã thẻ AST GN có chứa Colistin cs02n.
  2. Nếu khách hàng yêu cầu, FAS hỗ trợ tạo quy tắc bioART tùy chọn (~30 phút) để dừng đánh giá và xác nhận lại kết quả Kháng Colistin bằng phương pháp tham chiếu (broth microdilution).
- **Quy tắc bioART / AES:** Hỗ trợ thiết lập quy tắc bioART tùy chọn cảnh báo xác nhận lại kết quả Colistin (cs02n) = R trước khi trả kết quả lâm sàng (xem chi tiết Customer Letter trong PDF đính kèm).
- **Tài liệu PDF đính kèm:** FA-043097 / CSN 2025-1149-0 - VITEK 2 False Resistant Colistin (cs02n).pdf

## [CSN] CSN 2025-1123-0 — VIDAS® KUBE™ (REF 423905) — Hướng dẫn bổ sung xử lý lỗi phát hiện áp suất (Pressure Detection Errors C010-520 & C009-522)
- **Thiết bị:** VIDAS® | **Model:** VIDAS® KUBE™
- **Mã tham chiếu phụ:** CRM: FA-042122 | VIDAS KUBE C010-520 / C009-522
- **Ngày ban hành:** 2025-11-14 | **Hạn chót:** 2025-12-19 | **Mức độ:** warning | **Trạng thái:** active
- **Các mốc thời gian:** Gửi Customer Letter 2025-1123-0: 19-12-2025 | Bổ sung hướng dẫn còn thiếu trong User Manual
- **Tóm tắt:** Cung cấp hướng dẫn bổ sung (còn thiếu trong User Manual hiện hành) về cách nhận diện và xử lý các lỗi phát hiện áp suất C010-520 và C009-522 trên hệ thống VIDAS® KUBE™ (REF 423905), đặc biệt cách quản lý kết quả dương tính khi phát sinh lỗi áp suất.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Nếu không nắm rõ hướng dẫn bổ sung này, người vận hành có thể gặp khó khăn khi phiên giải mã lỗi C010-520 / C009-522 và cách xử lý kết quả dương tính trên VIDAS® KUBE™.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `423905` — **VIDAS® KUBE™**: Mã lỗi C010-520 & C009-522 (Pressure Detection)
- **Hành động bắt buộc:**
  1. Gửi Customer Letter đính kèm trong CSN 2025-1123-0 cho khách hàng đang sử dụng VIDAS® KUBE™ (REF 423905).
  2. Tham chiếu chi tiết cách xử lý mã lỗi C010-520 và C009-522 trong thư khách hàng đính kèm khi hỗ trợ giải đáp.
- **Tài liệu PDF đính kèm:** CSN 2025-1123-0 - VIDAS KUBE Pressure Detection Errors (C010-520, C009-522).pdf

## [FSCA] FA-TWD-000041 / CSN 2025-1055-0 — VIDAS® KUBE™ — Theo dõi FA-TWD-000041: Phát hành PTC mới (HIV-1.9-bmxpackage) khắc phục lỗi hỏng MLE trên VIDAS® HIV DUO AG/AB (REF 424480)
- **Thiết bị:** VIDAS® | **Model:** VIDAS® KUBE™
- **Mã tham chiếu phụ:** CRM: FA-039394 | PTC: HIV-1.9-bmxpackage
- **Ngày ban hành:** 2025-08-26 | **Hạn chót:** 2025-12-26 | **Mức độ:** critical | **Trạng thái:** tracking
- **Các mốc thời gian:** Gửi Customer Letter: 26-10-2025 | Cài đặt PTC mới (~10 phút): 26-11-2025 | Hạn đóng: 26-12-2025
- **Tóm tắt:** Tiếp nối FSCA FA-TWD-000041, bioMérieux phát hành gói giao thức xét nghiệm mới (PTC: HIV-1.9-bmxpackage) trên Resource Center dành riêng cho người dùng VIDAS® KUBE™ chạy VIDAS® HIV DUO AG/AB (REF 424480) để sửa triệt để lỗi hỏng MLE ngăn không cho chạy song song xét nghiệm HIV và HIV5.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Khắc phục hoàn toàn lỗi hỏng dữ liệu Master Lot Entry (MLE) gây gián đoạn chạy song song HIV & HIV5 trên VIDAS® KUBE™. Lưu ý: bản sửa chỉ có hiệu lực cho các lô thuốc thử được quét MLE SAU KHI đã nạp PTC mới!
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `424480` — **VIDAS® HIV DUO AG/AB**: Cài đặt PTC HIV-1.9-bmxpackage trên VIDAS® KUBE™
- **Hành động bắt buộc:**
  1. Tải gói PTC mới nhất "HIV-1.9-bmxpackage" cho VIDAS® HIV DUO AG/AB REF 424480 từ bioMérieux Resource Center.
  2. Nạp (upload) gói PTC mới lên hệ thống VIDAS® KUBE™ (~10 phút, FSE/FAS hoặc khách hàng tự thực hiện được).
  3. Quét lại MLE cho các lô thuốc thử mới sau khi nâng cấp PTC và thu hồi Phiếu xác nhận (Acknowledgement Form).
- **Tài liệu PDF đính kèm:** CSN 2025-1055-0 - Follow Up FA-TWD-000041 VIDAS KUBE HIV DUO Corrupted MLE.pdf

## [CSN] CSN 4777-1 — BACT/ALERT® VIRTUO® — Hướng dẫn xử lý trùng mã vạch chai (Handling Duplicate Bottle IDs)
- **Thiết bị:** BACT/ALERT® VIRTUO®
- **Mã tham chiếu phụ:** BACT/ALERT VIRTUO
- **Ngày ban hành:** 2023-06-01 | **Hạn chót:** Không | **Mức độ:** warning | **Trạng thái:** active
- **Các mốc thời gian:** Tài liệu kỹ thuật tham chiếu xử lý sự cố trùng Bottle ID trên VIRTUO
- **Tóm tắt:** Thông báo hỗ trợ khách hàng (CSN) hướng dẫn quy trình nhận diện và xử lý tình huống trùng mã vạch chai (Duplicate Bottle ID) trên hệ thống cấy máu BACT/ALERT® VIRTUO®.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Giúp tránh nhầm lẫn mẫu cấy máu hoặc từ chối nạp chai khi phát sinh trùng Bottle ID.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `VIRTUO` — **BACT/ALERT® VIRTUO®**: Duplicate Bottle IDs
- **Hành động bắt buộc:**
  1. Mở tài liệu PDF đính kèm (có nút Dịch VI song ngữ) để tra cứu các bước xử lý chi tiết trên VIRTUO.
- **Tài liệu PDF đính kèm:** CSN 4777-1 - VIRTUO Handling Duplicate Bottle IDs.pdf

## [CSN] CSN 2023-244-0 — BACT/ALERT® — Biểu mẫu thu thập thông tin Troubleshooting (Troubleshooting Forms)
- **Thiết bị:** BACT/ALERT® VIRTUO®
- **Mã tham chiếu phụ:** BACT/ALERT 3D & VIRTUO
- **Ngày ban hành:** 2023-05-01 | **Hạn chót:** Không | **Mức độ:** info | **Trạng thái:** active
- **Các mốc thời gian:** Biểu mẫu chuẩn thu thập thông tin điều tra sự cố BACT/ALERT
- **Tóm tắt:** Bộ biểu mẫu chuẩn của bioMérieux dùng để thu thập thông tin sự cố cấy máu (âm tính giả, dương tính giả, lỗi sensor chai) trước khi gửi điều tra kỹ thuật.
- **Ảnh hưởng lâm sàng / kỹ thuật:** Đảm bảo thu thập đủ dữ liệu cần thiết (số Lot chai, thời gian ủ, biểu đồ phát triển) khi hỗ trợ khách hàng.
- **Sản phẩm / Mã thẻ REF# bị ảnh hưởng:**
  - `BTA / VIRTUO` — **Hệ thống BACT/ALERT 3D & VIRTUO**: Troubleshooting Forms
- **Hành động bắt buộc:**
  1. Sử dụng biểu mẫu đính kèm trong file PDF khi ghi nhận khiếu nại kỹ thuật hệ thống BACT/ALERT.
- **Tài liệu PDF đính kèm:** CSN 2023-244-0 - BACTALERT Troubleshooting Forms.pdf


---

# Bảng Điểm gãy Kháng sinh đồ CLSI M100 Ed36 & EUCAST v16.1 (2026) + Đề kháng Tự nhiên
> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: 2026-12-18 (730 ngưỡng điểm gãy, 16 quy tắc đề kháng nội tại)

## PHẦN 1: QUY TẮC ĐỀ KHÁNG TỰ NHIÊN (INTRINSIC RESISTANCE) & LƯU Ý VITEK 2 AES

### Klebsiella pneumoniae / K. variicola
- **Kháng tự nhiên (Intrinsic Agents):** Ampicillin, Amoxicillin, Ticarcillin
- **Cơ chế:** Beta-lactamase SHV-1 mã hóa trên nhiễm sắc thể
- **Lưu ý VITEK 2 AES:** VITEK 2 AES tự động chuyển Ampicillin sang R ngay cả khi MIC đo được thấp.

### Klebsiella aerogenes (trước đây Enterobacter aerogenes), Enterobacter cloacae complex, Citrobacter freundii
- **Kháng tự nhiên (Intrinsic Agents):** Ampicillin, Amoxicillin-clavulanate, Ampicillin-sulbactam, Cefazolin, Cefoxitin (Cephalosporin 1st/2nd)
- **Cơ chế:** AmpC Beta-lactamase cảm ứng trên nhiễm sắc thể (nhóm SPACE / HECCK)
- **Lưu ý VITEK 2 AES:** AES cảnh báo nguy cơ đột biến tăng biểu hiện AmpC (derepressed AmpC) nếu điều trị bằng Ceftriaxone / Cefotaxime / Ceftazidime.

### Serratia marcescens
- **Kháng tự nhiên (Intrinsic Agents):** Ampicillin, Amoxicillin-clavulanate, Cefazolin, Cefuroxime, Colistin (Polymyxin B), Nitrofurantoin, Tetracycline
- **Cơ chế:** AmpC cảm ứng + biến đổi LPS màng ngoài (kháng tự nhiên Colistin)
- **Lưu ý VITEK 2 AES:** Nếu thẻ AST trả Colistin S cho S. marcescens => kiểm tra lại định danh ID ngay lập tức!

### Proteus mirabilis
- **Kháng tự nhiên (Intrinsic Agents):** Colistin (Polymyxin B), Nitrofurantoin, Tetracycline, Tigecycline
- **Cơ chế:** Biến đổi cấu trúc LPS (arnBCADTEF) kháng hoàn toàn Polymyxin; bơm đẩy ngược AcrAB
- **Lưu ý VITEK 2 AES:** AES tự động áp R cho Colistin, Nitrofurantoin và Tigecycline. Lưu ý MIC Imipenem của Proteus thường cao tự nhiên (1-4 mg/L) không do Carbapenemase.

### Proteus vulgaris / Proteus penneri / Morganella morganii / Providencia spp.
- **Kháng tự nhiên (Intrinsic Agents):** Ampicillin, Cefazolin, Colistin (Polymyxin B), Nitrofurantoin, Tetracycline, Tigecycline (+ Amox-Clav ở Morganella/P. rettgeri; Gentamicin/Tobramycin ở P. stuartii)
- **Cơ chế:** Beta-lactamase nhiễm sắc thể (AmpC/Cefuroximase) + biến đổi LPS + AAC(2)-Ia ở P. stuartii
- **Lưu ý VITEK 2 AES:** CLSI loại trừ họ Morganellaceae khỏi ngưỡng Imipenem-relebactam. Kiểm tra kỹ khi thấy kết quả nhạy bất thường.

### Pseudomonas aeruginosa
- **Kháng tự nhiên (Intrinsic Agents):** Ampicillin, Amoxicillin-clavulanate, Cefotaxime, Ceftriaxone, Ertapenem, Trimethoprim-sulfamethoxazole, Tetracycline, Tigecycline, Chloramphenicol
- **Cơ chế:** Tính thấm màng ngoài thấp (OprD), bơm đẩy ngược MexAB-OprM và AmpC nhiễm sắc thể
- **Lưu ý VITEK 2 AES:** Không báo cáo Ertapenem/Ceftriaxone cho P. aeruginosa. Theo EUCAST v16.1, đa số chủng hoang dại được báo cáo là I (nhạy liều cao) cho Ceftazidime, Cefepime, Pip-Tazo, Ciprofloxacin, Imipenem.

### Acinetobacter baumannii complex
- **Kháng tự nhiên (Intrinsic Agents):** Ampicillin, Amoxicillin, Amoxicillin-clavulanate, Cefazolin, Cefotaxime, Ceftriaxone (tự nhiên yếu), Ertapenem, Aztreonam, Fosfomycin, Nitrofurantoin
- **Cơ chế:** OXA-51-like và ADC (AmpC) nội tại trên nhiễm sắc thể, giảm tính thấm màng ngoài
- **Lưu ý VITEK 2 AES:** Không dùng Ertapenem và Aztreonam cho A. baumannii. Kiểm tra Ampicillin-sulbactam (hoạt tính từ Sulbactam).

### Stenotrophomonas maltophilia
- **Kháng tự nhiên (Intrinsic Agents):** Carbapenems (Imipenem, Meropenem, Ertapenem), Aminoglycosides (Gentamicin, Amikacin, Tobramycin), đa số Beta-lactam, Aztreonam, Fosfomycin
- **Cơ chế:** Metallo-beta-lactamase L1 và Serine-beta-lactamase L2 cảm ứng nội tại + bơm đẩy ngược
- **Lưu ý VITEK 2 AES:** AES tự động khóa/chuyển R các Carbapenem. Thuốc đầu tay: TMP-SMX, Levofloxacin, Minocycline, Cefiderocol.

### Burkholderia cepacia complex
- **Kháng tự nhiên (Intrinsic Agents):** Ampicillin, Amoxicillin-clavulanate, Cefazolin, Ertapenem, Imipenem, Aminoglycosides (Gentamicin, Amikacin, Tobramycin), Colistin (Polymyxin B), Fosfomycin
- **Cơ chế:** Màng ngoài giàu lipid biến đổi LPS kháng hoàn toàn Polymyxin + beta-lactamase PenA
- **Lưu ý VITEK 2 AES:** Lưu ý: CLSI và EUCAST đã rút bỏ nhiều ngưỡng thương mại cho B. cepacia do độ lặp lại kém; tham khảo tài liệu hướng dẫn riêng.

### Staphylococcus saprophyticus
- **Kháng tự nhiên (Intrinsic Agents):** Novobiocin, Fosfomycin, Fusidic acid (thường)
- **Cơ chế:** Đề kháng tự nhiên Novobiocin (đặc điểm định danh sinh hóa)
- **Lưu ý VITEK 2 AES:** Cầu khuẩn Gram dương gây nhiễm khuẩn tiết niệu cộng đồng, đề kháng tự nhiên Novobiocin.

### Staphylococcus aureus / CoNS (MRSA / MR-CoNS — Cefoxitin Screen Positive)
- **Kháng tự nhiên (Intrinsic Agents):** Tất cả Beta-lactam (Penicillins, Beta-lactam/BLI, Cephalosporins trừ Ceftaroline/Ceftobiprole, Carbapenems)
- **Cơ chế:** Gen mecA / mecC mã hóa PBP2a không gắn được với đa số kháng sinh Beta-lactam
- **Lưu ý VITEK 2 AES:** Khi giếng Cefoxitin Screen (OXSF) dương tính trên thẻ VITEK 2 AST-GP67/P628 => AES tự động suy luận R cho Oxacillin và toàn bộ Beta-lactam liên quan.

### Staphylococcus spp. / Streptococcus spp. (ICR Positive / D-test dương)
- **Kháng tự nhiên (Intrinsic Agents):** Clindamycin (Đề kháng cảm ứng MLSBi)
- **Cơ chế:** Gen erm methyl hóa 23S rRNA cảm ứng bởi Erythromycin
- **Lưu ý VITEK 2 AES:** Giếng Inducible Clindamycin Resistance (ICR) dương tính trên VITEK 2 => AES sửa Clindamycin từ S sang R kèm cảnh báo nguy cơ thất bại điều trị.

### Enterococcus faecalis
- **Kháng tự nhiên (Intrinsic Agents):** Cephalosporins (tất cả), Clindamycin, Aminoglycosides (đơn trị liều thường), Trimethoprim-sulfamethoxazole (in vivo), Quinupristin-dalfopristin, Fusidic acid
- **Cơ chế:** PBP có ái lực rất thấp với Cephalosporin; hấp thu folate ngoại sinh vô hiệu hóa TMP-SMX; gen lsa(A) kháng Quinupristin-dalfopristin
- **Lưu ý VITEK 2 AES:** Trên thẻ VITEK 2 AST-GP: Kiểm tra riêng giếng High-Level Gentamicin/Streptomycin (HLAR) để đánh giá hiệp đồng điều trị viêm nội tâm mạc.

### Enterococcus faecium
- **Kháng tự nhiên (Intrinsic Agents):** Cephalosporins (tất cả), Clindamycin, Aminoglycosides (đơn trị liều thường), Trimethoprim-sulfamethoxazole (in vivo), Carbapenems (đa số)
- **Cơ chế:** Đột biến/tăng biểu hiện PBP5 làm phần lớn E. faecium bệnh viện kháng Ampicillin và Beta-lactam
- **Lưu ý VITEK 2 AES:** Kiểm tra chặt Vancomycin (VRE) và Linezolid/Daptomycin (SDD <= 4 theo CLSI).

### Enterococcus gallinarum / Enterococcus casseliflavus
- **Kháng tự nhiên (Intrinsic Agents):** Vancomycin (đề kháng tự nhiên mức thấp, MIC 2-32 mg/L), Cephalosporins, Clindamycin, TMP-SMX
- **Cơ chế:** Gen vanC mã hóa trên nhiễm sắc thể thay đổi đích D-Ala-D-Ser
- **Lưu ý VITEK 2 AES:** AES tự động báo cáo R với Vancomycin ngay cả khi MIC = 4 mg/L để tránh thất bại điều trị. Khác với VRE mang gen vanA/vanB ở chỗ thường nhạy Teicoplanin.

### Candida krusei (Pichia kudriavzevii)
- **Kháng tự nhiên (Intrinsic Agents):** Fluconazole
- **Cơ chế:** Giảm ái lực bẩm sinh của enzyme 14-alpha-demethylase (ERG11) với Fluconazole
- **Lưu ý VITEK 2 AES:** Trên thẻ kháng nấm đồ VITEK 2 AST-YS08: AES tự động báo cáo R cho Fluconazole bất kể MIC đo được.

## PHẦN 2: BẢNG ĐIỂM GÃY MIC & DISK (CLSI & EUCAST 2026)

### CLSI M100 Ed36 (2026) — Enterobacterales (30 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Ampicillin | Penicillins | <= 8 | 16 | >= 32 | >= 17 | 14-16 | <= 13 | Đĩa 10 µg. Loại trừ các loài đề kháng tự nhiên (Klebsiella, Enterobacter, Citrobacter freundii...). |
| Amoxicillin-clavulanate | Beta-lactam/BLI | <= 8/4 | 16/8 | >= 32/16 | >= 18 | 14-17 | <= 13 | Đĩa 20/10 µg. |
| Ampicillin-sulbactam | Beta-lactam/BLI | <= 8/4 | 16/8 | >= 32/16 | >= 15 | 12-14 | <= 11 | Đĩa 10/10 µg. |
| Piperacillin-tazobactam | Beta-lactam/BLI | <= 8/4 | 16/4 (SDD) | >= 32/4 | >= 25 | 21-24 (SDD) | <= 20 | Đĩa 100/10 µg. CLSI áp dụng SDD (16/4 µg/mL, 21-24 mm) dựa trên truyền kéo dài 4.5g q6h/q8h. |
| Cefazolin (Systemic) | Cephalosporins 1st | <= 2 | 4 | >= 8 | >= 23 | 20-22 | <= 19 | Đĩa 30 µg. Với nhiễm khuẩn tiết niệu không biến chứng (E. coli, K. pneumoniae, P. mirabilis): S <= 16 (Disk >= 15 mm). |
| Cefuroxime (parenteral) | Cephalosporins 2nd | <= 8 | 16 | >= 32 | >= 18 | 15-17 | <= 14 | Đĩa 30 µg. |
| Cefoxitin | Cephamycins | <= 8 | 16 | >= 32 | >= 18 | 15-17 | <= 14 | Đĩa 30 µg. Kháng Cefoxitin gợi ý AmpC hoặc mất porin. |
| Cefotaxime | Cephalosporins 3rd | <= 1 | 2 | >= 4 | >= 26 | 23-25 | <= 22 | Đĩa 30 µg. Không cần sửa kết quả ESBL sang R nếu áp dụng ngưỡng CLSI hiện hành. |
| Ceftriaxone | Cephalosporins 3rd | <= 1 | 2 | >= 4 | >= 23 | 20-22 | <= 19 | Đĩa 30 µg. |
| Ceftazidime | Cephalosporins 3rd | <= 4 | 8 | >= 16 | >= 21 | 18-20 | <= 17 | Đĩa 30 µg. |
| Cefepime | Cephalosporins 4th | <= 2 | 4-8 (SDD) | >= 16 | >= 25 | 19-24 (SDD) | <= 18 | Đĩa 30 µg. Mức SDD (4-8 µg/mL) yêu cầu phác đồ liều tối ưu (1g q8h hoặc 2g q8-12h). |
| Aztreonam | Monobactams | <= 4 | 8 | >= 16 | >= 21 | 18-20 | <= 17 | Đĩa 30 µg. |
| Aztreonam-avibactam | Monobactam/BLI (Mới Ed36) | <= 4/4 | 8/4 | >= 16/4 | >= 25 | 22-24 | <= 21 | MỚI TRONG CLSI M100 Ed36 (2026)! Đĩa 30/20 µg. Khuyến cáo xác nhận lại bằng MIC nếu đĩa giấy 22-24 mm. Dùng cho CRE sinh MBL (NDM/VIM/IMP). |
| Ceftazidime-avibactam | Cephalosporin/BLI | <= 8/4 | - | >= 16/4 | >= 21 | - | <= 20 | Đĩa 30/20 µg. Xác nhận lại bằng MIC nếu đường kính 20-22 mm. Không hoạt tính trên MBL (NDM/VIM/IMP). |
| Ceftolozane-tazobactam | Cephalosporin/BLI | <= 2/4 | 4/4 | >= 8/4 | >= 22 | 19-21 | <= 18 | Đĩa 30/10 µg. |
| Cefiderocol | Siderophore Cephalosporin | <= 4 | 8 | >= 16 | >= 16 | 9-15 | <= 8 | Đĩa 30 µg. Không báo cáo R chỉ từ đĩa giấy <= 14 mm mà chưa xác nhận bằng MIC chuẩn thiếu sắt (ID-CAMHB). |
| Ertapenem | Carbapenems | <= 0.5 | 1 | >= 2 | >= 22 | 19-21 | <= 18 | Đĩa 10 µg. Nhạy nhất để sàng lọc sinh Carbapenemase (mCIM / Carba NP). |
| Imipenem | Carbapenems | <= 1 | 2 | >= 4 | >= 23 | 20-22 | <= 19 | Đĩa 10 µg. Lưu ý Morganella, Proteus, Providencia có xu hướng MIC Imipenem cao tự nhiên không do Carbapenemase. |
| Meropenem | Carbapenems | <= 1 | 2 | >= 4 | >= 23 | 20-22 | <= 19 | Đĩa 10 µg. Kiểm tra Carbapenemase (mCIM/eCIM hoặc PCR) nếu MIC >= 2. |
| Imipenem-relebactam | Carbapenem/BLI | <= 1/4 | 2/4 | >= 4/4 | >= 25 | 21-24 | <= 20 | Đĩa 10/25 µg. Không áp dụng cho họ Morganellaceae (Proteus, Providencia, Morganella). |
| Meropenem-vaborbactam | Carbapenem/BLI | <= 4/8 | 8/8 | >= 16/8 | >= 18 | 15-17 | <= 14 | Đĩa 20/10 µg. Hoạt tính mạnh trên KPC, không tác dụng trên MBL và OXA-48. |
| Amikacin | Aminoglycosides | <= 4 | 8 | >= 16 | >= 20 | 17-19 | <= 16 | Đĩa 30 µg. CLSI cập nhật ngưỡng thấp hơn từ M100 Ed33 (trước đây S <= 16). |
| Gentamicin | Aminoglycosides | <= 2 | 4 | >= 8 | >= 18 | 15-17 | <= 14 | Đĩa 10 µg. Ngưỡng cập nhật từ M100 Ed33 (trước đây S <= 4). |
| Tobramycin | Aminoglycosides | <= 2 | 4 | >= 8 | >= 18 | 15-17 | <= 14 | Đĩa 10 µg. |
| Ciprofloxacin | Fluoroquinolones | <= 0.25 | 0.5 | >= 1 | >= 26 | 22-25 | <= 21 | Đĩa 5 µg. Ngoại trừ Salmonella spp. (S <= 0.06, I 0.12-0.5, R >= 1; Disk S >= 31). |
| Levofloxacin | Fluoroquinolones | <= 0.5 | 1 | >= 2 | >= 21 | 17-20 | <= 16 | Đĩa 5 µg. Ngoại trừ Salmonella spp. (S <= 0.12). |
| Trimethoprim-sulfamethoxazole | Folate Pathway | <= 2/38 | - | >= 4/76 | >= 16 | 11-15 | <= 10 | Đĩa 1.25/23.75 µg. |
| Nitrofurantoin (Urine only) | Nitrofurans | <= 32 | 64 | >= 128 | >= 17 | 15-16 | <= 14 | Đĩa 300 µg. Chỉ báo cáo cho mẫu nước tiểu. Đề kháng tự nhiên ở Proteus, Providencia, Morganella, Serratia. |
| Fosfomycin (E. coli Urine only) | Fosfomycins | <= 64 | 128 | >= 256 | >= 16 | 13-15 | <= 12 | Đĩa 200 µg (+ 50 µg G6P). Chỉ dùng Agar dilution (không dùng BMD) và chỉ áp dụng cho E. coli đường tiết niệu. |
| Colistin / Polymyxin B | Polymyxins | - | <= 2 | >= 4 | - | - | - | CLSI KHÔNG có mức S (chỉ I <= 2 và R >= 4). Bắt buộc dùng BMD, CBDE hoặc Agar dilution; cấm dùng đĩa giấy/gradient strip. |

### CLSI M100 Ed36 (2026) — Pseudomonas aeruginosa (15 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Piperacillin-tazobactam | Beta-lactam/BLI | <= 16/4 | 32/4 | >= 64/4 | >= 21 | 15-20 | <= 14 | Đĩa 100/10 µg. Đã hạ ngưỡng R từ >= 128/4 xuống >= 64/4. |
| Ceftazidime | Cephalosporins 3rd | <= 8 | 16 | >= 32 | >= 18 | 15-17 | <= 14 | Đĩa 30 µg. |
| Cefepime | Cephalosporins 4th | <= 8 | 16 | >= 32 | >= 18 | 15-17 | <= 14 | Đĩa 30 µg. |
| Aztreonam | Monobactams | <= 8 | 16 | >= 32 | >= 22 | 16-21 | <= 15 | Đĩa 30 µg. |
| Ceftazidime-avibactam | Cephalosporin/BLI | <= 8/4 | - | >= 16/4 | >= 21 | - | <= 20 | Đĩa 30/20 µg. |
| Ceftolozane-tazobactam | Cephalosporin/BLI | <= 4/4 | 8/4 | >= 16/4 | >= 21 | 17-20 | <= 16 | Đĩa 30/10 µg. |
| Cefiderocol | Siderophore Cephalosporin | <= 4 | 8 | >= 16 | >= 22 | 13-21 | <= 12 | Đĩa 30 µg. Xác nhận MIC nếu kết quả nằm trong vùng không chắc chắn. |
| Imipenem | Carbapenems | <= 2 | 4 | >= 8 | >= 19 | 16-18 | <= 15 | Đĩa 10 µg. Lưu ý FSCA FA-TWD-000064 cho ipm05n trên thẻ VITEK 2 AST GN. |
| Meropenem | Carbapenems | <= 2 | 4 | >= 8 | >= 19 | 16-18 | <= 15 | Đĩa 10 µg. |
| Imipenem-relebactam | Carbapenem/BLI | <= 2/4 | 4/4 | >= 8/4 | >= 23 | 20-22 | <= 19 | Đĩa 10/25 µg. |
| Amikacin (Urine only) | Aminoglycosides | <= 16 | 32 | >= 64 | >= 17 | 15-16 | <= 14 | Đĩa 30 µg. CLSI chỉ còn áp dụng ngưỡng Amikacin cho chủng phân lập từ ĐƯỜNG TIẾT NIỆU (Urine only); Gentamicin đã bị loại bỏ khỏi bảng P. aeruginosa. |
| Tobramycin | Aminoglycosides | <= 1 | 2 | >= 4 | >= 21 | 18-20 | <= 17 | Đĩa 10 µg. Ngưỡng cập nhật chặt hơn từ M100 Ed33. |
| Ciprofloxacin | Fluoroquinolones | <= 0.5 | 1 | >= 2 | >= 25 | 19-24 | <= 18 | Đĩa 5 µg. |
| Levofloxacin | Fluoroquinolones | <= 1 | 2 | >= 4 | >= 22 | 15-21 | <= 14 | Đĩa 5 µg. |
| Colistin / Polymyxin B | Polymyxins | - | <= 2 | >= 4 | - | - | - | CLSI không có mức S (chỉ I <= 2 và R >= 4). Chỉ dùng phương pháp MIC (BMD/CBDE). |

### CLSI M100 Ed36 (2026) — Acinetobacter spp. (12 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Ampicillin-sulbactam | Beta-lactam/BLI | <= 8/4 | 16/8 | >= 32/16 | >= 15 | 12-14 | <= 11 | Đĩa 10/10 µg. Sulbactam có hoạt tính trực tiếp trên A. baumannii. |
| Ceftazidime | Cephalosporins 3rd | <= 8 | 16 | >= 32 | >= 18 | 15-17 | <= 14 | Đĩa 30 µg. |
| Cefepime | Cephalosporins 4th | <= 8 | 16 | >= 32 | >= 18 | 15-17 | <= 14 | Đĩa 30 µg. |
| Cefiderocol | Siderophore Cephalosporin | <= 4 | 8 | >= 16 | >= 15 | - | - | Đĩa 30 µg. Không báo cáo I/R từ đĩa giấy <= 14 mm mà chưa xác nhận bằng MIC. |
| Imipenem | Carbapenems | <= 2 | 4 | >= 8 | >= 22 | 19-21 | <= 18 | Đĩa 10 µg. |
| Meropenem | Carbapenems | <= 2 | 4 | >= 8 | >= 18 | 15-17 | <= 14 | Đĩa 10 µg. |
| Amikacin | Aminoglycosides | <= 16 | 32 | >= 64 | >= 17 | 15-16 | <= 14 | Đĩa 30 µg. |
| Gentamicin | Aminoglycosides | <= 4 | 8 | >= 16 | >= 15 | 13-14 | <= 12 | Đĩa 10 µg. |
| Minocycline | Tetracyclines | <= 1 | 2 | >= 4 | >= 20 | 17-19 | <= 16 | Đĩa 30 µg. Ngưỡng Minocycline cho Acinetobacter đã được hạ từ Ed35. |
| Ciprofloxacin | Fluoroquinolones | <= 1 | 2 | >= 4 | >= 21 | 16-20 | <= 15 | Đĩa 5 µg. |
| Trimethoprim-sulfamethoxazole | Folate Pathway | <= 2/38 | - | >= 4/76 | >= 16 | 11-15 | <= 10 | Đĩa 1.25/23.75 µg. |
| Colistin / Polymyxin B | Polymyxins | - | <= 2 | >= 4 | - | - | - | Chỉ có mức I (<= 2) và R (>= 4) bằng BMD. |

### CLSI M100 Ed36 (2026) — Stenotrophomonas maltophilia (4 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Trimethoprim-sulfamethoxazole | Folate Pathway | <= 2/38 | - | >= 4/76 | >= 16 | 11-15 | <= 10 | Đĩa 1.25/23.75 µg. Lựa chọn hàng đầu cho S. maltophilia. |
| Levofloxacin | Fluoroquinolones | <= 2 | 4 | >= 8 | >= 17 | 14-16 | <= 13 | Đĩa 5 µg. |
| Minocycline | Tetracyclines | <= 1 | 2 | >= 4 | >= 23 | 20-22 | <= 19 | Đĩa 30 µg. Ngưỡng Minocycline đã cập nhật chặt hơn. |
| Cefiderocol | Siderophore Cephalosporin | <= 1 | - | - | >= 15 | - | - | Đĩa 30 µg. Hiện chỉ thiết lập ngưỡng Susceptible-only. |

### CLSI M100 Ed36 (2026) — Staphylococcus spp. (13 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Oxacillin (S. aureus / S. lugdunensis) | Penicillins | <= 2 | - | >= 4 | - | - | - | Dùng Cefoxitin để sàng lọc MRSA chính xác hơn. Với CoNS (trừ S. lugdunensis): S <= 0.5, R >= 1. |
| Cefoxitin (MRSA Screen — S. aureus / S. lugdunensis) | MRSA Surrogate | <= 4 | - | >= 8 | >= 22 | - | <= 21 | Đĩa 30 µg. Với S. epidermidis và CoNS khác: Disk S >= 25 mm, R <= 24 mm. |
| Vancomycin (S. aureus) | Glycopeptides | <= 2 | 4-8 (VISA) | >= 16 (VRSA) | - | - | - | BẮT BUỘC dùng MIC (không dùng đĩa giấy!). Với CoNS: S <= 4, I 8-16, R >= 32. |
| Teicoplanin | Glycopeptides | <= 8 | 16 | >= 32 | >= 14 | 11-13 | <= 10 | Đĩa 30 µg. |
| Linezolid | Oxazolidinones | <= 4 | - | >= 8 | >= 21 | - | <= 20 | Đĩa 30 µg. Đọc dưới ánh sáng truyền qua. |
| Daptomycin | Lipopeptides | <= 1 | - | - | - | - | - | Không dùng cho viêm phổi (bị bất hoạt bởi surfactant phổi). Chỉ dùng MIC (bổ sung Ca2+ 50 mg/L). |
| Clindamycin | Lincosamides | <= 0.5 | 1-2 | >= 4 | >= 21 | 15-20 | <= 14 | Đĩa 2 µg. Kiểm tra D-test / ICR nếu kháng Erythromycin nhưng nhạy Clindamycin! |
| Erythromycin | Macrolides | <= 0.5 | 1-4 | >= 8 | >= 23 | 14-22 | <= 13 | Đĩa 15 µg. |
| Trimethoprim-sulfamethoxazole | Folate Pathway | <= 2/38 | - | >= 4/76 | >= 16 | 11-15 | <= 10 | Đĩa 1.25/23.75 µg. |
| Gentamicin | Aminoglycosides | <= 4 | 8 | >= 16 | >= 15 | 13-14 | <= 12 | Đĩa 10 µg. |
| Ciprofloxacin | Fluoroquinolones | <= 1 | 2 | >= 4 | >= 21 | 16-20 | <= 15 | Đĩa 5 µg. |
| Levofloxacin | Fluoroquinolones | <= 1 | 2 | >= 4 | >= 19 | 16-18 | <= 15 | Đĩa 5 µg. |
| Rifampin | Ansamycins | <= 1 | 2 | >= 4 | >= 20 | 17-19 | <= 16 | Đĩa 5 µg. Không dùng đơn trị liệu. |

### CLSI M100 Ed36 (2026) — Enterococcus spp. (5 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Ampicillin | Penicillins | <= 8 | - | >= 16 | >= 17 | - | <= 16 | Đĩa 10 µg. Nhạy Ampicillin dự đoán nhạy Amoxicillin & Piperacillin. |
| Vancomycin | Glycopeptides | <= 4 | 8-16 | >= 32 | >= 17 | 15-16 | <= 14 | Đĩa 30 µg (ủ đủ 24 giờ, đọc dưới ánh sáng truyền qua). Lưu ý E. gallinarum / E. casseliflavus đề kháng nội tại mức thấp (vanC). |
| Linezolid | Oxazolidinones | <= 2 | 4 | >= 8 | >= 23 | 21-22 | <= 20 | Đĩa 30 µg. |
| Daptomycin (E. faecium) | Lipopeptides | - | <= 4 (SDD) | >= 8 | - | - | - | Với E. faecium: SDD <= 4 µg/mL (liều cao 8-12 mg/kg/ngày). Với Enterococcus spp. khác (E. faecalis): S <= 2, I 4, R >= 8. |
| Gentamicin (High-Level Synergy HLAR) | Aminoglycosides | <= 500 (Syn-S) | - | > 500 (Syn-R) | >= 10 | 7-9 | 6 | Đĩa 120 µg. Chỉ đánh giá hiệp đồng với thuốc tác động thành tế bào (Ampicillin/Vancomycin). |

### CLSI M100 Ed36 (2026) — Streptococcus pneumoniae (5 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Penicillin (Non-meningitis, IV) | Penicillins | <= 2 | 4 | >= 8 | - | - | - | Với Viêm màng não (Meningitis): S <= 0.06, R >= 0.12 (không có I). Sàng lọc bằng đĩa Oxacillin 1 µg (>= 20 mm => S). |
| Ceftriaxone (Non-meningitis) | Cephalosporins 3rd | <= 1 | 2 | >= 4 | - | - | - | Với Viêm màng não (Meningitis): S <= 0.5, I 1, R >= 2. Bắt buộc dùng MIC. |
| Meropenem | Carbapenems | <= 0.25 | 0.5 | >= 1 | - | - | - | Bắt buộc dùng MIC. |
| Levofloxacin | Fluoroquinolones | <= 2 | 4 | >= 8 | >= 17 | 14-16 | <= 13 | Đĩa 5 µg. |
| Vancomycin | Glycopeptides | <= 1 | - | - | >= 17 | - | - | Đĩa 30 µg. |

### CLSI M100 Ed36 (2026) — Streptococcus groups A, B, C, G (2 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Penicillin | Penicillins | <= 0.12 | - | - | >= 24 | - | - | Đĩa 10 units. Chưa ghi nhận chủng S. pyogenes/S. agalactiae kháng Penicillin bền vững. |
| Trimethoprim-sulfamethoxazole (SSTI) | Folate Pathway (Đính chính 07/2026) | <= 0.5/9.5 | 1/19 | >= 2/38 | - | - | - | Đính chính chính thức CLSI M100 Ed36 (07/2026) Bảng 2H-1: áp dụng cho nhiễm khuẩn da & mô mềm; chú ý nồng độ thymidine môi trường. |

### EUCAST v16.1 (2026) — Enterobacterales (80 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Ampicillin iv | Penicillins | <= 8 | - | > 8 | >= 14 | - | < 14 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin oral (uncomplicated UTI only) | Penicillins | <= 8 | - | > 8 | >= 14 | - | < 14 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam iv | Penicillins | <= 8 | - | > 8 | >= 14 | - | < 14 | Đĩa: 10-10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam oral (uncomplicated UTI only) | Penicillins | <= 8 | - | > 8 | >= 14 | - | < 14 | Đĩa: 10-10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin iv | Penicillins | <= 8 | - | > 8 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin oral (infections originating from the urinary tract) | Penicillins | <= 0.001 | <= 8 (I - Liều cao) | > 8 | Note | - | Note | EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin oral (uncomplicated UTI only) | Penicillins | <= 8 | - | > 8 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin oral (other indications) | Penicillins | <= (0.001) | <= 8 (I - Liều cao) | > (8) | Note | - | Note | EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid iv | Penicillins | <= 8 | - | > 8 | >= 19 | - | < 19 | Đĩa: 20-10 µg • Disk ATU: 19-20 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid oral (infections originating from the urinary tract) | Penicillins | <= 0.001 | <= 8 (I - Liều cao) | > 8 | >= 50 | 19-49 | < 19 | Đĩa: 20-10 µg • Disk ATU: 19-20 mm • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid oral (uncomplicated UTI only) | Penicillins | <= 32 | - | > 32 | >= 16 | - | < 16 | Đĩa: 20-10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid oral (other indications) | Penicillins | <= (0.001) | <= 8 (I - Liều cao) | > (8) | >= (50) | 19-49 | < (19) | Đĩa: 20-10 µg • Disk ATU: 19-20 mm • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin | Penicillins | <= 8 | - | > 8 | >= 20 | - | < 20 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam | Penicillins | <= 8 | - | > 8 | >= 20 | - | < 20 | Đĩa: 30-6 µg • MIC ATU: 16 • Disk ATU: 19 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ticarcillin-clavulanic acid | Penicillins | <= 8 | >8 - 16 | > 16 | >= 23 | 20-22 | < 20 | Đĩa: 75-10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Temocillin (infections originating from the urinary tract), E. coli, Klebsiella spp. (except K. aerogenes) and P. mirabilis | Penicillins | <= 0.001 | <= 16 (I - Liều cao) | > 16 | >= 50 | 17-49 | < 17 | Đĩa: 30 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefaclor (uncomplicated UTI only) | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefadroxil (uncomplicated UTI only) | Cephalosporins | <= 16 | - | > 16 | >= 12 | - | < 12 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefalexin (uncomplicated UTI only) | Cephalosporins | <= 16 | - | > 16 | >= 14 | - | < 14 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefazolin (infections originating from the urinary tract), E. coli and Klebsiella spp.(except K. aerogenes) | Cephalosporins | <= 0.001 | <= 4 (I - Liều cao) | > 4 | >= 50 | 20-49 | < 20 | Đĩa: 30 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime | Cephalosporins | <= 1 | >1 - 4 | > 4 | >= 27 | 24-26 | < 24 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime-enmetazobactam | Cephalosporins | <= 4 | - | > 4 | >= 22 | - | < 22 | Đĩa: 30-20 µg • Disk ATU: 21-22 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefiderocol | Cephalosporins | <= 2 | - | > 2 | >= 23 | - | < 23 | Đĩa: 30 µg • Disk ATU: 21-23 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefixime (uncomplicated UTI only) | Cephalosporins | <= 1 | - | > 1 | >= 17 | - | < 17 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime (indications other than meningitis) | Cephalosporins | <= 1 | >1 - 2 | > 2 | >= 20 | 17-19 | < 17 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime (meningitis) | Cephalosporins | <= 1 | - | > 1 | >= 20 | - | < 20 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin (screen only) | Cephalosporins | Note | - | Note | >= 19 | - | < 19 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefpodoxime (uncomplicated UTI only) | Cephalosporins | <= 1 | - | > 1 | >= 21 | - | < 21 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftaroline | Cephalosporins | <= 0.5 | - | > 0.5 | >= 23 | - | < 23 | Đĩa: 5 µg • Disk ATU: 22-23 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftazidime | Cephalosporins | <= 1 | >1 - 4 | > 4 | >= 22 | 19-21 | < 19 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftazidime-avibactam | Cephalosporins | <= 8 | - | > 8 | >= 13 | - | < 13 | Đĩa: 10-4 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftibuten (infections originating from the urinary tract) | Cephalosporins | <= 1 | - | > 1 | >= 23 | - | < 23 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftobiprole | Cephalosporins | <= 0.25 | - | > 0.25 | >= 23 | - | < 23 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftolozane-tazobactam | Cephalosporins | <= 2 | - | > 2 | >= 22 | - | < 22 | Đĩa: 30-10 µg • Disk ATU: 19-21 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone (indications other than meningitis) | Cephalosporins | <= 1 | >1 - 2 | > 2 | >= 27 | 24-26 | < 24 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone (meningitis) | Cephalosporins | <= 1 | - | > 1 | >= 27 | - | < 27 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime iv, E. coli, Klebsiella spp. (except K. aerogenes), Raoultella spp. and P. mirabilis | Cephalosporins | <= 0.001 | <= 8 (I - Liều cao) | > 8 | >= 50 | 19-49 | < 19 | Đĩa: 30 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime oral (uncomplicated UTI only), E. coli, Klebsiella spp. (except K. aerogenes), Raoultella spp. and P. mirabilis | Cephalosporins | <= 8 | - | > 8 | >= 19 | - | < 19 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | <= 1 | >1 - 2 | > 2 | >= 24 | 21-23 | < 21 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ertapenem | Carbapenems | <= 0.5 | - | > 0.5 | >= 23 | - | < 23 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem, Enterobacterales except Morganellaceae | Carbapenems | <= 2 | >2 - 4 | > 4 | >= 22 | 19-21 | < 19 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem, Morganellaceae | Carbapenems | <= 0.001 | <= 4 (I - Liều cao) | > 4 | >= 50 | 19-49 | < 19 | Đĩa: 10 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam,Enterobacterales except Morganellaceae | Carbapenems | <= 2 | - | > 2 | >= 22 | - | < 22 | Đĩa: 10-25 µg • Disk ATU: 20-22 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (indications other than meningitis) | Carbapenems | <= 2 | >2 - 8 | > 8 | >= 22 | 16-21 | < 16 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (meningitis) | Carbapenems | <= 2 | - | > 2 | >= 22 | - | < 22 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | <= 8 | - | > 8 | >= 20 | - | < 20 | Đĩa: 20-10 µg • Disk ATU: 15-19 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam | Monobactams | <= 1 | >1 - 4 | > 4 | >= 26 | 21-25 | < 21 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam-avibactam | Monobactams | <= 4 | - | > 4 | >= 25 | - | < 25 | Đĩa: 30-20 µg • Disk ATU: 22-24 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin, Salmonella spp. | Fluoroquinolones | <= 0.06 | - | > 0.06 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin (indications other than meningitis) | Fluoroquinolones | <= 0.25 | >0.25 - 0.5 | > 0.5 | >= 25 | 22-24 | < 22 | Đĩa: 5 µg • MIC ATU: 0.5 • Disk ATU: 22-24 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin (meningitis) | Fluoroquinolones | <= 0.125 | - | > 0.125 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Pefloxacin (screen only) | Fluoroquinolones | NA | - | NA | >= 24 | - | < 24 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin, E. coli | Fluoroquinolones | <= 0.125 | - | > 0.125 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | <= 0.5 | >0.5 - 1 | > 1 | >= 23 | 19-22 | < 19 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin, Enterobacterales except Morganella morganii, Proteus spp. and Serratia spp. | Fluoroquinolones | <= 0.25 | - | > 0.25 | >= 22 | - | < 22 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Norfloxacin (uncomplicated UTI only) | Fluoroquinolones | <= 0.5 | - | > 0.5 | >= 24 | - | < 24 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ofloxacin | Fluoroquinolones | <= 0.25 | >0.25 - 0.5 | > 0.5 | >= 24 | 22-23 | < 22 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin (systemic infections) | Aminoglycosides | <= (8) | - | > (8) | >= (18) | - | < (18) | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin (infections originating from the urinary tract) | Aminoglycosides | <= 8 | - | > 8 | >= 18 | - | < 18 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin (systemic infections) | Aminoglycosides | <= (2) | - | > (2) | >= (17) | - | < (17) | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin (infections originating from the urinary tract) | Aminoglycosides | <= 2 | - | > 2 | >= 17 | - | < 17 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Netilmicin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin (systemic infections) | Aminoglycosides | <= (2) | - | > (2) | >= (16) | - | < (16) | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin (infections originating from the urinary tract) | Aminoglycosides | <= 2 | - | > 2 | >= 16 | - | < 16 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Azithromycin | Macrolides, lincosamides and streptogramins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline, E. coli | Tetracyclines | <= 0.5 | - | > 0.5 | >= 17 | - | < 17 | Đĩa: 20 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline,E. coli and C. koseri | Tetracyclines | <= 0.5 | - | > 0.5 | >= 18 | - | < 18 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Chloramphenicol | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Colistin | Miscellaneous agents | <= (2) | - | > (2) | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv (infections originating from the urinary tract), E. coli | Miscellaneous agents | <= 8 | - | > 8 | >= 24 | - | < 24 | Đĩa: 200 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv (other indications), E. coli | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv,other Enterobacterales | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin oral (uncomplicated UTI only), E. coli | Miscellaneous agents | <= 8 | - | > 8 | >= 24 | - | < 24 | Đĩa: 200 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Gepotidacin (uncomplicated UTI only),E. coli | Miscellaneous agents | <= 8 | - | > 8 | IP | - | IP | Nguồn: EUCAST v16.1 (24/06/2026) |
| Nitrofurantoin (uncomplicated UTI only), E. coli | Miscellaneous agents | <= 64 | - | > 64 | >= 11 | - | < 11 | Đĩa: 100 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Nitroxoline (uncomplicated UTI only), E. coli | Miscellaneous agents | <= 16 | - | > 16 | >= 15 | - | < 15 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim (uncomplicated UTI only), E. coli and Klebsiella spp. (except K. aerogenes) | Miscellaneous agents | <= 2 | - | > 2 | >= 15 | - | < 15 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim (uncomplicated UTI only), Proteus spp. | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole, Enterobacterales except Serratia spp. | Miscellaneous agents | <= 0.5 | - | > 0.5 | >= 15 | - | < 15 | Đĩa: 1.25-23.75 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole, Serratia spp. | Miscellaneous agents | <= 0.001 | <= 2 (I - Liều cao) | > 2 | >= 50 | 15-49 | < 15 | Đĩa: 1.25-23.75 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Pseudomonas aeruginosa (31 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Piperacillin | Penicillins | <= 0.001 | <= 16 (I - Liều cao) | > 16 | >= 50 | 18-49 | < 18 | Đĩa: 30 µg • Disk ATU: 18-19 mm • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam | Penicillins | <= 0.001 | <= 16 (I - Liều cao) | > 16 | >= 50 | 18-49 | < 18 | Đĩa: 30-6 µg • Disk ATU: 18-19 mm • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ticarcillin-clavulanic acid | Penicillins | <= 0.001 | <= 16 (I - Liều cao) | > 16 | >= 50 | 18-49 | < 18 | Đĩa: 75-10 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime | Cephalosporins | <= 0.001 | <= 8 (I - Liều cao) | > 8 | >= 50 | 21-49 | < 21 | Đĩa: 30 µg • Disk ATU: 19-23 mm • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime-enmetazobactam | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefiderocol, P. aeruginosa | Cephalosporins | <= 2 | - | > 2 | >= 22 | - | < 22 | Đĩa: 30 µg • Disk ATU: 20-21 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftazidime | Cephalosporins | <= 0.001 | <= 8 (I - Liều cao) | > 8 | >= 50 | 17-49 | < 17 | Đĩa: 10 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftazidime-avibactam, P. aeruginosa | Cephalosporins | <= 8 | - | > 8 | >= 17 | - | < 17 | Đĩa: 10-4 µg • Disk ATU: 16-17 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftobiprole | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftolozane-tazobactam, P. aeruginosa | Cephalosporins | <= 4 | - | > 4 | >= 23 | - | < 23 | Đĩa: 30-10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | <= 0.001 | <= 2 (I - Liều cao) | > 2 | >= 50 | 22-49 | < 22 | Đĩa: 10 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | <= 0.001 | <= 4 (I - Liều cao) | > 4 | >= 50 | 20-49 | < 20 | Đĩa: 10 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam, P. aeruginosa | Carbapenems | <= 2 | - | > 2 | >= 22 | - | < 22 | Đĩa: 10-25 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (indications other than meningitis), P. aeruginosa | Carbapenems | <= 2 | >2 - 8 | > 8 | >= 20 | 14-19 | < 14 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem(indications other than meningitis),Pseudomonas other than P. aeruginosa | Carbapenems | <= 2 | >2 - 8 | > 8 | >= 24 | 18-23 | < 18 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (meningitis), P. aeruginosa | Carbapenems | <= 2 | - | > 2 | >= 20 | - | < 20 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam, P. aeruginosa | Carbapenems | <= 8 | - | > 8 | >= 14 | - | < 14 | Đĩa: 20-10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam | Monobactams | <= 0.001 | <= 16 (I - Liều cao) | > 16 | >= 50 | 18-49 | < 18 | Đĩa: 30 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam-avibactam | Monobactams | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin | Fluoroquinolones | <= 0.001 | <= 0.5 (I - Liều cao) | > 0.5 | >= 50 | 26-49 | < 26 | Đĩa: 5 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin | Fluoroquinolones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | <= 0.001 | <= 2 (I - Liều cao) | > 2 | >= 50 | 18-49 | < 18 | Đĩa: 5 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin (systemic infections) | Aminoglycosides | <= (16) | - | > (16) | >= (15) | - | < (15) | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin (infections originating from the urinary tract) | Aminoglycosides | <= 16 | - | > 16 | >= 15 | - | < 15 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin (systemic infections) | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin (infections originating from the urinary tract) | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Netilmicin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin (systemic infections) | Aminoglycosides | <= (2) | - | > (2) | >= (18) | - | < (18) | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin (infections originating from the urinary tract) | Aminoglycosides | <= 2 | - | > 2 | >= 18 | - | < 18 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Colistin | Miscellaneous agents | <= (4) | - | > (4) | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Stenotrophomonas maltophilia (7 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Cefiderocol | Cephalosporins | Note | - | Note | Note | - | Note | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam-avibactam | Monobactams | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin | Fluoroquinolones | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Minocycline | Tetracyclines | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole | Miscellaneous agents | <= 0.001 | <= 2 (I - Liều cao) | > 2 | >= 50 | 16-49 | < 16 | Đĩa: 1.25-23.75 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Acinetobacter spp. (27 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Ampicillin-sulbactam | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ticarcillin-clavulanic acid | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefiderocol | Cephalosporins | Note | - | Note | Note | - | Note | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | <= 0.001 | <= 2 (I - Liều cao) | > 2 | >= 50 | 22-49 | < 22 | Đĩa: 10 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | <= 2 | >2 - 4 | > 4 | >= 24 | 21-23 | < 21 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (indications other than meningitis) | Carbapenems | <= 2 | >2 - 8 | > 8 | >= 21 | 15-20 | < 15 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (meningitis) | Carbapenems | <= 2 | - | > 2 | >= 21 | - | < 21 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin | Fluoroquinolones | <= 0.001 | <= 1 (I - Liều cao) | > 1 | >= 50 | 21-49 | < 21 | Đĩa: 5 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin | Fluoroquinolones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | <= 0.5 | >0.5 - 1 | > 1 | >= 23 | 20-22 | < 20 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin (systemic infections) | Aminoglycosides | <= (8) | - | > (8) | >= (19) | - | < (19) | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin (infections originating from the urinary tract) | Aminoglycosides | <= 8 | - | > 8 | >= 19 | - | < 19 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin (systemic infections) | Aminoglycosides | <= (4) | - | > (4) | >= (17) | - | < (17) | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin (infections originating from the urinary tract) | Aminoglycosides | <= 4 | - | > 4 | >= 17 | - | < 17 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Netilmicin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin (systemic infections) | Aminoglycosides | <= (4) | - | > (4) | >= (17) | - | < (17) | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin (infections originating from the urinary tract) | Aminoglycosides | <= 4 | - | > 4 | >= 17 | - | < 17 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Minocycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Colistin | Miscellaneous agents | <= (2) | - | > (2) | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole | Miscellaneous agents | <= 0.5 | - | > 0.5 | >= 16 | - | < 16 | Đĩa: 1.25-23.75 µg • Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Staphylococcus spp. (90 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Benzylpenicillin, S. aureus | Penicillins | <= 0.125 | - | > 0.125 | >= 26 | - | < 26 | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Benzylpenicillin, S. lugdunensis | Penicillins | <= 0.125 | - | > 0.125 | >= 26 | - | < 26 | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Benzylpenicillin, other staphylococci | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin,S. saprophyticus | Penicillins | Note | - | Note | >= 18 | - | < 18 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ticarcillin-clavulanic acid | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Phenoxymethylpenicillin, S. aureus | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Phenoxymethylpenicillin, Coagulase-negative staphylococci | Penicillins | - | - | - | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Oxacillin (screen only), S. pseudintermedius, S. intermedius, S. schleiferi and S. coagulans | Penicillins | NA | - | NA | >= 20 | - | < 20 | Đĩa: 1 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Oxacillin,other staphylococci | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cloxacillin | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Dicloxacillin | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Flucloxacillin | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefaclor | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefadroxil | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefalexin | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefazolin | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime-enmetazobactam | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin (screen only), S. aureus and coagulase-negative staphylococci except S. epidermidis and S. lugdunensis | Cephalosporins | Note | - | Note | >= 22 | - | < 22 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin (screen only), S. epidermidis and S. lugdunensis | Cephalosporins | Note | - | Note | >= 27 | - | < 27 | Đĩa: 30 µg • Disk ATU: 27 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin (screen only), S. pseudintermedius, S. intermedius, S. schleiferi and S. coagulans | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefpodoxime | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftaroline (indications other than pneumonia), S. aureus | Cephalosporins | <= 1 | >1 - 2 | > 2 | >= 20 | 17-19 | < 17 | Đĩa: 5 µg • MIC ATU: 1 • Disk ATU: 19-20 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftaroline (pneumonia), S. aureus | Cephalosporins | <= 1 | - | > 1 | >= 20 | - | < 20 | Đĩa: 5 µg • MIC ATU: 1 • Disk ATU: 19-20 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftobiprole, S. aureus | Cephalosporins | <= 2 | - | > 2 | >= 17 | - | < 17 | Đĩa: 5 µg • MIC ATU: 2 • Disk ATU: 16-17 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime iv | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime oral | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ertapenem | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin, S. aureus | Fluoroquinolones | <= (0.001) | <= 2 (I - Liều cao) | > (2) | >= (50) | 17-49 | < (17) | Đĩa: 5 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin, Coagulase-negative staphylococci | Fluoroquinolones | <= (0.001) | <= 2 (I - Liều cao) | > (2) | >= (50) | 22-49 | < (22) | Đĩa: 5 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin (community-acquired pneumonia), S. aureus | Fluoroquinolones | <= 0.016 | - | > 0.016 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin (skin and skin structure infections), S. aureus | Fluoroquinolones | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin, S. aureus | Fluoroquinolones | <= 0.001 | <= 1 (I - Liều cao) | > 1 | >= 50 | 22-49 | < 22 | Đĩa: 5 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin, Coagulase-negative staphylococci | Fluoroquinolones | <= 0.001 | <= 1 (I - Liều cao) | > 1 | >= 50 | 24-49 | < 24 | Đĩa: 5 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin, S. aureus | Fluoroquinolones | <= 0.25 | - | > 0.25 | >= 25 | - | < 25 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin, Coagulase-negative staphylococci | Fluoroquinolones | <= 0.25 | - | > 0.25 | >= 28 | - | < 28 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Norfloxacin (screen only) | Fluoroquinolones | NA | - | NA | >= 17 | - | < 17 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ofloxacin | Fluoroquinolones | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin, S. aureus | Aminoglycosides | <= (16) | - | > (16) | >= (15) | - | < (15) | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin, Coagulase-negative staphylococci | Aminoglycosides | <= (16) | - | > (16) | >= (15) | - | < (15) | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin, S. aureus | Aminoglycosides | <= (2) | - | > (2) | >= (18) | - | < (18) | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin, Coagulase-negative staphylococci | Aminoglycosides | <= (2) | - | > (2) | >= (22) | - | < (22) | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Netilmicin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin, S. aureus | Aminoglycosides | <= (2) | - | > (2) | >= (18) | - | < (18) | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin, Coagulase-negative staphylococci | Aminoglycosides | <= (2) | - | > (2) | >= (20) | - | < (20) | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Dalbavancin | Glycopeptides and lipoglycopeptides | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Oritavancin, S. aureus | Glycopeptides and lipoglycopeptides | <= 0.125 | - | > 0.125 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Teicoplanin,S. aureus | Glycopeptides and lipoglycopeptides | <= 2 | - | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Teicoplanin, Coagulase-negative staphylococci | Glycopeptides and lipoglycopeptides | <= 4 | - | > 4 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Telavancin,MRSA | Glycopeptides and lipoglycopeptides | <= 0.125 | - | > 0.125 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Vancomycin, S. aureus | Glycopeptides and lipoglycopeptides | <= 2 | - | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Vancomycin, Coagulase-negative staphylococci | Glycopeptides and lipoglycopeptides | <= 4 | - | > 4 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Azithromycin | Macrolides, lincosamides and streptogramins | <= 2 | - | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clarithromycin | Macrolides, lincosamides and streptogramins | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Erythromycin | Macrolides, lincosamides and streptogramins | <= 1 | - | > 1 | >= 21 | - | < 21 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Roxithromycin | Macrolides, lincosamides and streptogramins | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clindamycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | >= 22 | - | < 22 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Quinupristin-dalfopristin | Macrolides, lincosamides and streptogramins | <= 1 | - | > 1 | >= 21 | - | < 21 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doxycycline | Tetracyclines | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline, S. aureus | Tetracyclines | <= 0.25 | - | > 0.25 | >= 20 | - | < 20 | Đĩa: 20 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Minocycline | Tetracyclines | <= 0.5 | - | > 0.5 | >= 23 | - | < 23 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tetracycline | Tetracyclines | <= 1 | - | > 1 | >= 22 | - | < 22 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | <= 0.5 | - | > 0.5 | >= 19 | - | < 19 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Linezolid | Oxazolidinones | <= 4 | - | > 4 | >= 21 | - | < 21 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tedizolid | Oxazolidinones | <= 0.5 | - | > 0.5 | >= 20 | - | < 20 | Đĩa: 2 µg • Disk ATU: 19 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Chloramphenicol | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Daptomycin, S. aureus | Miscellaneous agents | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Daptomycin, other staphylococci | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fusidic acid | Miscellaneous agents | <= 1 | - | > 1 | >= 24 | - | < 24 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Gepotidacin (uncomplicated UTI only),S. saprophyticus | Miscellaneous agents | <= 0.25 | - | > 0.25 | IP | - | IP | Nguồn: EUCAST v16.1 (24/06/2026) |
| Lefamulin, S. aureus | Miscellaneous agents | <= 0.25 | - | > 0.25 | >= 23 | - | < 23 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Nitrofurantoin (uncomplicated UTI only),S. saprophyticus | Miscellaneous agents | <= 64 | - | > 64 | >= 13 | - | < 13 | Đĩa: 100 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Nitroxoline (uncomplicated UTI only), S. saprophyticus | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Rifampicin, S. aureus | Miscellaneous agents | <= 0.06 | - | > 0.06 | >= 26 | - | < 26 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Rifampicin, Coagulase-negative staphylococci | Miscellaneous agents | <= 0.06 | - | > 0.06 | >= 30 | - | < 30 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim (uncomplicated UTI only) | Miscellaneous agents | <= 2 | - | > 2 | >= 19 | - | < 19 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole | Miscellaneous agents | <= 0.5 | - | > 0.5 | >= 24 | - | < 24 | Đĩa: 1.25-23.75 µg • Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Enterococcus spp. (40 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Ampicillin iv | Penicillins | <= 4 | - | > 4 | >= 10 | - | < 10 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam iv | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin iv | Penicillins | <= 4 | - | > 4 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin oral (uncomplicated UTI only) | Penicillins | <= 4 | - | > 4 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin oral (other indications),E. faecalis | Penicillins | <= (0.001) | <= 4 (I - Liều cao) | > (4) | Note | - | Note | EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid iv | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid oral (uncomplicated UTI only) | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid oral (other indications),E. faecalis | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin, E. faecalis | Penicillins | <= 0.001 | <= 16 (I - Liều cao) | > 16 | >= 50 | 18-49 | < 18 | Đĩa: 30 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam, E. faecalis | Penicillins | <= 0.001 | <= 16 (I - Liều cao) | > 16 | >= 50 | 18-49 | < 18 | Đĩa: 30-6 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem, E. faecalis | Carbapenems | <= 0.001 | <= 4 (I - Liều cao) | > 4 | >= 50 | 21-49 | < 21 | Đĩa: 10 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin (uncomplicated UTI only) | Fluoroquinolones | <= 4 | - | > 4 | >= 15 | - | < 15 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin | Fluoroquinolones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin (uncomplicated UTI only) | Fluoroquinolones | <= 4 | - | > 4 | >= 15 | - | < 15 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin | Fluoroquinolones | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Norfloxacin (screen only) | Fluoroquinolones | NA | - | NA | >= 12 | - | < 12 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin | Aminoglycosides | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin (test for acquired aminoglycoside-modifying enzyme) | Aminoglycosides | Note | - | Note | Note | - | Note | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Netilmicin | Aminoglycosides | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Streptomycin (test for acquired aminoglycoside-modifying enzyme) | Aminoglycosides | Note | - | Note | Note | - | Note | Đĩa: 300 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin | Aminoglycosides | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Dalbavancin | Glycopeptides and lipoglycopeptides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Oritavancin | Glycopeptides and lipoglycopeptides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Teicoplanin | Glycopeptides and lipoglycopeptides | <= 2 | - | > 2 | >= 16 | - | < 16 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Telavancin | Glycopeptides and lipoglycopeptides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Vancomycin, E. faecalis and E. faecium | Glycopeptides and lipoglycopeptides | <= 4 | - | > 4 | >= 12 | - | < 12 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Vancomycin, other enterococci | Glycopeptides and lipoglycopeptides | <= 4 | - | > 4 | >= 15 | - | < 15 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Quinupristin-dalfopristin, E. faecium | Macrolides, lincosamides and streptogramins | <= 1 | - | > 1 | >= 22 | - | < 22 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline | Tetracyclines | <= 0.25 | - | > 0.25 | >= 22 | - | < 22 | Đĩa: 20 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | <= 0.5 | - | > 0.5 | >= 20 | - | < 20 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Linezolid | Oxazolidinones | <= 4 | - | > 4 | >= 20 | - | < 20 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tedizolid | Oxazolidinones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Daptomycin | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Gepotidacin (uncomplicated UTI only),E. faecalis | Miscellaneous agents | <= 8 | - | > 8 | IP | - | IP | Nguồn: EUCAST v16.1 (24/06/2026) |
| Lefamulin | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Nitrofurantoin (uncomplicated UTI only), E. faecalis | Miscellaneous agents | <= 64 | - | > 64 | >= 15 | - | < 15 | Đĩa: 100 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Nitroxoline (uncomplicated UTI only) | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim (uncomplicated UTI only) | Miscellaneous agents | Note | - | Note | Note | - | Note | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole | Miscellaneous agents | Note | - | Note | Note | - | Note | Đĩa: 1.25-23.75 µg • Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Streptococcus groups A, B, C, G (64 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Benzylpenicillin, Streptococcus groups A, C and G | Penicillins | <= 0.03 | - | > 0.03 | >= 23 | - | < 23 | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Benzylpenicillin, S. agalactiae (group B streptococci) | Penicillins | <= 0.125 | - | > 0.125 | >= 18 | - | < 18 | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Phenoxymethylpenicillin Streptococcus groups A, C and G | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Oxacillin Streptococcus groups A, C and G | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cloxacillin Streptococcus groups A, C and G | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Dicloxacillin Streptococcus groups A, C and G | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Flucloxacillin Streptococcus groups A, C and G | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefaclor | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefadroxil | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefalexin | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefazolin | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime-enmetazobactam | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefpodoxime | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftaroline | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftibuten | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftobiprole | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftolozane-tazobactam | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime iv | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime oral | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ertapenem | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin | Fluoroquinolones | <= 0.03 | - | > 0.03 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | <= 0.001 | <= 2 (I - Liều cao) | > 2 | >= 50 | 17-49 | < 17 | Đĩa: 5 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin | Fluoroquinolones | <= 0.5 | - | > 0.5 | >= 19 | - | < 19 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Norfloxacin (screen only) | Fluoroquinolones | NA | - | NA | >= 12 | - | < 12 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Dalbavancin | Glycopeptides and lipoglycopeptides | <= 0.125 | - | > 0.125 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Oritavancin | Glycopeptides and lipoglycopeptides | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Teicoplanin | Glycopeptides and lipoglycopeptides | <= 2 | - | > 2 | >= 15 | - | < 15 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Telavancin | Glycopeptides and lipoglycopeptides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Vancomycin | Glycopeptides and lipoglycopeptides | <= 2 | - | > 2 | >= 13 | - | < 13 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Azithromycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clarithromycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Erythromycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | >= 21 | - | < 21 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Roxithromycin | Macrolides, lincosamides and streptogramins | <= 0.5 | - | > 0.5 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clindamycin | Macrolides, lincosamides and streptogramins | <= 0.5 | - | > 0.5 | >= 17 | - | < 17 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doxycycline | Tetracyclines | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Minocycline | Tetracyclines | <= 0.5 | - | > 0.5 | >= 23 | - | < 23 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tetracycline | Tetracyclines | <= 1 | - | > 1 | >= 23 | - | < 23 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | <= 0.125 | - | > 0.125 | >= 19 | - | < 19 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Linezolid | Oxazolidinones | <= 2 | - | > 2 | >= 19 | - | < 19 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tedizolid | Oxazolidinones | <= 0.5 | - | > 0.5 | >= 18 | - | < 18 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Chloramphenicol | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Daptomycin | Miscellaneous agents | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fusidic acid | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Lefamulin | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Nitrofurantoin (uncomplicated UTI only), S. agalactiae (group B streptococci) | Miscellaneous agents | <= 64 | - | > 64 | >= 15 | - | < 15 | Đĩa: 100 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Rifampicin | Miscellaneous agents | <= 0.25 | - | > 0.25 | >= 21 | - | < 21 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim (uncomplicated UTI only), S. agalactiae (group B streptococci) | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole | Miscellaneous agents | <= 0.5 | - | > 0.5 | >= 16 | - | < 16 | Đĩa: 1.25-23.75 µg • Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Streptococcus pneumoniae (68 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Benzylpenicillin (indications other than endocarditis and meningitis) |  | <= 0.06 | >0.06 - 1 | > 1 | Note | - | Note | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Benzylpenicillin (endocarditis and meningitis) |  | <= 0.06 | - | > 0.06 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin iv (indications other than endocarditis and meningitis) |  | <= 0.5 | >0.5 - 1 | > 1 | >= 22 | 19-21 | < 19 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin iv (endocarditis and meningitis) |  | <= 0.06 | - | > 0.06 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam |  | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin iv (indications other than endocarditis and meningitis) |  | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin iv (endocarditis and meningitis) |  | <= 0.06 | - | > 0.06 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin oral |  | <= 0.5 | >0.5 - 1 | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid iv |  | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid oral |  | <= 0.5 | >0.5 - 1 | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin |  | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam |  | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Phenoxymethylpenicillin |  | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Oxacillin (screen only) |  | NA | - | NA | >= 20 | - | < 20 | Đĩa: 1 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Oxacillin |  | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cloxacillin |  | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Dicloxacillin |  | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Flucloxacillin |  | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefaclor | Cephalosporins | <= 0.001 | <= 0.5 (I - Liều cao) | > 0.5 | >= 50 | 28-49 | < 28 | Đĩa: 30 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefadroxil | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefalexin | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefazolin | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime | Cephalosporins | <= 1 | >1 - 2 | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime-enmetazobactam | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime (indications other than endocarditis and meningitis) | Cephalosporins | <= 0.5 | >0.5 - 2 | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime (endocarditis and meningitis) | Cephalosporins | <= 0.5 | - | > 0.5 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefpodoxime | Cephalosporins | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftaroline | Cephalosporins | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftobiprole | Cephalosporins | <= 0.5 | - | > 0.5 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone (indications other than endocarditis and meningitis) | Cephalosporins | <= 0.5 | >0.5 - 2 | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone (endocarditis and meningitis) | Cephalosporins | <= 0.5 | - | > 0.5 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime iv | Cephalosporins | <= 0.5 | >0.5 - 1 | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime oral | Cephalosporins | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ertapenem | Carbapenems | <= 0.5 | - | > 0.5 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | <= 2 | - | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (indications other than meningitis) | Carbapenems | <= 2 | - | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (meningitis) | Carbapenems | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin | Fluoroquinolones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | <= 0.001 | <= 2 (I - Liều cao) | > 2 | >= 50 | 16-49 | < 16 | Đĩa: 5 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin | Fluoroquinolones | <= 0.5 | - | > 0.5 | >= 22 | - | < 22 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Norfloxacin (screen only) | Fluoroquinolones | NA | - | NA | >= 10 | - | < 10 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Dalbavancin | Glycopeptides and lipoglycopeptides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Oritavancin | Glycopeptides and lipoglycopeptides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Teicoplanin | Glycopeptides and lipoglycopeptides | <= 2 | - | > 2 | >= 17 | - | < 17 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Telavancin | Glycopeptides and lipoglycopeptides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Vancomycin | Glycopeptides and lipoglycopeptides | <= 2 | - | > 2 | >= 16 | - | < 16 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Azithromycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clarithromycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Erythromycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | >= 22 | - | < 22 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Roxithromycin | Macrolides, lincosamides and streptogramins | <= 0.5 | - | > 0.5 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clindamycin | Macrolides, lincosamides and streptogramins | <= 0.5 | - | > 0.5 | >= 19 | - | < 19 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doxycycline | Tetracyclines | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Minocycline | Tetracyclines | <= 0.5 | - | > 0.5 | >= 24 | - | < 24 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tetracycline | Tetracyclines | <= 1 | - | > 1 | >= 25 | - | < 25 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Linezolid | Oxazolidinones | <= 2 | - | > 2 | >= 22 | - | < 22 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tedizolid | Oxazolidinones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Chloramphenicol | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Daptomycin | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Lefamulin | Miscellaneous agents | <= 0.5 | - | > 0.5 | >= 12 | - | < 12 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Rifampicin | Miscellaneous agents | <= 0.125 | - | > 0.125 | >= 22 | - | < 22 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole | Miscellaneous agents | <= 1 | - | > 1 | >= 15 | - | < 15 | Đĩa: 1.25-23.75 µg • Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Viridans group streptococci (57 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Benzylpenicillin (screen only) | Penicillins | <= 0.25 | - | > 0.25 | >= 21 | - | < 21 | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Benzylpenicillin (indications other than endocarditis) | Penicillins | <= 0.25 | >0.25 - 1 | > 1 | >= 21 | 12-20 | < 12 | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Benzylpenicillin (endocarditis) | Penicillins | <= 0.25 | - | > 0.25 | >= 21 | - | < 21 | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Benzylpenicillin (endocarditis, in combination with other antimicrobial treatment) | Penicillins | <= (1) | - | > (1) | >= (12) | - | < (12) | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin (indications other than endocarditis) | Penicillins | <= 0.5 | >0.5 - 2 | > 2 | >= 21 | 15-20 | < 15 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin iv (endocarditis) | Penicillins | <= 0.5 | - | > 0.5 | >= 21 | - | < 21 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin (indications other than endocarditis) | Penicillins | <= 0.5 | >0.5 - 2 | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin iv (endocarditis) | Penicillins | <= 0.5 | - | > 0.5 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ticarcillin-clavulanic acid | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Phenoxymethylpenicillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Oxacillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cloxacillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Dicloxacillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Flucloxacillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefazolin | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime | Cephalosporins | <= 0.5 | - | > 0.5 | >= 25 | - | < 25 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime-enmetazobactam | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime | Cephalosporins | <= 0.5 | - | > 0.5 | >= 23 | - | < 23 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftolozane-tazobactam, S. anginosus group | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone | Cephalosporins | <= 0.5 | - | > 0.5 | >= 27 | - | < 27 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime iv | Cephalosporins | <= 0.5 | - | > 0.5 | >= 26 | - | < 26 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ertapenem | Carbapenems | <= 0.5 | - | > 0.5 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | <= 2 | - | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam | Carbapenems | <= 2 | - | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem | Carbapenems | <= 2 | - | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin, S. anginosus group | Fluoroquinolones | <= 0.03 | - | > 0.03 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin | Fluoroquinolones | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin | Aminoglycosides | Note | - | Note | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin (test for acquired aminoglycoside-modifying enzyme) | Aminoglycosides | Note | - | Note | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Netilmicin | Aminoglycosides | Note | - | Note | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin | Aminoglycosides | Note | - | Note | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Dalbavancin, S. anginosus group | Glycopeptides and lipoglycopeptides | <= 0.125 | - | > 0.125 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Oritavancin, S. anginosus group | Glycopeptides and lipoglycopeptides | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Teicoplanin | Glycopeptides and lipoglycopeptides | <= 2 | - | > 2 | >= 16 | - | < 16 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Telavancin | Glycopeptides and lipoglycopeptides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Vancomycin | Glycopeptides and lipoglycopeptides | <= 2 | - | > 2 | >= 15 | - | < 15 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Azithromycin | Macrolides, lincosamides and streptogramins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clarithromycin | Macrolides, lincosamides and streptogramins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Erythromycin | Macrolides, lincosamides and streptogramins | IE | - | IE | IE | - | IE | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Roxithromycin | Macrolides, lincosamides and streptogramins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clindamycin | Macrolides, lincosamides and streptogramins | <= 0.5 | - | > 0.5 | >= 19 | - | < 19 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Quinupristin-dalfopristin | Macrolides, lincosamides and streptogramins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline | Tetracyclines | <= 0.125 | - | > 0.125 | >= 17 | - | < 17 | Đĩa: 20 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Linezolid | Oxazolidinones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tedizolid, S. anginosus group | Oxazolidinones | <= 0.5 | - | > 0.5 | >= 18 | - | < 18 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Daptomycin | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Lefamulin | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Rifampicin | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Haemophilus influenzae (62 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Benzylpenicillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Benzylpenicillin (screen only) | Penicillins | NA | - | NA | >= 12 | - | < 12 | Đĩa: 1 unit µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin (indications other than meningitis) | Penicillins | <= 1 | - | > 1 | >= 18 | - | < 18 | Đĩa: 2 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin iv (meningitis) | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam | Penicillins | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin iv (indications other than meningitis) | Penicillins | <= 2 | - | > 2 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin iv (meningitis) | Penicillins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin oral | Penicillins | <= 0.001 | <= 2 (I - Liều cao) | > 2 | Note | - | Note | EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid iv | Penicillins | <= 2 | - | > 2 | >= 15 | - | < 15 | Đĩa: 2-1 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid oral | Penicillins | <= 0.001 | <= 2 (I - Liều cao) | > 2 | >= 50 | 15-49 | < 15 | Đĩa: 2-1 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam | Penicillins | <= 0.25 | - | > 0.25 | >= 27 | - | < 27 | Đĩa: 30-6 µg • Disk ATU: 26-28 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ticarcillin-clavulanic acid | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Temocillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Phenoxymethylpenicillin | Penicillins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime | Cephalosporins | <= 0.25 | - | > 0.25 | >= 28 | - | < 28 | Đĩa: 30 µg • Disk ATU: 28-33 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime-enmetazobactam | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefiderocol | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefixime | Cephalosporins | <= 0.125 | - | > 0.125 | >= 26 | - | < 26 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime | Cephalosporins | <= 0.125 | - | > 0.125 | >= 27 | - | < 27 | Đĩa: 5 µg • Disk ATU: 25-27 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefpodoxime | Cephalosporins | <= 0.25 | - | > 0.25 | >= 26 | - | < 26 | Đĩa: 10 µg • Disk ATU: 26-29 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftaroline | Cephalosporins | <= 0.03 | - | > 0.03 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftibuten | Cephalosporins | <= 1 | - | > 1 | >= 25 | - | < 25 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftobiprole | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftolozane-tazobactam (pneumonia) | Cephalosporins | <= 0.5 | - | > 0.5 | >= 23 | - | < 23 | Đĩa: 30-10 µg • Disk ATU: 22-23 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone | Cephalosporins | <= 0.125 | - | > 0.125 | >= 32 | - | < 32 | Đĩa: 30 µg • Disk ATU: 31-33 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime iv | Cephalosporins | <= 1 | >1 - 2 | > 2 | >= 27 | 25-26 | < 25 | Đĩa: 30 µg • MIC ATU: 2 • Disk ATU: 25-27 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime oral | Cephalosporins | <= 0.001 | <= 1 (I - Liều cao) | > 1 | >= 50 | 27-49 | < 27 | Đĩa: 30 µg • Disk ATU: 25-27 mm • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | <= 1 | - | > 1 | >= 23 | - | < 23 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ertapenem | Carbapenems | <= 0.5 | - | > 0.5 | >= 23 | - | < 23 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | <= 2 | - | > 2 | >= 20 | - | < 20 | Đĩa: 10 µg • Disk ATU: 6-19 mm • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (indications other than meningitis) | Carbapenems | <= 2 | - | > 2 | >= 20 | - | < 20 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (meningitis) | Carbapenems | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam | Monobactams | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam-avibactam | Monobactams | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin | Fluoroquinolones | <= 0.03 | - | > 0.03 | >= 32 | - | < 32 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin | Fluoroquinolones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | <= 0.06 | - | > 0.06 | >= 30 | - | < 30 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin | Fluoroquinolones | <= 0.125 | - | > 0.125 | >= 28 | - | < 28 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Nalidixic acid (screen only) | Fluoroquinolones | NA | - | NA | >= 23 | - | < 23 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ofloxacin | Fluoroquinolones | <= 0.06 | - | > 0.06 | >= 30 | - | < 30 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Netilmicin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Azithromycin | Macrolides, lincosamides and streptogramins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clarithromycin | Macrolides, lincosamides and streptogramins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Erythromycin | Macrolides, lincosamides and streptogramins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Roxithromycin | Macrolides, lincosamides and streptogramins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Doxycycline | Tetracyclines | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Minocycline | Tetracyclines | <= 1 | - | > 1 | >= 24 | - | < 24 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tetracycline | Tetracyclines | <= 2 | - | > 2 | >= 25 | - | < 25 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Chloramphenicol | Miscellaneous agents | <= 2 | - | > 2 | >= 28 | - | < 28 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Lefamulin | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Rifampicin (for prophylaxis only) | Miscellaneous agents | <= 1 | - | > 1 | >= 18 | - | < 18 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole | Miscellaneous agents | <= 0.5 | - | > 0.5 | >= 23 | - | < 23 | Đĩa: 1.25-23.75 µg • Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Moraxella catarrhalis (50 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Ampicillin-sulbactam |  | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid |  | <= 1 | - | > 1 | >= 19 | - | < 19 | Đĩa: 2-1 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Piperacillin-tazobactam |  | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ticarcillin-clavulanic acid |  | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Temocillin |  | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime | Cephalosporins | <= 4 | - | > 4 | >= 20 | - | < 20 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefepime-enmetazobactam | Cephalosporins | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefiderocol | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefixime | Cephalosporins | <= 0.5 | - | > 0.5 | >= 21 | - | < 21 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime | Cephalosporins | <= 1 | >1 - 2 | > 2 | >= 20 | 17-19 | < 17 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefpodoxime | Cephalosporins | IP | - | IP | IP | - | IP | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftaroline | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftibuten | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftobiprole | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftolozane-tazobactam | Cephalosporins | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone | Cephalosporins | <= 1 | >1 - 2 | > 2 | >= 24 | 21-23 | < 21 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime iv | Cephalosporins | <= 4 | >4 - 8 | > 8 | >= 21 | 18-20 | < 18 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefuroxime oral | Cephalosporins | <= 0.001 | <= 4 (I - Liều cao) | > 4 | >= 50 | 21-49 | < 21 | Đĩa: 30 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | <= 1 | - | > 1 | >= 30 | - | < 30 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ertapenem | Carbapenems | <= 0.5 | - | > 0.5 | >= 29 | - | < 29 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | <= 2 | - | > 2 | >= 29 | - | < 29 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem | Carbapenems | <= 2 | - | > 2 | >= 33 | - | < 33 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam | Monobactams | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam-avibactam | Monobactams | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin | Fluoroquinolones | <= 0.125 | - | > 0.125 | >= 31 | - | < 31 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin | Fluoroquinolones | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | <= 0.125 | - | > 0.125 | >= 29 | - | < 29 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin | Fluoroquinolones | <= 0.25 | - | > 0.25 | >= 26 | - | < 26 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Nalidixic acid (screen only) | Fluoroquinolones | NA | - | NA | >= 23 | - | < 23 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ofloxacin | Fluoroquinolones | <= 0.25 | - | > 0.25 | >= 28 | - | < 28 | Đĩa: 5 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Amikacin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Gentamicin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Netilmicin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tobramycin | Aminoglycosides | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Azithromycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Clarithromycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Erythromycin | Macrolides, lincosamides and streptogramins | <= 0.25 | - | > 0.25 | >= 23 | - | < 23 | Đĩa: 15 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Roxithromycin | Macrolides, lincosamides and streptogramins | <= 0.5 | - | > 0.5 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Doxycycline | Tetracyclines | <= 1 | - | > 1 | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Minocycline | Tetracyclines | <= 1 | - | > 1 | >= 25 | - | < 25 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tetracycline | Tetracyclines | <= 2 | - | > 2 | >= 26 | - | < 26 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Chloramphenicol | Miscellaneous agents | Note | - | Note | Note | - | Note | Nguồn: EUCAST v16.1 (24/06/2026) |
| Fosfomycin iv | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Lefamulin | Miscellaneous agents | IE | - | IE | IE | - | IE | Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole | Miscellaneous agents | <= 1 | - | > 1 | >= 15 | - | < 15 | Đĩa: 1.25-23.75 µg • Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Neisseria gonorrhoeae (32 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Benzylpenicillin (surrogate agent) | Penicillins | <= 0.06 | >0.06 - 1 | > 1 | - | - | - | Đĩa: 1. Always test for beta-lactamase (tests based on a chromogenic cephalosporin can be used). If beta-lactamase positive, report resistant to ampicillin and amoxicillin. If beta-lactamase negative, determine the MIC of benzylpenicillin. Infer the susceptibility to ampicillin and amoxicillin from the benzylpenicillin MIC (do not report benzylpenicillin susceptibility). µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin | Penicillins | Note | - | Note | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam | Penicillins | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin | Penicillins | Note | - | Note | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin-clavulanic acid | Penicillins | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Temocillin | Penicillins | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefiderocol | Cephalosporins | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefixime | Cephalosporins | <= 0.125 | - | > 0.125 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime | Cephalosporins | <= 0.125 | - | > 0.125 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefoxitin | Cephalosporins | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone | Cephalosporins | <= 0.125 | - | > 0.125 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ertapenem | Carbapenems | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam | Carbapenems | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem | Carbapenems | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam | Monobactams | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam-avibactam | Monobactams | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin | Fluoroquinolones | <= 0.03 | >0.03 - 0.06 | > 0.06 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin | Fluoroquinolones | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin | Fluoroquinolones | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ofloxacin | Fluoroquinolones | <= 0.125 | >0.125 - 0.25 | > 0.25 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Azithromycin | Macrolides, lincosamides and streptogramins | Note | - | Note | - | - | - | Đĩa: 1. Azithromycin is always used in conjunction with another effective agent. For testing purposes with the aim of detecting acquired resistance mechanisms, the ECOFF is 1 mg/L. µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doxycycline | Tetracyclines | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline | Tetracyclines | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Minocycline | Tetracyclines | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tetracycline | Tetracyclines | <= 0.5 | - | > 0.5 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Lefamulin | Miscellaneous agents | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Spectinomycin | Miscellaneous agents | <= 64 | - | > 64 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Neisseria meningitidis (28 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Benzylpenicillin (all indications) |  | <= 0.25 | - | > 0.25 | - | - | - | Đĩa: 1. All breakpoints pertain to iv administration. µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin (indications other than meningitis) |  | <= 0.125 | >0.125 - 1 | > 1 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin (meningitis) |  | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ampicillin-sulbactam |  | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin (indications other than meningitis) |  | <= 0.125 | >0.125 - 1 | > 1 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Amoxicillin (meningitis) |  | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefiderocol | Cephalosporins | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Cefotaxime (all indications) | Cephalosporins | <= 0.125 | - | > 0.125 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftriaxone (all indications including prophylaxis) | Cephalosporins | <= 0.125 | - | > 0.125 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Doripenem | Carbapenems | Note | - | Note | - | - | - | Đĩa: 1. Resistant isolates are rare or not yet reported. The identification and antimicrobial susceptibility test result on any such isolate must be confirmed and the isolate sent to a reference laboratory. 2. Breakpoints for serious N. meningitidis systemic infections (meningitis with or without septicemia) have been determined for meropenem only. 3. The addition of a beta-lactamase inhibitor does not add clinical benefit. µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ertapenem | Carbapenems | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | Note | - | Note | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem-relebactam | Carbapenems | Note | - | Note | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem (all indications) | Carbapenems | <= 0.25 | - | > 0.25 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem-vaborbactam | Carbapenems | Note | - | Note | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam | Monobactams | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Aztreonam-avibactam | Monobactams | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ciprofloxacin (all indications, including meningitis and prophylaxis) | Fluoroquinolones | <= 0.016 | - | > 0.016 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Delafloxacin | Fluoroquinolones | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Levofloxacin | Fluoroquinolones | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Moxifloxacin | Fluoroquinolones | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Ofloxacin | Fluoroquinolones | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Eravacycline | Tetracyclines | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Minocycline (prophylaxis only) | Tetracyclines | <= 1 | - | > 1 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tetracycline (screen only) | Tetracyclines | <= 2 | - | > 2 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Tigecycline | Tetracyclines | IE | - | IE | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |
| Chloramphenicol (meningitis) | Miscellaneous agents | <= 2 | - | > 2 | - | - | - | Đĩa: 1. For chloramphenicol treatment in meningitis, see table of dosages. µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Rifampicin (prophylaxis only) | Miscellaneous agents | <= 0.25 | - | > 0.25 | - | - | - | Nguồn: EUCAST v16.1 (24/06/2026) |

### EUCAST v16.1 (2026) — Burkholderia pseudomallei (8 kháng sinh)
| Kháng sinh | Nhóm | MIC S | MIC I/SDD | MIC R | Disk S (mm) | Disk I (mm) | Disk R (mm) | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Amoxicillin-clavulanic acid |  | <= 0.001 | <= 8 (I - Liều cao) | > 8 | >= 50 | 22-49 | < 22 | Đĩa: 20-10 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Ceftazidime | Cephalosporins | <= 0.001 | <= 8 (I - Liều cao) | > 8 | >= 50 | 18-49 | < 18 | Đĩa: 10 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Imipenem | Carbapenems | <= 2 | - | > 2 | >= 29 | - | < 29 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Meropenem | Carbapenems | <= 2 | - | > 2 | >= 24 | - | < 24 | Đĩa: 10 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Doxycycline | Tetracyclines | <= 0.001 | <= 2 (I - Liều cao) | > 2 | Note | - | Note | EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Tetracycline (screen only) | Tetracyclines | NA | - | NA | >= 23 | - | < 23 | Đĩa: 30 µg • Nguồn: EUCAST v16.1 (24/06/2026) |
| Chloramphenicol | Miscellaneous agents | <= 0.001 | <= 8 (I - Liều cao) | > 8 | >= 50 | 22-49 | < 22 | Đĩa: 30 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |
| Trimethoprim-sulfamethoxazole | Miscellaneous agents | <= 0.001 | <= 4 (I - Liều cao) | > 4 | >= 50 | 17-49 | < 17 | Đĩa: 1.25-23.75 µg • EUCAST: I = Nhạy liều cao (tăng phơi nhiễm) • Nguồn: EUCAST v16.1 (24/06/2026) |


---

# Nhật ký Ca xử lý (Service Logs), Danh sách Máy Lắp Đặt (Installed Base) & Thư viện Tài liệu (145 PDF)
> Xuất từ bMX Clinical & Field Support Hub — Cập nhật: 2026-12-18
> Địa chỉ cổng web: https://ngoc220700-vietnam.github.io/bmx-support-hub/

## PHẦN 1: DANH SÁCH KHÁCH HÀNG & MÁY LẮP ĐẶT (INSTALLED BASE — 24 BỆNH VIỆN / 41 MÁY)

| STT | Bệnh viện / Đơn vị | Tỉnh | Hệ thống | Module | Phiên bản SW | S/N | Thẻ / Panel | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| 1 | Bệnh viện 211 | Gia Lai | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0120 | BTA 3D B.50 | - | - | - |
| 2 | Bệnh viện C Đà Nẵng | Đà Nẵng | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0120 | BTA 3D B.50 | - | - | - |
| 3 | Bệnh viện C Đà Nẵng | Đà Nẵng | VITEK 2 | SYS-VITEK 2C 0015 | VTK2 V10.00.0 | - | - | - |
| 4 | Bệnh viện Đa khoa Hải Châu | Đà Nẵng | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0060 | BTA 3D B.40 | - | - | - |
| 5 | Bệnh viện Đa khoa Khánh Hòa | Khánh Hòa | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0240 | BTA 3D B.50 | - | - | - |
| 6 | Bệnh viện Đa khoa khu vực miền núi phía Bắc Quảng Nam | Quảng Nam | VITEK 2 | SYS-VITEK 2C 0030 | VTK2 V9.04.4 | - | - | - |
| 7 | Bệnh viện Đa khoa Quảng Ngãi | Quảng Ngãi | VITEK 2 | SYS-VITEK 2C 0030 | VTK2 V9.04.4 | - | - | - |
| 8 | Bệnh viện Đa khoa Trung tâm tỉnh Gia Lai | Bình Định | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0120 | BTA 3D B.40 | - | - | - |
| 9 | Bệnh viện Đa khoa Trung tâm tỉnh Gia Lai | Bình Định | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0240 | BTA 3D B.50 | - | - | - |
| 10 | Bệnh viện Đa khoa Trung tâm tỉnh Gia Lai | Bình Định | FilmArray | SYS-FILMARRAY TORCH 1 | BIOFIRE TORCH V3.3.8.11 | - | - | Hệ thống Torch #1 |
| 11 | Bệnh viện Đa khoa Trung tâm tỉnh Gia Lai | Bình Định | FilmArray | SYS-FILMARRAY TORCH 1 | BIOFIRE TORCH V3.3.8.11 | - | - | Hệ thống Torch #2 |
| 12 | Bệnh viện Đa khoa vùng Tây Nguyên | Đắk Lắk | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0060 | BTA 3D B.50 | - | - | - |
| 13 | Bệnh viện Đà Nẵng | Đà Nẵng | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0120 | BTA 3D B.50 | - | - | - |
| 14 | Bệnh viện Đà Nẵng | Đà Nẵng | Stainer/Khác | SYS-PREVICOLOR | PREVI COLOR SW0314-03B | - | - | Máy nhuộm Gram tự động PREVI Color Gram |
| 15 | Bệnh viện Đà Nẵng | Đà Nẵng | Stainer/Khác | SYS-RAL TB STAINER | Ral 03.41 | - | - | Máy nhuộm lao tự động RAL TB Stainer |
| 16 | Bệnh viện Đà Nẵng | Đà Nẵng | VITEK 2 | SYS-VITEK 2C 0030 | VTK2 V10.00.0 | - | - | - |
| 17 | Bệnh viện Đà Nẵng | Đà Nẵng | VITEK 2 | SYS-VITEK 2C 0060 | VTK2 V10.00.0 | - | - | - |
| 18 | Bệnh viện Đại học Y Dược BMT | Đắk Lắk | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0120 | BTA 3D B.50 | - | - | - |
| 19 | Bệnh viện Gia Đình Đà Nẵng | Đà Nẵng | VITEK 2 | SYS-VITEK 2C 0030 | VTK2 V10.00.0 | - | - | - |
| 20 | Bệnh viện Nhiệt đới Khánh Hòa | Khánh Hòa | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0060 | BTA 3D B.50 | - | - | - |
| 21 | Bệnh viện Phụ sản - Nhi Đà Nẵng | Đà Nẵng | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0120 | BTA 3D B.50 | - | - | - |
| 22 | Bệnh viện Phụ sản - Nhi Đà Nẵng | Đà Nẵng | VITEK 2 | SYS-VITEK 2C 0060 | VTK2 V9.04.4 | - | - | - |
| 23 | Bệnh viện Quân Y 17 | Đà Nẵng | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0120 | BTA 3D B.50 | - | - | - |
| 24 | Bệnh viện quân y 268 | Huế | VIDAS | SYS-MiniVIDAS | MINIVIDAS 5.6.1 | - | - | - |
| 25 | Bệnh viện Thiện Hạnh | Đắk Lắk | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0120 | BTA 3D B.50 | - | - | - |
| 26 | Bệnh viện Trung ương Huế | Huế | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0060 | BTA 3D B.50 | - | - | - |
| 27 | Bệnh viện Trung ương Huế | Huế | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0240 | BTA 3D B.50 | - | - | - |
| 28 | Bệnh viện Trung ương Huế | Huế | FilmArray | SYS-FILMARRAY TORCH 1 | BIOFIRE TORCH V3.3.8.11 | - | - | Hệ thống Torch #1 |
| 29 | Bệnh viện Trung ương Huế | Huế | FilmArray | SYS-FILMARRAY TORCH 1 | BIOFIRE TORCH V3.3.8.11 | - | - | Hệ thống Torch #2 |
| 30 | Bệnh viện Trung ương Huế | Huế | MAESTRIA | SYS-MYLA-MAESTRIA | MYLA 4.9.1 | - | - | Middleware MYLA 4.9.1 |
| 31 | Bệnh viện Trung ương Huế | Huế | VITEK 2 | SYS-VITEK 2C 0060 | VTK2 V10.00.0 | - | - | Máy VITEK 2C #1 (V10.00.0) |
| 32 | Bệnh viện Trung ương Huế | Huế | VITEK 2 | SYS-VITEK 2C 0060 | VTK2 V9.04.4 | - | - | Máy VITEK 2C #2 (V9.04.4) |
| 33 | Bệnh viện trường ĐH Y Dược Huế | Huế | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0240 | BTA 3D B.50 | - | - | - |
| 34 | Bệnh viện trường ĐH Y Dược Huế | Huế | VITEK 2 | SYS-VITEK 2C 0030 | VTK2 V10.00.0 | - | - | - |
| 35 | Bệnh viện Vinmec Đà Nẵng | Đà Nẵng | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0060 | BTA 3D B.50 | - | - | - |
| 36 | Bệnh viện Vinmec Đà Nẵng | Đà Nẵng | VITEK 2 | SYS-VITEK 2C 0030 | VTK2 V9.04.4 | - | - | - |
| 37 | Bệnh viện Vinmec Nha Trang | Khánh Hòa | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0060 | BTA 3D B.50 | - | - | - |
| 38 | Phòng Khám Gia Đình Đà Nẵng | Đà Nẵng | VIDAS | SYS-VIDAS KUBE | VIDAS KUBE 1.3.4 | - | - | - |
| 39 | Phu Yen General Hospital | Phú Yên | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0060 | BTA 3D B.50 | - | - | - |
| 40 | Viện Pasteur Nha Trang | Khánh Hòa | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0060 | BTA 3D B.50 | - | - | - |
| 41 | Viện vệ sinh dịch tễ Tây Nguyên | Đắk Lắk | BACT/ALERT 3D | SYS-BacT/ALERT 3D 0060 | BTA 3D B.50 | - | - | - |

## PHẦN 2: NHẬT KÝ CA XỬ LÝ THỰC TẾ (SERVICE LOGS — 6 CA)

### [2026-12-11] BV Miền Núi Phía Bắc Quảng Nam — VITEK 2 (Troubleshooting)
- **Trạng thái:** resolved | **Thời lượng:** 1 giờ
- **Tóm tắt sự cố:** Lỗi Card Terminated
- **Chi tiết xử lý:** Nhờ KS hướng dẫn vệ sinh máy

### [2026-12-10] BV Đà Nẵng — BACT/ALERT 3D (BACT/ALERT® 3D (120 / 240 / Select)) (Troubleshooting)
- **Trạng thái:** resolved | **Thời lượng:** 1 giờ
- **Tóm tắt sự cố:** MÁY LỖI NGUỒN
- **Chi tiết xử lý:** Tắt nguồn bật lại máy xài ok

### [2026-12-10] BV Đà Nẵng — BACT/ALERT 3D (Troubleshooting)
- **Trạng thái:** resolved | **Thời lượng:** 1 giờ
- **Tóm tắt sự cố:** HD XEM THÔNG TIN CHAI

### [2026-12-03] BV Sản Nhi ĐN — BACT/ALERT 3D (Troubleshooting)
- **Trạng thái:** resolved | **Thời lượng:** 1 giờ
- **Tóm tắt sự cố:** Cho chai vào ô đang QC
- **Chi tiết xử lý:** Hướng dẫn KH fix lỗi QC

### [2026-12-02] BV Sản Nhi ĐN — BACT/ALERT 3D (Troubleshooting)
- **Trạng thái:** resolved | **Thời lượng:** 1 giờ
- **Tóm tắt sự cố:** LỖI RÚT NHẦM CHAI
- **Chi tiết xử lý:** Hướng dẫn KH rút chai đúng & nạp chai rút nhầm

### [2026-12-01] BVTW Huế CS2 — VITEK 2 (Troubleshooting)
- **Trạng thái:** resolved | **Thời lượng:** 1 giờ
- **Tóm tắt sự cố:** LỖI MẤT KẾT NỐI
- **Chi tiết xử lý:** Hướng dẫn KH kết nối lại với web page

## PHẦN 3: DANH MỤC THƯ VIỆN MANUAL, SERVICE MANUAL & IFU HÓA CHẤT (145 TÀI LIỆU PDF)

### VITEK® 2 / COMPACT PRO (30 PDF)
- **[quick_guide] Quick Guide VITEK 2 Compact** | Model: *VITEK® 2 Compact* | Phiên bản: `V2C` (2024) — Hướng dẫn thao tác nhanh VITEK 2 Compact | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/quick-guide-v2c.pdf
- **[quick_guide] Quy trình xác nhận phương pháp máy ID & AST VITEK 2** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `2023` (2023) — Hướng dẫn xác nhận giá trị sử dụng ID & AST trên VITEK 2 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/quy-trinh-xac-nhan-pp-vitek2.pdf
- **[quick_guide] Verification Guide — VITEK 2** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `EN` (2023) — Tài liệu thẩm định phương pháp VITEK 2 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/verification-vitek2.pdf
- **[reagent_ifu] IFU Thẻ định danh VITEK 2 GN (Gram âm)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `ID GN` (2025) — Reagent IFU — Thẻ định danh trực khuẩn Gram âm | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-gn.pdf
- **[reagent_ifu] IFU Thẻ định danh VITEK 2 GP (Gram dương)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `ID GP` (2025) — Reagent IFU — Thẻ định danh cầu khuẩn Gram dương | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-gp.pdf
- **[reagent_ifu] IFU Thẻ kháng nấm đồ VITEK 2 AST-YS08 (Yeast)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `AST-YS08` (2025) — Reagent IFU — Thẻ kháng nấm men AST-YS08 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-ast-ys08.pdf
- **[reagent_ifu] IFU Thẻ kháng sinh đồ VITEK 2 AST-GN67** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `AST-GN67` (2025) — Reagent IFU — Thẻ AST-GN67 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-ast-gn67.pdf
- **[reagent_ifu] IFU Thẻ kháng sinh đồ VITEK 2 AST-GP67** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `AST-GP67` (2025) — Reagent IFU — Thẻ AST-GP67 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-ast-gp67.pdf
- **[reagent_ifu] IFU Thẻ kháng sinh đồ VITEK 2 AST-N415** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `AST-N415 (423934)` (2025) — Reagent IFU — Thẻ AST-N415 (REF# 423934) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-ast-n415.pdf
- **[reagent_ifu] IFU Thẻ kháng sinh đồ VITEK 2 AST-N438** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `AST-N438` (2025) — Reagent IFU — Thẻ AST-N438 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-ast-n438.pdf
- **[reagent_ifu] IFU Thẻ kháng sinh đồ VITEK 2 AST-N439** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `AST-N439 (424501)` (2025) — Reagent IFU — Thẻ AST-N439 (REF# 424501) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-ast-n439.pdf
- **[reagent_ifu] IFU Thẻ kháng sinh đồ VITEK 2 AST-ST03 (Streptococcus)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `AST-ST03` (2025) — Reagent IFU — Thẻ AST-ST03 cho Streptococcus | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-ast-st03.pdf
- **[reagent_ifu] Package Insert / IFU Thẻ kháng sinh đồ VITEK® 2 AST-N443 (REF 424541)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `AST-N443 (062412-01 | REF 424541)` (2023) — Reagent IFU chính hãng (EN — dùng nút Dịch VI để đọc song ngữ). Lưu ý: REF 424541 thuộc phạm vi theo dõi FA-TWD-000064 (cza02n/ipm05n/ipr01n) & FA-TWD-000045-1 (cs02n Colistin). | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-ast-n443.pdf
- **[reagent_ifu] Package Insert / IFU Thẻ VITEK 2 AST-N428** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `AST-N428 (424320)` (2025) — Reagent IFU — Thẻ AST-N428 (REF# 424320) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/ifu/ifu-ast-n428.pdf
- **[service_manual] VITEK 2 Systems — Service Documentation** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `Service Doc` (2024) — Tài liệu kỹ thuật & sửa chữa Service Documentation VITEK 2 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/vitek2-systems-service-doc.pdf
- **[service_manual] VITEK® 2 Compact — Service Manual (049293-03, 2026)** | Model: *VITEK® 2 Compact* | Phiên bản: `049293-03 (CSN 2024-803-2)` (2026) — Service Manual chính thức mới nhất từ GCS Portal dành riêng cho Model VITEK® 2 Compact | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/vitek2-compact-service-manual-049293-03.pdf
- **[service_manual] VITEK® COMPACT PRO — Service Manual (062903-03)** | Model: *VITEK® COMPACT PRO* | Phiên bản: `062903-03` (2026) — Service Manual chính thức từ GCS Portal dành riêng cho Model thế hệ mới VITEK® COMPACT PRO | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/vitek-compact-pro-service-manual-062903-03.pdf
- **[tech_bulletin] [CSN 2026-1213-1] VITEK® Systems — Oxacillin & Cefoxitin Screen ISO Evaluation** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `CSN 2026-1213-1 (FA-048197)` (2026) — Đánh giá theo ISO cho Oxacillin & Cefoxitin Screen trên VITEK 2 (Customer Letter BMX.2.007546, Hạn đóng 23/10/2026) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1213-1-oxacillin-cefoxitin-iso.pdf
- **[tech_bulletin] [CSN 2026-1398-0] Thư gửi khách hàng VITEK 2 — Cập nhật IFU 8 mã thẻ AST** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `CSN 2026-1398-0` (2026) — Thư thông báo cập nhật phiên bản IFU mới theo IVDR | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1398-0-vitek2-ifu.pdf
- **[tech_bulletin] [FSCA FA-TWD-000064] Field Action Notification (Internal English Full Doc)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `FA-TWD-000064 (EN)` (2026) — Bản Field Action Notification tiếng Anh đầy đủ (Hazard Assessment & Required Actions) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/fsca-fa-twd-000064-en.pdf
- **[tech_bulletin] [FSCA FA-TWD-000064] Thư gửi khách hàng VITEK 2 AST GN (Tiếng Việt - Bản rà soát)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `FA-TWD-000064 (VN)` (2026) — Thư thông báo an toàn khẩn cấp tiếng Việt kèm Phụ lục A | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/fsca-fa-twd-000064-vn.pdf
- **[tech_bulletin] CSN 2026-1272-0 — VITEK® 2 Systems: Implementation of EUCAST 2026 Breakpoint Changes (NYV)** | Model: *VITEK® 2 Compact / VITEK® COMPACT PRO / Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `CSN 2026-1272-0 (FA-050035)` (2026) — Hướng dẫn triển khai tùy chọn điểm gãy EUCAST 2026 trên VITEK® 2 (yêu cầu ≥ v8.01, kèm BMX.2.009499) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1272-0-vitek2-eucast-2026-breakpoints.pdf
- **[tech_bulletin] CSN 2026-1315-0 — Áp dụng thay đổi Breakpoint CLSI M100-Ed36 (2026) trên VITEK® 2 / COMPACT PRO (BMX.2.016821)** | Model: *VITEK® 2 Compact / VITEK® COMPACT PRO / Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `CSN 2026-1315-0 | BMX.2.016821 (2026-05)` (2026) — Phụ lục 1 (Bảng 1–3: sxt01n Streptococcus β-hemolytic Skin/Soft tissue; an03n/gm02n/tm02n Acinetobacter sẵn sàng cấu hình; an01n/gm01n/tm01n ngừng đánh giá), Phụ lục 2 (Hướng dẫn cấu hình Custom Parameter Set & Breakpoints trong AES), Phụ lục 3 (Cấu hình chi tiết sxt01n & XÓA site Other). | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/csn-2026-1315-0-clsi-2026-vitek2-breakpoints.pdf
- **[tech_bulletin] CSN 2026-1315-0 — VITEK® 2: Implementation of 2026 CLSI Breakpoint Changes (Pending Evaluation)** | Model: *VITEK® 2 Compact / VITEK® COMPACT PRO / Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `CSN 2026-1315-0 (FA-052800)` (2026) — Hướng dẫn triển khai tùy chọn điểm gãy CLSI 2026 trên VITEK® 2 (yêu cầu ≥ v8.01, kèm BMX.2.016821) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1315-0-vitek2-clsi-2026-breakpoints.pdf
- **[tech_bulletin] CSN 2026-1456-0 — VITEK® COMPACT PRO: Vacuum Pump Wiring Inspection** | Model: *VITEK® COMPACT PRO* | Phiên bản: `CSN 2026-1456-0` (2026) — Cảnh báo kiểm tra cách điện dây nguồn bơm chân không VITEK® COMPACT PRO khi lắp mới & PM (thay P/N 6208834 nếu hỏng) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1456-0-vitek-compact-pro-vacuum-pump-wiring.pdf
- **[tech_bulletin] FSCA FA-TWD-000045-1 / CSN 2025-1149-0 — VITEK® 2 False Resistant Colistin (cs02n)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `CSN 2025-1149-0 (FA-043097)` (2025) — Kết luận điều tra kháng giả Colistin (cs02n) trên 23 mã thẻ AST GN VITEK® 2 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/fsca-fa-043097-csn-2025-1149-0-vitek2-colistin-cs02n.pdf
- **[user_manual] VITEK 2 Compact Instrument User Manual (2025-08)** | Model: *VITEK® 2 Compact* | Phiên bản: `Rev 04 (040436-04)` (2025) — Hướng dẫn sử dụng thiết bị VITEK 2 Compact chính thức | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/vitek2-compact-instrument-um-2025.pdf
- **[user_manual] VITEK 2 Systems Software User Manual (v10.0)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `v10.0` (2023) — Hướng dẫn phần mềm VITEK 2 Systems phiên bản 10.0 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/vitek2-systems-software-um-10.0.pdf
- **[user_manual] VITEK 2 Systems Web Software User Manual (v10.0)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `v10.0 (045555-03)` (2023) — Hướng dẫn giao diện Web VITEK 2 Systems 10.0 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/vitek2-web-software-um-10.0.pdf
- **[user_manual] VITEK 2 Update Instructions Supplement (v9.04)** | Model: *Dùng chung (Phần mềm & Thẻ ID/AST)* | Phiên bản: `v9.04 (060762-01)` (2022) — Phụ lục hướng dẫn cập nhật phần mềm 9.04 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitek2/vitek2-update-instructions-9.04.pdf

### BACT/ALERT® 3D (15 PDF)
- **[quick_guide] Hướng dẫn sử dụng nhanh máy cấy máu BACT/ALERT 3D (VN)** | Model: *BACT/ALERT® 3D (120 / 240 / Select)* | Phiên bản: `Tiếng Việt` (2024) — Tài liệu HDSD nhanh tiếng Việt | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/hdsd-nhanh-bta-3d-vn.pdf
- **[quick_guide] Quick Guide BACT/ALERT 3D** | Model: *BACT/ALERT® 3D (120 / 240 / Select)* | Phiên bản: `3D` (2024) — Quick Guide BACT/ALERT 3D | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/quick-guide-3d.pdf
- **[quick_guide] Quick Guide BACT/ALERT 3D 60** | Model: *BACT/ALERT® 3D 60* | Phiên bản: `3D 60` (2024) — Quick Guide BACT/ALERT 3D 60 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/quick-guide-3d60.pdf
- **[reagent_ifu] IFU Chai cấy máu hiếu khí BACT/ALERT FA Plus** | Model: *Dùng chung (Chai cấy máu & Mã lỗi)* | Phiên bản: `FA Plus` (2024) — Reagent IFU — Chai cấy máu hiếu khí người lớn FA Plus (dùng cho 3D & VIRTUO) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/ifu/ifu-fa-plus.pdf
- **[reagent_ifu] IFU Chai cấy máu kỵ khí BACT/ALERT FN Plus** | Model: *Dùng chung (Chai cấy máu & Mã lỗi)* | Phiên bản: `FN Plus` (2024) — Reagent IFU — Chai cấy máu kỵ khí FN Plus (dùng cho 3D & VIRTUO) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/ifu/ifu-fn-plus.pdf
- **[reagent_ifu] IFU Chai cấy máu nhi khoa BACT/ALERT PF Plus** | Model: *Dùng chung (Chai cấy máu & Mã lỗi)* | Phiên bản: `PF Plus` (2024) — Reagent IFU — Chai cấy máu nhi khoa PF Plus (dùng cho 3D & VIRTUO) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/ifu/ifu-pf-plus.pdf
- **[service_manual] BACT/ALERT 3D 60 Service Manual** | Model: *BACT/ALERT® 3D 60* | Phiên bản: `452501-2EN1 (INFO 3146)` (2020) — Tài liệu kỹ thuật sửa chữa BACT/ALERT 3D 60 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/bta-3d-60-service-manual.pdf
- **[service_manual] BACT/ALERT® 3D — Preventive Maintenance Procedure (514692-6EN1)** | Model: *BACT/ALERT® 3D (120 / 240 / Select)* | Phiên bản: `514692-6EN1` (2025) — Quy trình bảo dưỡng phòng ngừa (PM) chính thức cho hệ thống BACT/ALERT® 3D | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/bta-3d-pm-procedure-514692-6en1.pdf
- **[service_manual] BACT/ALERT® 3D — Pulley Alignment Tool & Procedure (DN24-005)** | Model: *BACT/ALERT® 3D (120 / 240 / Select)* | Phiên bản: `DN24-005` (2024) — Hướng dẫn kỹ thuật sử dụng dụng cụ cân chỉnh puly/dây đai (Pulley Alignment) trên BACT/ALERT® 3D | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/bta-3d-dn24-005-pulley-alignment-tool.pdf
- **[tech_bulletin] BACT/ALERT False Negative Troubleshooting Guide** | Model: *Dùng chung (Chai cấy máu & Mã lỗi)* | Phiên bản: `Troubleshooting Guide` (2024) — Hướng dẫn xử lý âm tính giả trên hệ thống cấy máu BACT/ALERT | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/bta-false-negative-ts-guide.pdf
- **[tech_bulletin] Bảng mã lỗi BACT/ALERT 3D (Error Code Reference)** | Model: *Dùng chung (Chai cấy máu & Mã lỗi)* | Phiên bản: `Error Codes` (2024) — Danh mục mã lỗi phục vụ Troubleshooting nhanh | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/bta-error-codes.pdf
- **[tech_bulletin] CRM 2025-1110-1 — Non-Viable Nucleic Acid Interference (BIOFIRE® BCID2 + BACT/ALERT® FA PLUS)** | Model: *Dùng chung (Chai cấy máu & Mã lỗi)* | Phiên bản: `CSN 2025-1110-1 (FA-045051)` (2026) — Nhiễu DNA vi khuẩn không sống Enterobacterales trên chai FA PLUS Lot 0004103586 khi chạy BIOFIRE® BCID2 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2025-1110-1-bcid2-bactalert-false-positive.pdf
- **[user_manual] BACT/ALERT 3D Bottle Authentication Supplement (B.50)** | Model: *Dùng chung (Chai cấy máu & Mã lỗi)* | Phiên bản: `514956-1EN1` (2016) — Phụ lục hướng dẫn xác thực chai cấy máu B.50 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/bta-3d-bottle-auth-supplement.pdf
- **[user_manual] BACT/ALERT 3D DualT User Manual (B.50)** | Model: *BACT/ALERT® 3D (120 / 240 / Select)* | Phiên bản: `DualT B.50 (514820)` (2015) — Hướng dẫn sử dụng BACT/ALERT 3D DualT | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/bta-3d-dualt-um-b50.pdf
- **[user_manual] BACT/ALERT 3D User Manual (B.50)** | Model: *BACT/ALERT® 3D (120 / 240 / Select)* | Phiên bản: `B.50 (514818-1EN1)` (2015) — Hướng dẫn sử dụng BACT/ALERT 3D phiên bản B.50 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/bactalert3d/bta-3d-user-manual-b50.pdf

### BACT/ALERT® VIRTUO® (10 PDF)
- **[service_manual] BACT/ALERT VIRTUO Service Manual (Rel 3.1)** | Phiên bản: `Rel 3.1 (044439-08)` (2023) — Tài liệu kỹ thuật sửa chữa Service Manual VIRTUO 3.1 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/virtuo/virtuo-service-manual-rel31.pdf
- **[service_manual] VIRTUO Release 3.1 Update Instructions** | Phiên bản: `061958-03` (2023) — Hướng dẫn nâng cấp phần mềm VIRTUO lên 3.1 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/virtuo/virtuo-update-instructions-31.pdf
- **[service_manual] VIRTUO Service Manual — BCI Connect** | Phiên bản: `053080-04` (2023) — Cấu hình kết nối BCI Connect | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/virtuo/virtuo-bci-connect.pdf
- **[service_manual] VIRTUO Service Manual — BCI Connect LIS Connectivity** | Phiên bản: `053826-02` (2023) — Hướng dẫn kết nối LIS cho VIRTUO | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/virtuo/virtuo-bci-lis-connectivity.pdf
- **[service_manual] VIRTUO Setup and Configuration Guide (Rel 3.1)** | Phiên bản: `044139-14` (2023) — Hướng dẫn cài đặt & cấu hình VIRTUO 3.1 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/virtuo/virtuo-setup-config-guide.pdf
- **[tech_bulletin] CSN 2023-244-0 — BACT/ALERT Troubleshooting Forms** | Phiên bản: `CSN 2023-244-0` (2023) — Biểu mẫu thu thập thông tin xử lý sự cố BACT/ALERT | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/virtuo/csn-2023-244-0-troubleshooting-forms.pdf
- **[tech_bulletin] CSN 2023-282-D — VIRTUO Release 3.1 Update Wave 4 Launch** | Phiên bản: `CSN 2023-282-D` (2023) — Thông báo cập nhật VIRTUO Release 3.1 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/virtuo/csn-2023-282-d-rel31-launch.pdf
- **[tech_bulletin] CSN 2025-1066-1 — BACT/ALERT® VIRTUO® Rack Red LED Manual Screening (DN25-013A)** | Phiên bản: `CSN 2025-1066-1 (DN25-013A)` (2026) — Hướng dẫn sàng lọc đèn LED đỏ gây dương tính giả sớm ~1.1h trên VIRTUO R3.1 & cập nhật tem lô Rack 2025-Q4+ | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2025-1066-1-virtuo-rack-red-led-screening.pdf
- **[tech_bulletin] CSN 4777-1 — VIRTUO Handling Duplicate Bottle IDs** | Phiên bản: `CSN 4777-1` (2023) — Xử lý lỗi trùng mã vạch chai (Duplicate Bottle ID) trên VIRTUO | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/virtuo/csn-4777-1-duplicate-bottle-ids.pdf
- **[user_manual] BACT/ALERT VIRTUO System User Manual (Rel 3.1)** | Phiên bản: `Rel 3.1 (050574-02)` (2022) — Hướng dẫn sử dụng BACT/ALERT VIRTUO bản Release 3.1 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/virtuo/virtuo-system-um-rel31.pdf

### BIOFIRE® FILMARRAY® (29 PDF)
- **[quick_guide] BIOFIRE FilmArray — Tổng quan tất cả các Panel xét nghiệm (Brochure)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `All Panels` (2024) — Danh mục tác nhân trên tất cả các panel BIOFIRE | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/biofire-all-panels-brochure.pdf
- **[quick_guide] BIOFIRE® FILMARRAY® — Additional Control Failure FAQ (FAQ 16253)** | Model: *BIOFIRE® FILMARRAY® 2.0 / BIOFIRE® FILMARRAY® Torch / Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `FAQ 16253` (2021) — Hướng dẫn phân tích & xử lý chuyên sâu các trường hợp thất bại Chứng nội (Control Failure / Shifted Tm) từ GCS Portal. | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/biofire-control-failure-faq-16253.pdf
- **[quick_guide] BIOFIRE® FILMARRAY® 2.0 & Torch — LIS Interface Checklist (FLM2-PRT-0251 Rev 5)** | Model: *BIOFIRE® FILMARRAY® Torch / BIOFIRE® FILMARRAY® 2.0* | Phiên bản: `FLM2-PRT-0251 Rev 5` (2025) — Checklist cấu hình & kiểm tra kết nối LIS cho FilmArray 2.0 và FilmArray Torch | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-lis-interface-checklist-flm2-prt-0251.pdf
- **[quick_guide] Quick Guide Panel BIOFIRE BCID2 (VN)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `BCID2 QG` (2024) — Hướng dẫn thao tác nhanh túi Pouch BCID2 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/qg-bcid2-vi.pdf
- **[quick_guide] Quick Guide Panel BIOFIRE GI (VN)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `GI QG` (2024) — Hướng dẫn thao tác nhanh túi Pouch GI | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/qg-gi-vi.pdf
- **[quick_guide] Quick Guide Panel BIOFIRE JI (VN)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `JI QG` (2024) — Hướng dẫn thao tác nhanh túi Pouch JI | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/qg-ji-vi.pdf
- **[quick_guide] Quick Guide Panel BIOFIRE ME (VN)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `ME QG` (2024) — Hướng dẫn thao tác nhanh túi Pouch ME | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/qg-me-vi.pdf
- **[quick_guide] Quick Guide Panel BIOFIRE Pneumonia (VN)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `Pneumonia QG` (2024) — Hướng dẫn thao tác nhanh túi Pouch Pneumonia | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/qg-pneumonia-vi.pdf
- **[quick_guide] Quick Guide Panel BIOFIRE RP2.1plus (VN)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `RP2.1plus QG` (2024) — Hướng dẫn thao tác nhanh túi Pouch RP2.1plus | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/qg-rp21plus-vi.pdf
- **[reagent_ifu] IFU Panel BIOFIRE BCID2 — Nhiễm khuẩn huyết (Tiếng Việt)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `BCID2 (BFR0001-0803)` (2024) — Reagent IFU — Panel định danh cấy máu dương tính BCID2 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/ifu/ifu-bcid2-vi.pdf
- **[reagent_ifu] IFU Panel BIOFIRE GI — Tiêu hóa (Tiếng Việt)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `GI (BFR0000-2531)` (2024) — Reagent IFU — Panel đường tiêu hóa GI | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/ifu/ifu-gi-vi.pdf
- **[reagent_ifu] IFU Panel BIOFIRE JI — Nhiễm khuẩn khớp (Tiếng Việt)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `JI (BFR0001-7053)` (2024) — Reagent IFU — Panel dịch khớp Joint Infection | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/ifu/ifu-ji-vi.pdf
- **[reagent_ifu] IFU Panel BIOFIRE ME — Viêm màng não/não (Tiếng Việt)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `ME (BFR0000-2534)` (2024) — Reagent IFU — Panel dịch não tủy Meningitis/Encephalitis | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/ifu/ifu-me-vi.pdf
- **[reagent_ifu] IFU Panel BIOFIRE Pneumonia — Viêm phổi (Tiếng Việt)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `Pneumonia (RFIT-PRT-1014)` (2024) — Reagent IFU — Panel viêm phổi bán định lượng Pneumonia | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/ifu/ifu-pneumonia-vi.pdf
- **[reagent_ifu] IFU Panel BIOFIRE RP2.1plus — Hô hấp trên (Tiếng Việt)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `RP2.1plus (BFR0000-9346)` (2024) — Reagent IFU — Panel đường hô hấp RP2.1plus | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/ifu/ifu-rp21plus-vi.pdf
- **[service_manual] BIOFIRE FilmArray Torch — Operator / Engineering Manual (EN)** | Model: *BIOFIRE® FILMARRAY® Torch* | Phiên bản: `Torch EM-EN` (2024) — Tài liệu vận hành & kỹ thuật FilmArray Torch | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-torch-em-en.pdf
- **[service_manual] BIOFIRE® & FILMARRAY® — Instrument Failure Handling Process & Troubleshooting (CSN 2023-238-1)** | Model: *BIOFIRE® FILMARRAY® Torch / BIOFIRE® FILMARRAY® 2.0* | Phiên bản: `CSN 2023-238-1 (2026-03)` (2026) — Quy trình chuẩn FSE xử lý lỗi thiết bị & Troubleshooting cho cả FilmArray Torch và FilmArray 2.0 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-failure-handling-troubleshooting-2023-238-1.pdf
- **[service_manual] BIOFIRE® FILMARRAY® — HL7 Interface Driver Development Guide (BFR0001-2529 Rev 5)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `BFR0001-2529 Rev 5` (2025) — Đặc tả giao thức HL7 chính thức để kết nối hệ thống BIOFIRE® FILMARRAY® với LIS / Middleware | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-hl7-driver-dev-guide-bfr0001-2529.pdf
- **[service_manual] BIOFIRE® FILMARRAY® 2.0 — Windows 10 Technical Note (BFR0000-5926 / CSN 4761-1)** | Model: *BIOFIRE® FILMARRAY® 2.0* | Phiên bản: `BFR0000-5926 (CSN 4761-1)` (2021) — Ghi chú kỹ thuật triển khai, cấu hình & xử lý sự cố máy tính Windows 10 dành riêng cho hệ thống BIOFIRE® FILMARRAY® 2.0. | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-20-win10-tech-note-bfr0000-5926.pdf
- **[service_manual] BIOFIRE® FILMARRAY® Torch — Computer Base Field Service Manual (069765 R05 A)** | Model: *BIOFIRE® FILMARRAY® Torch* | Phiên bản: `069765 R05 A (CSN 2026-1352-0)` (2026) — Tài liệu Service Manual chính thức mới nhất từ GCS Portal cho hệ thống BIOFIRE® FILMARRAY® Torch (Computer Base) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-torch-service-manual-069765-r05a.pdf
- **[service_manual] BIOFIRE® Master Error Codes Procedure — Catalog Profiles AA8/CA8/CC9/B46 (055852 Rev 06.A)** | Model: *BIOFIRE® FILMARRAY® 2.0 / BIOFIRE® FILMARRAY® Torch / Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `055852 Rev 06.A (2026-02)` (2026) — Quy trình mã lỗi chính thức của bioMérieux GCS Portal (2026-02) cho toàn hệ thống BIOFIRE: FilmArray 2.0 (CA8), Torch (CC9), Core Software (AA8) & Reagent/Pouch (B46). | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/biofire-error-codes-procedure-055852-rev06a.pdf
- **[tech_bulletin] BIOFIRE® & VILINK® — VILINK Configuration for BIOFIRE Systems (CSN 2024-739-2)** | Model: *Dùng chung (Panels IFU / LIS / VILINK)* | Phiên bản: `CSN 2024-739-2` (2025) — Thông báo kỹ thuật hướng dẫn cấu hình kết nối VILINK từ xa cho các hệ thống BIOFIRE | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-vilink-config-csn-2024-739-2.pdf
- **[tech_bulletin] CRM 2025-1050-1 — BIOFIRE® TORCH Barcode Scanner Field Error Guidance** | Model: *BIOFIRE® FILMARRAY® Torch* | Phiên bản: `CRM 2025-1050-1 (2026-04)` (2026) — Hướng dẫn xử lý lỗi đầu đọc mã vạch hiện trường (Barcode Scanner Field Error) dành riêng cho BIOFIRE® FILMARRAY® Torch. | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-torch-barcode-error-crm-2025-1050-1.pdf
- **[tech_bulletin] CRM 2025-1050-1 — BIOFIRE® TORCH® Barcode Scanner Field Error Guidance** | Model: *BIOFIRE® FILMARRAY® Torch* | Phiên bản: `CSN 2025-1050-1 (FA-049555)` (2026) — Xử lý lỗi đầu đọc mã vạch CR8073/CR8013 trên Torch (tắt Fast Startup, mã CC004969_09, thay FRU 6209807) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2025-1050-1-biofire-torch-barcode-scanner.pdf
- **[tech_bulletin] CSN 2023-434-C — FILMARRAY® System Software 2023 Release (FSS 2023)** | Model: *BIOFIRE® FILMARRAY® 2.0 / BIOFIRE® FILMARRAY® Torch* | Phiên bản: `CSN 2023-434-C (2024-10)` (2024) — Tài liệu phát hành & nâng cấp phần mềm FILMARRAY® System Software 2023 (FSS 2023) cho cả FilmArray 2.0 và Torch. | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-fss-2023-release-csn-2023-434-c.pdf
- **[tech_bulletin] CSN 2026-1400-0 — BIOFIRE® Systems Preventative Maintenance Technical Note** | Model: *BIOFIRE® FILMARRAY® 2.0 / BIOFIRE® FILMARRAY® Torch* | Phiên bản: `CSN 2026-1400-0 (2026)` (2026) — Thông báo kỹ thuật GCS Portal về quy trình bảo dưỡng phòng ngừa (PM) cho hệ thống BIOFIRE® FILMARRAY® 2.0 & Torch. | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/biofire-pm-tech-note-csn-2026-1400-0.pdf
- **[user_manual] BIOFIRE FilmArray Torch — Hướng dẫn sử dụng (Tiếng Việt)** | Model: *BIOFIRE® FILMARRAY® Torch* | Phiên bản: `Torch VN` (2024) — User Manual máy FilmArray Torch bản Tiếng Việt | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-torch-um-vn.pdf
- **[user_manual] BIOFIRE® FILMARRAY® 2.0 — Hướng dẫn sử dụng Tiếng Việt (ITI0025-11)** | Model: *BIOFIRE® FILMARRAY® 2.0* | Phiên bản: `ITI0025-11 (2026-07)` (2026) — Operator's Manual chính hãng Tiếng Việt mới nhất cho BIOFIRE® FILMARRAY® 2.0 (từ bioMérieux Resource Center, Jul 2026) — đầy đủ quy trình vận hành, bảo trì & bảng mã lỗi chẩn đoán. | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-20-um-vi-iti0025-11.pdf
- **[user_manual] BIOFIRE® FILMARRAY® 2.0 — Operator's Manual CE IVD (EN — ITI0025-11)** | Model: *BIOFIRE® FILMARRAY® 2.0* | Phiên bản: `ITI0025-11 (2026-07)` (2026) — Official English CE IVD Operator's Manual for BIOFIRE® FILMARRAY® 2.0 (Resource Center, Jul 2026) — full Troubleshooting & Diagnostic Error Codes. | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/filmarray/filmarray-20-um-en-iti0025-11.pdf

### VIDAS® (15 PDF)
- **[quick_guide] Hướng dẫn sử dụng nhanh máy VIDAS (VN)** | Model: *VIDAS® / miniVIDAS®* | Phiên bản: `Tiếng Việt` (2024) — Hướng dẫn vận hành nhanh VIDAS tiếng Việt | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/hdsd-nhanh-vidas-vn.pdf
- **[quick_guide] Quick Guide miniVIDAS** | Model: *VIDAS® / miniVIDAS®* | Phiên bản: `miniVIDAS` (2024) — Quick Guide miniVIDAS | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/quick-guide-minividas.pdf
- **[quick_guide] Quick Guide VIDAS** | Model: *VIDAS® / miniVIDAS®* | Phiên bản: `VIDAS` (2024) — Quick Guide VIDAS | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/quick-guide-vidas.pdf
- **[quick_guide] Quick Guide VIDAS 3** | Model: *VIDAS® 3* | Phiên bản: `VIDAS 3` (2024) — Quick Guide hệ thống VIDAS 3 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/quick-guide-vidas3.pdf
- **[quick_guide] Quick Guide VIDAS PC Software** | Model: *VIDAS® / miniVIDAS®* | Phiên bản: `VIDAS PC` (2024) — Hướng dẫn nhanh phần mềm VIDAS PC | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/quick-guide-vidas-pc.pdf
- **[service_manual] VIDAS® KUBE™ — BCI LIS Service Documentation (063182-06)** | Model: *VIDAS® KUBE™* | Phiên bản: `063182-06` (2026) — Tài liệu kỹ thuật kết nối BCI LIS cho hệ thống VIDAS® KUBE™ (Mar 2026) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/vidas-kube-bci-lis-063182-06.pdf
- **[service_manual] VIDAS® KUBE™ — Computer & Software Service Manual (062661-08)** | Model: *VIDAS® KUBE™* | Phiên bản: `062661-08` (2026) — Tài liệu kỹ thuật máy tính, cơ sở dữ liệu & phần mềm VIDAS® KUBE™ (Feb 2026) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/vidas-kube-software-sm-062661-08.pdf
- **[service_manual] VIDAS® KUBE™ — Instrument Service Manual (062660-05)** | Model: *VIDAS® KUBE™* | Phiên bản: `062660-05` (2026) — Tài liệu kỹ thuật sửa chữa & bảng mã lỗi thiết bị VIDAS® KUBE™ (Jun 2026) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/vidas-kube-instrument-sm-062660-05.pdf
- **[service_manual] VIDAS® KUBE™ — Preventive Maintenance Procedure (062663-08)** | Model: *VIDAS® KUBE™* | Phiên bản: `062663-08` (2026) — Quy trình bảo trì phòng ngừa (PM) chính hãng cho VIDAS® KUBE™ (Jun 2026) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/vidas-kube-pm-062663-08.pdf
- **[tech_bulletin] CSN 2025-1123-0 — VIDAS® KUBE™ (REF 423905): Pressure Detection Errors (C010-520 / C009-522)** | Model: *VIDAS® KUBE™* | Phiên bản: `CSN 2025-1123-0 (FA-042122)` (2025) — Hướng dẫn bổ sung quản lý lỗi áp suất C010-520 & C009-522 trên hệ thống VIDAS® KUBE™ | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2025-1123-0-vidas-kube-pressure-detection.pdf
- **[tech_bulletin] CSN 2026-1286-1 — VIDAS® KUBE™ & VIDAS® 3: Smart Pump Maintenance Update (O-Rings 3 Years)** | Model: *VIDAS® KUBE™ / VIDAS® 3* | Phiên bản: `CSN 2026-1286-1 (Rev 1)` (2026) — Cập nhật PM 3 năm thay 14 gioăng O-Ring cảm biến áp suất bơm (KUBE Ref 6210230 / VIDAS 3 Ref 6210080) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1286-1-vidas-kube-smart-pump-maintenance.pdf
- **[tech_bulletin] FSCA FA-TWD-000041 / CSN 2025-1055-0 — VIDAS® KUBE™ HIV DUO AG/AB Corrupted MLE (REF 424480)** | Model: *VIDAS® KUBE™* | Phiên bản: `CSN 2025-1055-0 (FA-039394)` (2025) — Phát hành gói PTC HIV-1.9-bmxpackage sửa lỗi hỏng MLE chạy song song HIV & HIV5 trên VIDAS® KUBE™ | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/fsca-2025-1055-0-vidas-kube-hiv-duo-corrupted-mle.pdf
- **[user_manual] VIDAS® KUBE™ — Hướng dẫn sử dụng (User Manual Tiếng Việt, 058677-03)** | Model: *VIDAS® KUBE™* | Phiên bản: `058677-03 (VI)` (2025) — Hướng dẫn sử dụng chính thức VIDAS® KUBE™ Clinical Use bản Tiếng Việt mới nhất (Oct 2025) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/vidas-kube-um-058677-03-vi.pdf
- **[user_manual] VIDAS® KUBE™ — User Manual (English, 058677-03)** | Model: *VIDAS® KUBE™* | Phiên bản: `058677-03 (EN)` (2025) — Official VIDAS® KUBE™ Clinical Use User Manual (Oct 2025, EN) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/vidas-kube-um-058677-03-en.pdf
- **[user_manual] VIDAS® KUBE™ — VIDAS OPTIC CLEAN Supplement (424393)** | Model: *VIDAS® KUBE™* | Phiên bản: `060349-01` (2022) — Phụ lục hướng dẫn sử dụng bộ vệ sinh quang học VIDAS OPTIC CLEAN (REF 424393) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vidas/vidas-kube-optic-clean-060349-01.pdf

### VITEK® MS (14 PDF)
- **[reagent_ifu] IFU Bộ chiết xuất nấm sợi VITEK® MS MOULD Kit (REF 415680)** | Model: *Dùng chung (Hóa chất / Target Slide)* | Phiên bản: `047001-02` (2022) — Reagent IFU — Quy trình bất hoạt & chiết xuất nấm mốc / nấm sợi (Mould) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/ifu/ifu-vitekms-mould-415680.pdf
- **[reagent_ifu] IFU Bộ chiết xuất VITEK® MS Mycobacterium / Nocardia Kit (REF 415659 / 421564)** | Model: *Dùng chung (Hóa chất / Target Slide)* | Phiên bản: `046351-03` (2022) — Reagent IFU — Quy trình bất hoạt & chiết xuất Mycobacterium, Nocardia và Liquid Myco | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/ifu/ifu-vitekms-myco-415659.pdf
- **[reagent_ifu] IFU Chủng hiệu chuẩn VITEK® MS SMARTCALIBRANT (REF 423710)** | Model: *Dùng chung (Hóa chất / Target Slide)* | Phiên bản: `059116-01` (2023) — Reagent IFU — Chuẩn hiệu chuẩn sẵn dùng E. coli ATCC 8739 SmartCalibrant | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/ifu/ifu-vitekms-smartcalibrant-423710.pdf
- **[reagent_ifu] IFU Dung dịch chất nền VITEK® MS-CHCA (REF 411071)** | Model: *Dùng chung (Hóa chất / Target Slide)* | Phiên bản: `053211-03` (2022) — Reagent IFU — Matrix CHCA (α-cyano-4-hydroxycinnamic acid) dùng cho định danh MALDI-TOF | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/ifu/ifu-vitekms-chca-411071.pdf
- **[reagent_ifu] IFU Dung dịch VITEK® MS-FA Formic Acid (REF 411072)** | Model: *Dùng chung (Hóa chất / Target Slide)* | Phiên bản: `057072-01` (2022) — Reagent IFU — Formic Acid ly giải trên phiến cho nấm men (Yeast) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/ifu/ifu-vitekms-fa-411072.pdf
- **[reagent_ifu] IFU Phiến mục tiêu VITEK® MS-DS (REF 410893)** | Model: *Dùng chung (Hóa chất / Target Slide)* | Phiên bản: `054784-02` (2022) — Reagent IFU — Phiến target slide dùng 1 lần VITEK MS-DS (48 giếng + 3 giếng Calibrant) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/ifu/ifu-vitekms-ds-410893.pdf
- **[service_manual] VITEK® MS — Preventive Maintenance Procedure (060554-03)** | Model: *VITEK® MS (V3.2 / V3.3)* | Phiên bản: `060554-03` (2025) — Quy trình bảo trì phòng ngừa (PM) chính hãng cho VITEK® MS (Dec 2025, EN) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/vitekms-pm-060554-03.pdf
- **[service_manual] VITEK® MS V3.3 — Service Manual (161150-1649-M)** | Model: *VITEK® MS (V3.2 / V3.3)* | Phiên bản: `161150-1649-M` (2026) — Tài liệu kỹ thuật sửa chữa & chẩn đoán lỗi VITEK® MS V3.3 mới nhất (May 2026, EN) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/vitekms-v33-service-manual-161150-1649-m.pdf
- **[tech_bulletin] CSN 2025-1150-0 — VITEK® MS PRIME: Fiducial Detection Range Extension (Error 86 Patch)** | Model: *VITEK® MS PRIME* | Phiên bản: `CSN 2025-1150-0` (2026) — Bản vá VILINK mở rộng dung sai nhận diện điểm chuẩn Fiducial khắc phục lỗi Error 86 trên VITEK® MS PRIME | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2025-1150-0-vitekms-prime-fiducial-detection.pdf
- **[tech_bulletin] CSN 2026-1224-1 — VITEK® MS & PRIME: Windows 10 LTSB 2016 OS Obsolescence Action Plan** | Model: *VITEK® MS (V3.2 / V3.3) / VITEK® MS PRIME* | Phiên bản: `CSN 2026-1224-1 (Rev 1)` (2026) — Lộ trình nâng cấp Windows 10 LTSC 2021 / Windows 11 & đổi máy tính FLEXPRO cho VITEK® MS & MS PRIME | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1224-1-vitekms-win10-ltsb-obsolescence.pdf
- **[user_manual] VITEK® MS — Instrument User Manual (161150-1303-B)** | Model: *VITEK® MS (V3.2 / V3.3)* | Phiên bản: `161150-1303-B` (2024) — Hướng dẫn thiết bị, chân không, laser & xử lý sự cố phần cứng VITEK® MS (Aug 2024, EN) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/vitekms-instrument-um-161150-1303-b.pdf
- **[user_manual] VITEK® MS — Knowledge Base V3.3 Supplement (161150-1502-A)** | Model: *VITEK® MS (V3.2 / V3.3)* | Phiên bản: `KB V3.3 (161150-1502-A)` (2023) — Danh mục loài & giới hạn định danh cơ sở dữ liệu VITEK® MS KB V3.3 (Clinical Use) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/vitekms-kb-v33-161150-1502-a.pdf
- **[user_manual] VITEK® MS — Software User Manual (161150-1124-D)** | Model: *VITEK® MS (V3.2 / V3.3)* | Phiên bản: `161150-1124-D` (2025) — Hướng dẫn phần mềm Acquisition, Calibration & Troubleshooting VITEK® MS (Apr 2025, EN) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/vitekms-software-um-161150-1124-d.pdf
- **[user_manual] VITEK® MS — System & Workflow User Manual (161150-1304-F)** | Model: *VITEK® MS (V3.2 / V3.3)* | Phiên bản: `161150-1304-F` (2025) — Hướng dẫn vận hành & quy trình tổng thể VITEK® MS Clinical Use (Apr 2025, EN) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/vitekms/vitekms-workflow-um-161150-1304-f.pdf

### MAESTRIA™ (18 PDF)
- **[service_manual] Configuration Guide for MAESTRIA V5.1 (Application Specialists)** | Phiên bản: `V5.1 App Spec` (2024) — Hướng dẫn cấu hình chuyên sâu dành cho chuyên viên ứng dụng | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-v51-configuration-guide.pdf
- **[service_manual] MAESTRIA 5.1.7 Service Documentation — Connectivity (LIS & Instruments)** | Phiên bản: `v5.1.7 (142202-D)` (2024) — Tài liệu cấu hình kết nối LIS (HL7/ASTM) & thiết bị phân tích | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-517-connectivity.pdf
- **[service_manual] MAESTRIA 5.1.7 Service Documentation — Installation & Update** | Phiên bản: `v5.1.7 (142200-H)` (2024) — Tài liệu cài đặt và nâng cấp máy chủ MAESTRIA 5.1.7 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-517-install-update.pdf
- **[service_manual] MAESTRIA™ — Guidelines for LIS Connectivity & Optimal Use of Features (Rev 11)** | Phiên bản: `Rev 11 (CSN 2024-836-0)` (2025) — Tài liệu hướng dẫn chuyên sâu kết nối LIS và tối ưu cấu hình các tính năng MAESTRIA™ (Rev 11) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-lis-connectivity-guidelines-rev11-2024-836-0.pdf
- **[service_manual] MAESTRIA™ — Vault Repair Tool Troubleshooting Guide (CSN 2026-1405-0)** | Phiên bản: `CSN 2026-1405-0` (2026) — Hướng dẫn xử lý lỗi & khôi phục Vault trên MAESTRIA™ bằng công cụ MAESTRIA Vault Repair Tool | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-vault-repair-tool-csn-2026-1405-0.pdf
- **[tech_bulletin] CRM 2024-835-H — MAESTRIA™ 5.1.7 Worldwide Release & Migration Guide** | Phiên bản: `CRM 2024-835-H (FA-057141)` (2026) — Thông báo phát hành MAESTRIA™ 5.1.7 toàn cầu kèm quy trình 8 bước nâng cấp chuẩn từ MYLA 4.9 / MAESTRIA 5.0-5.1 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2024-835-h-maestria-517-release.pdf
- **[tech_bulletin] CRM 2026-1219-0 — MYLA® / MAESTRIA™: Win 10 LTSB & Win Server 2016 Obsolescence Plan** | Phiên bản: `CSN 2026-1219-0 (FA-045896)` (2026) — Kế hoạch thay thế Windows 10 LTSB 2016 (13/10/2026) & Windows Server 2016 (12/01/2027) cho MYLA/MAESTRIA | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1219-0-myla-maestria-os-obsolescence.pdf
- **[tech_bulletin] CSN 2023-333-4 — AS / IT / SE Escalation Sheets Guide (All Ranges)** | Phiên bản: `CSN 2023-333-4 (2026-07)` (2026) — Hướng dẫn thu thập thông tin & biểu mẫu Escalation chuẩn (AS / IT / SE) khi báo lỗi lên tuyến trên bioMérieux | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2023-333-4-escalation-sheets.pdf
- **[tech_bulletin] CSN 2024-836-0 — Guidelines for LIS Connectivity & MAESTRIA Features (Notice)** | Phiên bản: `CSN 2024-836-0` (2025) — Thông báo CSN phát hành bộ hướng dẫn kết nối LIS tối ưu cho MAESTRIA™ | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-csn-2024-836-0-lis-guidelines-notice.pdf
- **[tech_bulletin] CSN 2025-1098-1 — New MAESTRIA™ PC FlexPro Gen2 (Windows 11 LTSC 2024 & BRT V2.0)** | Phiên bản: `CSN 2025-1098-1 (Rev 1)` (2026) — Thông số & hướng dẫn cài đặt PC FlexPro Gen2 (REF 425408) dùng Windows 11 và công cụ BRT V2.0 (REF 498065) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2025-1098-1-maestria-pc-gen2.pdf
- **[tech_bulletin] CSN 2026-1274-1 — MAESTRIA™ 5.0.x & CLARION™ 5.0.x Lifecycle Management (EOS 2029)** | Phiên bản: `CSN 2026-1274-1 (Rev 1)` (2026) — Thông báo ngừng cài mới từ 07/2026 và ngừng hỗ trợ chính thức MAESTRIA 5.0.x & CLARION 5.0.x từ 01/07/2029 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1274-1-maestria-50x-lifecycle.pdf
- **[tech_bulletin] CSN 2026-1321-0 — MAESTRIA™ VM: Windows Server 2019 to Windows Server 2022 Migration** | Phiên bản: `CSN 2026-1321-0` (2026) — Quy trình nâng cấp tại chỗ OS Windows Server 2019 → 2022 trên máy ảo MAESTRIA™ VM không cần cài lại phần mềm | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/fsca/csn-2026-1321-0-maestria-vm-winserver-2022.pdf
- **[tech_bulletin] MAESTRIA™ Vault Repair Tool — Software Release Note** | Phiên bản: `CSN 2026-1405-0` (2026) — Ghi chú phát hành & yêu cầu tương thích của công cụ MAESTRIA Vault Repair Tool | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-vault-repair-tool-release-note.pdf
- **[user_manual] MAESTRIA CLARION Lab Analytics User Manual** | Phiên bản: `161150-1743-C` (2024) — Hướng dẫn phân hệ thống kê & phân tích dịch tễ CLARION | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-clarion-um.pdf
- **[user_manual] MAESTRIA Notification Center User Manual** | Phiên bản: `161150-1718-B` (2024) — Hướng dẫn trung tâm cảnh báo Notification Center | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-notification-center-um.pdf
- **[user_manual] MAESTRIA Stats & Reporting User Manual** | Phiên bản: `161150-1782-A` (2024) — Hướng dẫn thống kê & báo cáo MAESTRIA | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-stats-reporting-um.pdf
- **[user_manual] MAESTRIA User Manual (161150-1677 C)** | Phiên bản: `161150-1677 C` (2024) — Hướng dẫn sử dụng phần mềm Middleware MAESTRIA | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/maestria-user-manual.pdf
- **[user_manual] VILINK User Manual (Remote Support & Connectivity)** | Phiên bản: `043583-09` (2024) — Hướng dẫn hệ thống hỗ trợ từ xa VILINK | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/maestria/vilink-user-manual.pdf

### CLSI & EUCAST (Tiêu chuẩn Vi sinh) (14 PDF)
- **[clsi_doc] CLSI M100 Ed36 (2026) — Performance Standards for Antimicrobial Susceptibility Testing** | Phiên bản: `M100 Ed36` (2026) — Tài liệu chuẩn CLSI M100 phiên bản thứ 36 năm 2026 mới nhất | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/clsi-m100-ed36-2026.pdf
- **[clsi_doc] CLSI M45 Ed3 — Methods for Antimicrobial Dilution and Disk Susceptibility Testing of Infrequently Isolated Bacteria** | Phiên bản: `M45 Ed3` (2018) — Chuẩn AST cho các vi khuẩn hiếm gặp / khó nuôi cấy | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/clsi-m45-ed3.pdf
- **[clsi_doc] CLSI M47 — Principles and Procedures for Blood Cultures** | Phiên bản: `M47` (2022) — Hướng dẫn chuẩn CLSI M47 về quy trình cấy máu | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/clsi-m47-blood-culture.pdf
- **[clsi_doc] CLSI M52 — Verification of Commercial Microbial Identification and AST Systems** | Phiên bản: `M52 Ed1` (2015) — Hướng dẫn xác nhận giá trị sử dụng hệ thống ID/AST thương mại | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/clsi-m52-verification.pdf
- **[clsi_doc] Hướng dẫn sử dụng kháng sinh (Tài liệu tham khảo VN)** | Phiên bản: `VN` (2024) — Tài liệu tham khảo sử dụng kháng sinh lâm sàng tiếng Việt | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/huong-dan-su-dung-khang-sinh.pdf
- **[clsi_doc] Kháng sinh và cơ chế kháng kháng sinh** | Phiên bản: `VN` (2024) — Tổng hợp cơ chế kháng kháng sinh hỗ trợ biện luận AST/AES | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/khang-sinh-va-co-che-khang.pdf
- **[eucast_doc] EUCAST Clinical Breakpoint Tables v16.0 (2026)** | Phiên bản: `v16.0` (2026) — Bảng ngưỡng nhạy cảm lâm sàng EUCAST v16.0 năm 2026 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/eucast-v16-breakpoint-tables-2026.pdf
- **[eucast_doc] EUCAST Clinical Breakpoint Tables v16.1 (Chính thức 24/06/2026 — Mới nhất)** | Phiên bản: `v16.1 (2026-06)` (2026) — Tải trực tiếp từ eucast.org — phiên bản v16.1 cập nhật thay thế v16.0 | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/eucast-v16.1-breakpoint-tables-2026.pdf
- **[eucast_doc] EUCAST Dosages Table v16.0 (Bảng liều chuẩn S & I — 2026)** | Phiên bản: `v16.0 Dosages` (2026) — Tải trực tiếp từ eucast.org — bảng liều dùng chuẩn và liều cao (I - increased exposure) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/eucast-dosages-v16.0-2026.pdf
- **[eucast_doc] EUCAST Expert Rules — Enterococcus spp. (11/2025)** | Phiên bản: `2025-11` (2025) — Quy tắc chuyên gia EUCAST cho Enterococcus (VRE, HLAR, vanC) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/eucast-expert-rules-enterococcus-2025.pdf
- **[eucast_doc] EUCAST Expert Rules — Staphylococcus spp. (11/2025)** | Phiên bản: `2025-11` (2025) — Quy tắc chuyên gia EUCAST cho tụ cầu (MRSA, ICR, Vancomycin) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/eucast-expert-rules-staphylococcus-2025.pdf
- **[eucast_doc] EUCAST Expert Rules v3.3 — Enterobacterales** | Phiên bản: `v3.3 (2024)` (2024) — Quy tắc chuyên gia EUCAST cho Enterobacterales (đối chiếu VITEK 2 AES) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/eucast-expert-rules-enterobacterales-v3.3.pdf
- **[eucast_doc] EUCAST Guidance — Screening to Detect & Exclude Resistance** | Phiên bản: `Guidance` (2022) — Hướng dẫn chính thức EUCAST sàng lọc cơ chế đề kháng (CPE/ESBL/MRSA) | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/eucast-screening-resistance-guidance.pdf
- **[eucast_doc] EUCAST Guidance — When There Are No Breakpoints (Cập nhật 07/2026)** | Phiên bản: `Rev 2026-07` (2026) — Hướng dẫn chính thức EUCAST xử lý trường hợp chưa có Breakpoint | Link PDF: https://ngoc220700-vietnam.github.io/bmx-support-hub/library/clsi_eucast/eucast-when-no-breakpoints-2026.pdf
