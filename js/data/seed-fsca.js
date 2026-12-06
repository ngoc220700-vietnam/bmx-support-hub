// Thông báo an toàn FSCA / CSN thực tế được lọc từ thư mục BMX của người dùng (kèm PDF gốc đính kèm trực tiếp)

export const NOTICE_TYPES = [
  { id: 'FSCA', label: 'FSCA (An toàn khẩn cấp)', badgeClass: 'badge-critical' },
  { id: 'CSN', label: 'CSN (Thông báo khách hàng)', badgeClass: 'badge-info' },
  { id: 'FCA', label: 'FCA (Khắc phục hiện trường)', badgeClass: 'badge-warning' },
  { id: 'IFU', label: 'Cập nhật IFU / Kỹ thuật', badgeClass: 'badge-success' }
];

export const BUNDLED_SAFETY_NOTICES = [
  {
    id: 'sn-fsca-000064',
    type: 'FSCA',
    refNumber: 'FA-TWD-000064',
    secondaryRef: 'CRM: FA-043535 | INV-24494 / INV-30089 | Rev. 1',
    productId: 'vitek2',
    title: 'Kết quả kháng giả (cza02n, ipm05n, ipr01n, mev01n, pb02n) trên thẻ AST GN VITEK® 2 với Enterobacterales và/hoặc Pseudomonas aeruginosa',
    issueDate: '2026-01-05',
    dueDate: '2027-01-05',
    milestones: 'Hạn gửi thư khách hàng & báo cáo CQYT: 05-02-2026 | Delta Management (6 tháng): 05-07-2026 | Đóng FSCA: 05-01-2027',
    status: 'tracking',
    severity: 'critical',
    summary: 'Gia tăng khiếu nại liên quan đến kết quả QC vượt cao ngoài dải cho phép (Out-Of-Range High - OORH) và/hoặc kết quả kháng giả (MIC cao hơn thực tế) trên thẻ VITEK® 2 AST GN đối với Ceftazidime/Avibactam (cza02n), Imipenem (ipm05n), Imipenem/Relebactam (ipr01n), Meropenem/Vaborbactam (mev01n) và Polymyxin B (pb02n) khi thử nghiệm Enterobacterales và P. aeruginosa.',
    clinicalImpact: 'Hai nguy cơ chính: (1) QC không đạt (P. aeruginosa ATCC 27853 với ipm05n/pb02n; K. pneumoniae ATCC 700603 với cza02n); (2) Kết quả kháng giả trên chủng bệnh nhân dẫn đến đổi sang phác đồ kháng sinh kém hiệu quả hoặc độc tính cao hơn. Đánh giá rủi ro tổng thể: Minor (Mức hại bệnh nhân MDR-GNB: Serious/Critical).',
    requiredActions: [
      'Xác nhận lại bằng phương pháp thay thế khi chủng Enterobacterales hoặc P. aeruginosa có ý nghĩa lâm sàng cho kết quả Kháng (R) với cza02n, ipm05n, ipr01n, mev01n hoặc pb02n (Áp dụng khu vực EMEA, CANADA và ASPAC: YES).',
      'Cài đặt quy tắc bioART tùy chỉnh trên phần mềm VITEK 2 để tự động dừng đánh giá và tạo ghi chú trên Lab Report.',
      'Xem xét thực hiện rà soát hồi cứu các kết quả kháng có ý nghĩa lâm sàng trước đó theo quy định phòng xét nghiệm.',
      'Thu hồi Phiếu xác nhận (Phụ lục A - Mẫu xác nhận) bắt buộc từ khách hàng và gửi về CSKH Vietmedical (vy.trannguyenbao@vietmedical.com.vn).'
    ],
    bioartRule:
      '• Nếu (If): Vi sinh vật là "Enterobacterales/Enterobacteriaceae" hoặc "P. aeruginosa" VÀ Kháng sinh là [DRUG VERSION] (cza02n, ipm05n, ipr01n, mev01n, pb02n), phiên giải: R (Kháng).\n' +
      '• Thì (Then): Dừng để đánh giá + Tạo ghi chú trên Lab Report: "Theo FA-TWD-000064 FSCA, cần xác nhận kết quả kháng đối với [TÊN KHÁNG SINH] ([PHIÊN BẢN]) bằng phương pháp thay thế trước khi báo cáo; chỉ thực hiện khi có ý nghĩa lâm sàng."\n' +
      '• Lưu ý phiên bản phần mềm VITEK 2: Phần mềm <= 9.03 dùng thuật ngữ "Enterobacteriaceae"; phần mềm >= 9.04 dùng thuật ngữ "Enterobacterales".',
    affectedItems: [
      { ref: '423934', name: 'VITEK® 2 AST-N415', detail: 'ipm05n' },
      { ref: '424320', name: 'VITEK® 2 AST-N428', detail: 'ipm05n' },
      { ref: '424501', name: 'VITEK® 2 AST-N439', detail: 'cza02n / ipr01n / mev01n' },
      { ref: '424541', name: 'VITEK® 2 AST-N443', detail: 'cza02n / ipm05n / ipr01n' }
    ],
    attachments: [
      { manualId: 'lib-fsca-000064-vn', name: 'Customer Letter FA-TWD-000064 VN (Reviewed).pdf', pageCount: 5 },
      { manualId: 'lib-fsca-000064-en', name: 'Field Action Notification FA-TWD-000064 EN.pdf', pageCount: 22 }
    ],
    customerTracking: [],
    resourceUrl: 'https://resourcecenter.biomerieux.com/',
    updatedAt: '2026-12-03T10:40:00Z'
  },
  {
    id: 'sn-csn-2026-1213',
    type: 'CSN',
    refNumber: 'CSN 2026-1213-0',
    secondaryRef: 'CRM: FA-048197 | Customer Letter: BMX.2.007546 | Rev. 0',
    productId: 'vitek2',
    title: 'VITEK® Systems — Đánh giá theo ISO đối với Oxacillin và Cefoxitin Screen (Oxacillin and Cefoxitin Screen ISO Evaluation)',
    issueDate: '2026-03-23',
    dueDate: '2026-10-23',
    milestones: 'Gửi Customer Letter BMX.2.007546: 23-05-2026 (2 tháng) | Hoàn tất tùy chỉnh AES & Action on Product: 23-09-2026 (6 tháng) | Hạn đóng tổng thể: 23-10-2026 (7 tháng)',
    status: 'tracking',
    severity: 'warning',
    summary: 'Thông báo hoàn tất đánh giá sàng lọc Oxacillin và Cefoxitin Screen trên hệ thống VITEK® theo hướng dẫn ISO. Áp dụng trên toàn cầu (ngoại trừ Hoa Kỳ) cho nhóm Lâm sàng/Thú y (10-Clinical) và POL (20-POL). Yêu cầu phần mềm VITEK® 2 từ phiên bản v8.01 trở lên trước khi triển khai điểm gãy; không cần vật tư thay thế.',
    clinicalImpact: '• Điểm gãy Oxacillin mới (đã được bioMérieux thẩm định): Ảnh hưởng đến các phòng xét nghiệm dùng bộ tham số AES "Global CLSI-Based" và "VET: CLSI-Based".\n• Đặc tính hiệu năng cập nhật cho cả 2 công thức Cefoxitin Screen: Ảnh hưởng đến TẤT CẢ phòng xét nghiệm ngoài Hoa Kỳ, bất kể đang dùng bộ tham số AES nào.',
    requiredActions: [
      'Gửi thư thông báo khách hàng BMX.2.007546 ("Breakpoint and Performance Evaluations (ISO) for Implementation in VITEK 2 Software Oxacillin Cefoxitin Screen") tới tất cả đơn vị sử dụng thẻ VITEK 2 AST (Hạn: 23/05/2026).',
      'Kiểm tra điều kiện tiên quyết (Pre-requisite): Xác minh hệ thống khách hàng đang chạy phần mềm VITEK 2 từ phiên bản 8.01 trở lên trước khi triển khai cập nhật điểm gãy.',
      'Tạo Case trên CRM cho các khách hàng bị ảnh hưởng (ước tính ~2 giờ/KH). Nếu khách hàng yêu cầu hỗ trợ trực tiếp (on-site), tạo thủ công Work Order & Service Appointment trên CRM (ước tính ~4 giờ/KH).',
      'Thực hiện tùy chỉnh AES theo Customer Letter BMX.2.007546 (khách hàng có thể tự thực hiện; hoặc với hệ thống phiên bản 9.04.4 ONLY có thể nhập trực tiếp file xuất AES và BIOART đi kèm CSN — Hạn: 23/09/2026).',
      'Cập nhật trường "Breakpoints Version" trên trang Equipment của CRM (~1 giờ) và hoàn tất Phiếu xác nhận (Acknowledgement Form — AR/AC) nếu theo dõi ngoài CRM (Hạn đóng: 23/10/2026).'
    ],
    bioartRule:
      '• TÙY CHỌN IMPORT AES & BIOART (CHỈ ÁP DỤNG PHẦN MỀM v9.04.4): Gói cấu hình đính kèm CSN 2026-1213-0 đã tích hợp gộp toàn bộ thay đổi Breakpoint & bioART từ MAR 3917 (2018) đến CSN 2026-1211-1 (03/2026), bao gồm CLSI/EUCAST 2019–2025, tzp03n, vrc01n, cz05n...\n' +
      '• LƯU Ý QUAN TRỌNG VỀ RULE 5105: Tệp import bioART này KHÔNG tự động vô hiệu hóa quy tắc định sẵn 5105 (pre-defined rule 5105 — xem trang 7–9 thư BMX.1.098918 / CSN 5597); cần xử lý riêng cho từng phòng xét nghiệm vì liên quan đến ghi chú bên ngoài (external comment).\n' +
      '• Liên hệ hỗ trợ toàn cầu: Julie SCHLICHTING (julie.schlichting@biomerieux.com).',
    affectedItems: [
      { ref: '413642 / R / U', name: 'VITEK 2 HP RP5800 PC-XPE', detail: '413642, 413642R, 413642U' },
      { ref: '413862 / R / U', name: 'VITEK 2 HP RP5800 PC-WES7', detail: '413862, 413862R, 413862U' },
      { ref: '418880 / R / U', name: 'ARROW - VITEK 2 HP RP5800 PC-WES7', detail: '418880, 418880R, 418880U' },
      { ref: '420855 / R / U', name: 'VITEK 2 V7.01 / ARROW HP RP5810 PC WES7', detail: '420855, 420855R, 420855U' },
      { ref: '421648 / R / U', name: 'VITEK 2 V8.01 HP RP5810 PC WES7', detail: '421648, 421648R, 421648U' },
      { ref: '423041 / U', name: 'VITEK 2 V9.02 HP RP5810 PCW10', detail: '423041, 423041U' },
      { ref: '423584 / U', name: 'VITEK2 V9.02 - PC - XPRO WIN10', detail: '423584, 423584U' },
      { ref: '423465 / R / U', name: 'VITEK COMPACT PRO', detail: '423465, 423465R, 423465U' },
      { ref: '424574 / U', name: 'VITEK2 V9.04 – PC – XPRO WIN10', detail: '424574, 424574U' }
    ],
    attachments: [
      { manualId: 'lib-csn-2026-1213', name: 'CSN 2026-1213-0 - VITEK Systems Oxacillin & Cefoxitin Screen ISO Evaluation.pdf', pageCount: 7 }
    ],
    customerTracking: [],
    resourceUrl: 'https://resourcecenter.biomerieux.com/',
    updatedAt: '2026-12-03T16:15:00Z'
  },
  {
    id: 'sn-csn-2026-1398',
    type: 'CSN',
    refNumber: 'CSN 2026-1398-0',
    secondaryRef: 'Ref.: BMX.2.030824',
    productId: 'vitek2',
    title: 'Thư gửi khách hàng VITEK® 2 — Cập nhật phiên bản mới Hướng dẫn sử dụng (IFU) các thẻ kháng sinh đồ & tuân thủ IVDR',
    issueDate: '2026-08-01',
    dueDate: '',
    milestones: 'Thông báo khách hàng tải phiên bản IFU mới trên bioMérieux Resource Center',
    status: 'active',
    severity: 'info',
    summary: 'Thông báo cập nhật phiên bản mới của Hướng dẫn sử dụng (IFU) đối với 8 mã thẻ kháng sinh đồ VITEK® 2 bao gồm thay đổi liên quan đánh giá điểm gãy (breakpoints), phê duyệt của FDA và tuân thủ yêu cầu IVDR.',
    clinicalImpact: 'Phòng xét nghiệm cần cập nhật phiên bản IFU mới nhất vào hồ sơ quản lý tài liệu và đối chiếu thay đổi điểm gãy khi đọc kết quả AST.',
    requiredActions: [
      'Gửi thư thông báo CSN 2026-1398-0 tới khách hàng đang dùng 1 trong 8 mã thẻ bị ảnh hưởng.',
      'Hướng dẫn khách hàng tải phiên bản IFU mới trên Resource Center (https://resourcecenter.biomerieux.com/).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423928', name: 'AST-N413', detail: 'New IFU: 057227-02' },
      { ref: '423933', name: 'AST-N414', detail: 'New IFU: 057228-02' },
      { ref: '423934', name: 'AST-N415', detail: 'New IFU: 057229-02' },
      { ref: '423864', name: 'AST-N405', detail: 'New IFU: 056670-02' },
      { ref: '410770', name: 'AST-GP72', detail: 'New IFU: 046097-02' },
      { ref: '22252', name: 'AST-P584', detail: 'New IFU: 046135-03' },
      { ref: '22276', name: 'AST-P586', detail: 'New IFU: 045511-02' },
      { ref: '22336', name: 'AST-P608', detail: 'New IFU: 046214-02' }
    ],
    attachments: [
      { manualId: 'lib-csn-2026-1398', name: 'CSN 2026-1398-0 - VITEK 2 IFU Updates VN.pdf', pageCount: 1 }
    ],
    customerTracking: [],
    resourceUrl: 'https://resourcecenter.biomerieux.com/',
    updatedAt: '2026-12-03T10:40:00Z'
  },
  {
    id: 'sn-csn-4777-1',
    type: 'CSN',
    refNumber: 'CSN 4777-1',
    secondaryRef: 'BACT/ALERT VIRTUO',
    productId: 'virtuo',
    title: 'BACT/ALERT® VIRTUO® — Hướng dẫn xử lý trùng mã vạch chai (Handling Duplicate Bottle IDs)',
    issueDate: '2023-06-01',
    dueDate: '',
    milestones: 'Tài liệu kỹ thuật tham chiếu xử lý sự cố trùng Bottle ID trên VIRTUO',
    status: 'active',
    severity: 'warning',
    summary: 'Thông báo hỗ trợ khách hàng (CSN) hướng dẫn quy trình nhận diện và xử lý tình huống trùng mã vạch chai (Duplicate Bottle ID) trên hệ thống cấy máu BACT/ALERT® VIRTUO®.',
    clinicalImpact: 'Giúp tránh nhầm lẫn mẫu cấy máu hoặc từ chối nạp chai khi phát sinh trùng Bottle ID.',
    requiredActions: [
      'Mở tài liệu PDF đính kèm (có nút Dịch VI song ngữ) để tra cứu các bước xử lý chi tiết trên VIRTUO.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: 'VIRTUO', name: 'BACT/ALERT® VIRTUO®', detail: 'Duplicate Bottle IDs' }
    ],
    attachments: [
      { manualId: 'lib-vir-csn-dup', name: 'CSN 4777-1 - VIRTUO Handling Duplicate Bottle IDs.pdf', pageCount: 0 }
    ],
    customerTracking: [],
    resourceUrl: 'https://resourcecenter.biomerieux.com/',
    updatedAt: '2026-12-03T10:40:00Z'
  },
  {
    id: 'sn-csn-2023-244-0',
    type: 'CSN',
    refNumber: 'CSN 2023-244-0',
    secondaryRef: 'BACT/ALERT 3D & VIRTUO',
    productId: 'virtuo',
    title: 'BACT/ALERT® — Biểu mẫu thu thập thông tin Troubleshooting (Troubleshooting Forms)',
    issueDate: '2023-05-01',
    dueDate: '',
    milestones: 'Biểu mẫu chuẩn thu thập thông tin điều tra sự cố BACT/ALERT',
    status: 'active',
    severity: 'info',
    summary: 'Bộ biểu mẫu chuẩn của bioMérieux dùng để thu thập thông tin sự cố cấy máu (âm tính giả, dương tính giả, lỗi sensor chai) trước khi gửi điều tra kỹ thuật.',
    clinicalImpact: 'Đảm bảo thu thập đủ dữ liệu cần thiết (số Lot chai, thời gian ủ, biểu đồ phát triển) khi hỗ trợ khách hàng.',
    requiredActions: [
      'Sử dụng biểu mẫu đính kèm trong file PDF khi ghi nhận khiếu nại kỹ thuật hệ thống BACT/ALERT.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: 'BTA / VIRTUO', name: 'Hệ thống BACT/ALERT 3D & VIRTUO', detail: 'Troubleshooting Forms' }
    ],
    attachments: [
      { manualId: 'lib-vir-csn-tsform', name: 'CSN 2023-244-0 - BACTALERT Troubleshooting Forms.pdf', pageCount: 0 }
    ],
    customerTracking: [],
    resourceUrl: 'https://resourcecenter.biomerieux.com/',
    updatedAt: '2026-12-03T10:40:00Z'
  },
  {
    id: 'sn-csn-2026-1405',
    type: 'CSN',
    refNumber: 'CSN 2026-1405-0',
    secondaryRef: 'GCS Portal | MAESTRIA Vault Repair Tool',
    productId: 'maestria',
    title: 'MAESTRIA™ — Phát hành công cụ MAESTRIA Vault Repair Tool & Hướng dẫn xử lý lỗi Vault',
    issueDate: '2026-08-15',
    dueDate: '',
    milestones: 'Tài liệu FSE xử lý sự cố HashiCorp Vault / mật mã nội bộ trên máy chủ MAESTRIA™',
    status: 'active',
    severity: 'warning',
    summary: 'Thông báo hỗ trợ kỹ thuật phát hành công cụ MAESTRIA Vault Repair Tool cùng Software Release Note và hướng dẫn Troubleshooting chuyên sâu để khắc phục tình trạng lỗi Vault không khởi động hoặc hỏng chứng chỉ/khóa bí mật trên máy chủ MAESTRIA™.',
    clinicalImpact: 'Khi Vault bị lỗi, các dịch vụ lõi của MAESTRIA™ có thể không khởi chạy được, gây gián đoạn kết nối thiết bị và truyền kết quả LIS. Sử dụng công cụ Vault Repair Tool giúp khôi phục nhanh máy chủ mà không cần cài lại toàn bộ.',
    requiredActions: [
      'Đọc kỹ Software Release Note để xác nhận phiên bản MAESTRIA™ tương thích trước khi chạy công cụ.',
      'Sao lưu máy chủ / snapshot VM MAESTRIA™ trước khi thực hiện sửa chữa Vault theo hướng dẫn trong CSN 2026-1405-0.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: 'MAESTRIA', name: 'MAESTRIA™ Server', detail: 'Vault Repair Tool & Troubleshooting Guide' }
    ],
    attachments: [
      { manualId: 'lib-gcs-mae-vault-csn', name: 'CSN 2026-1405-0 - MAESTRIA Vault Repair Tool.pdf', pageCount: 0 },
      { manualId: 'lib-gcs-mae-vault-rn', name: 'MAESTRIA Vault Repair Tool - Software Release Note.pdf', pageCount: 0 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:25:00Z'
  },
  {
    id: 'sn-csn-2026-1352',
    type: 'CSN',
    refNumber: 'CSN 2026-1352-0',
    secondaryRef: 'GCS Portal | 069765 R05 A | FilmArray Torch',
    productId: 'filmarray',
    modelId: 'fa-torch',
    title: 'BIOFIRE® FILMARRAY® Torch — Phát hành Field Service Manual mới nhất cho Computer Base (069765 R05 A)',
    issueDate: '2026-06-18',
    dueDate: '',
    milestones: 'Cập nhật Service Manual chuẩn FSE cho BIOFIRE® FILMARRAY® Torch Base',
    status: 'active',
    severity: 'info',
    summary: 'Phát hành phiên bản mới R05 A của tài liệu 069765 (HTFA Computer Base Field Service Manual) cho hệ thống BIOFIRE® FILMARRAY® Torch, bổ sung quy trình tháo lắp, thay thế linh kiện và chẩn đoán lỗi phần cứng Base.',
    clinicalImpact: 'Giúp kỹ sư hiện trường (FSE) tra cứu sơ đồ kết nối, danh mục linh kiện và quy trình bảo trì chuẩn cho Model FILMARRAY® Torch.',
    requiredActions: [
      'Sử dụng bản 069765 R05 A đính kèm làm tài liệu tham chiếu chính thức khi bảo dưỡng hoặc sửa chữa phần cứng FILMARRAY® Torch Computer Base.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '069765 R05 A', name: 'BIOFIRE® FILMARRAY® Torch', detail: 'HTFA Computer Base Field Service Manual' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fa-torch-sm', name: '069765 - HTFA Computer Base Field Service Manual R05 A.pdf', pageCount: 0 },
      { manualId: 'lib-gcs-fa-ts-238', name: 'CSN 2023-238-1 - BIOFIRE & FILMARRAY Instrument Failure Handling.pdf', pageCount: 0 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:25:00Z'
  }
];

export const SEED_SAFETY_NOTICES = BUNDLED_SAFETY_NOTICES;
