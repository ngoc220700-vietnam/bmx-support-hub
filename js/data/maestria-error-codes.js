// Toàn bộ 48 Mã lỗi, Cảnh báo Supervision, Sự cố Kết nối Thiết bị/LIS, Cấy máu/AST/MDRO, Notification Center, CLARION, VILINK & Known Issues của MAESTRIA™ (V5.1 / V5.1.7)
// Trích xuất chính xác từ 8 tài liệu chính hãng bioMérieux:
// - MAESTRIA™ User Manual (161150-1677 C — lib-mae-um, 192 trang: Supervision pp.158–159, Appendix C pp.185–188)
// - MAESTRIA™ 5.1.7 Connectivity Service Doc (142202-D — lib-mae-sm-conn, 105 trang)
// - MAESTRIA™ 5.1.7 Installation & Update Service Doc (142200-H — lib-mae-sm-inst, 227 trang: Ch.9 & Known Issues 9.11 pp.153–222)
// - MAESTRIA™ V5.1 Configuration Guide (lib-mae-sm-cfg, 30 trang)
// - MAESTRIA™ Notification Center UM (lib-mae-um-notif, 25 trang: Appendix A–B pp.22–24)
// - MAESTRIA™ CLARION™ UM (lib-mae-um-clarion, 23 trang: Appendix A–B pp.16–18)
// - MAESTRIA™ Stats & Reporting UM (lib-mae-um-stats, 50 trang: Appendix A p.44)
// - VILINK® User Manual (lib-vilink-um, 21 trang: pp.7–13)
// Gồm đủ 3 nhóm:
// - 'instrument' (18 mục): Kết nối Thiết bị (VITEK 2, VIRTUO, BTA 3D, VITEK MS, FilmArray, REVEAL, IOLAN, Light Tower), LIS/BCI & VILINK
// - 'operator'   (12 mục): Cấy máu (MTT Conflict, Reload Error), ID/AST/MDRO, CSV/UI, Stats & CLARION
// - 'software'   (18 mục): Notification Center, ActiveMQ, Consistency Check, AD Skeeper, RSBR Backup/Restore, BitLocker, SSL/ACL & Logs

const NOW = '2026-12-05T11:46:00Z';

function makeMaeCode({
  code,
  enTitle,
  viTitle,
  errorGroup, // 'instrument' | 'operator' | 'software'
  subsystem,
  severity = 'warning',
  symptoms,
  causes,
  steps,
  manualId = 'lib-mae-um',
  manualPage = 185,
  connPage = 0,
  instPage = 0,
  manualRef = '',
  tags = []
}) {
  return {
    id: `maestria-code-${String(code).replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}`,
    productId: 'maestria',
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
    connPage,
    instPage,
    manualRef: manualRef || `MAESTRIA™ Manual — Trang ${manualPage}`,
    tags: ['maestria', 'middleware', 'myla', String(code).toLowerCase(), ...tags],
    images: [],
    updatedAt: NOW
  };
}

export const MAESTRIA_ERROR_CODES = [
  // =========================================================================
  // NHÓM 1: KẾT NỐI THIẾT BỊ, LIS, BCI CONNECT, THÁP ĐÈN & VILINK (18 MỤC)
  // =========================================================================
  makeMaeCode({
    code: 'CONN-SUP',
    enTitle: 'Supervision Status Icons, Alarms & Rejected Messages',
    viTitle: 'Giải mã trạng thái Supervision (Connection / System / Code Mapper) & Rejected Messages',
    errorGroup: 'instrument',
    subsystem: 'Supervision / Monitoring',
    severity: 'warning',
    symptoms: 'Trong Ch.10 Supervision (UM pp.158–159): Biểu tượng Connection chuyển Xám (disconnected), System Status chuyển Cam (warning) / Đỏ (error), Code Mapper chuyển Đỏ (unrecognized code), hoặc có cảnh báo ở tab Alarms / REJECTED MESSAGES.',
    causes: '1. Mất kết nối giữa thiết bị, BCI Connect và máy chủ MAESTRIA™.\n2. Lưu ý quan trọng (UM tr.158): Khi mất kết nối giữa thiết bị và BCI Connect nhưng BCI Connect vẫn nối với MAESTRIA, biểu tượng Connection vẫn có thể hiển thị Xanh!\n3. Nhận được mã xét nghiệm/vi sinh vật chưa được ánh xạ trong Code Mapper.',
    steps: [
      'Kiểm tra lần lượt cả 3 cột trên Supervision: Connection Status, System Status và Code Mapper Status.',
      'Mở tab REJECTED MESSAGES để xem chi tiết mã lỗi từng bản tin bị từ chối và mở tab Alarms (cho MAESTRIA, BACT/ALERT 3D, VIRTUO) xem thời điểm nhận đầu/cuối và số lần lặp.',
      'Nếu Code Mapper báo Đỏ: mở Code Mapper để ánh xạ mã chưa nhận diện, sau đó nhớ thực hiện Resend the Mapped Results (Inst 9.11.11 tr.207).',
      'Sau khi xử lý nguyên nhân gốc, Admin chọn dòng và nhấn Acknowledge để xóa cảnh báo (nếu chưa sửa gốc, cảnh báo sẽ tự xuất hiện lại).'
    ],
    manualId: 'lib-mae-um',
    manualPage: 158,
    connPage: 7,
    manualRef: 'MAESTRIA™ User Manual (161150-1677 C) — Chapter 10 trang 158–159',
    tags: ['supervision', 'rejected messages', 'alarms', 'code mapper', 'disconnected']
  }),
  makeMaeCode({
    code: 'CONN-TIME',
    enTitle: 'Date & Time Synchronization Deviation (> 1 minute)',
    viTitle: 'Lệch đồng hồ hệ thống giữa thiết bị phân tích và máy chủ MAESTRIA (> 1 phút)',
    errorGroup: 'instrument',
    subsystem: 'Time Sync / NTP',
    severity: 'warning',
    symptoms: 'Mốc thời gian kết quả/ủ chai cấy máu bị lệch, phát sinh lỗi đồng bộ bản tin hoặc lỗi xác thực chứng chỉ SSL/TLS giữa máy xét nghiệm và MAESTRIA™.',
    causes: '1. Chênh lệch thời gian giữa thiết bị kết nối và máy chủ MAESTRIA™ vượt quá giới hạn cho phép tối đa 1 phút.\n2. Thay đổi ngày/giờ/múi giờ trực tiếp khi dịch vụ MAESTRIA™ đang chạy.',
    steps: [
      'Kiểm tra đồng bộ thời gian NTP trên toàn bộ máy phân tích (VITEK 2, VIRTUO, BTA 3D, VITEK MS, FilmArray) đảm bảo lệch tối đa <= 1 phút so với MAESTRIA server.',
      'QUAN TRỌNG TRƯỚC KHI ĐỔI NGÀY/GIỜ/MÚI GIỜ TRÊN MAESTRIA SERVER (Conn tr.10–14): Bắt buộc chạy trước script `D:\\biomerieux\\programs\\common\\scripts\\admin\\stop-all.cmd` (chờ 5–10 phút dừng hẳn toàn bộ dịch vụ) rồi mới chỉnh ngày giờ và khởi động lại.'
    ],
    manualId: 'lib-mae-sm-conn',
    manualPage: 10,
    connPage: 10,
    manualRef: 'MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 4 trang 10–14',
    tags: ['date', 'time', 'sync', 'ntp', 'stop-all.cmd', '1 minute']
  }),
  makeMaeCode({
    code: 'CONN-V2',
    enTitle: 'VITEK 2 Connection Issues — LDAP Groups, SSL DNS Name & Supported Versions',
    viTitle: 'Lỗi kết nối VITEK® 2 (vitek-ldap-groups.exe, SSL DNS Name, phiên bản hỗ trợ)',
    errorGroup: 'instrument',
    subsystem: 'Instrument: VITEK 2',
    severity: 'critical',
    symptoms: 'Không kết nối được VITEK® 2 với MAESTRIA™ 5.1.7, lỗi tạo group từ xa trên VITEK 2 >= 9.03 MR4 / 9.04 MR4 / >= 10.0.1, hoặc lỗi bắt tay chứng chỉ SSL.',
    causes: '1. Phiên bản VITEK 2 7.01 / 8.01 / 8.02 không còn được hỗ trợ (9.01.1–9.04 dùng JMS; 10.0.x–11.3.x dùng BCI Connect driver 1.0.0).\n2. Từ 9.03/9.04 MR4 và >= 10.0.1, script tạo group từ xa bị chặn vì lý do bảo mật (CSN 2023-437-0).\n3. Chứng chỉ SSL của VITEK 2 thiếu DNS name (ngay cả khi kết nối bằng IP) hoặc Specimen reuse time trên MAESTRIA nhỏ hơn VITEK 2.',
    steps: [
      'Xác nhận phiên bản VITEK® 2 hợp lệ (9.01.1–9.04 qua JMS hoặc >=10.0.x qua BCI Connect) và đảm bảo `Specimen reuse time` trên MAESTRIA lớn hơn VITEK 2.',
      'Chạy công cụ `vitek-ldap-groups.exe` trực tiếp trên MAESTRIA server (CSN 2023-437-0) để tạo nhóm LDAP cho VITEK 2 >= 9.03/9.04 MR4 hoặc >= 10.0.1.',
      'Đảm bảo chứng chỉ SSL của VITEK 2 chứa đầy đủ DNS name kể cả khi cấu hình dùng IP.',
      'Chạy `D:\\biomerieux\\programs\\common\\scripts\\security\\certificate-control-panel.cmd` -> chọn `Check connection` và kiểm tra đèn Xanh trên Supervision.'
    ],
    manualId: 'lib-mae-sm-conn',
    manualPage: 15,
    connPage: 15,
    manualRef: 'MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 5 trang 15–26',
    tags: ['vitek 2', 'vitek-ldap-groups', 'ssl', 'dns', 'csn 2023-437-0']
  }),
  makeMaeCode({
    code: 'CONN-VMS',
    enTitle: 'VITEK MS / VMS PRIME Connection Issues (Labtech Trusted Sites & KB Version)',
    viTitle: 'Lỗi kết nối VITEK® MS & VMS PRIME (Đăng xuất/treo Supervision ở user Labtech, lệch KB)',
    errorGroup: 'instrument',
    subsystem: 'Instrument: VITEK MS / PRIME',
    severity: 'warning',
    symptoms: 'Theo Conn Section 6.3 tr.33: Trên trạm VMS PRIME đăng nhập bằng tài khoản `Labtech`, bấm Unload 1 slide bị log out, Unload all đóng màn hình acquisition, mở VMS PRIME Supervision bị treo lặp rồi đóng (không bị ở `bmx_admin`). Hoặc không kết nối do sai phiên bản KB/Driver.',
    causes: '1. Cấu hình sai mục Trusted Sites trong Internet Explorer của user `Labtech` (chỉ có IP PRIME gây xung đột).\n2. VITEK MS V3.0 / V3.1-KB3.2.0 không được hỗ trợ; hoặc KB của VITEK MS cao hơn KB của MAESTRIA (bắt buộc KB VITEK MS <= KB MAESTRIA).',
    steps: [
      'SỬA LỖI LABTECH TRÊN VMS PRIME (Conn 6.3 tr.33): Đăng nhập Windows bằng tài khoản `Labtech` -> mở Internet Explorer -> `Internet Options > Security > Trusted Sites > Sites` -> thêm đầy đủ URL của MAESTRIA vào Trusted Sites (hoặc xóa sạch danh sách site để tránh cấu hình thiếu).',
      'KIỂM TRA PHIÊN BẢN & DRIVER: Đảm bảo dùng VITEK MS V3.2/V3.3 với Driver `3.1.2` đi kèm Global Updater 5.1 (TUYỆT ĐỐI KHÔNG tự cài tay driver cũ hơn vì có thể làm hỏng cả server) và xác minh KB VITEK MS <= KB MAESTRIA.'
    ],
    manualId: 'lib-mae-sm-conn',
    manualPage: 33,
    connPage: 33,
    manualRef: 'MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 6 & 6.3 trang 32–33',
    tags: ['vitek ms', 'prime', 'labtech', 'trusted sites', 'kb']
  }),
  makeMaeCode({
    code: 'CONN-VIRTUO',
    enTitle: 'BACT/ALERT VIRTUO Communication Lost after MAESTRIA 5.1 Migration / OpenDJ Port / VLAN',
    viTitle: 'Mất kết nối VIRTUO® R3.1 sau nâng cấp MAESTRIA 5.1, Đóng cổng OpenDJ 24h & Lỗi Growth Curve',
    errorGroup: 'instrument',
    subsystem: 'Instrument: VIRTUO',
    severity: 'critical',
    symptoms: 'VIRTUO® R3.1 báo cảnh báo "Communication Lost with MAESTRIA™" sau khi nâng cấp lên MAESTRIA 5.1; không kết nối thêm được máy VIRTUO mới; bị Rejected messages khi nạp chai; hoặc không xem được đường cong tăng trưởng (growth curves).',
    causes: '1. Từ MAESTRIA 5.1, toàn bộ VIRTUO R3.1 bắt buộc kết nối qua HTTPS/BCI Connect (Port 443, Driver 1.0.2; VIRTUO R2 không hỗ trợ).\n2. Cổng OpenDJ Admin Port tự đóng sau 24 giờ hoặc sau khi reboot MAESTRIA.\n3. Nhiều máy VIRTUO nằm sau Firewall ở VLAN khác khiến không lấy được đường cong tăng trưởng.',
    steps: [
      'MẤT KẾT NỐI SAU MIGRATION 5.1 (Conn 7.4 tr.41–43): Trên MAESTRIA Service Software bật `BACT/ALERT VIRTUO 3.1 and above connected to BCI` -> trên máy VIRTUO chạy `networkDeployment.cmd` (`Check Ports`, `PRIMARY VIRTUO INSTRUMENT`, `Add Firewall Rules`) -> reboot VIRTUO và chờ tối thiểu 5 phút.',
      'THÊM MÁY VIRTUO MỚI BỊ CHẶN OPENDJ (Conn 7.2.3.1 tr.40): Vào `MAESTRIA Service Software > Scripts > security_openOpenDJAdminPorts` để mở lại cổng quản trị OpenDJ.',
      'ĐỒNG BỘ LẠI CHAI ĐANG Ủ / REJECTED BOTTLE LOAD (Conn 7.3 tr.40–41): Chạy `D:\\biomerieux\\programs\\simon\\scripts\\support\\bmxmwBottleUploadTool.cmd` (R3.1) hoặc `mylaBottleUploadTool.cmd` (R3.0) trên máy VIRTUO.',
      'MẤT ĐƯỜNG CONG TĂNG TRƯỞNG: Kiểm tra hạ tầng mạng đảm bảo các máy VIRTUO không bị ngăn cách bởi Firewall khác VLAN.'
    ],
    manualId: 'lib-mae-sm-conn',
    manualPage: 41,
    connPage: 41,
    manualRef: 'MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 7 trang 34–43',
    tags: ['virtuo', 'communication lost', 'opendj', 'growth curve', 'bmxmwbottleuploadtool', 'networkdeployment']
  }),
  makeMaeCode({
    code: 'CONN-BTA3D',
    enTitle: 'BACT/ALERT 3D Retrieve Loaded Bottles (bta_init_date.cmd) & Reset Driver (bta_reset_data.cmd)',
    viTitle: 'Đồng bộ lại chai đang ủ & Reset kết nối driver BACT/ALERT® 3D (B.50)',
    errorGroup: 'instrument',
    subsystem: 'Instrument: BACT/ALERT 3D',
    severity: 'warning',
    symptoms: 'Cần lấy lại kết quả các chai đang ủ trên BACT/ALERT® 3D sau khi mất kết nối/mới nối vào MAESTRIA, hoặc cần reset driver sau khi reset máy BACT/ALERT 3D (lưu ý: phiên bản B.40 không hỗ trợ, chỉ hỗ trợ B.50 với Driver 2.1.1).',
    causes: '1. Mất đồng bộ dữ liệu chai giữa BACT/ALERT 3D B.50 và instance driver trên BCI Connect.',
    steps: [
      'LẤY LẠI KẾT QUẢ CHAI ĐANG NẠP (Conn 8.4 tr.45–46): Tắt (stop) instance BTA trên BCI Connect -> chạy `D:\\biomerieux\\programs\\bciconnect\\drivers\\maestria\\scripts\\bta\\fse\\bta_init_date.cmd <SystemName> YYYY-MM-DD` (chọn ngày lùi bằng thời gian ủ dài nhất, VD Mycobacteria 42 ngày; không lấy lại được mẫu đã archive) -> bật lại instance.',
      'RESET DRIVER KHI RESET MÁY BTA 3D (Conn 8.5 tr.46): BẮT BUỘC dừng (stop) kết nối instance BTA trên BCI Connect trước (nếu còn chạy script sẽ báo lỗi và dừng) -> chạy `C:\\biomerieux\\programs\\bciconnect\\drivers\\maestria\\scripts\\bta\\fse\\bta_reset_data.cmd` -> bật lại instance.'
    ],
    manualId: 'lib-mae-sm-conn',
    manualPage: 45,
    connPage: 45,
    manualRef: 'MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 8.4–8.5 trang 45–46',
    tags: ['bact/alert 3d', 'bta_init_date', 'bta_reset_data', 'b50']
  }),
  makeMaeCode({
    code: 'CONN-FA',
    enTitle: 'BIOFIRE FILMARRAY Connection & Certificate Export/Import',
    viTitle: 'Lỗi kết nối BIOFIRE® FILMARRAY® với MAESTRIA (Chứng chỉ Trusted Root)',
    errorGroup: 'instrument',
    subsystem: 'Instrument: BIOFIRE FilmArray',
    severity: 'warning',
    symptoms: 'Hệ thống BIOFIRE® FILMARRAY® (2.0 >= 2.2.3 hoặc Torch >= 3.2.4, Driver 2.0.0) không gửi được kết quả về MAESTRIA™ sau khi cấu hình mới hoặc sau khi đổi Certificate/tên máy chủ MAESTRIA.',
    causes: '1. Chưa restart `bMx Apache` sau khi cấu hình kết nối.\n2. Máy tính BIOFIRE chưa cài đặt chứng chỉ gốc mới nhất của MAESTRIA vào kho Trusted Root Certification Authorities.',
    steps: [
      'Xác nhận phiên bản hỗ trợ: FilmArray 2.0 >= 2.2.3, Torch >= 3.2.4, BCID2 ERM v1.0.100, Driver 2.0.0.',
      'Sau khi cấu hình kết nối trên MAESTRIA: khởi động lại dịch vụ `bMx Apache`.',
      'Chạy script `security_exportCerCertificate` trên MAESTRIA để tạo tệp `F:\\Security\\MAESTRIA_certif_openssl.cer`.',
      'Chép tệp `.cer` này sang máy BIOFIRE và import vào mục `Trusted Root Certification Authorities`. (Lưu ý: mỗi khi thay đổi Certificate hoặc đổi hostname MAESTRIA đều phải thực hiện lại bước này).'
    ],
    manualId: 'lib-mae-sm-conn',
    manualPage: 53,
    connPage: 53,
    manualRef: 'MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 10 trang 53–56',
    tags: ['filmarray', 'biofire', 'certificate', 'apache', 'trusted root']
  }),
  makeMaeCode({
    code: 'CONN-REVEAL',
    enTitle: 'VITEK REVEAL AST Results Not Available in MAESTRIA',
    viTitle: 'Kết quả kháng sinh đồ từ VITEK® REVEAL™ không hiển thị trong MAESTRIA™',
    errorGroup: 'instrument',
    subsystem: 'Instrument: VITEK REVEAL',
    severity: 'warning',
    symptoms: 'Theo UM Appendix C tr.188: Đã chạy xong thẻ AST trên VITEK® REVEAL™ nhưng kết quả không xuất hiện trên MAESTRIA™.',
    causes: '1. Chạy chế độ "load&go" không nhập số thứ tự chủng (isolate) hoặc sai định dạng số chủng (MAESTRIA bắt buộc số chủng gồm 2 chữ số: `01`, `02`...).\n2. Bật tùy chọn `Require Client Authentication` (không hoạt động từ REVEAL 1.2.5 trở lên) hoặc có giá trị trong `Specimen prefix`.',
    steps: [
      'Kiểm tra cấu hình kết nối VITEK® REVEAL™ (Conn pp.47–52): tắt `Require Client Authentication` (nếu REVEAL >= 1.2.5), để trống `Specimen prefix`, đặt `Default isolate suffix = 01`.',
      'Khi nạp chạy trên VITEK® REVEAL™, đảm bảo nhập đúng số thứ tự chủng 2 chữ số (`01`, `02`...).',
      'Thực hiện chạy lại phân tích trên VITEK® REVEAL™ với số chủng đúng hoặc liên hệ bioMérieux nếu cần hỗ trợ.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 188,
    connPage: 47,
    manualRef: 'MAESTRIA™ UM tr.188 / Connectivity Chapter 9 trang 47–52',
    tags: ['reveal', 'vitek reveal', 'isolate', 'load&go']
  }),
  makeMaeCode({
    code: 'CONN-3RD',
    enTitle: '3rd Party Instruments Issues (Adagio SMBv1, BIOMIC Virtual COM, Sensititre Serial Dot)',
    viTitle: 'Sự cố kết nối thiết bị hãng thứ 3 (Adagio SMBv1, BIOMIC COM ảo, Sensititre dấu chấm Serial)',
    errorGroup: 'instrument',
    subsystem: 'Instrument: Adagio / BIOMIC / Sensititre',
    severity: 'warning',
    symptoms: 'Adagio không kết nối được; BIOMIC/Sensititre không thấy Virtual COM Port; hoặc BCI Connect báo lỗi `Value ... is not facet-valid with respect to pattern [\\-_0-9A-Za-z]{1-40}` khi cấu hình Sensititre (Known Issue 9.11.4).',
    causes: '1. Adagio chưa bật SMBv1 hoặc chưa reboot server sau khi bật.\n2. Chưa restart MirthConnect sau khi tạo Virtual COM Port.\n3. Serial Number của Sensititre có chứa dấu chấm (VD: `1.2.3`) hoặc cấu hình sai `EndBlockChar`.',
    steps: [
      'ADAGIO (Conn pp.57–58): Bật SMBv1 qua Instrument Setup và BẮT BUỘC khởi động lại MAESTRIA server.',
      'BIOMIC / SENSITITRE KHÔNG THẤY VIRTUAL COM PORT (Conn pp.63–65): Khởi động lại 2 dịch vụ `bMx MirthConnect` và `bMx MirthConnect Administrator` (hoặc khởi động lại server).',
      'SENSITITRE LỖI SERIAL NUMBER (Inst 9.11.4 tr.205): Bỏ toàn bộ dấu chấm trong Serial Number, chỉ dùng `[0-9][A-Z][-_]`. Lưu ý: KHÔNG bấm Disable instance Sensititre trên BCI Connect (muốn đổi tên phải xóa tạo lại); chỉnh `EndBlockChar = ETX` do kỹ sư Thermo Fisher thực hiện.'
    ],
    manualId: 'lib-mae-sm-conn',
    manualPage: 63,
    connPage: 63,
    instPage: 205,
    manualRef: 'MAESTRIA™ 5.1.7 Connectivity pp.57–65 / Install-Update 9.11.4 tr.205',
    tags: ['adagio', 'smbv1', 'biomic', 'sensititre', 'virtual com', 'serial number']
  }),
  makeMaeCode({
    code: 'CONN-IOLAN',
    enTitle: 'IOLAN over SSL Troubleshooting (Port 10001 / Serial Traffic)',
    viTitle: 'Khắc phục lỗi bộ chuyển đổi nối tiếp IOLAN over SSL (Port 10001 & COM ảo)',
    errorGroup: 'instrument',
    subsystem: 'Hardware: IOLAN SSL',
    severity: 'warning',
    symptoms: 'Thiết bị nối qua bộ chuyển đổi IOLAN (RS-232 sang mạng SSL/TLS) mất truyền nhận dữ liệu, cổng COM không hoạt động sau khi chuyển sang máy/VM khác.',
    causes: '1. Chuyển IOLAN sang máy/VM mới nhưng chưa khởi động lại thiết bị IOLAN hoặc chưa restart máy tính.\n2. Kết nối SSL/TLS cổng 10001 chưa ở trạng thái ESTABLISHED hoặc cáp nối tiếp RS-232 có vấn đề.',
    steps: [
      'Nếu vừa rút IOLAN từ máy/VM này sang máy/VM khác: BẮT BUỘC khởi động lại (restart) thiết bị IOLAN; nếu cổng COM vẫn chưa chạy -> khởi động lại máy tính.',
      'Đăng nhập giao diện web của IOLAN -> vào `Statistics > Network > Netstat` -> kiểm tra phải có phiên kết nối ở trạng thái `ESTABLISHED` trên port `10001` (mặc định).',
      'Nếu cổng COM đã kết nối nhưng không thấy dữ liệu nghiệp vụ vào MAESTRIA -> vào `Statistics > Serial Ports > Serial Port` kiểm tra bộ đếm byte truyền/nhận thực tế trên dây nối tiếp.'
    ],
    manualId: 'lib-mae-sm-conn',
    manualPage: 80,
    connPage: 80,
    manualRef: 'MAESTRIA™ 5.1.7 Connectivity (142202-D) — Section 17.3 trang 80–82',
    tags: ['iolan', 'ssl', '10001', 'netstat', 'serial port', 'com']
  }),
  makeMaeCode({
    code: 'CONN-LIGHT',
    enTitle: 'Patlite Light Tower (NHB6 / NHL-3FB) Disconnected, Blinking Green & Factory Reset',
    viTitle: 'Sự cố Tháp đèn Patlite (NHB6 / NHL-3FB): Nhấp nháy xanh mất kết nối & Factory Reset',
    errorGroup: 'instrument',
    subsystem: 'Hardware: Patlite Light Tower',
    severity: 'warning',
    symptoms: 'Đèn xanh lá trên tháp đèn Patlite nhấp nháy liên tục (mất kết nối với MAESTRIA server thay vì sáng ổn định), hoặc tháp đèn không phản hồi cảnh báo từ Notification Center.',
    causes: '1. Mất kết nối mạng LAN / Ping Monitoring thất bại tới máy chủ MAESTRIA.\n2. Sai cấu hình IP/HTTP API trên tháp đèn Patlite NHB6 hoặc NHL-3FB.',
    steps: [
      'Kiểm tra nguồn và dây mạng LAN tới tháp đèn. Thử gửi lệnh HTTP test từ trình duyệt: `http://<LIGHTTOWER_IP>/api/control?led=11100`.',
      'FACTORY RESET PATLITE NHB6 (Conn pp.83–84): Ngắt nguồn -> gạt công tắc DIP `1,2 ON` và `3,4 OFF` -> cấp nguồn chờ LED chuyển từ Green sang Magenta -> ngắt nguồn -> gạt tất cả DIP về OFF -> cấp nguồn lại.',
      'FACTORY RESET PATLITE NHL-3FB (Conn pp.91–93): Ngắt nguồn -> gạt công tắc âm lượng OFF -> cấp nguồn đồng thời nhấn giữ nút `CLEAR` + `TEST` cho đến khi còi kêu -> thả tay và chờ toàn bộ đèn tắt hết.'
    ],
    manualId: 'lib-mae-sm-conn',
    manualPage: 83,
    connPage: 83,
    manualRef: 'MAESTRIA™ 5.1.7 Connectivity (142202-D) — Chapter 18 trang 83–102',
    tags: ['patlite', 'light tower', 'nhb6', 'nhl-3fb', 'factory reset', 'flashing green']
  }),
  makeMaeCode({
    code: 'CONN-APACHE',
    enTitle: 'Instrument connection status not sent to MAESTRIA after MYLA 4.9 upgrade (Known Issue 9.11.7)',
    viTitle: 'Trạng thái kết nối thiết bị không cập nhật lên MAESTRIA sau nâng cấp MYLA 4.9 (9.11.7)',
    errorGroup: 'instrument',
    subsystem: 'Apache / Post-Upgrade',
    severity: 'warning',
    symptoms: 'Theo Known Issue 9.11.7 (Inst tr.206): Sau khi nâng cấp từ MYLA 4.9 lên MAESTRIA, các thiết bị chạy bình thường nhưng trạng thái kết nối không được gửi lên MAESTRIA.',
    causes: '1. Còn sót tệp cấu hình Apache cũ `vhost-https-bmx-bciconnect-XXXX-myla-driver.conf` trong thư mục `D:\\biomerieux\\data\\apache\\conf\\extra`.',
    steps: [
      'Mở thư mục `D:\\biomerieux\\data\\apache\\conf\\extra` trên máy chủ MAESTRIA.',
      'Tìm và xóa tệp thừa `vhost-https-bmx-bciconnect-XXXX-myla-driver.conf`.',
      'Khởi động lại dịch vụ `bMx Apache` và kiểm tra lại trạng thái kết nối thiết bị trong Supervision.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 206,
    instPage: 206,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.7 trang 206',
    tags: ['apache', 'vhost', 'myla 4.9', 'connection status', '9.11.7']
  }),
  makeMaeCode({
    code: 'LIS-STUCK',
    enTitle: 'Identification results stuck in BCI Connect — MirthJavascriptTransformerException (Known Issue 9.11.13)',
    viTitle: 'Kết quả định danh bị kẹt trong BCI Connect — Lỗi MirthJavascriptTransformerException (9.11.13)',
    errorGroup: 'instrument',
    subsystem: 'LIS / BCI Connect / HL7',
    severity: 'critical',
    symptoms: 'Theo Known Issue 9.11.13 (Inst pp.208–210, CSN 2023-242-D): Bản tin định danh gửi sang LIS bị kẹt trên kênh `AI_to_LIS_HL7_cplis` với lỗi `TypeError: Cannot find function bmx_pivot_remove_suffix_in_identification_organism_code in object`.',
    causes: '1. Tệp `LIS_predifinedFunction.json` vẫn còn gọi hàm JavaScript cũ của MYLA khi kết hợp với VITEK® MS KB 3.3.',
    steps: [
      'Mở giao diện cấu hình **BCI Connect**.',
      'Tắt (disable) toàn bộ các rule đang bật trong cấu hình LIS rồi bấm **Save** để hệ thống reset lại tệp `LIS_predifinedFunction.json`.',
      'Bật lại đúng các rule thực tế cần dùng rồi lưu lại (tham khảo CSN 2023-242-D) và kiểm tra bản tin định danh đã thông sang LIS.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 208,
    instPage: 208,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.13 trang 208–210',
    tags: ['bci connect', 'stuck', 'hl7', 'mirth', 'bmx_pivot_remove_suffix', 'csn 2023-242-d', '9.11.13']
  }),
  makeMaeCode({
    code: 'LIS-NAME20',
    enTitle: 'LIS Name Length Issue (> 20 characters) in BCI Connect and MAESTRIA (Known Issue 9.11.6)',
    viTitle: 'Lỗi tên SharedFolder LIS dài quá 20 ký tự không tạo được trong MAESTRIA (9.11.6)',
    errorGroup: 'instrument',
    subsystem: 'LIS / BCI Connect',
    severity: 'warning',
    symptoms: 'Theo Known Issue 9.11.6 (Inst tr.206): Tạo được SharedFolder LIS có tên > 20 ký tự trong BCI Connect nhưng không tạo được trong MAESTRIA; `horus.log` báo `not facet-valid with respect to maxLength \'20\' for type \'StringVersionXT\'`.',
    causes: '1. Ràng buộc độ dài tên LIS trong MAESTRIA tối đa 20 ký tự.',
    steps: [
      'Xóa cấu hình LIS bị quá độ dài đó trong BCI Connect.',
      'Tạo lại LIS với tên ngắn hơn 20 ký tự và đồng bộ lại với MAESTRIA.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 206,
    instPage: 206,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.6 trang 206',
    tags: ['lis name', '20 characters', 'maxlength', 'sharedfolder', '9.11.6']
  }),
  makeMaeCode({
    code: 'LIS-CANCEL',
    enTitle: 'LIS Request Cancellation & Observation Results Not Resent (UM p.186 / Known Issue 9.11.1)',
    viTitle: 'Quy tắc hủy chỉ định LIS & Giới hạn kết quả Observation không gửi lại cho LIS đến sau (9.11.1)',
    errorGroup: 'instrument',
    subsystem: 'LIS / Order Workflow',
    severity: 'info',
    symptoms: 'Yêu cầu hủy chỉ định từ LIS không hủy trên máy ID/AST, hoặc kết quả Observation đã nhập trước khi có LIS request không tự gửi lại cho LIS vừa gửi chỉ định.',
    causes: '1. Hủy chỉ định LIS trên MAESTRIA chỉ áp dụng cho chỉ định Cấy máu (Blood Culture), không áp dụng cho ID/AST (và nếu chai đã nạp/có kết quả thì lệnh hủy bị bỏ qua).\n2. Theo Known Issue 9.11.1 (Inst pp.203–204): Khi LIS request đến sau, chỉ Manual ID/AST hoặc kết quả BC được gửi lại, kết quả Observation không tự gửi lại.',
    steps: [
      'Đảm bảo chỉ định LIS được truyền sang MAESTRIA trước khi lưu kết quả Observation nếu cần gửi về LIS yêu cầu.',
      'Với chỉ định Cấy máu bị hủy từ LIS trước khi nạp chai: MAESTRIA tự xóa chai khỏi danh sách chờ nạp nhưng giữ nguyên hồ sơ bệnh nhân/mẫu và không đẩy lệnh hủy xuống máy phân tích.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 203,
    instPage: 203,
    manualRef: 'MAESTRIA™ Install & Update 9.11.1 tr.203 / User Manual tr.186',
    tags: ['lis cancellation', 'observation', '9.11.1', 'blood culture']
  }),
  makeMaeCode({
    code: 'CM-RESEND',
    enTitle: 'Code Mapper Red in Supervision / Implicit Codes Blocked / Manual Resend Required (9.11.11)',
    viTitle: 'Code Mapper Đỏ trên Supervision & Bắt buộc bấm Resend Mapped Results sau khi ánh xạ (9.11.11)',
    errorGroup: 'instrument',
    subsystem: 'Code Mapper / BCI Connect',
    severity: 'warning',
    symptoms: 'Code Mapper báo Đỏ trên Supervision (dù mở Code Mapper thấy Xanh), hoặc sau khi ánh xạ xong mã chưa nhận diện nhưng kết quả vẫn không tự chạy vào MAESTRIA.',
    causes: '1. Chế độ pass-through (implicit codes) không còn được phép trên MAESTRIA 5.1 — mọi mã lạ đều bị chặn.\n2. Nếu Code Mapper Xanh nhưng Supervision vẫn Đỏ -> lỗi mapping nằm trong BCI Connect (UM tr.187).\n3. Theo Known Issue 9.11.11 (Inst pp.207–208): Sau khi ánh xạ thủ công trong Code Mapper, hệ thống KHÔNG tự động tích hợp lại kết quả vào MAESTRIA.',
    steps: [
      'Mở Code Mapper kiểm tra và ánh xạ đầy đủ các mã vi sinh vật/kháng sinh/bệnh phẩm chưa nhận diện.',
      'QUAN TRỌNG (9.11.11): Sau khi lưu ánh xạ xong, BẮT BUỘC thực hiện thao tác thủ công **Resend the Mapped Results** trong Code Mapper để đẩy lại kết quả vào MAESTRIA.',
      'Nếu Code Mapper đã Xanh nhưng Supervision vẫn báo Đỏ: mở BCI Connect kiểm tra và sửa lỗi ánh xạ trực tiếp bên trong BCI Connect.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 207,
    instPage: 207,
    manualRef: 'MAESTRIA™ Install & Update 9.11.11 tr.207 / User Manual tr.187',
    tags: ['code mapper', 'resend', 'implicit codes', 'bci connect', '9.11.11']
  }),
  makeMaeCode({
    code: 'CM-PSEUDO',
    enTitle: 'Pseudo Drug Mapping Error & Unsupported Characters in Code Mapper',
    viTitle: 'Lỗi ánh xạ Pseudo Drug & Ký tự không hợp lệ trong Code Mapper',
    errorGroup: 'instrument',
    subsystem: 'Code Mapper',
    severity: 'warning',
    symptoms: 'UM tr.187 báo "A mapping error occured in the Pseudo drug entity", hoặc Consistency Check báo lỗi "Unsupported characters in Code mapper" (Inst tr.26).',
    causes: '1. Có khoảng trắng ở đầu/cuối mã, hoặc chứa các ký tự bị cấm (`&`, `,`, `;`, `^`, `|`, `~`, ASCII `0x00–0x1F`) trong Code Mapper.\n2. Xung đột ánh xạ hoặc trùng lặp trong bảng Pseudo drug.',
    steps: [
      'Kiểm tra và xóa mọi khoảng trắng thừa ở đầu/cuối và các ký tự đặc biệt (`& , ; ^ | ~`) trong danh mục Code Mapper.',
      'Với thông báo "A mapping error occured in the Pseudo drug entity" -> liên hệ đại diện kỹ thuật bioMérieux để xử lý bảng ánh xạ Pseudo drug an toàn.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 187,
    instPage: 26,
    manualRef: 'MAESTRIA™ User Manual tr.187 / Install & Update tr.26',
    tags: ['pseudo drug', 'code mapper', 'unsupported characters']
  }),
  makeMaeCode({
    code: 'VILINK-OFF',
    enTitle: 'VILINK Remote Support Issues (2-min Timeout, Caps Lock, Emergency Kill, MYLA Down URL)',
    viTitle: 'Xử lý sự cố kết nối hỗ trợ từ xa VILINK® (Quá hạn 2 phút, Caps Lock & URL khi MYLA sập)',
    errorGroup: 'instrument',
    subsystem: 'VILINK Remote Support',
    severity: 'info',
    symptoms: 'Phiên điều khiển từ xa Axeda Desktop bị lỗi, gõ sai chữ hoa/thường khi kỹ sư thao tác, cần ngắt phiên từ xa khẩn cấp, hoặc không vào được VILINK vì MYLA/Portal bị sập.',
    causes: '1. Không bấm Accept lời mời Axeda Desktop trong vòng 2 phút.\n2. Bật phím Caps Lock trên bàn phím cục bộ gây xung đột phím.\n3. Quyền truy cập từ xa VILINK tự động hết hạn sau tối đa 1 tháng (chuyển về No).',
    steps: [
      'KHI NHẬN LỜI MỜI HỖ TRỢ: Bấm `Accept` trong vòng 2 phút và TẮT `Caps Lock` trên bàn phím máy trạm.',
      'CẤP QUYỀN TRUY CẬP TỪ XA: Vào biểu tượng VILINK® trên bioMérieux Portal để bật quyền (tối đa 1 tháng, tự tắt khi hết hạn).',
      'KHI MYLA®/PORTAL BỊ DỪNG HOẶC CRASH (VILINK UM tr.12–13): Mở trình duyệt truy cập trực tiếp địa chỉ dự phòng `https://mylahelps/vilink` (hoặc hỏi IT địa chỉ máy chủ).',
      'NGẮT PHIÊN KHẨN CẤP: Nhấp chuột phải vào biểu tượng UVNC trên khay hệ thống -> chọn `Kill All Clients` (nhớ báo trước cho kỹ sư bioMérieux).'
    ],
    manualId: 'lib-vilink-um',
    manualPage: 10,
    connPage: 103,
    manualRef: 'VILINK® User Manual (043583-09) — Trang 7–13',
    tags: ['vilink', 'axeda', 'uvnc', 'mylahelps', 'remote support', 'caps lock']
  }),

  // =========================================================================
  // NHÓM 2: CẤY MÁU, ĐỊNH DANH / AST, MDRO, GIAO DIỆN & CLARION (12 MỤC)
  // =========================================================================
  makeMaeCode({
    code: 'BC-MTT',
    enTitle: 'Max Test Time (MTT) Conflict (Red Clock Icon)',
    viTitle: 'Xung đột thời gian ủ tối đa chai cấy máu (Max Test Time Conflict — Đồng hồ đỏ)',
    errorGroup: 'operator',
    subsystem: 'Blood Culture Workflow',
    severity: 'warning',
    symptoms: 'Trên Routine Activity Dashboard & Lab Routine Synoptic hiển thị biểu tượng đồng hồ màu đỏ (Max Test Time Conflict) trên chai cấy máu.',
    causes: '1. Thời gian ủ tối đa gửi từ LIS hoặc chỉnh sửa trên MAESTRIA khác với giá trị trên máy ủ (VIRTUO / BACT/ALERT 3D).\n2. Mất kết nối khiến máy ủ không nhận được lệnh cập nhật.\n3. Người dùng sửa Max Test Time trực tiếp trên VIRTUO cùng lúc với MAESTRIA (VIRTUO ưu tiên giữ giá trị người dùng nhập đầu tiên và bỏ qua bản cập nhật từ MAESTRIA).',
    steps: [
      'Kiểm tra xem máy ủ có đang kết nối bình thường với MAESTRIA không để thiết bị tự đồng bộ lại giá trị đúng.',
      'Chỉnh sửa trực tiếp Max Test Time khớp nhau trên thiết bị ủ (VIRTUO/3D) hoặc nhận lại giá trị đúng từ LIS (hoặc dỡ chai khi hoàn tất).'
    ],
    manualId: 'lib-mae-um',
    manualPage: 118,
    instPage: 127,
    manualRef: 'MAESTRIA™ User Manual tr.106, 118, 157 / Install-Update 6.10.4 tr.127',
    tags: ['max test time', 'mtt conflict', 'red clock', 'blood culture']
  }),
  makeMaeCode({
    code: 'BC-RELOAD',
    enTitle: 'Bottle Reload Error & Unconfirmed Positive Bottle',
    viTitle: 'Lỗi nạp nhầm chai sang hệ thống khác (Bottle Reload Error) & Chai dương tính chưa xác nhận',
    errorGroup: 'operator',
    subsystem: 'Blood Culture Workflow',
    severity: 'critical',
    symptoms: 'Synoptic hiển thị biểu tượng hai mũi tên ngược chiều (Bottle reload error), hoặc chai mang cờ "Unconfirmed positive bottle" (UM pp.105, 157, 187).',
    causes: '1. Bottle reload error: Chai đang ủ bị dỡ ra và nạp nhầm sang một hệ thống cấy máu khác -> mất đường cong tăng trưởng cũ và máy mới đếm lại từ T0 (NGUY CƠ ÂM TÍNH GIẢ!).\n2. Unconfirmed positive bottle: Chai từng báo dương tính nhưng bị dỡ ra rồi nạp lại thành âm tính tạm thời/âm tính.',
    steps: [
      'Với Bottle reload error: kiểm tra ngay vị trí chai và thực hiện cấy chuyển (subculture) / nhuộm Gram đánh giá lâm sàng vì hệ mới đếm lại từ T0 có thể bỏ sót pha tăng trưởng.',
      'Với Unconfirmed positive bottle: kiểm tra bệnh phẩm theo quy trình dương tính (cờ sẽ tự biến mất nếu chai báo dương tính trở lại).'
    ],
    manualId: 'lib-mae-um',
    manualPage: 157,
    manualRef: 'MAESTRIA™ User Manual (161150-1677 C) — Trang 105, 157, 187',
    tags: ['bottle reload error', 'unconfirmed positive', 'false negative', 't0']
  }),
  makeMaeCode({
    code: 'BC-EARLY',
    enTitle: 'Bottle Unloaded Too Early / Anonymous Bottle / Not in Load List',
    viTitle: 'Cảnh báo chai dỡ trước hạn, Chai vô danh (?) & Chai dỡ sớm không hiện trong Load List',
    errorGroup: 'operator',
    subsystem: 'Blood Culture Workflow',
    severity: 'warning',
    symptoms: 'Synoptic hiển thị biểu tượng `?` (Anonymous bottle) hoặc tam giác cam (Bottle unloaded too early); chai dỡ trước hạn không xuất hiện lại trong mục Load List (UM pp.157, 185).',
    causes: '1. Chai được nạp không có thông tin chỉ định (Anonymous) hoặc bị lấy ra khỏi máy ủ trước ngày/giờ kết thúc chu kỳ ủ.\n2. Load List chỉ hiển thị các chai CHƯA TỪNG được nạp lần nào.',
    steps: [
      'Với chai vô danh (`?`): mở counter `Anonymous bottles` trên Activity Dashboard để gán đúng thông tin bệnh nhân/mẫu.',
      'Để theo dõi các chai bị dỡ sớm (không hiện trong Load List): tạo một Counter riêng với điều kiện `Load status = Unloaded` VÀ `Result status = In progress` (UM tr.185).'
    ],
    manualId: 'lib-mae-um',
    manualPage: 157,
    manualRef: 'MAESTRIA™ User Manual (161150-1677 C) — Trang 157 & 185',
    tags: ['anonymous bottle', 'unloaded too early', 'load list', 'counter']
  }),
  makeMaeCode({
    code: 'BC-NOLINK',
    enTitle: 'No Bottle Link Calculated / No Presumptive Contamination (>= 500 bottles)',
    viTitle: 'Không tính được liên kết chai & ngoại nhiễm giả định (Giới hạn 500 chai / bệnh nhân)',
    errorGroup: 'operator',
    subsystem: 'Blood Culture / Contamination',
    severity: 'info',
    symptoms: 'UM tr.188: Không có liên kết giữa các chai cấy máu của một bệnh nhân và không cảnh báo ngoại nhiễm giả định; hoặc liên kết chai thủ công tạo trên MYLA không hiển thị sau nâng cấp.',
    causes: '1. Thuật toán tính liên kết chai & phát hiện ngoại nhiễm bị giới hạn cho bệnh nhân có dưới 500 chai (`< 500` bottles).\n2. Các liên kết chai thủ công tạo trong MYLA cũ không được di chuyển sang giao diện MAESTRIA (chỉ còn lưu trong Stats & Reporting).',
    steps: [
      'Xác nhận hồ sơ bệnh nhân không vượt quá 500 chai cấy máu (VD: dùng chung 1 mã bệnh nhân giả/Test cho quá nhiều chai) -> luôn tách đúng mã bệnh nhân thật riêng biệt.',
      'Nếu cần tra cứu liên kết chai thủ công cũ từ MYLA trước khi nâng cấp: xem trong phân hệ **Stats & Reporting**.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 188,
    manualRef: 'MAESTRIA™ User Manual (161150-1677 C) — Appendix C trang 188',
    tags: ['bottle link', '500', 'contamination', 'myla migration']
  }),
  makeMaeCode({
    code: 'ID-NO-V2',
    enTitle: 'No Validated ID or Missing Patient/Specimen Info on VITEK 2 AST',
    viTitle: 'Không có thông tin Bệnh nhân/Mẫu hoặc không thấy ID xác nhận trên máy VITEK® 2',
    errorGroup: 'operator',
    subsystem: 'ID / AST Integration',
    severity: 'warning',
    symptoms: 'UM tr.185: Đã duyệt định danh (ID) trên máy ID (VD VITEK MS) nhưng không hiện trên VITEK® 2, hoặc máy VITEK® 2 thiếu thông tin bệnh nhân/mẫu.',
    causes: '1. Tên vi sinh vật duyệt trên hệ ID không nằm trong danh mục loài của VITEK® 2 -> MAESTRIA không chuyển sang VITEK 2.\n2. MAESTRIA chưa nhận chỉ định LIS, chỉ định quá cũ đã bị archive trên VITEK 2, HOẶC chỉ định LIS thuộc quy trình BC nhưng ID chạy trước khi chai báo dương tính.',
    steps: [
      'Kiểm tra lại chỉ định LIS đã vào MAESTRIA chưa và loài vi sinh vật đã duyệt có nằm trong danh mục VITEK® 2 hay không.',
      'Nếu chạy ID cho quy trình Cấy máu trước khi chai dương tính: vào `SPECIMEN VIEW` -> bấm biểu tượng `Patient & Specimen` -> chọn **`Resend information to: ID/AST INSTRUMENTS`** để đẩy thông tin sang VITEK® 2.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 185,
    manualRef: 'MAESTRIA™ User Manual (161150-1677 C) — Appendix C FAQ trang 185',
    tags: ['vitek 2', 'patient info', 'resend information', 'validated identification']
  }),
  makeMaeCode({
    code: 'ID-NOSAVE',
    enTitle: 'Nothing happens when saving the ID entry',
    viTitle: 'Bấm Lưu nhập kết quả Định danh (ID entry) không có phản hồi',
    errorGroup: 'operator',
    subsystem: 'Manual ID / AST Entry',
    severity: 'info',
    symptoms: 'UM tr.187: Bấm lưu thông tin nhập ID thủ công nhưng màn hình không lưu.',
    causes: '1. Đang có một mục nhập AST dở dang chưa hoàn tất/hủy.\n2. Chế độ nhập hàng loạt (batch entry) tự động điền sẵn vi sinh vật và phương pháp AST từ lần nhập trước.',
    steps: [
      'Nhấn vào biểu tượng dấu nhân màu đỏ (red cross icon) để hủy mục nhập AST đang dở dang.',
      'Xóa trống trường Organism và AST Method bị điền sẵn rồi thực hiện lưu lại ID entry.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 187,
    manualRef: 'MAESTRIA™ User Manual (161150-1677 C) — Appendix C trang 187',
    tags: ['saving id', 'ast entry', 'batch entry']
  }),
  makeMaeCode({
    code: 'AST-NORULE',
    enTitle: 'AST Rules / Selective Reporting Not Applied & Suppressed Antibiotics Still Sent to LIS',
    viTitle: 'Quy tắc AST / Selective Reporting không chạy hoặc kháng sinh bị ẩn vẫn gửi sang LIS',
    errorGroup: 'operator',
    subsystem: 'AST Rules / Selective Reporting',
    severity: 'warning',
    symptoms: 'UM tr.186 & Cfg Guide pp.16–20, 30: Quy tắc diễn giải/chọn lọc kháng sinh không được áp dụng trên kết quả AST, hoặc kháng sinh đã đánh dấu suppressed vẫn hiện trên LIS.',
    causes: '1. Với Selective Reporting: chưa nhận LIS request trước khi có kết quả AST, hoặc mã Clinical Context không khớp chính xác mã LIS gửi.\n2. Tiêu chí dùng kháng sinh suy luận (deduced drug) hoặc dùng nhóm vi sinh vật (Organism group) đang bị rỗng trong Knowledge Base.\n3. Quy tắc AST mới không tự áp dụng hồi tố cho kết quả cũ.\n4. Chưa bật rule ẩn kháng sinh suppressed trong BCI Connect.',
    steps: [
      'Đảm bảo LIS request đến trước kết quả AST và mã Clinical Context khớp 100% ký tự LIS gửi.',
      'KHÔNG dùng *Organism groups* rỗng trong tiêu chí Breakpoints / Selective Reporting (chọn trực tiếp theo loài/họ) và không đặt tiêu chí trên deduced drug.',
      'Để ẩn kháng sinh *suppressed* khi gửi sang LIS (Cfg Guide tr.20): kiểm tra và BẬT quy tắc lọc suppressed tương ứng bên trong **BCI Connect**.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 186,
    manualRef: 'MAESTRIA™ User Manual tr.186 / Configuration Guide V5.1 pp.16–20, 30',
    tags: ['ast rules', 'selective reporting', 'suppressed', 'organism group', 'clinical context']
  }),
  makeMaeCode({
    code: 'MDRO-3MRGN',
    enTitle: 'MDRO 3MRGN PSEUDO Rule Edit Bug & Sending MDRO Results to LIS',
    viTitle: 'Lỗi chỉnh sửa quy tắc MDRO 3MRGN PSEUDO & Điều kiện gửi cảnh báo MDRO sang LIS',
    errorGroup: 'operator',
    subsystem: 'MDRO Configuration',
    severity: 'warning',
    symptoms: 'UM tr.188: Khi mở sửa quy tắc `3MRGN PSEUDO` hoặc `3MRGN PSEUDO EU` trong cấu hình MDRO, chỉ hiển thị duy nhất khối kháng sinh đầu tiên. Ngoài ra kết quả MDRO không gửi được sang LIS hoặc không gửi email.',
    causes: '1. Quy tắc gốc chứa toán tử `OR` giữa cùng một loại tiêu chí (`Antibiotic`), MAESTRIA không hỗ trợ cập nhật gộp trong 1 quy tắc.\n2. Chưa bật `AST results consolidation` nên MDRO không đẩy sang LIS; hoặc rule email dùng toán tử `equal` thay vì `contains` (Cfg Guide tr.18).',
    steps: [
      'LỖI SỬA 3MRGN PSEUDO: KHÔNG bấm sửa trực tiếp quy tắc gốc đó (sẽ làm mất các khối kháng sinh sau). Hãy tách và tạo thành **3 quy tắc riêng biệt** (mỗi quy tắc cho 1 khối kháng sinh).',
      'GỬI MDRO SANG LIS & EMAIL (Cfg Guide tr.18): Bật `AST results consolidation` để gửi kết quả MDRO sang LIS; trong Notification Center chọn toán tử **`contains`** (thay vì `equal`) khi lọc quy tắc email MDRO.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 188,
    manualRef: 'MAESTRIA™ User Manual tr.188 / Configuration Guide V5.1 tr.18',
    tags: ['mdro', '3mrgn', 'pseudo', 'consolidation', 'contains']
  }),
  makeMaeCode({
    code: 'CSV-IMPORT',
    enTitle: 'Error Importing CSV / JSON File (Controlled Key, Excel Save As, Forbidden Chars)',
    viTitle: 'Lỗi không thể Import lại tệp `.csv` Breakpoints hoặc `.json` AST Rules',
    errorGroup: 'operator',
    subsystem: 'Import / Export Config',
    severity: 'warning',
    symptoms: 'UM pp.186–188: Báo lỗi khi import tệp `.csv` hoặc `.json` đã export ra trước đó; trong tệp có chuỗi lạ `d41d8cd98f00b204e9800998ecf8427e`.',
    causes: '1. Xóa hoặc sửa chuỗi khóa kiểm soát (controlled key `d41d8cd98...`).\n2. Dùng `Save as` trong Microsoft Excel làm biến đổi cấu trúc tệp.\n3. Có chứa ký tự bị cấm (`\\`, `<`, `>`, ...) trong tệp `.csv`.',
    steps: [
      'TUYỆT ĐỐI KHÔNG xóa hoặc chỉnh sửa chuỗi controlled key (`d41d8cd98f00b204e9800998ecf8427e`) trong tệp export.',
      'KHÔNG mở và bấm `Save as` qua Excel — chỉnh sửa bằng trình soạn thảo văn bản thuần (Notepad++ / UTF-8) nếu cần.',
      'Kiểm tra và loại bỏ các ký tự bị cấm (`\\`, `<`, `>`, ...) khỏi tệp `.csv` rồi thử import lại.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 186,
    manualRef: 'MAESTRIA™ User Manual (161150-1677 C) — Appendix C trang 186–188',
    tags: ['csv', 'json', 'import', 'controlled key', 'excel', 'forbidden characters']
  }),
  makeMaeCode({
    code: 'UI-CONCUR',
    enTitle: 'Web UI Issues: Unexpected Error, Counter Not Shown, Too Many Tabs/Filters, Print Background',
    viTitle: 'Các lỗi giao diện trình duyệt: Unexpected Error, Counter không hiện, Quá nhiều tab/filter, In mất nền',
    errorGroup: 'operator',
    subsystem: 'Web Browser / UI',
    severity: 'info',
    symptoms: 'UM pp.187–188: Hiện `Unexpected error` (truy cập đồng thời), Counter mới tạo không hiện, trang không tự làm mới, không mở thêm được tab mới, duyệt/in danh sách bị lỗi hoặc bản in mất màu nền.',
    causes: '1. Hai người dùng thao tác cùng lúc trên cùng đối tượng (`Unexpected error`).\n2. Cache trình duyệt, mở quá nhiều tab hoặc áp dụng quá nhiều bộ lọc (tới 8 filter) cùng lúc.\n3. Chưa bật in đồ họa nền trên Chrome/Edge/Firefox.',
    steps: [
      'Với `Unexpected error`: nhấn `F5` làm mới, đăng xuất/đăng nhập lại hoặc đóng mở lại trình duyệt.',
      'Với Counter mới không hiện / trang không cập nhật: nhấn tổ hợp phím **`CTRL + F5`** để tải lại sạch cache.',
      'Với không mở được tab mới / lỗi danh sách: đóng bớt các tab không dùng và gỡ bớt bộ lọc (filters).',
      'Với bản in bị xấu/mất nền: trong hộp thoại Print của Chrome/Edge/Firefox, tích chọn mục **`Background graphics`**.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 187,
    manualRef: 'MAESTRIA™ User Manual (161150-1677 C) — Appendix C trang 186–188',
    tags: ['unexpected error', 'ctrl+f5', 'counter', 'filters', 'background graphics']
  }),
  makeMaeCode({
    code: 'STATS-PDF',
    enTitle: 'Stats & Reporting: Web Page Report vs PDF Report Missing',
    viTitle: 'Stats & Reporting: Có báo cáo Web nhưng không tạo được `.pdf` (hoặc ngược lại)',
    errorGroup: 'operator',
    subsystem: 'Stats & Reporting',
    severity: 'info',
    symptoms: 'Stats & Reporting UM Appendix A tr.44: (1) Xem được báo cáo dạng Web page nhưng không có bản `.pdf`; hoặc (2) Có bản `.pdf` nhưng không có bản Web page.',
    causes: '1. Không sinh được `.pdf`: Dữ liệu báo cáo quá lớn / quá nhiều trang vượt khả năng tạo file PDF.\n2. Không có bản Web page: Báo cáo cũ được di chuyển (migrate) từ phiên bản phần mềm trước.',
    steps: [
      'Trường hợp thiếu `.pdf`: Thu hẹp bộ lọc (filters — VD rút ngắn khoảng ngày) để giảm số trang rồi chạy lại, hoặc xem trực tiếp trên bản Web page report.',
      'Trường hợp thiếu Web page report: Mở chỉnh sửa (Edit) báo cáo đó và bấm chạy tạo lại báo cáo (`generate it again`).'
    ],
    manualId: 'lib-mae-um-stats',
    manualPage: 44,
    manualRef: 'MAESTRIA™ Stats & Reporting UM (161150-1782 A) — Appendix A trang 44',
    tags: ['stats', 'reporting', 'pdf report', 'web page report']
  }),
  makeMaeCode({
    code: 'CLARION-ERR',
    enTitle: 'CLARION Lab Analytics Issues (Error 500, >24h Refresh, SSO Login, License, BC Capacity)',
    viTitle: 'Xử lý sự cố CLARION™ Lab Analytics (Error 500, Không đồng bộ >24h, Lỗi SSO & License)',
    errorGroup: 'operator',
    subsystem: 'CLARION Lab Analytics',
    severity: 'warning',
    symptoms: 'CLARION UM Appendix A tr.16: Hiện `Error 500`, dữ liệu cập nhật lần cuối > 24 giờ dù máy chạy bình thường, bị hỏi đăng nhập lại (lỗi SSO), báo chưa có license, hoặc biểu đồ BC System Capacity bị trống.',
    causes: '1. Lỗi đồng bộ dữ liệu giữa MAESTRIA server và CLARION hoặc phiên SSO tạm gián đoạn.\n2. Tài khoản chưa được cấp quyền/license (`LABANALYTICS_VIEWER` / `PRO`) hoặc chưa cấu hình tệp `BC System Capacity`.',
    steps: [
      'Với `Error 500` hoặc lỗi kết nối ngay sau lần đăng nhập đầu tiên: nhấn **`F5`** tải lại trang; nếu vẫn lỗi -> liên hệ bioMérieux.',
      'Với dữ liệu không đồng bộ > 24 giờ hoặc liên tục hỏi lại mật khẩu (lỗi SSO): liên hệ bộ phận IT support kiểm tra đồng bộ dịch vụ giữa MAESTRIA và CLARION.',
      'Với thông báo thiếu license hoặc trống biểu đồ BC System Capacity: liên hệ bioMérieux kiểm tra gán quyền `LABANALYTICS_VIEWER`/`PRO` và cấu hình tệp BC System Capacity.'
    ],
    manualId: 'lib-mae-um-clarion',
    manualPage: 16,
    manualRef: 'MAESTRIA™ CLARION™ UM (161150-1743-C) — Appendix A trang 16',
    tags: ['clarion', 'lab analytics', 'error 500', 'sso', 'license', '24 hours']
  }),

  // =========================================================================
  // NHÓM 3: NOTIFICATION CENTER, ACTIVEMQ, CÀI ĐẶT/NÂNG CẤP, AD, BACKUP & BẢO MẬT (18 MỤC)
  // =========================================================================
  makeMaeCode({
    code: 'NC-JMS',
    enTitle: 'notificationCenter_JMS_Receiver Connection Refused & Channel Monitoring',
    viTitle: 'Lỗi kết nối kênh notificationCenter_JMS_Receiver (Connection Refused) trên BCI Connect',
    errorGroup: 'software',
    subsystem: 'Notification Center / BCI Connect',
    severity: 'critical',
    symptoms: 'Inst 4.2.11.7 tr.42 & NC UM tr.23: Kênh `notificationCenter_JMS_Receiver`, `notificationCenter_lightTower_sender` hoặc `notificationCenter_mail_sender` báo màu Đỏ trên AI Dashboard với lỗi `ConnectorTaskException: Failed to establish a JMS connection / Connection refused`.',
    causes: '1. Dịch vụ ActiveMQ chưa được bật sau quá trình nâng cấp/migration.\n2. Dịch vụ MirthConnect / BCI Connect cần khởi động lại để kết nối lại hàng đợi JMS.',
    steps: [
      'Kiểm tra dịch vụ **ActiveMQ** đã đang chạy chưa (nếu mới nâng cấp xong, chạy script `PostInstall_EnabledAndStart ActiveMQ` trong `MAESTRIA Service Software > Script`).',
      'Khởi động lại 2 dịch vụ Windows: `bMx MirthConnect Server` và `bMx BCI Connect Administrator server`.',
      'Mở `Administration > BCI Connect > AI Dashboard` kiểm tra cả 3 kênh Notification Center đều đã chuyển trạng thái xanh bình thường.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 42,
    instPage: 42,
    manualRef: 'MAESTRIA™ Install & Update 4.2.11.7 tr.42 / Notification Center UM tr.23',
    tags: ['notificationcenter_jms_receiver', 'connection refused', 'mirthconnect', 'activemq', 'ai dashboard']
  }),
  makeMaeCode({
    code: 'NC-RULE',
    enTitle: 'Notification Center Rule Alert/Alarm, Missing SMTP, Target in Use & Migrated Mailing Lists',
    viTitle: 'Lỗi cấu hình Notification Center (Rule Alert/Alarm, thiếu SMTP, mất Mailing List sau nâng cấp)',
    errorGroup: 'software',
    subsystem: 'Notification Center',
    severity: 'warning',
    symptoms: 'NC UM pp.22–24 & Inst 9.11.5 tr.205: Rule báo trạng thái `Alert`/`Alarm`; không nhận được email báo cáo định kỳ sau khi nâng cấp MYLA; hoặc báo lỗi `No smtp server configured`, `selected target is currently used`, `email incorrect`, `event has been modified`.',
    causes: '1. `Alert`: Target (mailing list/light tower) gắn trong rule đang bị tắt. `Alarm`: Cấu trúc event/thuộc tính đã thay đổi.\n2. Mailing list từ MYLA cũ không được di chuyển tự động sang Notification Center (Known Issue 9.11.5).',
    steps: [
      'SAU NÂNG CẤP KHÔNG NHẬN EMAIL (9.11.5 tr.205): Tạo lại Mailing List trong MAESTRIA Notification Center và gán lại email trong cấu hình Scheduled Reports.',
      'RULE BÁO ALERT / ALARM: Bật lại Target bị tắt (với Alert) hoặc mở sửa cập nhật lại Rule khớp cấu trúc event mới (với Alarm) trước khi bật lại.',
      'LỖI CẤU HÌNH (NC UM tr.24): Liên hệ Admin cấu hình SMTP server (nếu báo `No smtp server`); gỡ Light Tower khỏi Strategy trước khi xóa; dùng tên Strategy / tên Mailing List / IP Light Tower duy nhất không trùng; kiểm tra đúng cú pháp email khi import.'
    ],
    manualId: 'lib-mae-um-notif',
    manualPage: 24,
    instPage: 205,
    manualRef: 'MAESTRIA™ Notification Center UM pp.22–24 / Install-Update 9.11.5 tr.205',
    tags: ['notification center', 'smtp', 'mailing list', 'strategy', '9.11.5']
  }),
  makeMaeCode({
    code: 'AMQ-QUEUE',
    enTitle: 'ActiveMQ Queue Congestion, DLQ Purge & VM Quiesce Script Timeout (9.11.12)',
    viTitle: 'Tắc nghẽn hàng đợi ActiveMQ, dọn DLQ & Lỗi VM Quiesce ép dừng ActiveMQ (9.11.12)',
    errorGroup: 'software',
    subsystem: 'ActiveMQ / Message Broker',
    severity: 'critical',
    symptoms: 'Bản tin giữa các thiết bị/LIS bị chậm hoặc tồn đọng trên ActiveMQ (`ActiveMQ.DLQ`), hoặc ActiveMQ bị lỗi sau mỗi lần snapshot/backup máy ảo VM.',
    causes: '1. Tồn đọng bản tin lỗi trong hàng đợi `ActiveMQ.DLQ` hoặc khóa thực thể (`Locks monitoring`).\n2. Known Issue 9.11.12 (Inst tr.208): Script `C:\\Windows\\pre-post-script.ps1` chỉ chờ tắt ActiveMQ 10 giây không đủ khiến dịch vụ bị ép dừng hỏng dữ liệu.',
    steps: [
      'GIÁM SÁT & DỌN HÀNG ĐỢI (Inst 7.2.7 pp.147–148): Vào `MAESTRIA Service Software > Message monitoring > Queues monitoring` xem `Queue Size` / `Trend` và thực hiện `Purge` đối với `ActiveMQ.DLQ` khi cần; kiểm tra tab `Locks monitoring` tìm thực thể bị treo khóa.',
      'SỬA LỖI VM QUIESCE (Inst 9.11.12 tr.208): Mở tệp `C:\\Windows\\pre-post-script.ps1` và sửa dòng 43 từ `Start-Sleep 10` thành `Start-Sleep 90` để ActiveMQ có đủ thời gian dừng an toàn.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 147,
    instPage: 208,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update — Section 7.2.7 tr.147 & Known Issue 9.11.12 tr.208',
    tags: ['activemq', 'dlq', 'purge', 'quiesce', 'pre-post-script', '9.11.12']
  }),
  makeMaeCode({
    code: 'UPG-CONSIST',
    enTitle: 'Installation / Update Consistency Check [FATAL_ERROR] & [ERROR] List',
    viTitle: 'Xử lý các lỗi chặn Consistency Check khi cài đặt / nâng cấp MAESTRIA 5.1.7',
    errorGroup: 'software',
    subsystem: 'Install / Update Pre-check',
    severity: 'critical',
    symptoms: 'Trình Consistency Check (log tại `F:\\BMX-BACKUP\\Consistency-Check_5.1.7._...`) báo `[FATAL_ERROR]` hoặc `[ERROR]` chặn không cho cài đặt/nâng cấp.',
    causes: '1. `[FATAL_ERROR]`: PowerShell chưa Unrestricted, PostgreSQL dừng, Vault không phản hồi, Disk bị khóa, ngôn ngữ chưa phải English.\n2. `[ERROR]`: Thiếu dung lượng (`C/D/E >= 5GB`, `F >= 30GB`), RAM `< 16GB`, hostname có `_` hoặc `>= 16` ký tự, còn mở DBeaver/pgAdmin, có Shared Folder trong `BIOMERIEUX_*`, đang chạy Sysmon, port 80 bận, pending reboot, Vacuum > 60 ngày, hoặc còn bản tin treo `jbm.msg`.',
    steps: [
      'Mở tệp log chi tiết tại `F:\\BMX-BACKUP\\Consistency-Check_5.1.7._YYYY-MM-DD-HH-MM-SS` để đọc chính xác mục nào bị `[FATAL_ERROR]` hoặc `[ERROR]`.',
      'Xử lý các lỗi thường gặp nhất: chạy PowerShell Admin `Set-ExecutionPolicy -ExecutionPolicy Unrestricted -Scope LocalMachine`; đóng DBeaver/pgAdmin/Sysmon; giải phóng trống `C/D/E >= 5GB` và `F >= 30GB`; xóa mọi Shared Folder nằm bên trong thư mục `BIOMERIEUX_*`; khởi động lại máy nếu có Pending Reboot; kiểm tra tài khoản Admin nằm ngoài nhóm `bMxServices`.',
      'Lưu ý khi CÀI MỚI trên PC/OVA (pp.64–65): 2 báo lỗi `DWH BI not initialized` và `No backup available` là bình thường và được phép xác nhận bỏ qua để tiếp tục.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 25,
    instPage: 25,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 4.2.7 pp.25–30 & 5.3.5 pp.64–68',
    tags: ['consistency check', 'fatal_error', 'powershell', 'sysmon', 'port 80', 'disk space']
  }),
  makeMaeCode({
    code: 'UPG-CRL',
    enTitle: 'Offline CRL Timeout (+25 min Consistency Check) & Digital Signature Failure',
    viTitle: 'Consistency Check chậm bất thường (+25 phút do CRL offline) & Lỗi chữ ký số',
    errorGroup: 'software',
    subsystem: 'Install / Code Signing',
    severity: 'warning',
    symptoms: 'Inst pp.20–22: Quá trình chạy Consistency Check trên máy chủ không có Internet bị kéo dài thêm ~25 phút (timeout 30s mỗi script), hoặc file setup báo lỗi chữ ký số (Digital Signature / thumbprint).',
    causes: '1. Windows cố kết nối kiểm tra danh sách thu hồi chứng chỉ GlobalSign CRL khi máy chủ ngoại tuyến.\n2. Tệp cài đặt bị hỏng/sửa đổi hoặc chứng chỉ CA GlobalSign bị thu hồi.',
    steps: [
      'XỬ LÝ CHẬM CRL OFFLINE (Inst tr.20): Vào `Internet Properties > Advanced > Security` -> bỏ chọn **`Check for publisher\'s certificate revocation`** (hoặc tạm mở truy cập tới `http://crl.globalsign.com`).',
      'LỖI CHỮ KÝ SỐ (Digital Signature): Không cố vượt qua — tải lại bộ cài gốc nguyên vẹn từ bioMérieux và kiểm tra lại checksum/chữ ký số.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 20,
    instPage: 20,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 4.2.2–4.2.4 trang 20–22',
    tags: ['crl', 'globalsign', '25 min', 'digital signature', 'thumbprint']
  }),
  makeMaeCode({
    code: 'UPG-OPENDJ',
    enTitle: 'LDAP Structure Missing in OpenDJ during MYLA 4.9 -> MAESTRIA 5.1 Upgrade (9.11.14)',
    viTitle: 'Cài Platform-ActiveMQ thất bại khi nâng cấp MYLA 4.9 -> MAESTRIA 5.1 do thiếu LDAP OpenDJ (9.11.14)',
    errorGroup: 'software',
    subsystem: 'OpenDJ / LDAP / Upgrade',
    severity: 'critical',
    symptoms: 'Theo Known Issue 9.11.14 (Inst tr.210): Khi nâng cấp từ MYLA 4.9.X lên MAESTRIA 5.1.X, bước cài `Platform-ActiveMQ` thất bại hoặc Consistency Check báo thiếu `ou=MESSAGEBROKER,ou=Roles,dc=biomerieux,dc=com`.',
    causes: '1. Cấu trúc nhánh LDAP dành cho Message Broker chưa tồn tại trong thư mục OpenDJ của bản MYLA 4.9 cũ.',
    steps: [
      'Mở Command Prompt (Administrator) và chuyển vào thư mục `D:\\biomerieux\\programs\\opends\\bat`.',
      'Chạy chính xác lệnh bổ sung cấu trúc LDAP: `ldapmodify.bat -v -a -f D:\\biomerieux\\programs\\opends\\ldif\\MessageBrokerStructure.ldif -p 15389 -D cn=bmxManager -w bmxUM2010`.',
      'Chạy lại Consistency Check / tiến trình nâng cấp MAESTRIA 5.1.7.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 210,
    instPage: 210,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.14 trang 210',
    tags: ['opendj', 'ldap', 'messagebroker', 'ldapmodify', 'platform-activemq', '9.11.14']
  }),
  makeMaeCode({
    code: 'UPG-FIPS',
    enTitle: 'CLARION Lab Analytics FIPS GPO & Qlik Services Conflict during Upgrade',
    viTitle: 'Xung đột FIPS GPO & dịch vụ Qlik/Lab Analytics khi nâng cấp MAESTRIA',
    errorGroup: 'software',
    subsystem: 'Upgrade / CLARION / FIPS',
    severity: 'warning',
    symptoms: 'Inst pp.20, 24: Consistency Check báo `Check Lab Analytics SSO service stopped`, `Check FIPS activation`, hoặc `ACL Failure - Lab Analytics SSO` khi có CLARION Lab Analytics 1.2/5.0.',
    causes: '1. Các dịch vụ Qlik / Lab Analytics chưa được dừng và vô hiệu hóa trước khi nâng cấp, hoặc chính sách FIPS GPO xung đột với 3 tệp XML ACL của Lab Analytics.',
    steps: [
      'Dừng (Stop) và vô hiệu hóa (Disable) đầy đủ 7 dịch vụ Qlik / LabAnalytics trước khi chạy nâng cấp MAESTRIA.',
      'Nếu hệ thống có bật FIPS GPO với Lab Analytics 1.2/5.0: xóa 3 tệp `acl_labanalytics.xml`, `acl_sso_labanalytics.xml`, `acl_la_secondary_myla.xml` trong `D:\\biomerieux\\programs\\labanalytics\\acl\\`.',
      'Chạy lại Consistency Check để xác nhận hết lỗi trước khi tiếp tục nâng cấp.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 20,
    instPage: 20,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Trang 20, 24 & 28',
    tags: ['fips', 'qlik', 'labanalytics', 'acl_labanalytics']
  }),
  makeMaeCode({
    code: 'AD-SKEEPER',
    enTitle: 'Active Directory Integration Troubleshooting (Skeeper Control Panel & CAS)',
    viTitle: 'Lỗi tích hợp Active Directory trên Skeeper Control Panel & CAS (6.11.5)',
    errorGroup: 'software',
    subsystem: 'Active Directory / Skeeper / CAS',
    severity: 'warning',
    symptoms: 'Inst 6.11.5 pp.131–132: Skeeper báo `Unable to connect. Unknown host?`, `Unable to authenticate`, `unable to search for users`, `unable to find test user`, hoặc CAS báo `Unable to log`.',
    causes: '1. Sai URL/Port Active Directory, sai Service Account DN/Password, sai User Base DN hoặc sai `users Filter` (`cn=` vs `sAMAccountName=`).\n2. Quên khởi động lại dịch vụ `bMx Skeeper REST Server` sau khi lưu cấu hình.',
    steps: [
      '`Unable to connect`: kiểm tra Active Directory URL, mạng tới AD và số Port.',
      '`Unable to authenticate`: kiểm tra lại Service Account DN và Password.',
      '`Unable to search / find test user`: kiểm tra `User Base DN`, `users Filter` và xác nhận tài khoản test có tồn tại trên AD.',
      '`CAS Unable to log`: kiểm tra login khớp `cn=` hoặc `sAMAccountName=` theo cấu hình `User Filter` và không chứa ký tự cấm.',
      'BẮT BUỘC: Khởi động lại dịch vụ **`bMx Skeeper REST Server`** sau mọi thay đổi trong Skeeper Control Panel.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 131,
    instPage: 131,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 6.11.5 trang 131–132',
    tags: ['active directory', 'skeeper', 'cas', 'samaccountname', 'ldap']
  }),
  makeMaeCode({
    code: 'RSBR-FAIL',
    enTitle: 'RSBR Backup & Silent Restore Failure / Timeout (> 4h) & 100GB Free Space',
    viTitle: 'Lỗi Sao lưu / Khôi phục RSBR (`Failed timeout >4h`, thiếu 100GB ổ F:, `Reset_Backup_Tool.cmd`)',
    errorGroup: 'software',
    subsystem: 'Backup & Restore (RSBR)',
    severity: 'critical',
    symptoms: 'Inst 9.5.3 pp.170–173: Quá trình Silent Restore báo `Failed timeout` (> 4 giờ) hoặc `Failure`, máy tự khởi động vào chế độ Maintenance System tương tác; hoặc tạo bản sao lưu RSBR thất bại.',
    causes: '1. Ổ đĩa `F:` không đủ tối thiểu 100GB dung lượng trống hoặc chưa dừng toàn bộ dịch vụ trước khi sao lưu.\n2. Lỗi ổ cứng hoặc tiến trình O&O DiskImage gặp sự cố.',
    steps: [
      'KHI SILENT RESTORE LỖI: Đăng nhập `bmx_admin` trong Maintenance System -> kiểm tra log tại `C:\\RemoteServerBackupRestore\\Log`, kiểm tra tình trạng ổ cứng và chạy lại restore.',
      'BẮT BUỘC SAU KHI KHÔI PHỤC LẠI THÀNH CÔNG (sau 1 lần fail): Chạy ngay **`F:\\RSBR_V1\\Reset_Backup_Tool.cmd`** từ MAESTRIA để đặt lại bộ đếm timeout!',
      'KHI TẠO BACKUP RSBR LỖI (9.5.3.4 tr.173): Đảm bảo ổ `F:` trống >= 100GB (hoặc chỉnh `PSBACKUPDriveFreeSpaceThreshold` trong `F:\\RSBR_V1\\ConfigurationFSE.ps1`), chạy `stop-and-kill-all.cmd` trước khi backup, kiểm tra log `F:\\RSBR_V1\\Log\\` và tiến trình `O&O DiskImage (x64) / oodiag.exe`.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 170,
    instPage: 170,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 9.5.3 trang 170–173',
    tags: ['rsbr', 'backup', 'restore', 'reset_backup_tool', '100gb', 'oodiag']
  }),
  makeMaeCode({
    code: 'BITLOCKER',
    enTitle: 'BitLocker Encryption Errors & 0x80070017 after Ghost Image Restore (9.6.5 & 9.11.3)',
    viTitle: 'Lỗi mã hóa BitLocker / USB Recovery Key & Mã 0x80070017 sau Ghost Image Restore',
    errorGroup: 'software',
    subsystem: 'Security / BitLocker Encryption',
    severity: 'critical',
    symptoms: 'Inst 9.6.5 pp.178–179 & 9.11.3 pp.204–205: Lỗi không nhận USB Recovery Key, lỗi chip TPM, hoặc sau Ghost Image Restore `autounlock.bat` thất bại với mã **`0x80070017`** (`INIT CRITICAL ERROR -- Cannot use manage-bde`).',
    causes: '1. Cắm nhiều hơn 1 USB hoặc USB chỉ đọc/đã dùng mã hóa máy khác; TPM tắt trong BIOS; thứ tự boot sai.\n2. Khóa auto-unlock cũ của Ghost Image gây xung đột BitLocker (`0x80070017`).',
    steps: [
      'LỖI 0x80070017 SAU GHOST IMAGE RESTORE (9.11.3 tr.204–205): Mở Command Prompt (Administrator) và chạy lệnh: **`manage-bde -autounlock -clearallkeys c:`**.',
      'LỖI USB RECOVERY KEY / TPM (9.6.5 tr.178–179): Chỉ cắm DUY NHẤT 1 USB Recovery Key có quyền ghi (không rút khi reboot; ưu tiên thứ tự boot ổ cứng trước USB); kiểm tra đã bật TPM trong BIOS; kiểm tra log tại `D:\\bioMerieux\\programs\\SysAdmin\\BitLocker\\Logs\\`.',
      'Nếu USB báo đã dùng cho máy khác -> cắm đúng USB gốc của máy (hoặc liên hệ Support xóa tệp `serial.txt`).'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 178,
    instPage: 204,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update — Section 9.6.5 tr.178 & Known Issue 9.11.3 tr.204',
    tags: ['bitlocker', '0x80070017', 'manage-bde', 'tpm', 'recovery key', '9.11.3']
  }),
  makeMaeCode({
    code: 'CERT-SSL',
    enTitle: 'SSL/TLS Certificate Errors & HTTP Redirect Disabled (9.8.3.3 & 9.11.10)',
    viTitle: 'Lỗi chứng chỉ SSL/TLS (`PEM password protected`) & Lỗi truy cập `http://` (9.11.10)',
    errorGroup: 'software',
    subsystem: 'Security / Certificates / HTTPS',
    severity: 'warning',
    symptoms: 'Inst 9.8.3.3 pp.186–190 & 9.11.10 tr.207: Trình duyệt báo lỗi chứng chỉ, báo `The PEM key file is password protected`, hoặc truy cập địa chỉ `http://...` không tự chuyển sang HTTPS mà báo lỗi.',
    causes: '1. Chuyển hướng HTTP -> HTTPS bị tắt hoàn toàn vì lý do bảo mật (9.11.10).\n2. Chứng chỉ thiếu Subject CN / SAN khớp hostname/IP, tệp PEM có mật khẩu, hoặc dùng chứng chỉ tự ký không đạt chuẩn X509 V3 SHA-256 RSA (`serverAuth` + `clientAuth`).',
    steps: [
      'Luôn truy cập MAESTRIA bằng giao thức **`https://`** (cổng 443), không dùng `http://`.',
      'Đảm bảo chứng chỉ SSL do CA ký đạt chuẩn X509 V3, SHA-256 RSA, có đủ cả `serverAuth` & `clientAuth`, có CN/SAN khớp chính xác Hostname & IP truy cập.',
      'Nếu gặp `The PEM key file is password protected`: cung cấp tệp khóa PEM không đặt mật khẩu, nạp lại và khởi động lại dịch vụ/máy chủ.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 186,
    instPage: 207,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update — Section 9.8.3.3 tr.186 & 9.11.10 tr.207',
    tags: ['ssl', 'tls', 'certificate', 'pem', 'https', '9.11.10']
  }),
  makeMaeCode({
    code: 'ACL-IGNORE',
    enTitle: 'ACL Control Panel Ignorable Errors & Forbidden Shared Folders (9.9 & 9.11.9)',
    viTitle: 'Các lỗi ACL Control Panel được phép bỏ qua & Quy định cấm Shared Folder (9.9 & 9.11.9)',
    errorGroup: 'software',
    subsystem: 'Windows ACL / Permissions',
    severity: 'info',
    symptoms: 'Inst 9.9 pp.192–194 & 9.11.9 tr.207: Nhật ký ACL Control Panel (`D:\\biomerieux\\data\\acl-control-panel\\logs`) báo lỗi `Error on User Authenticated Users creation`, lỗi trên `F:\\BMX-BACKUP`, hoặc lỗi trong thư mục tạm.',
    causes: '1. Một số thông báo ACL trên `Authenticated Users`, `F:\\BMX-BACKUP` và file tạm là hành vi đã biết không ảnh hưởng hệ thống.\n2. Ngược lại, tạo Shared Folder nằm trong `BIOMERIEUX_PROGRAMS/DATA/DB/BACKUP` sẽ bị Consistency Check chặn cứng.',
    steps: [
      'Các lỗi `Error on User Authenticated Users creation`, lỗi ACL đối với `F:\\BMX-BACKUP` (9.11.9) và lỗi tham chiếu file trong thư mục tạm có thể BỎ QUA an toàn.',
      'Tuyệt đối KHÔNG tạo Windows Shared Folder bên trong bất kỳ thư mục hệ thống nào thuộc `BIOMERIEUX_*`.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 192,
    instPage: 207,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update — Section 9.9 tr.192 & Known Issue 9.11.9 tr.207',
    tags: ['acl', 'authenticated users', 'bmx-backup', 'shared folders', '9.11.9']
  }),
  makeMaeCode({
    code: 'VIRTUO30-NPE',
    enTitle: 'Display Issue on Instrument Setup Screen When Connecting VIRTUO 3.0 (Known Issue 9.11.8)',
    viTitle: 'Lỗi hiển thị màn hình Instrument Setup khi kết nối VIRTUO 3.0 (NullPointerException — 9.11.8)',
    errorGroup: 'software',
    subsystem: 'Instrument Setup / VIRTUO 3.0',
    severity: 'warning',
    symptoms: 'Theo Known Issue 9.11.8 (Inst pp.206–207): Màn hình Instrument Setup gặp lỗi hiển thị khi kết nối VIRTUO 3.0 và `horus.log` ghi `java.lang.NullPointerException: Cannot invoke "java.util.List.iterator()" because "configurations" is null` tại `/bmxmwadmin`.',
    causes: '1. Lỗi đã biết trong giao diện Instrument Setup của MAESTRIA 5.1.7 đối với cấu hình VIRTUO 3.0 (khuyến cáo nâng cấp VIRTUO lên R3.1 qua HTTPS/BCI Connect).',
    steps: [
      'Ghi nhận log `horus.log` xác nhận đúng lỗi 9.11.8 (`configurations is null`).',
      'Tham khảo Section 9.11.8 (tr.206–207) hoặc lên kế hoạch nâng cấp VIRTUO 3.0 lên bản R3.1 để kết nối chuẩn qua BCI Connect HTTPS.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 206,
    instPage: 206,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.8 trang 206–207',
    tags: ['virtuo 3.0', 'nullpointerexception', 'instrument setup', '9.11.8']
  }),
  makeMaeCode({
    code: 'SPEC-TRANS',
    enTitle: 'Specimen Type Group Text Is Not Translated (Known Issue 9.11.2)',
    viTitle: 'Tên nhóm loại bệnh phẩm (Specimen Type Group) vẫn hiện tiếng Anh chưa dịch (9.11.2)',
    errorGroup: 'software',
    subsystem: 'Localization / Support Tools',
    severity: 'info',
    symptoms: 'Theo Known Issue 9.11.2 (Inst tr.204): Dù đã đổi ngôn ngữ giao diện MAESTRIA nhưng tên nhóm bệnh phẩm (Specimen type group) vẫn hiển thị tiếng Anh.',
    causes: '1. Chưa chạy công cụ cập nhật bản dịch cho bảng Specimen Type Groups.',
    steps: [
      'Mở **`MAESTRIA Service Software > Support Tool > Update specimen Type Groups Translation`**.',
      'Chọn ngôn ngữ mong muốn và nhấn **`Process`** để cập nhật bản dịch.'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 204,
    instPage: 204,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Known Issue 9.11.2 trang 204',
    tags: ['specimen type group', 'translation', '9.11.2']
  }),
  makeMaeCode({
    code: 'AV-EXCL',
    enTitle: 'Antivirus Folder Exclusions for MAESTRIA & CLARION Qlik',
    viTitle: 'Cấu hình loại trừ Antivirus tránh treo/chậm máy chủ MAESTRIA™ & CLARION™',
    errorGroup: 'software',
    subsystem: 'Server Performance / Antivirus',
    severity: 'warning',
    symptoms: 'Hệ thống MAESTRIA™ hoặc CLARION™ phản hồi rất chậm, khóa tệp cơ sở dữ liệu, lỗi backup/archive hoặc treo dịch vụ do phần mềm diệt virus quét thời gian thực (real-time scan).',
    causes: '1. Chưa cấu hình loại trừ (exclusions) các thư mục dữ liệu, cơ sở dữ liệu và Qlik trong phần mềm diệt virus của bệnh viện.',
    steps: [
      'Cấu hình loại trừ các thư mục MAESTRIA theo hướng dẫn mục Antivirus Setup trong User Manual (tr.22).',
      'Với máy chủ có cài CLARION™ Lab Analytics (CLARION UM Appendix B tr.17): bắt buộc loại trừ `%ProgramData%\\Qlik`, `%ProgramFiles%\\Qlik\\Sense`, thư mục share cài đặt, `D:\\Labanalytics`, và tắt giao thức SMB v1.'
    ],
    manualId: 'lib-mae-um',
    manualPage: 22,
    instPage: 20,
    manualRef: 'MAESTRIA™ User Manual tr.22 / CLARION UM Appendix B tr.17',
    tags: ['antivirus', 'exclusions', 'qlik', 'slow', 'performance']
  }),
  makeMaeCode({
    code: 'LOGS-HORUS',
    enTitle: 'Application Logs (horus.log), Daily Logs & Service List Reference (Ch. 9)',
    viTitle: 'Đường dẫn thu thập Nhật ký hệ thống (horus.log, Daily Logs) & Danh sách dịch vụ nền',
    errorGroup: 'software',
    subsystem: 'Diagnostics / Logs / Services',
    severity: 'info',
    symptoms: 'Cần thu thập tệp nhật ký lỗi chuẩn (không chứa thông tin định danh bệnh nhân PHI) để chẩn đoán sự cố hoặc gửi hỗ trợ kỹ thuật bioMérieux.',
    causes: '1. Phục vụ điều tra lỗi phần mềm, kết nối, nâng cấp, backup hoặc BitLocker.',
    steps: [
      'Core application log (không chứa PHI, Inst 9.1 tr.153): `D:\\bioMerieux\\data\\horus\\logs\\horus.log`.',
      'Thu thập gói Daily Logs: mở **`MAESTRIA Service Software > Daily logs`** (Inst 9.2 tr.154).',
      'Các thư mục log chuyên biệt khác: Consistency Check (`F:\\BMX-BACKUP\\Consistency-Check_5.1.7_...`), RSBR (`F:\\RSBR_V1\\Log\\` & `C:\\RemoteServerBackupRestore\\Log`), BitLocker (`D:\\bioMerieux\\programs\\SysAdmin\\BitLocker\\Logs\\`), ACL (`D:\\biomerieux\\data\\acl-control-panel\\logs`).',
      'Tra cứu đầy đủ tên các Windows Services và cổng TCP/IP (Ports) tại Section 9.7 (tr.180) & Section 9.15 (tr.221).'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 153,
    instPage: 153,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update — Section 9.1–9.15 trang 153–222',
    tags: ['horus.log', 'daily logs', 'services', 'ports', 'tcp']
  }),
  makeMaeCode({
    code: 'CFG-BEST',
    enTitle: 'Critical Configuration Rules (Specimen Expiration 365d, Deprecated Taxa, Consolidation)',
    viTitle: 'Checklist cấu hình chuẩn tránh lỗi vận hành (Hạn mã mẫu 365 ngày, Deprecated Taxa, Consolidation)',
    errorGroup: 'software',
    subsystem: 'Application Configuration V5.1',
    severity: 'info',
    symptoms: 'Phát sinh gộp nhầm mã bệnh phẩm dùng lại theo năm, lỗi Breakpoint sau nâng cấp 5.0 -> 5.1, hoặc quy tắc mới không áp dụng cho mẫu cũ.',
    causes: '1. Thiết lập sai thông số lõi trong cấu hình chuyên viên ứng dụng (Configuration Guide V5.1).',
    steps: [
      'Nếu phòng xét nghiệm dùng lại LabID mỗi năm: đặt `Specimen Expiration Duration = 365 days` (Cfg Guide tr.3).',
      'Sau khi nâng cấp từ 5.0 lên 5.1: rà soát toàn bộ bảng Breakpoints & Selective Reporting để cập nhật các `deprecated / deactivated taxa` (Cfg Guide tr.16 & Inst 4.2.11).',
      'Không sử dụng *Organism groups* rỗng trong Breakpoints / Selective Reporting; nhớ bật `AST results consolidation` nếu cần đẩy MDRO sang LIS.',
      'Lưu ý: Mọi AST rule mới tạo chỉ áp dụng cho kết quả phát sinh về sau, không tự áp dụng hồi tố cho kết quả cũ (Cfg Guide tr.30).'
    ],
    manualId: 'lib-mae-sm-cfg',
    manualPage: 3,
    instPage: 41,
    manualRef: 'Configuration Guide for MAESTRIA™ V5.1 — Trang 3, 16–20, 30',
    tags: ['configuration', '365 days', 'deprecated taxon', 'consolidation']
  }),
  makeMaeCode({
    code: 'ROLLBACK-517',
    enTitle: 'Migration Rollback & Post-Migration Mandatory Checks (4.2.11 & 4.2.16)',
    viTitle: 'Quy trình khôi phục (Rollback) khi nâng cấp lỗi & Checklist bắt buộc sau nâng cấp 5.1.7',
    errorGroup: 'software',
    subsystem: 'Upgrade / Rollback',
    severity: 'critical',
    symptoms: 'Quá trình nâng cấp lên MAESTRIA™ 5.1.7 gặp lỗi nghiêm trọng cần quay về phiên bản cũ, hoặc sau nâng cấp thiếu hoạt động của ActiveMQ / Notification Center / FlexPrep ACL.',
    causes: '1. Thiếu các bước Post-Migration bắt buộc (4.2.11) sau khi nâng cấp hoàn tất.\n2. Cần kích hoạt quy trình Rollback (4.2.16) từ bản sao lưu RSBR.',
    steps: [
      'CHECKLIST BẮT BUỘC SAU MIGRATION (Inst 4.2.11 pp.39–43): Kiểm tra FlexPrep ACL, chứng chỉ SSL, quy tắc MDRO, Deactivated Taxa, chạy `PostInstall_EnabledAndStart ActiveMQ`, khởi động lại MirthConnect cho `notificationCenter_JMS_Receiver`, kiểm tra Code Mapper (không còn pass-through) và tài khoản Admin Win11.',
      'KHI CẦN ROLLBACK (Inst 4.2.16 tr.43): Không tự xóa/cài đè thủ công; thực hiện đúng quy trình Rollback bằng bản sao lưu RSBR đã tạo trước khi nâng cấp và kiểm tra danh sách dịch vụ tại Section 9.15 (tr.221).'
    ],
    manualId: 'lib-mae-sm-inst',
    manualPage: 39,
    instPage: 43,
    manualRef: 'MAESTRIA™ 5.1.7 Install & Update (142200-H) — Section 4.2.11 & 4.2.16 trang 39–43',
    tags: ['rollback', 'post-migration', 'upgrade', '5.1.7']
  })
];
