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
    id: 'sn-csn-2026-1315',
    type: 'CSN',
    refNumber: 'CSN 2026-1315-0',
    secondaryRef: 'CRM: FA-052800 | Customer Letter: BMX.2.016821 | SOP 068131 | CLSI M100-Ed36 (2026)',
    productId: 'vitek2',
    modelIds: ['v2-compact', 'v2-compact-pro', 'v2-shared'],
    title: 'VITEK® 2 / COMPACT PRO — Áp dụng thay đổi Breakpoint CLSI M100-Ed36 (2026) & Hướng dẫn cấu hình AES (BMX.2.016821)',
    issueDate: '2026-06-10',
    dueDate: '2026-10-10',
    milestones: 'Xác định KH dùng Global CLSI-Based: 10-08-2026 | Cung cấp BMX.2.016821 (29tr) + Validation Guide + Ack Form & cập nhật CRM "CLSI NYV 2026": 10-10-2026',
    status: 'tracking',
    severity: 'warning',
    summary:
      'Hướng dẫn triển khai thay đổi điểm gãy CLSI M100-Ed36 (2026) cho các phòng xét nghiệm dùng bộ tham số nguồn Global CLSI-Based trên VITEK® 2, VITEK® 2 COMPACT & VITEK® COMPACT PRO (phần mềm ≥ v8.01, toàn cầu trừ Hoa Kỳ):\n' +
      '• Bảng 2 — Sẵn sàng cấu hình NGAY trong AES (đã được bioMérieux đánh giá theo ISO 20776-2:2021): Acinetobacter với Amikacin (an03n: ≤8 S | 16 I | ≥32 R), Gentamicin (gm02n: ≤2 S | 4 I | ≥8 R), Tobramycin (tm02n: ≤2 S | 4 I | ≥8 R).\n' +
      '• Bảng 1 — Cần TỰ THẨM ĐỊNH TẠI CHỖ (On-site Validation, Att.1 SOP 068131) & ký Phiếu xác nhận (Acknowledgement Form, Att.2 SOP 068131) nếu áp dụng sớm: Trimethoprim/Sulfamethoxazole (sxt01n, thẻ ST) trên Streptococcus nhóm β-tan huyết (Skin, soft tissue): VITEK 2 ≤10 S | 20 I | ≥40 R (CLSI ≤0.5 S | 1 I | ≥2 R). bioMérieux sẽ đánh giá hiệu năng trong năm 2026.\n' +
      '• Bảng 3 — KHÔNG được bioMérieux đánh giá (phiên bản sắp ngừng lưu hành): Amikacin (an01n), Gentamicin (gm01n), Tobramycin (tm01n) trên thẻ GN.',
    clinicalImpact:
      '• Áp dụng ngay chuẩn CLSI M100-Ed36 (2026) cho Acinetobacter (an03n/gm02n/tm02n) không cần thẩm định bổ sung; mọi giới hạn hiệu năng hiện tại vẫn giữ nguyên.\n' +
      '• Đối với TMP-SMX (sxt01n) trên Streptococcus β-hemolytic group: chỉ áp dụng cho bệnh phẩm Da & mô mềm (Skin, soft tissue) — BẮT BUỘC XÓA breakpoint tại Infection Site "Other" để tránh phiên giải sai vị trí nhiễm trùng; phải ký Acknowledgement Form & thực hiện On-site Validation nếu áp dụng sớm.\n' +
      '• Lưu ý khi mở khóa tùy chỉnh AES: hệ thống sẽ tự động đăng xuất toàn bộ remote users và tạm dừng expertization/phiên giải trong suốt thời gian thao tác.',
    requiredActions: [
      'Kiểm tra hệ thống VITEK 2 / COMPACT PRO đang chạy phần mềm ≥ v8.01, sử dụng bộ tham số nguồn Global CLSI-Based và đã có Custom Parameter Set trong AES Configuration (Phụ lục 2, tr. 6–14).',
      'Với Bảng 2 (Sẵn sàng áp dụng ngay): chỉnh sửa breakpoint trong AES cho Acinetobacter trên thẻ GN gồm Amikacin (an03n: ≤8 S / 16 I / ≥32 R), Gentamicin (gm02n: ≤2 S / 4 I / ≥8 R) và Tobramycin (tm02n: ≤2 S / 4 I / ≥8 R).',
      'Với Bảng 1 (sxt01n trên thẻ ST — Streptococcus β-hemolytic group): gửi Customer Letter BMX.2.016821, Validation Guide (Att.1 SOP 068131) và thu hồi Acknowledgement Form đã ký (Att.2 SOP 068131) trước khi áp dụng sớm; cập nhật CRM trường "Breakpoints Version" thành "CLSI NYV 2026".',
      'Phụ lục 3 (tr. 29) — Cấu hình bắt buộc cho sxt01n: Thêm breakpoint cho Organism = Streptococcus β-hemolytic group | Antibiotic = Trimethoprim/Sulfamethoxazole | Card Class = Streptococcal Susceptibility | Infection Site = Skin, soft tissue | Version = sxt01n (≤10 S / 20 I / ≥40 R), SAU ĐÓ XÓA (DELETE) dòng breakpoint ở Infection Site = "Other".',
      'Sau khi lưu tùy chỉnh AES, vào biểu tượng Print → xuất và lưu "AES User Changes Report" (Phụ lục 2, tr. 27–28) cho hồ sơ kiểm định.'
    ],
    bioartRule:
      '• CẤU HÌNH AES (Phụ lục 2 & 3 — Customer Letter BMX.2.016821, 29 trang):\n' +
      '  1) Vào VITEK 2 Systems → AES Configuration → mở khóa (biểu tượng ổ khóa) → nếu chưa có Custom Parameter Set thì chọn bộ nguồn (VD: CLSI+Natural Resistance / Global CLSI-Based) → bấm NEW tạo Custom Parameter Set → chọn Breakpoints → bấm NEW tạo Custom MIC Interpretation Guideline.\n' +
      '  2) Bảng 2 (Acinetobacter — thẻ GN, áp dụng ngay): sửa an03n (≤8 S / 16 I / ≥32 R), gm02n (≤2 S / 4 I / ≥8 R), tm02n (≤2 S / 4 I / ≥8 R).\n' +
      '  3) Bảng 1 & Phụ lục 3 (Streptococcus β-hemolytic group — thẻ ST / AST-ST02, sau thẩm định tại chỗ): thêm dòng Infection Site = "Skin, soft tissue" cho phiên bản sxt01n (≤10 S / 20 I / ≥40 R, Comment: CLSI 2026) → BẮT BUỘC XÓA dòng Infection Site = "Other".\n' +
      '  4) Quy tắc chung AES (tr. 24): khi tạo mới breakpoint cho Infection Site riêng (như Meningitis), phải tạo mức "Other" trước rồi mới tạo site cụ thể.\n' +
      '  5) In lưu báo cáo "AES User Changes Report" (tr. 27–28).',
    affectedItems: [
      { ref: 'sxt01n (ST / AST-ST02)', name: 'Trimethoprim/Sulfamethoxazole — Streptococcus β-hemolytic (Skin, soft tissue)', detail: 'Bảng 1 (Cần tự thẩm định): VITEK 2 ≤10 S / 20 I / ≥40 R (CLSI ≤0.5 / 1 / ≥2) + XÓA site Other' },
      { ref: 'an03n (GN)', name: 'Amikacin — Acinetobacter', detail: 'Bảng 2 (Áp dụng ngay — ISO 20776-2:2021): ≤8 S | 16 I | ≥32 R' },
      { ref: 'gm02n (GN)', name: 'Gentamicin — Acinetobacter', detail: 'Bảng 2 (Áp dụng ngay — ISO 20776-2:2021): ≤2 S | 4 I | ≥8 R' },
      { ref: 'tm02n (GN)', name: 'Tobramycin — Acinetobacter', detail: 'Bảng 2 (Áp dụng ngay — ISO 20776-2:2021): ≤2 S | 4 I | ≥8 R' },
      { ref: 'an01n / gm01n / tm01n (GN)', name: 'Amikacin / Gentamicin / Tobramycin (Phiên bản cũ)', detail: 'Bảng 3: Sắp ngừng lưu hành — KHÔNG được bioMérieux đánh giá' },
      { ref: '413642–424574 / 423465', name: 'VITEK® 2 Systems PC (≥ v8.01) & VITEK® COMPACT PRO', detail: '423465, 423465R, 423465U (CRM: CLSI NYV 2026)' }
    ],
    attachments: [
      { manualId: 'lib-csn-2026-1315', name: 'Customer Letter BMX.2.016821 — CLSI 2026 Breakpoint Changes & AES Guide.pdf', pageCount: 29 },
      { manualId: 'lib-gcs-fsca-1315', name: 'CSN 2026-1315-0 — Internal GCS Notice.pdf', pageCount: 7 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-10T06:45:00Z'
  },
  {
    id: 'sn-csn-2026-1213',
    type: 'CSN',
    refNumber: 'CSN 2026-1213-1',
    secondaryRef: 'CRM: FA-051121 | Customer Letter: BMX.2.007546 Rev. 2 | Rev. 1',
    productId: 'vitek2',
    modelIds: ['v2-compact', 'v2-compact-pro', 'v2-shared'],
    title: 'VITEK® Systems — Đánh giá theo ISO đối với Oxacillin và Cefoxitin Screen (Rev. 1 — Hủy & thay thế CSN 2026-1213-0)',
    issueDate: '2026-05-19',
    dueDate: '2026-12-19',
    milestones: 'Rev.1 (19-05-2026) thay thế Rev.0 | Gửi Customer Letter BMX.2.007546 Rev.2: 19-07-2026 | Tùy chỉnh AES: 19-11-2026 | Đóng tổng thể: 19-12-2026',
    status: 'tracking',
    severity: 'warning',
    summary: 'Phiên bản Rev.1 (thay thế hoàn toàn 2026-1213-0) cập nhật thư khách hàng BMX.2.007546 Rev.2 do bản Rev.0 trước đó bị thiếu ảnh chọn bộ tham số EUCAST trong quy tắc bioART Oxacillin. Công bố hoàn tất đánh giá Oxacillin & Cefoxitin Screen theo chuẩn ISO trên toàn cầu (ngoài Hoa Kỳ); yêu cầu phần mềm VITEK 2 ≥ v8.01.',
    clinicalImpact: '• Khách hàng dùng EUCAST từng nhận bản Customer Letter gốc BẮT BUỘC phải nhận lại bản BMX.2.007546 Rev.2 và kiểm tra lại custom bioART rule (Hình 1).\n• Điểm gãy Oxacillin mới ảnh hưởng bộ tham số AES "Global CLSI-Based" và "VET: CLSI-Based"; đặc tính hiệu năng Cefoxitin Screen cập nhật ảnh hưởng TẤT CẢ phòng xét nghiệm ngoài Hoa Kỳ.',
    requiredActions: [
      'Gửi lại Customer Letter BMX.2.007546 REV. 2 tới mọi đơn vị dùng thẻ VITEK 2 AST (đặc biệt các lab EUCAST đã nhận bản cũ — Hạn: 19/07/2026).',
      'Xác minh phiên bản phần mềm VITEK 2 ≥ v8.01 trước khi triển khai điểm gãy (chỉ hệ thống v9.04.4 được phép import trực tiếp file AES & BIOART xuất sẵn).',
      'Kiểm tra custom bioART rule Oxacillin trên lab EUCAST khớp đúng Hình 1 trong thư BMX.2.007546 Rev.2; cập nhật trường "Breakpoints Version" trên CRM (Hạn: 19/11/2026).'
    ],
    bioartRule:
      '• CẢNH BÁO REV. 1 (EUCAST): Bản Customer Letter gốc trước đây bị thiếu bước chọn bộ tham số EUCAST trong ảnh chụp quy tắc bioART Oxacillin. Phải đối chiếu lại Hình 1 của BMX.2.007546 REV. 2!\n' +
      '• IMPORT TỰ ĐỘNG (CHỈ v9.04.4): File import đi kèm tích hợp gộp toàn bộ thay đổi Breakpoint & bioART từ MAR 3917 đến CSN 2026-1211-1, nhưng KHÔNG tự vô hiệu hóa rule 5105.',
    affectedItems: [
      { ref: '413642 / 413862 / 418880', name: 'VITEK 2 HP RP5800 PC (XPE / WES7)', detail: 'Bản thường, (R), (U)' },
      { ref: '420855 / 421648 / 423041', name: 'VITEK 2 HP RP5810 PC (V7.01–V9.02)', detail: 'Yêu cầu nâng cấp ≥ v8.01' },
      { ref: '423584 / 424574', name: 'VITEK 2 V9.02 / V9.04 PC XPRO WIN10', detail: 'v9.04.4 hỗ trợ import AES/BIOART' },
      { ref: '423465 / R / U', name: 'VITEK® COMPACT PRO', detail: '423465, 423465R, 423465U' }
    ],
    attachments: [
      { manualId: 'lib-csn-2026-1213', name: 'CSN 2026-1213-1 - VITEK Systems Oxacillin & Cefoxitin Screen ISO Evaluation (Rev 1).pdf', pageCount: 7 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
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
  },
  // ====== LOẠT 19 BẢN TIN FSCA & CSN 2025–2026 ĐÀO TỪ GCS PORTAL (7 HỆ THỐNG) ======
  {
    id: 'sn-csn-2026-1272',
    type: 'CSN',
    refNumber: 'CSN 2026-1272-0',
    secondaryRef: 'CRM: FA-050035 | Customer Letter: BMX.2.009499 | SOP 068131',
    productId: 'vitek2',
    modelIds: ['v2-compact', 'v2-compact-pro', 'v2-shared'],
    title: 'VITEK® 2 Systems — Triển khai thay đổi điểm gãy EUCAST 2026 chưa qua thẩm định hãng (Not Yet Validated — Tùy chọn)',
    issueDate: '2026-04-17',
    dueDate: '2026-09-17',
    milestones: 'Xác định KH có nhu cầu: 17-06-2026 | Gửi bộ tài liệu (Letter BMX.2.009499 + Validation Guide + Ack Form): 17-08-2026 | Hạn đóng: 17-09-2026',
    status: 'tracking',
    severity: 'warning',
    summary: 'Hướng dẫn triển khai tùy chọn (strictly optional) các thay đổi điểm gãy EUCAST 2026 đang chờ bioMérieux thẩm định trên hệ thống VITEK® 2 (bao gồm cả VITEK 2 Compact và VITEK COMPACT PRO). Áp dụng toàn cầu trừ Hoa Kỳ; yêu cầu phần mềm ≥ v8.01.',
    clinicalImpact: 'Cho phép phòng xét nghiệm áp dụng sớm điểm gãy EUCAST 2026 trước khi hãng hoàn tất thẩm định. Phòng xét nghiệm phải tự chịu trách nhiệm pháp lý & ký Phiếu xác nhận (Acknowledgement Form, Phụ lục 2 của SOP 068131).',
    requiredActions: [
      'Xác nhận phần mềm VITEK 2 tại phòng xét nghiệm đạt từ v8.01 trở lên.',
      'Cung cấp đủ 3 tài liệu cho KH có nhu cầu: Customer Letter BMX.2.009499, Global Antimicrobial Breakpoint Validation Guide (Att.1 SOP 068131), và Customer Acknowledgement Form (Att.2 SOP 068131).',
      'Lưu hồ sơ Phiếu xác nhận đã ký và cập nhật trường "Breakpoints Version" trên CRM thành "EUCAST NYV 2026".'
    ],
    bioartRule: 'Tham khảo hướng dẫn tùy chỉnh AES & bioART chi tiết trong thư BMX.2.009499 đính kèm trang 5 của CSN 2026-1272-0.',
    affectedItems: [
      { ref: '413642–424574', name: 'VITEK® 2 Systems PC (v8.01 → v9.04)', detail: 'Yêu cầu ≥ v8.01' },
      { ref: '423465 / R / U', name: 'VITEK® COMPACT PRO', detail: 'Tùy chọn triển khai EUCAST NYV 2026' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1272', name: 'CSN 2026-1272-0 - VITEK 2 EUCAST 2026 Breakpoint Changes (NYV).pdf', pageCount: 5 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-fsca-2025-1149',
    type: 'FSCA',
    refNumber: 'FA-TWD-000045-1 / CSN 2025-1149-0',
    secondaryRef: 'CRM: FA-043097 | Colistin (cs02n)',
    productId: 'vitek2',
    modelId: 'v2-shared',
    title: 'VITEK® 2 — Theo dõi tiếp theo FA-TWD-000045-1: Kết luận điều tra kết quả Kháng giả Colistin (cs02n) trên 23 mã thẻ AST GN',
    issueDate: '2025-12-12',
    dueDate: '2026-03-12',
    milestones: 'Gửi Customer Letter: 12-02-2026 | Hạn hoàn tất: 12-03-2026 | Hỗ trợ cài đặt bioART rule tùy chọn (~30 phút)',
    status: 'tracking',
    severity: 'critical',
    summary: 'Thông báo kết luận điều tra nguyên nhân và hướng dẫn tiếp theo của FSCA FA-TWD-000045-1 liên quan đến hiện tượng kết quả Kháng giả (False Resistant) đối với Colistin phiên bản cs02n trên 23 dòng thẻ kháng sinh đồ VITEK® 2 AST GN (bao gồm AST-N438, N439, N443, N444, N462, N475...).',
    clinicalImpact: 'Nguy cơ báo cáo nhầm chủng nhạy cảm thành Kháng Colistin (cs02n) — kháng sinh dự trữ cuối cùng điều trị vi khuẩn Gram âm đa kháng (MDR-GNB). Cần thông báo ngay khách hàng và hỗ trợ tạo quy tắc bioART cảnh báo nếu khách hàng yêu cầu.',
    requiredActions: [
      'Gửi Customer Letter (đính kèm trong CSN 2025-1149-0) tới toàn bộ khách hàng đang sử dụng 1 trong 23 mã thẻ AST GN có chứa Colistin cs02n.',
      'Nếu khách hàng yêu cầu, FAS hỗ trợ tạo quy tắc bioART tùy chọn (~30 phút) để dừng đánh giá và xác nhận lại kết quả Kháng Colistin bằng phương pháp tham chiếu (broth microdilution).'
    ],
    bioartRule: 'Hỗ trợ thiết lập quy tắc bioART tùy chọn cảnh báo xác nhận lại kết quả Colistin (cs02n) = R trước khi trả kết quả lâm sàng (xem chi tiết Customer Letter trong PDF đính kèm).',
    affectedItems: [
      { ref: '424499 / 424501 / 424541', name: 'AST-N438 / AST-N439 / AST-N443', detail: 'Chứa Colistin cs02n' },
      { ref: '423936 / 424196 / 424502', name: 'AST-N412 / AST-N427 / AST-N440', detail: 'Chứa Colistin cs02n' },
      { ref: '424587 / 424620 / 424633', name: 'AST-N444 / AST-N447 / AST-N448', detail: 'Chứa Colistin cs02n' },
      { ref: '424839–425019', name: 'AST-N462/463/465/475/476/477 & XN21/22/24/25/28/29/35/37', detail: 'Tổng cộng 23 mã thẻ bị ảnh hưởng' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1149', name: 'FA-043097 / CSN 2025-1149-0 - VITEK 2 False Resistant Colistin (cs02n).pdf', pageCount: 6 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2026-1456',
    type: 'CSN',
    refNumber: 'CSN 2026-1456-0',
    secondaryRef: 'VITEK COMPACT PRO | P/N 6208834',
    productId: 'vitek2',
    modelId: 'v2-compact-pro',
    title: 'VITEK® COMPACT PRO — Kiểm tra lớp cách điện dây nguồn bơm chân không (Vacuum Pump Wiring Inspection)',
    issueDate: '2026-10-19',
    dueDate: '',
    milestones: 'Áp dụng bắt buộc cho FSE khi Lắp đặt máy mới & Bảo dưỡng định kỳ (PM) toàn bộ máy VITEK® COMPACT PRO',
    status: 'active',
    severity: 'critical',
    summary: 'Cảnh báo kỹ thuật cho FSE về tình trạng trầy xước/hỏng lớp cách điện dây nguồn bơm chân không (Vacuum Pump Power Cable) trên máy VITEK® COMPACT PRO do rung động vận chuyển hoặc rung khi bơm chạy, do các máy đã lắp chưa có cơ cấu cố định định tuyến dây mới.',
    clinicalImpact: 'Vận hành máy có dây nguồn bơm bị hỏng cách điện có thể gây chập mạch bên trong, làm cháy cầu chì 10A trên bo mạch phân phối nguồn AC (AC Power Distribution Board), hỏng bo mạch TRIAC, hỏng bơm chân không và làm nhảy aptomat/UPS phòng xét nghiệm.',
    requiredActions: [
      'Kiểm tra trực quan toàn bộ lớp cách điện dây nguồn bơm chân không TRƯỚC khi cấp điện khởi động lần đầu cho mọi máy VITEK® COMPACT PRO mới lắp.',
      'Kiểm tra dây nguồn bơm chân không trong tất cả các đợt bảo dưỡng định kỳ (PM) sắp tới.',
      'Nếu phát hiện bất kỳ dấu hiệu mòn/rách lớp cách điện nào: TUYỆT ĐỐI KHÔNG VẬN HÀNH MÁY — thay ngay cụm bơm chân không (P/N 6208834) trước khi đưa máy vào sử dụng lại.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423465 / R / U', name: 'VITEK® COMPACT PRO (Clinical)', detail: 'Kiểm tra dây bơm chân không; thay P/N 6208834 nếu hỏng' },
      { ref: '423468 / R / U', name: 'VITEK® COMPACT PRO - INDUSTRY', detail: 'Áp dụng cho cả máy mới, (R) và (U)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1456', name: 'CSN 2026-1456-0 - VITEK COMPACT PRO Vacuum Pump Wiring Inspection.pdf', pageCount: 3 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2025-1110',
    type: 'CSN',
    refNumber: 'CSN 2025-1110-1',
    secondaryRef: 'CRM: FA-045051 | CI-004240 | Rev. 1',
    productId: 'bactalert3d',
    modelId: 'bta-3d-shared',
    title: 'BACT/ALERT® FA PLUS & BIOFIRE® BCID2 — Nhiễu axit nucleic vi khuẩn không sống (Enterobacterales) trên lô chai Lot 0004103586',
    issueDate: '2026-01-29',
    dueDate: '2026-04-29',
    milestones: 'Rev.1 (29-01-2026) thay thế Rev.0 | Gửi Customer Letter: 29-03-2026 | Đóng: 29-04-2026 | Khu vực: Philippines, Úc, Đài Loan, Thái Lan, Hàn Quốc',
    status: 'tracking',
    severity: 'critical',
    summary: 'Điều tra CI-004240 phát hiện gia tăng nguy cơ nhiễu axit nucleic không sống (non-viable nucleic acid interference) đối với nhóm Enterobacterales khi chạy xét nghiệm BIOFIRE® BCID2 Panel từ chai cấy máu BACT/ALERT® FA PLUS (P/N 410851) lô Lot 0004103586 (HSD: 18/07/2026).',
    clinicalImpact: 'Chai FA PLUS vẫn phát hiện và nuôi cấy vi sinh vật bình thường, nhưng tồn dư DNA vi khuẩn chết trong môi trường nuôi cấy có thể gây kết quả DƯƠNG TÍNH GIẢ Enterobacterales trên BIOFIRE® BCID2 Panel nếu không đối chiếu nhuộm Gram và cấy chuyển.',
    requiredActions: [
      'Rà soát khách hàng nhận chai BACT/ALERT® FA PLUS P/N 410851 Lot 0004103586 VÀ có mua BIOFIRE® BCID2 Panel (RFIT-ASY-0147 / 0148) trong 12 tháng qua để gửi Customer Letter.',
      'Nhắc phòng xét nghiệm luôn phiên giải kết quả BIOFIRE® BCID2 kết hợp với nhuộm Gram (Gram stain) và cấy chuyển định danh chuẩn; lưu ý giới hạn phát hiện DNA không sống trong IFU BCID2.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '410851', name: 'BACT/ALERT® FA PLUS Culture Bottle', detail: 'Lot 0004103586 (HSD 18JUL2026)' },
      { ref: 'RFIT-ASY-0147 / 0148', name: 'BIOFIRE® BCID2 Panel (30 tests / 6 tests)', detail: 'Nguy cơ dương tính giả Enterobacterales khi dùng chung lô chai trên' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1110', name: 'CRM 2025-1110-1 - Non-Viable Nucleic Acid Interference BCID2 & BACTALERT FA PLUS.pdf', pageCount: 6 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2025-1066',
    type: 'CSN',
    refNumber: 'CSN 2025-1066-1',
    secondaryRef: 'Design Note DN25-013A | INV-26722 | Rev. 1',
    productId: 'virtuo',
    title: 'BACT/ALERT® VIRTUO® — Sàng lọc thủ công đèn LED đỏ trên Rack gây dương tính giả sớm (~1.1 giờ) & cập nhật DN25-013A',
    issueDate: '2026-06-30',
    dueDate: '',
    milestones: 'Rev.1 (30-06-2026) cập nhật DN25-013A — Đính chính: Rack sản xuất từ Q4/2025 không có tem "tested" vẫn đạt chuẩn, KHÔNG được tiêu hủy!',
    status: 'active',
    severity: 'warning',
    summary: 'Điều tra INV-26722 phát hiện một số Rack (P/N 6202466) sản xuất năm 2024 chứa đèn LED đỏ phát bước sóng cao hơn bình thường, phản ứng mạnh với cảm biến màu vàng trên chai FA PLUS và PF PLUS gây báo dương tính giả sớm (~1.1 giờ) bởi thuật toán Early Reflectance trên VIRTUO R3.1 (lỗi này không bị phát hiện khi chạy Cell Calibration).',
    clinicalImpact: 'Khách hàng có thể gặp dương tính giả sớm quanh mốc 1.1 giờ trên chai FA PLUS/PF PLUS. Khi gặp cần nhuộm Gram và cấy chuyển theo IFU; nếu Gram âm tính thì nạp lại chai vào máy và gửi log VIRTUO + Bottle ID lên GCS.',
    requiredActions: [
      'Kiểm tra tồn kho Rack dự phòng (P/N 6202466 - KIT VIRTUO RACK MOUNT OSRAM ASSY) và thực hiện sàng lọc thủ công đèn LED đỏ theo quy trình Design Note DN25-013A (chỉ dùng cho khiếu nại dương tính giả LED đỏ).',
      'LƯU Ý QUAN TRỌNG REV. 1: Tem "tested" chỉ dán cho lô Rack 2024 đã sửa tại nhà máy. Toàn bộ Rack từ kho phân phối sản xuất từ Q4/2025 trở đi dù KHÔNG có tem "tested" đều đã được sàng lọc trước — KHÔNG được tiêu hủy!'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '411660 / 411661', name: 'BACT/ALERT® VIRTUO® A Unit & B Unit (R3.1)', detail: 'Dương tính giả sớm ~1.1h với chai FA PLUS / PF PLUS' },
      { ref: '6202466', name: 'KIT VIRTUO RACK MOUNT OSRAM ASSY', detail: 'Sàng lọc lô 2024 theo DN25-013A; lô ≥ 2025-Q4 đạt chuẩn' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1066', name: 'CSN 2025-1066-1 - BACTALERT VIRTUO Rack Red LED Manual Screening (DN25-013A).pdf', pageCount: 4 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2025-1050',
    type: 'CSN',
    refNumber: 'CSN 2025-1050-1',
    secondaryRef: 'CRM: FA-049555 | FRU P/N 6209807 | Rev. 1',
    productId: 'filmarray',
    modelId: 'fa-torch',
    title: 'BIOFIRE® FILMARRAY® Torch — Hướng dẫn xử lý lỗi đầu đọc mã vạch (Barcode Scanner CR8073 / CR8013) & mã cấu hình mới CC004969_09',
    issueDate: '2026-04-16',
    dueDate: '2026-07-16',
    milestones: 'Rev.1 (16-04-2026) thay thế 2025-1050-0 | Gửi Customer Letter: 16-06-2026 | Hạn đóng: 16-07-2026',
    status: 'tracking',
    severity: 'warning',
    summary: 'Hướng dẫn FSE quy trình 2 bước xử lý dứt điểm lỗi đầu đọc mã vạch trên BIOFIRE® TORCH® Base (phân biệt CR8073 tia laser đỏ luôn sáng vs CR8013 chỉ sáng khi phần mềm gọi): tắt Fast Startup, quét mã cấu hình mới CC004969_09 hoặc thay cụm Faceplate FRU P/N 6209807.',
    clinicalImpact: 'Giúp khách hàng khôi phục nhanh thao tác quét mã vạch túi Pouch (trong lúc xử lý vẫn có thể nhập thông tin túi Pouch thủ công vào phần mềm Torch).',
    requiredActions: [
      'Bước 1 (Cấu hình lại): Tắt Windows Fast Startup theo Mục 4.6.4 của Torch Service Manual (069765) — nếu để Fast Startup, mã cấu hình mới sẽ kém hiệu quả.',
      'Trong phần mềm IVD, quét mã vạch cấu hình mới CC004969_09 (in trong PDF đính kèm — tia laser CR8073 tắt ~1 giây để reboot scanner), sau đó quét thử túi Pouch. Nếu vẫn lỗi, quét tiếp mã FilmArrayCR8000Config.',
      'Bước 2 (Thay linh kiện): Nếu cấu hình lại không hết, thay cụm Faceplate Assembly Tianma (P/N 6209807) theo Service Manual 069765 rồi quét lại mã CC004969_09.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: 'HTFA-ASY-0001', name: 'BIOFIRE® FILMARRAY® TORCH® Base', detail: 'Scanner CR8073 (laser luôn sáng) / CR8013' },
      { ref: '6209807', name: 'FRU FACEPLATE ASSEMBLY, TIANMA', detail: 'Linh kiện thay thế nếu cấu hình lại thất bại' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1050', name: 'CRM 2025-1050-1 - BIOFIRE TORCH Barcode Scanner Field Error Guidance.pdf', pageCount: 6 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-fa-prs-5940',
    type: 'FCA',
    refNumber: 'PRS 5940 / PSS 5936',
    secondaryRef: 'CRM-FA-053116 | SIG NA009 | GCS Field Action Tracking',
    productId: 'filmarray',
    modelId: 'fa-shared',
    title: 'BIOFIRE® FILMARRAY® — Theo dõi hiện tượng dương tính bất thường đích gen kháng thuốc KPC (Passing lots with KPC Assay Unexpected Positives)',
    issueDate: '2026-08-11',
    dueDate: '',
    milestones: 'PSS 5936 ban hành: 15-06-2026 (Hạn 22-06-2026) | PRS 5940 Follow-up: 11-08-2026 (Trạng thái: Distributed trên GCS fa_list)',
    status: 'tracking',
    severity: 'critical',
    summary: 'Bản ghi theo dõi Field Action (PRS 5940 tiếp nối PSS 5936 / CRM-FA-053116) trên GCS Portal cảnh báo hiện tượng dương tính bất thường với đích gen KPC trên nhiều mã sản phẩm / nhiều lô túi Pouch BIOFIRE® FILMARRAY® (mục metadata theo dõi trên GCS, không có file PDF đính kèm riêng).',
    clinicalImpact: 'Nguy cơ báo cáo dương tính giả gen kháng Carbapenemase (KPC) dẫn đến thay đổi phác đồ kháng sinh và cách ly kiểm soát nhiễm khuẩn không cần thiết. Cần đối chiếu kết quả nuôi cấy, kháng sinh đồ và kiểu hình sinh carbapenemase.',
    requiredActions: [
      'Theo dõi tỷ lệ dương tính bất thường của đích gen KPC trên các Panel BIOFIRE® (như BCID2, Pneumonia) tại phòng xét nghiệm.',
      'Khi nghi ngờ KPC dương tính bất thường không phù hợp lâm sàng/nuôi cấy, ghi nhận số Lot túi Pouch, chạy lặp hoặc đối chiếu kháng sinh đồ và mở Case báo về GCS theo mã tham chiếu CRM-FA-053116 / PRS 5940.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: 'Multiple Refs', name: 'BIOFIRE® FILMARRAY® Panels (chứa KPC Assay)', detail: 'Multiple Batches — Theo dõi theo PRS 5940 / PSS 5936' }
    ],
    attachments: [],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/fa_list.php',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-fa-pss-5928',
    type: 'FCA',
    refNumber: 'PSS 5928',
    secondaryRef: 'RFIT-ASY-0138 | GCS Field Action Tracking',
    productId: 'filmarray',
    modelId: 'fa-shared',
    title: 'BIOFIRE® Joint Infection (JI) Panel (REF RFIT-ASY-0138) — Gia tăng bất thường đường cong nóng chảy (Increased melt) & tỷ lệ dương tính bất thường',
    issueDate: '2026-03-19',
    dueDate: '',
    milestones: 'PSS 5928 ban hành: 19-03-2026 (Hạn phản hồi: 26-03-2026) — Trạng thái: Distributed trên GCS fa_list',
    status: 'active',
    severity: 'warning',
    summary: 'Thông báo sàng lọc an toàn sản phẩm (PSS 5928) trên GCS Portal liên quan đến bộ thuốc thử BIOFIRE® Joint Infection (JI) Panel (mã RFIT-ASY-0138) ghi nhận gia tăng tín hiệu nóng chảy (increased melt) và tỷ lệ dương tính bất thường.',
    clinicalImpact: 'Ảnh hưởng đến việc biện luận căn nguyên nhiễm khuẩn khớp (Joint Infection). Cần thận trọng kiểm tra đối chiếu với nhuộm Gram, cấy dịch khớp và lâm sàng khi gặp kết quả dương tính bất thường.',
    requiredActions: [
      'Ghi nhận số Lot và báo cáo ngay mọi trường hợp BIOFIRE® JI Panel (RFIT-ASY-0138) có đường cong nóng chảy hoặc kết quả dương tính bất thường về hỗ trợ kỹ thuật hãng.',
      'Luôn đối chiếu kết quả phân tử JI Panel với kết quả cấy dịch khớp và biểu hiện lâm sàng bệnh nhân.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: 'RFIT-ASY-0138', name: 'BIOFIRE® Joint Infection (JI) Panel', detail: 'Increased melt & unexpected positive rate (PSS 5928)' }
    ],
    attachments: [],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/fa_list.php',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-fsca-2025-1055',
    type: 'FSCA',
    refNumber: 'FA-TWD-000041 / CSN 2025-1055-0',
    secondaryRef: 'CRM: FA-039394 | PTC: HIV-1.9-bmxpackage',
    productId: 'vidas',
    modelId: 'vidas-kube',
    title: 'VIDAS® KUBE™ — Theo dõi FA-TWD-000041: Phát hành PTC mới (HIV-1.9-bmxpackage) khắc phục lỗi hỏng MLE trên VIDAS® HIV DUO AG/AB (REF 424480)',
    issueDate: '2025-08-26',
    dueDate: '2025-12-26',
    milestones: 'Gửi Customer Letter: 26-10-2025 | Cài đặt PTC mới (~10 phút): 26-11-2025 | Hạn đóng: 26-12-2025',
    status: 'tracking',
    severity: 'critical',
    summary: 'Tiếp nối FSCA FA-TWD-000041, bioMérieux phát hành gói giao thức xét nghiệm mới (PTC: HIV-1.9-bmxpackage) trên Resource Center dành riêng cho người dùng VIDAS® KUBE™ chạy VIDAS® HIV DUO AG/AB (REF 424480) để sửa triệt để lỗi hỏng MLE ngăn không cho chạy song song xét nghiệm HIV và HIV5.',
    clinicalImpact: 'Khắc phục hoàn toàn lỗi hỏng dữ liệu Master Lot Entry (MLE) gây gián đoạn chạy song song HIV & HIV5 trên VIDAS® KUBE™. Lưu ý: bản sửa chỉ có hiệu lực cho các lô thuốc thử được quét MLE SAU KHI đã nạp PTC mới!',
    requiredActions: [
      'Tải gói PTC mới nhất "HIV-1.9-bmxpackage" cho VIDAS® HIV DUO AG/AB REF 424480 từ bioMérieux Resource Center.',
      'Nạp (upload) gói PTC mới lên hệ thống VIDAS® KUBE™ (~10 phút, FSE/FAS hoặc khách hàng tự thực hiện được).',
      'Quét lại MLE cho các lô thuốc thử mới sau khi nâng cấp PTC và thu hồi Phiếu xác nhận (Acknowledgement Form).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '424480', name: 'VIDAS® HIV DUO AG/AB', detail: 'Cài đặt PTC HIV-1.9-bmxpackage trên VIDAS® KUBE™' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1055', name: 'CSN 2025-1055-0 - Follow Up FA-TWD-000041 VIDAS KUBE HIV DUO Corrupted MLE.pdf', pageCount: 5 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2025-1123',
    type: 'CSN',
    refNumber: 'CSN 2025-1123-0',
    secondaryRef: 'CRM: FA-042122 | VIDAS KUBE C010-520 / C009-522',
    productId: 'vidas',
    modelId: 'vidas-kube',
    title: 'VIDAS® KUBE™ (REF 423905) — Hướng dẫn bổ sung xử lý lỗi phát hiện áp suất (Pressure Detection Errors C010-520 & C009-522)',
    issueDate: '2025-11-14',
    dueDate: '2025-12-19',
    milestones: 'Gửi Customer Letter 2025-1123-0: 19-12-2025 | Bổ sung hướng dẫn còn thiếu trong User Manual',
    status: 'active',
    severity: 'warning',
    summary: 'Cung cấp hướng dẫn bổ sung (còn thiếu trong User Manual hiện hành) về cách nhận diện và xử lý các lỗi phát hiện áp suất C010-520 và C009-522 trên hệ thống VIDAS® KUBE™ (REF 423905), đặc biệt cách quản lý kết quả dương tính khi phát sinh lỗi áp suất.',
    clinicalImpact: 'Nếu không nắm rõ hướng dẫn bổ sung này, người vận hành có thể gặp khó khăn khi phiên giải mã lỗi C010-520 / C009-522 và cách xử lý kết quả dương tính trên VIDAS® KUBE™.',
    requiredActions: [
      'Gửi Customer Letter đính kèm trong CSN 2025-1123-0 cho khách hàng đang sử dụng VIDAS® KUBE™ (REF 423905).',
      'Tham chiếu chi tiết cách xử lý mã lỗi C010-520 và C009-522 trong thư khách hàng đính kèm khi hỗ trợ giải đáp.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423905', name: 'VIDAS® KUBE™', detail: 'Mã lỗi C010-520 & C009-522 (Pressure Detection)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1123', name: 'CSN 2025-1123-0 - VIDAS KUBE Pressure Detection Errors (C010-520, C009-522).pdf', pageCount: 3 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2026-1286',
    type: 'CSN',
    refNumber: 'CSN 2026-1286-1',
    secondaryRef: 'P/N 6210230 (KUBE) / 6210080 (VIDAS 3) | Rev. 1',
    productId: 'vidas',
    modelIds: ['vidas-kube', 'vidas-3'],
    title: 'VIDAS® KUBE™ & VIDAS® 3 — Cập nhật chiến lược bảo dưỡng định kỳ (PM3 - 3 năm/lần): Thay thế gioăng O-Ring cảm biến áp suất bơm Smart Pump',
    issueDate: '2026-10-20',
    dueDate: '',
    milestones: 'Rev.1 (20-10-2026) bổ sung bước PM mới (~15–20 phút/máy, chu kỳ 3 năm) | KUBE S/N mới từ VK007620 (Pump S/N 014461)',
    status: 'active',
    severity: 'info',
    summary: 'Cập nhật quy trình bảo dưỡng định kỳ (PM) cho VIDAS® KUBE™ và VIDAS® 3: bổ sung bước thay thế phòng ngừa 14 gioăng O-Ring cảm biến áp suất bên trong bơm Smart Pump thế hệ mới mỗi 3 năm (PM3) để ngăn lão hóa gioăng gây lỗi áp suất.',
    clinicalImpact: 'Hành động bảo dưỡng chủ động (~15–20 phút/máy) giúp duy trì hiệu năng bơm hút chính xác lâu dài và tránh phát sinh lỗi áp suất đột ngột trong quá trình chạy mẫu.',
    requiredActions: [
      'Kiểm tra Serial Number máy: VIDAS® KUBE™ S/N < VK007620 (hoặc bơm dự phòng S/N < 014461) đang dùng O-Ring thế hệ cũ → BẮT BUỘC thay bộ gioăng mới (Ref 6210230 - túi 14 cái/máy) ngay ở kỳ PM gần nhất, sau đó lặp lại mỗi 3 năm.',
      'Máy VIDAS® KUBE™ S/N ≥ VK007620 (VIDAS 3 ≥ VN06984, Pump ≥ 020795) đã có O-Ring thế hệ mới → thực hiện thay định kỳ mỗi 3 năm (PM3).',
      'Đặt mã linh kiện chuẩn: Ref 6210230 cho VIDAS® KUBE™ (túi 14 gioăng) và Ref 6210080 cho VIDAS® 3 (túi 14 gioăng).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423912 / 423905', name: 'VIDAS® KUBE™ Clinical & Industry', detail: 'Dùng bộ gioăng Ref 6210230 (14 cái/máy)' },
      { ref: '412590 / R / U', name: 'VIDAS® 3 Analyser', detail: 'Dùng bộ gioăng Ref 6210080 (14 cái/máy)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1286', name: 'CSN 2026-1286-1 - VIDAS KUBE & VIDAS 3 Smart Pump Maintenance Update.pdf', pageCount: 5 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2025-1150',
    type: 'CSN',
    refNumber: 'CSN 2025-1150-0',
    secondaryRef: 'VITEK MS PRIME | Error 86 | VILINK Patch',
    productId: 'vitekms',
    modelId: 'vms-prime',
    title: 'VITEK® MS PRIME — Bản vá mở rộng dải nhận diện điểm chuẩn Fiducial khắc phục lỗi Error 86 khi khởi tạo / nạp đĩa',
    issueDate: '2026-01-27',
    dueDate: '',
    milestones: 'Áp dụng cho VITEK® MS PRIME phiên bản 1.0.6 / 1.1.1 / 1.1.2 / 1.2.0 gặp Error 86 thường xuyên | Gói VILINK V5 sẵn có',
    status: 'active',
    severity: 'warning',
    summary: 'Phát hành bản vá phần mềm qua VILINK (VITEK_MS_PRIME_Fiducial_Center_Detection_Tolerance_PATCH) mở rộng dung sai nhận diện tâm điểm chuẩn Fiducial từ 5 đến 20 pixel nhằm khắc phục triệt để các cảnh báo Error 86 phát sinh lúc khởi động hoặc sau khi nạp target slide (không ảnh hưởng tiêu chuẩn IVD).',
    clinicalImpact: 'Giảm gián đoạn vận hành phải khởi động lại hệ thống khi máy VITEK® MS PRIME báo Error 86 lặp lại.',
    requiredActions: [
      'Lọc tệp PROD logs của VITEK® MS PRIME theo từ khóa "| ERROR" để tìm chữ ký: "com.biomerieux.instrument.process.operations.autoalign.AutoAlignFiducial | checkAlignment".',
      'Nếu xuất hiện đúng chữ ký lỗi trên, thực hiện kiểm tra điều kiện sơ bộ (Preliminary system checks) trước khi cài đặt.',
      'Cài đặt gói vá trên VILINK V5: "VITEK_MS_PRIME_Fiducial_Center_Detection_Tolerance_PATCH" (tương thích v1.0.6, 1.1.1, 1.1.2, 1.2.0).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423281 / U / R', name: 'VITEK® MS PRIME – CD5', detail: 'SW 1.0.6 / 1.1.1 / 1.1.2 / 1.2.0 gặp Error 86' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1150', name: 'CSN 2025-1150-0 - VITEK MS PRIME Fiducial Detection Range Extension.pdf', pageCount: 5 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2026-1224',
    type: 'CSN',
    refNumber: 'CSN 2026-1224-1',
    secondaryRef: 'Windows 10 LTSB 2016 EOL | Rev. 1',
    productId: 'vitekms',
    modelIds: ['vms-v3', 'vms-prime'],
    title: 'VITEK® MS & VITEK® MS PRIME — Kế hoạch hành động thay thế hệ điều hành Windows 10 LTSB 2016 ngừng hỗ trợ (26/10/2026)',
    issueDate: '2026-02-16',
    dueDate: '2026-10-26',
    milestones: 'Microsoft ngừng vá bảo mật Windows 10 LTSB 2016 từ 26-10-2026 | Lộ trình nâng cấp Q1 → Q4/2026 cho RP5800 / RP5810 / FLEXPRO',
    status: 'tracking',
    severity: 'warning',
    summary: 'Lộ trình chính thức nâng cấp hệ điều hành (Windows 10 LTSC 2021 / Windows 11) hoặc thay thế máy tính cho cả Prep Station PC, Acquisition Station PC và MS Server trên hệ thống VITEK® MS (V3.3) và VITEK® MS PRIME trước mốc Windows 10 LTSB 2016 hết vòng đời ngày 26/10/2026.',
    clinicalImpact: 'Sau ngày 26/10/2026, máy tính chạy Windows 10 LTSB 2016 sẽ không còn nhận bản vá an ninh mạng từ Microsoft, gây rủi ro bảo mật hệ thống mạng bệnh viện.',
    requiredActions: [
      'Rà soát toàn bộ máy tính VITEK® MS (RP5800 / RP5810 / FLEXPRO G1): Lưu ý RP5800 & RP5810 KHÔNG tương thích Windows 11; chỉ nâng cấp lên Windows 10 LTSC 2021 hoặc đổi sang FLEXPRO.',
      'Lưu ý quan trọng cho Acquisition Station PC đang dùng RP5800: KHÔNG chuyển sang FLEXPRO G2 (vì cần cổng serial chuyên dụng chỉ có trên FLEXPRO G1).',
      'Lập kế hoạch dự báo đặt hàng PC hàng quý (12 tháng) cho chuỗi cung ứng và lên lịch nâng cấp phần mềm MS v3.3.1 / PRIME v1.3.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '410895 / U / R', name: 'VITEK® MS (V3.3)', detail: 'Prep Station, Acquisition Station & MS Server (RP5800/5810)' },
      { ref: '423281 / U / R', name: 'VITEK® MS PRIME', detail: 'Chuyển đổi FLEXPRO G1/G2 lên Win 10 LTSC 2021 / Win 11' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1224', name: 'CSN 2026-1224-1 - VITEK MS & PRIME Windows 10 LTSB Obsolescence Plan.pdf', pageCount: 5 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2025-1098',
    type: 'CSN',
    refNumber: 'CSN 2025-1098-1',
    secondaryRef: 'REF 425408 (PC G2) | 498065 (BRT V2.0) | Rev. 1',
    productId: 'maestria',
    title: 'MAESTRIA™ — Phát hành máy tính MAESTRIA PC FlexPro Gen2 (Windows 11 LTSC 2024) & bắt buộc dùng công cụ BRT V2.0',
    issueDate: '2026-10-23',
    dueDate: '',
    milestones: 'Rev.1 (23-10-2026) bổ sung quy trình cài PC & cảnh báo cấm chạy script RSBR tạm thời | Bắt buộc cập nhật lên MAESTRIA 5.1.x mới nhất',
    status: 'active',
    severity: 'info',
    summary: 'Công bố máy tính MAESTRIA™ PC FlexPro Gen2 (REF 425408: Intel Core i3-13100, 32GB DDR5, 2×1TB SSD, Windows 11 IoT Enterprise LTSC 2024 tăng cường bảo mật FDA STIGs, EOL 2034) cài sẵn MAESTRIA 5.1.3.',
    clinicalImpact: 'Cải thiện hiệu năng và bảo mật dài hạn đến 2034. LƯU Ý KỸ THUẬT: USB Master (REF 425409) không còn tự boot được — bắt buộc dùng công cụ Backup/Restore Tool BRT V2.0 (REF 498065) để boot và sao lưu/khôi phục hệ thống!',
    requiredActions: [
      'Khi lắp đặt mới PC FlexPro Gen2 (REF 425408), BẮT BUỘC nâng cấp từ bản 5.1.3 cài sẵn lên phiên bản MAESTRIA™ 5.1.x mới nhất (5.1.7).',
      'Sử dụng đúng công cụ BRT V2.0 (REF 498065) khi thực hiện Full System Backup/Restore hoặc nạp Master USB Stick (REF 425409).',
      'Tuân thủ lưu ý Rev.1 về việc tạm thời không chạy script RSBR trên PC Gen2.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '425408', name: 'MAESTRIA PC XPRO G2 (Windows 11 LTSC 2024)', detail: 'i3-13100 / 32GB DDR5 / 2x1TB SSD' },
      { ref: '425409 / 498065', name: 'MAESTRIA V5.1 PCG2 Master USB & BRT V2.0 Tool', detail: 'Bắt buộc dùng BRT V2.0 để boot & backup' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1098', name: 'CSN 2025-1098-1 - New MAESTRIA PC Gen2 Windows 11.pdf', pageCount: 6 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2024-835h',
    type: 'CSN',
    refNumber: 'CRM 2024-835-H',
    secondaryRef: 'CRM: FA-057141 | MAESTRIA 5.1.7 Worldwide Release',
    productId: 'maestria',
    title: 'MAESTRIA™ 5.1.7 Release — Lộ trình nâng cấp toàn cầu từ MYLA® 4.9.x / MAESTRIA™ 5.0.x / 5.1.x lên 5.1.7',
    issueDate: '2026-10-01',
    dueDate: '2027-11-01',
    milestones: 'Phát hành toàn cầu: 01-10-2026 (thay thế 2024-835-G) | Hạn di chuyển MYLA/MAESTRIA: 01-10-2027 | Đóng: 01-11-2027',
    status: 'tracking',
    severity: 'warning',
    summary: 'Thông báo phát hành toàn cầu MAESTRIA™ 5.1.7 kèm quy trình 8 bước nâng cấp chuẩn cho FIT/FSE (từ Consistency Check, Blank Migration Tool, Full System Backup, Microsoft Bundle đến Workflow Qualification; tổng thời gian ~6–7 giờ).',
    clinicalImpact: 'Cảnh báo: Windows Server 2016 sẽ KHÔNG còn được hỗ trợ ở phiên bản lớn tiếp theo của MAESTRIA™. Khuyến nghị dùng Windows Server 2022 cho máy chủ và Windows 10 LTSC / Windows 11 cho PC.',
    requiredActions: [
      'Xác nhận điều kiện tiên quyết: Máy đang chạy MYLA 4.9.x hoặc MAESTRIA 5.0.x/5.1.x trên phần cứng chuẩn (HP XPRO / XPRO Gen2, HP DL360 Gen10 hoặc VM).',
      'Thực hiện đủ 8 bước chuẩn: (1) Lên lịch KH → (2) Chạy Automatic Consistency Check (15p) → (3) Kiểm tra & sửa lỗi trong VILINK (15p) → (4) Đẩy gói update VILINK (30p) → (5) Chạy Blank Migration Tool (0.5–2h) → (6) Full System Backup (1h) → (7) Cài Microsoft Bundle (30p) → (8) Cập nhật & thẩm định quy trình với KH (3h).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423875', name: 'MYLA® V4.9 Software (4.9.0–4.9.4)', detail: 'Nâng cấp trực tiếp lên MAESTRIA™ 5.1.7' },
      { ref: '424158 / 424801', name: 'MAESTRIA™ V5.0.x & V5.1.0–5.1.6', detail: 'Cập nhật lên MAESTRIA™ 5.1.7' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-835h', name: 'CRM 2024-835-H - MAESTRIA 5.1.7 Release.pdf', pageCount: 9 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2026-1274',
    type: 'CSN',
    refNumber: 'CSN 2026-1274-1',
    secondaryRef: 'MAESTRIA 5.0.x & CLARION 5.0.x EOS | Rev. 1',
    productId: 'maestria',
    title: 'MAESTRIA™ 5.0.x & CLARION™ Lab Analytics 5.0.x — Thông báo quản lý vòng đời & ngừng hỗ trợ (End of Support: 01/07/2029)',
    issueDate: '2026-08-06',
    dueDate: '2029-07-01',
    milestones: 'Từ tháng 07/2026: Gỡ gói VILINK & ngừng cài mới/nâng cấp lên 5.0.x | Ngừng hỗ trợ chính thức (EOS): 01-07-2029',
    status: 'active',
    severity: 'info',
    summary: 'Thông báo kế hoạch ngừng hỗ trợ (End of Support) cho MAESTRIA™ 5.0.x (5.0.0/5.0.1/5.0.3) và CLARION™ Lab Analytics 5.0.x từ ngày 01/07/2029. Từ tháng 07/2026 đã gỡ toàn bộ gói VILINK 5.0.x và không cho phép cài đặt/nâng cấp lên 5.0.x nữa.',
    clinicalImpact: 'Sau 01/07/2029, bioMérieux không còn hỗ trợ và không chịu trách nhiệm nếu khách hàng vẫn duy trì phiên bản 5.0.x. Mọi cài đặt mới hoặc di chuyển từ MYLA 4.9 phải lên thẳng MAESTRIA™ 5.1.x.',
    requiredActions: [
      'Lập kế hoạch nâng cấp toàn bộ hệ thống MAESTRIA™ 5.0.x (REF 424158) hiện có lên MAESTRIA™ 5.1.x.',
      'Nếu di chuyển từ MYLA 4.9, khuyến nghị lên tối thiểu MYLA 4.9.1 trước để chạy script kiểm tra kích thước Database, sau đó nâng thẳng lên MAESTRIA™ 5.1.x.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '424158', name: 'MAESTRIA™ V5.0 Software (5.0.0–5.0.3)', detail: 'Ngừng hỗ trợ từ 01/07/2029' },
      { ref: '424932 / 424221', name: 'CLARION™ Lab Analytics 5.0.x', detail: 'Cập nhật đồng bộ lên 5.1.x' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1274', name: 'CSN 2026-1274-1 - MAESTRIA 5.0.X Lifecycle Management.pdf', pageCount: 5 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2026-1321',
    type: 'CSN',
    refNumber: 'CSN 2026-1321-0',
    secondaryRef: 'REF 424188 | MAESTRIA VM | Win Server 2019 → 2022',
    productId: 'maestria',
    title: 'MAESTRIA™ Virtual Machine — Quy trình nâng cấp trực tiếp hệ điều hành từ Windows Server 2019 lên Windows Server 2022 (không cần cài lại MAESTRIA)',
    issueDate: '2026-08-06',
    dueDate: '',
    milestones: 'Áp dụng RIÊNG cho Máy ảo (VM — REF 424188) chạy MAESTRIA 5.0.x / 5.1.x | Thời gian downtime dự kiến: ~6 giờ',
    status: 'active',
    severity: 'info',
    summary: 'Xác nhận MAESTRIA™ 5.0.x và 5.1.x chạy trên Máy ảo (VM) Windows Server 2019 đã được thẩm định cho phép nâng cấp tại chỗ (in-place upgrade) lên Windows Server 2022 mà KHÔNG cần cài lại toàn bộ ứng dụng MAESTRIA™.',
    clinicalImpact: 'Tăng cường an ninh mạng cho máy chủ bệnh viện và giảm thiểu thời gian gián đoạn (có thể tách phần cài bản vá Windows Server 2022 sang ban đêm do IT bệnh viện thực hiện).',
    requiredActions: [
      'Bước 1 — Chuẩn bị: Tạo VM Snapshot (vài phút) hoặc Full System Backup (~45 phút).',
      'Bước 2 — Nâng cấp OS: Copy file ISO Windows Server 2022 lên VM và chạy nâng cấp (2.5–3.5 giờ).',
      'Bước 3 — Kiểm tra & Thẩm định hệ thống (30 phút); cài đặt các bản vá Windows Server 2022 (2–3 giờ, có thể dời sang ca đêm để giảm downtime).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '424188', name: 'MAESTRIA™ Virtual Machine (Win Server 2019)', detail: 'Chỉ áp dụng cho VM (MAESTRIA 5.0.x / 5.1.x)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1321', name: 'CSN 2026-1321-0 - MAESTRIA VM Windows Server 2019 to 2022 Migration.pdf', pageCount: 4 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  {
    id: 'sn-csn-2026-1219',
    type: 'CSN',
    refNumber: 'CSN 2026-1219-0',
    secondaryRef: 'CRM: FA-045896 | Win 10 LTSB & Win Server 2016 EOL',
    productId: 'maestria',
    title: 'MYLA® / MAESTRIA™ — Kế hoạch hành động thay thế Windows 10 LTSB 2016 (13/10/2026) & Windows Server 2016 (12/01/2027)',
    issueDate: '2026-02-11',
    dueDate: '2026-11-13',
    milestones: 'Microsoft ngừng vá Win 10 LTSB 2016: 13-10-2026 | Hoàn tất hành động sản phẩm: 13-10-2026 | Hạn đóng: 13-11-2026 | Win Server 2016 EOL: 12-01-2027',
    status: 'tracking',
    severity: 'warning',
    summary: 'Kế hoạch hành động toàn cầu thay thế PC/Server hoặc nâng cấp hệ điều hành cho toàn bộ hệ thống MYLA (< 4.9.4) và MAESTRIA (5.0.x) đang chạy trên HP RP5810, HP ML350, HP DL380 Gen8, HP DL360 Gen9 sử dụng Windows 10 LTSB 2016 hoặc Windows Server 2016.',
    clinicalImpact: 'Sau 13/10/2026 (Win 10 LTSB 2016) và 12/01/2027 (Win Server 2016), máy chủ Middleware sẽ không còn nhận bản vá an ninh mạng từ Microsoft, gây nguy cơ lỗ hổng bảo mật nghiêm trọng.',
    requiredActions: [
      'Rà soát toàn bộ máy chủ MYLA® / MAESTRIA™ đang sử dụng Windows 10 LTSB 2016 hoặc Windows Server 2016 theo bảng mã REF# bị ảnh hưởng.',
      'Lập kế hoạch thay thế phần cứng (PC XPRO Gen2 / Server HP DL360 Gen10 / VM Win Server 2022) hoặc nâng cấp OS theo thứ tự ưu tiên trước hạn 13/10/2026.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '422102 / 423445', name: 'MYLA® V4 CLI RP5810 & PC XPRO', detail: 'Windows 10 LTSB 2016 (EOL 13/10/2026)' },
      { ref: '411402–423226', name: 'MYLA® Servers (ML350 / DL380 / DL360 Gen9-10 / VM)', detail: 'Windows Server 2016 (EOL 12/01/2027)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fsca-1219', name: 'CRM 2026-1219-0 - MYLA MAESTRIA Windows 10 LTSB & Server 2016 Obsolescence.pdf', pageCount: 8 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-06T04:55:00Z'
  },
  // ==================== BỔ SUNG ĐỢT RÀ SOÁT GCS PORTAL 24/12/2026 (13 THÔNG BÁO ƯU TIÊN — 16 PDF GỐC) ====================
  {
    id: 'sn-crm-2025-910-1',
    type: 'CSN',
    refNumber: 'CSN 2025-910-1',
    secondaryRef: 'CRM: FA-061292 | Rev 1 (Thay thế 2025-910-0)',
    productId: 'vitek2',
    modelIds: ['v2-compact', 'v2-compact-pro', 'v2-shared'],
    title: 'VITEK® 2 — Mở rộng giới hạn đọc Ceftriaxone (cro02n) đối với họ Morganellaceae (Proteus, Providencia, Morganella spp.)',
    issueDate: '2026-12-14',
    dueDate: '2027-03-14',
    milestones: 'Áp dụng thẻ SX từ: 18-12-2026 | Hạn gửi Thư KH: 14-02-2027 | Hạn đóng: 14-03-2027',
    status: 'active',
    severity: 'critical',
    summary: 'Nghiên cứu thẩm định nội bộ cho thấy Ceftriaxone (cro02n) trên 69 mã thẻ VITEK 2 AST Gram âm không đạt chuẩn ISO 20776-2:2021 với nhóm Morganellaceae. Áp dụng toàn cầu (trừ bộ CLSI Mỹ) cho các bộ tiêu chuẩn Global CLSI, Global European, EUCAST và Veterinary trên thẻ sản xuất từ ngày 18/12/2026.',
    clinicalImpact: 'Nguy cơ sai lệch diễn giải độ nhạy Ceftriaxone (cro02n) đối với Proteus spp., Providencia spp. và Morganella spp. Cần kiểm tra bằng phương pháp thay thế trước khi trả kết quả.',
    requiredActions: [
      'Gửi Thư thông báo khách hàng (Customer Letter CSN 2025-910-1) tới các phòng xét nghiệm dùng thẻ AST GN có Ceftriaxone (cro02n) trước ngày 14/02/2027.',
      'Hướng dẫn phòng XN chạy phương pháp thay thế (đĩa giấy/ETEST) trước khi trả kết quả Ceftriaxone (cro02n) cho Morganellaceae (Proteus, Providencia, Morganella spp.).',
      'Với người dùng ngoài bộ CLSI Mỹ: có thể tắt giới hạn cũ chỉ riêng P. penneri (2025-910-0) và thay bằng giới hạn mới cho toàn họ Morganellaceae.'
    ],
    bioartRule: 'Global CLSI / EUCAST / Global European:\nThực hiện phương pháp thay thế trước khi trả kết quả Ceftriaxone (cro02n) đối với Morganellaceae (Proteus spp., Providencia spp., Morganella spp.).',
    affectedItems: [
      { ref: '69 mã thẻ AST GN', name: 'AST-N325 → AST-N506 (gồm AST-N416, N422, N436, N442, N454, N457, XN35...)', detail: 'Ceftriaxone (cro02n) — Áp dụng thẻ SX từ 18/12/2026' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2025-910-1', name: 'CRM 2025-910-1 - VITEK 2 Ceftriaxone cro02n Limitation Update.pdf', pageCount: 6 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-crm-2026-1511',
    type: 'CSN',
    refNumber: 'CSN 2026-1511-0',
    secondaryRef: 'CRM: FA-061465 | bioART Rule 5057 (US / CLSI)',
    productId: 'vitek2',
    modelIds: ['v2-compact', 'v2-compact-pro', 'v2-shared'],
    title: 'VITEK® 2 — Hướng dẫn quy tắc bioART bổ sung cho Rule 5057 kháng sinh Tigecycline (tgc02n)',
    issueDate: '2026-12-16',
    dueDate: '2027-07-16',
    milestones: 'Phạm vi: US Only (bộ CLSI) | Hạn gửi Thư KH: 16-02-2027 | Hạn đóng: 16-07-2027 | Sửa triệt để ở SW v11.5',
    status: 'active',
    severity: 'warning',
    summary: 'Phát hiện lỗi ở quy tắc bioART 5057 (FDA Indications for Use) khiến hệ thống có thể vẫn trả kết quả Tigecycline (tgc02n) cho chủng Enterococcus faecalis kháng Vancomycin (VRE), dù chỉ định FDA chỉ giới hạn cho E. faecalis nhạy cảm Vancomycin. Ảnh hưởng các phòng XN sử dụng bộ tiêu chuẩn CLSI (V8.01 → V11.0).',
    clinicalImpact: 'Báo cáo kết quả Tigecycline ngoài chỉ định cho chủng Enterococcus faecalis kháng Vancomycin nếu không có quy tắc bioART bổ sung. Lưu ý: phạm vi triển khai bắt buộc là US Only, tham khảo cho các lab Việt Nam dùng bộ CLSI.',
    requiredActions: [
      'Với phòng XN sử dụng bộ CLSI và thẻ có Tigecycline (tgc02n): cài đặt thêm quy tắc bioART bổ trợ đi kèm Rule 5057 để chỉ trả kết quả Tigecycline cho E. faecalis nhạy Vancomycin.',
      'Duy trì quy tắc bổ trợ cho tới khi nâng cấp lên phần mềm VITEK 2 phiên bản v11.5.'
    ],
    bioartRule: 'Tạo thêm bioART rule chạy song song với Rule 5057:\nChặn/không trả kết quả Tigecycline (tgc02n) đối với Enterococcus faecalis kháng Vancomycin (chỉ báo cho chủng Vancomycin-susceptible E. faecalis).',
    affectedItems: [
      { ref: '418733–424901', name: 'VITEK® 2 Software V8.01 → V9.04 → V10.00 → V11.0', detail: 'Chỉ ảnh hưởng bộ CLSI parameter set (sửa ở V11.5)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2026-1511', name: 'CRM 2026-1511-0 - VITEK 2 Guidance for Tigecycline bioART Rule 5057.pdf', pageCount: 5 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-csn-2026-1203',
    type: 'CSN',
    refNumber: 'CSN 2026-1203-0',
    secondaryRef: 'Liên quan FSCA FA-TWD-000064 | DN 25-022 & DN 25-023',
    productId: 'vitek2',
    modelIds: ['v2-compact', 'v2-compact-pro', 'v2-shared'],
    title: 'VITEK® 2 Systems — Hướng dẫn Design Note cài nhanh quy tắc bioART cho FSCA FA-TWD-000064',
    issueDate: '2026-01-12',
    dueDate: '',
    milestones: 'DN 25-022: SW ≥ 9.04 (dùng cho cả 11 máy 9.04.4 & 10.00.0) | DN 25-023: SW ≤ 9.03',
    status: 'active',
    severity: 'info',
    summary: 'Cung cấp 2 tài liệu Design Note kèm file thực thi (executable) giúp FSE/FAS cài đặt nhanh bộ quy tắc bioART tùy chọn cho FSCA FA-TWD-000064 (kháng giả ipm05n, pb02n, cza02n, mev01n, ipr01n trên thẻ AST GN).',
    clinicalImpact: 'Giúp triển khai quy tắc bioART phòng ngừa kháng giả nhanh chóng và đồng bộ hơn so với nhập tay từng quy tắc.',
    requiredActions: [
      'Với máy chạy VITEK 2 SW 9.04 trở lên (gồm toàn bộ máy V9.04.4 và V10.00.0): áp dụng Design Note 25-022.',
      'Với máy chạy SW 9.02 / 9.03 trở xuống: áp dụng Design Note 25-023.',
      'LƯU Ý KHI NÂNG CẤP SW: Nếu nâng cấp máy từ ≤ 9.03 lên 9.04+, phải xóa quy tắc cũ của 9.03 và áp dụng lại DN 25-022 sau khi nâng cấp xong.'
    ],
    bioartRule: '• SW ≥ 9.04 (V9.04.4 / V10.00.0): Dùng Design Note 25-022.\n• SW ≤ 9.03: Dùng Design Note 25-023.\n• Sau khi nâng cấp từ 9.03 lên 9.04+: Xóa rule 9.03 cũ và cài lại DN 25-022.',
    affectedItems: [
      { ref: 'FA-TWD-000064', name: 'VITEK® 2 AST GN Cards (ipm05n, pb02n, cza02n, mev01n, ipr01n)', detail: 'Xem danh sách thẻ chi tiết tại FSCA FA-TWD-000064' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2026-1203', name: 'CSN 2026-1203-0 - VITEK 2 bioART Rules for FSCA FA-TWD-000064.pdf', pageCount: 4 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-crm-2026-1540',
    type: 'CSN',
    refNumber: 'CSN 2026-1540-0',
    secondaryRef: 'CRM: FA-061823 & CSN 2026-1298-3 (FA-058926) | VITEK 2 v10/v11',
    productId: 'vitek2',
    modelIds: ['v2-compact', 'v2-compact-pro', 'v2-shared'],
    title: 'VITEK® 2 Systems (v10 & v11) — Bản vá Bảo mật Q3/2026 & Thông báo Bản vá Chuyên biệt 2026 (thay Q4)',
    issueDate: '2026-12-18',
    dueDate: '2027-03-18',
    milestones: 'Patch Q3 v10 (1298-3): Hạn 28-02-2027 (~1h) | Thông báo Patch chuyên biệt (1540-0): Gửi KH trước 18-02-2027, phát hành T01/2027',
    status: 'active',
    severity: 'warning',
    summary: 'Gồm 2 thông báo bảo mật nối tiếp cho VITEK 2 v10 (REF 423737) & v11 (REF 424901): (1) CSN 2026-1298-3 phát hành bản vá bảo mật Q3/2026 cho v10.0.1 (~1 giờ cài đặt); (2) CSN 2026-1540-0 thông báo bản vá bảo mật chuyên biệt bắt buộc dự kiến ra mắt tháng 01/2027 (thay thế bản Q4/2026).',
    clinicalImpact: 'Bản vá khắc phục các lỗ hổng an ninh mạng đã được nhận diện trên hệ điều hành/nền tảng VITEK 2 v10/v11 mà không ảnh hưởng quy trình xét nghiệm thường quy.',
    requiredActions: [
      'Gửi Thư thông báo khách hàng CSN 2026-1540-0 cho các cơ sở chạy VITEK 2 v10 / v11 trước ngày 18/02/2027.',
      'Lên lịch triển khai bản vá Q3/2026 (CSN 2026-1298-3, DN 26-023) cho các máy v10.0.1 trước hạn 28/02/2027 (~1 giờ onsite hoặc từ xa qua VILINK).',
      'CẢNH BÁO TRƯỚC KHI CÀI PATCH: Nếu bệnh viện có cấu hình "Core Service for Network Credentialed User", chạy patch sẽ reset về mặc định — bắt buộc có IT bệnh viện phối hợp cấu hình lại.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423737', name: 'VITEK® 2 V10 Software (6 máy V10.00.0 đang phụ trách)', detail: 'CSN 2026-1298-3 (Q3 Patch) & CSN 2026-1540-0 (Specialized Patch)' },
      { ref: '424901', name: 'VITEK® 2 Systems V11.0 Software', detail: 'CSN 2026-1540-0 (Specialized Cybersecurity Patch 2026)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2026-1540', name: 'CRM 2026-1540-0 - VITEK 2 v10 & v11 Specialized Cybersecurity Patch 2026.pdf', pageCount: 5 },
      { manualId: 'lib-gcs-csn-2026-1298-3', name: 'CRM 2026-1298-3 (Rev 3) - VITEK 2 v10 Cybersecurity Patch Q3 2026.pdf', pageCount: 7 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-csn-2026-1502',
    type: 'CSN',
    refNumber: 'CSN 2026-1502-0',
    secondaryRef: 'Error Code: B265-BOTTLE PLASTIC DEFECT-BULGING',
    productId: 'bactalert3d',
    modelIds: ['bta-3d', 'bta-3d-60', 'bta-3d-shared'],
    title: 'BACT/ALERT® Culture Bottles — Hướng dẫn xử lý chai cấy máu bị phồng đáy (Bulged Bottle)',
    issueDate: '2026-11-20',
    dueDate: '',
    milestones: 'Thông tin hướng dẫn hỗ trợ khách hàng (Worldwide) — Áp dụng BACT/ALERT 3D & VIRTUO',
    status: 'active',
    severity: 'info',
    summary: 'Nhà máy Durham ghi nhận hiện tượng đáy chai nhựa BACT/ALERT bị phồng tròn nhẹ đến nặng ở vùng cảm biến sau bước hấp tiệt trùng (gặp nhiều nhất ở iFA PLUS 2.36% và FA PLUS 1.05%, các loại khác <0.25%), khiến chai hơi chòng chành khi đặt thẳng đứng.',
    clinicalImpact: 'Đánh giá kỹ thuật xác nhận hiện tượng phồng đáy (nhẹ, vừa hay nặng) chỉ mang tính ngoại quan: thành phần khí, áp suất chân không (~10 mL) và khả năng lắp/đọc cảm biến trên cả BACT/ALERT 3D lẫn VIRTUO đều bình thường, KHÔNG ảnh hưởng kết quả cấy máu.',
    requiredActions: [
      'Khi khách hàng phản ánh chai phồng đáy: xin ảnh chụp đáy cảm biến đối chiếu hình mẫu trong CSN 2026-1502-0 và giải thích rõ không ảnh hưởng chất lượng/chức năng chai.',
      'Nhắc khách hàng kiểm tra ngoại quan chai trước khi cấy và tuân thủ nhuộm Gram + cấy chuyển khi chai báo dương tính theo IFU.',
      'Ghi nhận mã lỗi khiếu nại: B265-BOTTLE PLASTIC DEFECT-BULGING (chỉ leo thang lên Level 2/3 nếu chai phồng nặng kèm hiện tượng hút máu bất thường).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: 'FA PLUS / iFA PLUS', name: 'BACT/ALERT® Culture Bottles (tỷ lệ gặp ~1.05% – 2.36%)', detail: 'Lỗi ngoại quan sau hấp tiệt trùng — Mã B265' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2026-1502', name: 'CSN 2026-1502-0 - BACTALERT Culture Bottles Bulged Bottle.pdf', pageCount: 4 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-crm-2026-1417-1',
    type: 'CSN',
    refNumber: 'CSN 2026-1417-1',
    secondaryRef: 'CRM: FA-059520 & CSN 2026-1427-0 (B109) | Chai BACT/ALERT',
    productId: 'bactalert3d',
    modelIds: ['bta-3d', 'bta-3d-60', 'bta-3d-shared'],
    title: 'BACT/ALERT® Bottles — Đổi định dạng nhãn 1 mặt (từ 18/01/2027) & Vết nứt dọc thẩm mỹ vỏ chai nhựa (B109)',
    issueDate: '2026-10-26',
    dueDate: '2027-01-18',
    milestones: 'Áp dụng nhãn 1 mặt mới: 18-01-2027 | Vết nứt thẩm mỹ vỏ chai: CSN 2026-1427-0 (B109)',
    status: 'active',
    severity: 'info',
    summary: 'Tổng hợp 2 cập nhật ngoại quan & bao bì cho chai cấy máu BACT/ALERT: (1) CSN 2026-1417-1 chuyển sang nhãn 1 mặt nhỏ gọn hơn (bỏ phần gập góc, giữ nguyên mã sản phẩm REF#, áp dụng từ 18/01/2027); (2) CSN 2026-1427-0 giải thích vết nứt dọc ở lớp nhựa ngoài (tỷ lệ ~1%, không xuất hiện ở đáy cảm biến) hoàn toàn là ngoại quan.',
    clinicalImpact: 'Không làm thay đổi mã REF# sản phẩm, công năng hay hiệu suất cấy máu (báo cáo kỹ thuật I-TA-0987 xác nhận vết nứt ngoài không ảnh hưởng hoạt động chai).',
    requiredActions: [
      'Giải thích cho khách hàng biết mẫu nhãn hộp/thùng mới từ 18/01/2027 theo chương trình ECO là hàng chính hãng (mã sản phẩm REF# không đổi).',
      'Khi khách hàng phản ánh đường nứt dọc nhỏ ở lớp ngoài thân chai BACT/ALERT SN / BPN: ghi nhận số Lot với mã lỗi BOTTLE PLASTIC DEFECT – B109 và trấn an khách hàng về độ an toàn ngoại quan.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '259790 / 423279 / 279045', name: 'BACT/ALERT® SN (Lot 0005065452) & BPN (Lot 0005065453/54)', detail: 'CSN 2026-1427-0 — Vết nứt thẩm mỹ vỏ nhựa (B109)' },
      { ref: '412990–423279 / 259785–279045', name: 'Hộp carton & thùng chai BACT/ALERT® (iFA/iFN/BPA/BPN/iNST/iAST)', detail: 'CSN 2026-1417-1 — Nhãn 1 mặt mới từ 18/01/2027' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2026-1417-1', name: 'CRM 2026-1417-1 - BACTALERT New Label Format for Carton and Case.pdf', pageCount: 3 },
      { manualId: 'lib-gcs-csn-2026-1427', name: 'CSN 2026-1427-0 - BACTALERT Cosmetic Plastic Bottle Crack (B109).pdf', pageCount: 3 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-crm-2026-1475',
    type: 'CSN',
    refNumber: 'CSN 2026-1475-0',
    secondaryRef: 'CRM: FA-058293 | Liên quan CSN 2026-1327-0 (PIV3 Clade D)',
    productId: 'filmarray',
    modelIds: ['fa-torch', 'fa-20', 'fa-shared'],
    title: 'BIOFIRE® FILMARRAY® RP2.1 — Cập nhật Pouch Module mở rộng cửa sổ Tm cho Parainfluenza Virus 3 (Clade D)',
    issueDate: '2026-10-16',
    dueDate: '2027-01-16',
    milestones: 'Hạn gửi Thư KH: 16-12-2026 | Hạn hoàn tất: 16-01-2027 | Key tải: ITIFA20RP2110',
    status: 'tracking',
    severity: 'warning',
    summary: 'Tiếp nối CSN 2026-1327-0 về biến thể Parainfluenza Virus 3 (PIV3) Clade D mới nổi có nhiệt độ nóng chảy (Tm) cao bất thường dễ gây âm tính giả trên Panel RP2.1 (REF 423742). FDA đã phê duyệt bản cập nhật phần mềm Pouch Module mới mở rộng dải Tm cho PIV3.',
    clinicalImpact: 'Ngăn ngừa nguy cơ âm tính giả đối với chủng PIV3 Clade D trên BIOFIRE RP2.1 Panel (không ảnh hưởng các thông số hiệu năng chung của panel). Các bản cập nhật cho RP2.1plus (423740) và SPOTFIRE sẽ ra tiếp ở các revision sau.',
    requiredActions: [
      'Gửi Thư thông báo khách hàng CSN 2026-1475-0 kèm hướng dẫn kỹ thuật BFR0000-8907 cho các bệnh viện sử dụng BIOFIRE RP2.1 Panel.',
      'Tải Pouch Module cập nhật tại www.biofiredx.com/e-labeling bằng mã khóa (Key Code): ITIFA20RP2110 và cài đặt vào hệ thống BIOFIRE Torch / 2.0.',
      'Theo dõi các revision tiếp theo của CSN 2026-1475 cho Panel RP2.1plus (REF 423740).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423742', name: 'BIOFIRE® Respiratory 2.1 (RP2.1) Panel, 30 tests', detail: 'Đã có Pouch Module mới — Key tải: ITIFA20RP2110' },
      { ref: '423740', name: 'BIOFIRE® RP2.1plus Panel, 30 tests', detail: 'Đang chờ bản Pouch Module cập nhật ở revision kế tiếp' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2026-1475', name: 'CRM 2026-1475-0 - BIOFIRE FILMARRAY Pouch Module Update PIV3 Inclusivity.pdf', pageCount: 5 }
    ],
    customerTracking: [],
    resourceUrl: 'https://www.biofiredx.com/e-labeling',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-crm-2026-1437',
    type: 'CSN',
    refNumber: 'CSN 2026-1437-0',
    secondaryRef: 'CRM: FA-057385 & CSN 2026-1481-A (The Opener REF 425686)',
    productId: 'filmarray',
    modelIds: ['fa-torch', 'fa-20', 'fa-shared'],
    title: 'BIOFIRE® FILMARRAY® Panels — Đổi lớp phủ hộp thiếc (Nắp vàng → Bạc, không BPA/PTFE) & Dụng cụ mở hộp The Opener',
    issueDate: '2026-10-05',
    dueDate: '2027-01-05',
    milestones: 'Hạn gửi Thư KH: 05-12-2026 | Hạn đóng: 05-01-2027 | The Opener: 17-12-2026',
    status: 'active',
    severity: 'info',
    summary: 'Thông báo thay đổi lớp phủ sơn (lacquer) không chứa BPA và PTFE trên hộp thiếc đựng panel BIOFIRE FILMARRAY & SPOTFIRE nhằm đáp ứng chuẩn EU REACH — khiến màu nắp hộp chuyển từ VÀNG sang BẠC (thân hộp giữ nguyên). Kèm thông báo ra mắt phụ kiện kẹp bàn mở hộp thiếc "The Opener" (REF 425686).',
    clinicalImpact: 'Thay đổi hoàn toàn chỉ để tuân thủ quy định hóa chất EU REACH; KHÔNG thay đổi mã REF#, hạn sử dụng, điều kiện bảo quản hay hiệu năng xét nghiệm — khách hàng KHÔNG cần thẩm định lại.',
    requiredActions: [
      'Gửi Thư thông báo CSN 2026-1437-0 tới các khoa XN chạy BIOFIRE (BV TW Huế, BV ĐK TT Gia Lai) để nhân viên không bỡ ngỡ khi nhận lô panel nắp màu bạc mới.',
      'Giới thiệu tham khảo phụ kiện The Opener (REF 425686, Quick Guide 076230) nếu phòng XN cần hỗ trợ mở hộp thiếc hút chân không nhẹ tay hơn.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423742 / 423740 / RFIT-ASY-*', name: 'Toàn bộ Panel BIOFIRE FILMARRAY (RP2.1, RP2.1plus, BCID2, GI, ME, PN, PNplus, JI, TF)', detail: 'Đổi màu nắp hộp từ Vàng sang Bạc — Không cần thẩm định lại' },
      { ref: '425686', name: 'THE OPENER — Canister Opening Accessory Tool', detail: 'CSN 2026-1481-A (Vệ sinh bằng Bleach 10% lên phần kim loại)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2026-1437', name: 'CRM 2026-1437-0 - BIOFIRE Panels Tinplate Can Changes (Rev 1).pdf', pageCount: 5 },
      { manualId: 'lib-gcs-csn-2026-1481', name: '2026-1481-A - BIOFIRE Canister Opening Accessory Tool The Opener.pdf', pageCount: 4 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-crm-2026-1476',
    type: 'CSN',
    refNumber: 'CSN 2026-1476-0',
    secondaryRef: 'CRM: FA-061291 | VIDAS KUBE Software V1.4 (Win 10 / Win 11)',
    productId: 'vidas',
    modelIds: ['vidas-kube'],
    title: 'VIDAS® KUBE™ — Phát hành Phần mềm V1.4 (Hỗ trợ Win 11, QC Module, Sửa lỗi Vault & Next Run)',
    issueDate: '2026-12-15',
    dueDate: '2028-12-15',
    milestones: 'Gửi Thư KH trước: 15-02-2027 | Hạn nâng cấp IB: 15-11-2028 | Thời gian nâng cấp: ~2h/module (+1h30 nếu lên Win 11)',
    status: 'active',
    severity: 'info',
    summary: 'Phát hành toàn cầu phần mềm VIDAS® KUBE™ V1.4 thay thế V1.3 (yêu cầu máy hiện đang ở V1.1 hoặc V1.3 và Firmware ≥ 1.3.4). Bổ sung tính năng tự động xuất lịch sử cảnh báo hàng ngày, dùng card Ethernet thứ 2 trên FlexPro, tùy biến BCI XML, phần mềm QC Module, vá bảo mật Common Platform V9 và hỗ trợ Windows 11.',
    clinicalImpact: 'Khắc phục nhiều lỗi tồn đọng trên V1.3: lỗi Vault không khởi động khi file quá lớn, lỗi kẹt không xóa được xét nghiệm tạo qua "Next Run", lỗi giao tiếp SSH Masterboard-Gateway và hiển thị đồng nhất số lô Strip vs Packaging Lot trên MLE mới.',
    requiredActions: [
      'Gửi Thư thông báo phiên bản Clinical (Customer Letter for Clinical) cho khách hàng VIDAS KUBE (Phòng Khám Gia Đình Đà Nẵng — hiện đang ở V1.3.4) trước ngày 15/02/2027.',
      'Kiểm tra điều kiện tiên quyết (SW V1.1/V1.3, FW ≥ 1.3.4, PC Gateway 2 / FlexPro / FlexPro G2) và đặt vật tư/gói VILINK "VIDAS-KUBE-CLINIC-INSTALLER-V1.4" (REF 425523 / 425511).',
      'Lập lịch nâng cấp (~2 giờ cho cấu hình 1 module) và đào tạo ngắn (~0.2 ngày) + cập nhật phiên bản SW 1.4 lên CRM.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423912 / 424400 / 424788 / 425218', name: 'VIDAS® KUBE™ Clinical (FlexPro / FlexG2)', detail: 'Nâng cấp lên SW V1.4 (Installer REF 425523 / Master 425511)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2026-1476', name: 'CRM 2026-1476-0 - VIDAS KUBE Software Version 1.4.pdf', pageCount: 11 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-crm-2024-640-1',
    type: 'CSN',
    refNumber: 'CSN 2024-640-1',
    secondaryRef: 'CRM: FA-061945 | Rev 1 (Cập nhật chiến lược GOM 12/2026)',
    productId: 'vidas',
    modelIds: ['vidas-classic'],
    title: 'VIDAS® & miniVIDAS® — Cập nhật Kế hoạch Ngừng bán (GOM) & Ngừng hỗ trợ (EOS 12/2031)',
    issueDate: '2026-12-22',
    dueDate: '2027-03-22',
    milestones: 'Ngừng SX: 05/2023 | Ngừng lắp mới miniVIDAS: 2025 | Hạn gửi Thư KH: 22-02-2027 | Ngừng hỗ trợ (EOS): 12/2031',
    status: 'active',
    severity: 'warning',
    summary: 'Cập nhật chiến lược Go Out of Market (GOM) & End of Support (EOS) toàn cầu cho toàn bộ hệ thống VIDAS® và miniVIDAS®. Hệ thống sẽ ngừng hỗ trợ vào tháng 12/2031 (trừ một số nước gia hạn pháp lý tới 12/2034); không còn sản xuất mới, không tân trang bán lại và không nâng cấp phần mềm/hệ điều hành.',
    clinicalImpact: 'Một số linh kiện cũ không còn sản xuất (cụm đầu quét VSH hỏng buộc phải nâng cấp lên NSH); máy tính HP RP5800 không tương thích Win 10 LTSC 2021 và đã ngừng hỗ trợ từ 10/2026 cần thay thế (xem CSN 2025-978-0).',
    requiredActions: [
      'Gửi Thư thông báo End of Support (CSN 2024-640-1) cho các đơn vị đang dùng miniVIDAS / VIDAS (BV Quân Y 268 — miniVIDAS 5.6.1) trước ngày 22/02/2027.',
      'Rà soát hợp đồng bảo trì theo mốc EOS 12/2031 và lập kế hoạch tư vấn chuyển đổi dần từ miniVIDAS sang VIDAS® KUBE™ từ năm 2027–2028.',
      'Kiểm tra nếu máy tính đi kèm là HP RP5800 thì lập kế hoạch thay thế theo CSN 2025-978-0.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '99737 / 410416', name: 'MINI VIDAS® (Clinical — BV Quân Y 268)', detail: 'End of Support: 12/2031 — Lộ trình chuyển đổi sang VIDAS KUBE' },
      { ref: '99735 / 99736 / 410417', name: 'VIDAS® Classic', detail: 'End of Support: 12/2031 — Không nhận nâng cấp SW/OS' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2024-640-1', name: 'CRM 2024-640-1 - VIDAS And MINI VIDAS Go Out Of Market And End Of Support.pdf', pageCount: 7 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-fca-000067',
    type: 'FCA',
    refNumber: 'FA-TWD-000067',
    secondaryRef: 'Mandatory Action Required (MAR) | VIDAS RUB IgG II',
    productId: 'vidas',
    modelIds: ['vidas-classic', 'vidas-3', 'vidas-kube'],
    title: 'VIDAS® RUB IgG II (REF 30221, Lot 1011591810) — Lỗi mã vạch đường chuẩn MLE (Kèm Phụ lục B mã vạch thay thế)',
    issueDate: '2026-02-04',
    dueDate: '',
    milestones: 'Hành động khắc phục hiện trường (FCA / MAR) — Kèm bản in mã vạch MLE thay thế (Att B)',
    status: 'active',
    severity: 'critical',
    summary: 'Thông báo hành động khắc phục hiện trường (FCA) đối với hộp hóa chất VIDAS® RUB IgG II mã REF 30221, số lô Lot 1011591810 gặp sự cố lỗi mã vạch MLE (Master Lot Entry) đi kèm trong hộp, khiến máy VIDAS / miniVIDAS / VIDAS KUBE không quét nạp được đường chuẩn lô.',
    clinicalImpact: 'Gián đoạn quá trình nạp đường chuẩn MLE cho xét nghiệm Rubella IgG II trên lô 1011591810 nếu không có tờ mã vạch MLE thay thế.',
    requiredActions: [
      'Kiểm tra xem khách hàng VIDAS / miniVIDAS / VIDAS KUBE có đang tồn kho hoặc sử dụng VIDAS RUB IgG II REF 30221 số lô Lot 1011591810 không.',
      'Nếu có: in file Phụ lục B (MLE barcode.pdf đính kèm) sắc nét để quét nạp đường chuẩn MLE thay thế vào máy.'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '30221', name: 'VIDAS® RUB IgG II', detail: 'Chỉ ảnh hưởng Lot 1011591810 — Dùng mã vạch MLE thay thế trong file đính kèm' }
    ],
    attachments: [
      { manualId: 'lib-gcs-fca-000067', name: 'FA-TWD-000067 - VIDAS RUB IgG II Lot 1011591810 - Att B MLE Barcode.pdf', pageCount: 1 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-crm-2024-628-1',
    type: 'CSN',
    refNumber: 'CSN 2024-628-1',
    secondaryRef: 'CRM: FA-057556 | Rev 1 (Thay thế 2024-628-0)',
    productId: 'maestria',
    title: 'MYLA® Clinical — Cập nhật Ngừng hỗ trợ (EOS 01/2029), Trách nhiệm Bảo mật & Lộ trình lên MAESTRIA™',
    issueDate: '2026-10-06',
    dueDate: '2026-12-06',
    milestones: 'MYLA ≤ 4.8 EOS: 01/2025 | Win 10 LTSB EOS: 10/2026 | Win Server 2016 EOS: 01/2027 | MYLA 4.9 EOS: 01/2029',
    status: 'tracking',
    severity: 'warning',
    summary: 'Nhắc lại lộ trình ngừng hỗ trợ (End of Life) của hệ thống MYLA® bản Clinical (REF 423875 MYLA 4.9 — EOS tháng 01/2029, bao gồm cả CLARION 1.2) và làm rõ phạm vi vá bảo mật: chỉ các thành phần nằm trong danh sách hỗ trợ (Apache, ActiveMQ, Tomcat, 7zip...) mới được vá lỗ hổng rủi ro cao nhất; khuyến nghị chuyển đổi sang MAESTRIA™ sớm nhất.',
    clinicalImpact: 'Hệ thống MYLA 4.9 đang chạy trên nền tảng Windows cũ (Win 10 LTSB 2016 đã EOS 10/2026, Win Server 2016 EOS 01/2027) có rủi ro bảo mật tăng dần nếu không phân đoạn mạng và chuyển đổi sang MAESTRIA.',
    requiredActions: [
      'Gửi Thư thông báo CSN 2024-628-1 cho cơ sở đang chạy MYLA 4.9 Clinical (Bệnh viện Trung ương Huế — MYLA 4.9.1).',
      'Kiểm tra nguyên tắc bảo mật bắt buộc tại bệnh viện: không tắt tường lửa/antivirus, phân đoạn mạng nội bộ, tuyệt đối không mở Internet trực tiếp (chỉ cho phép kết nối outbound VILINK hợp lệ), hạn chế USB.',
      'Lập kế hoạch tư vấn lộ trình nâng cấp từ MYLA 4.9 sang MAESTRIA™ trước mốc 01/2029 (và rà soát OS Server nếu đang dùng Win Server 2016 trước 01/2027).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: '423875', name: 'MYLA® V4.9 Software (BV Trung ương Huế — MYLA 4.9.1)', detail: 'End of Support: 01/2029 (Win Server 2016 EOS: 01/2027)' },
      { ref: '423434 / 423270', name: 'MYLA® V4.8 & V4.7 Software', detail: 'Đã ngừng hỗ trợ từ tháng 01/2025' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2024-628-1', name: 'CRM 2024-628-1 - MYLA End of Support Clinical (Rev 1).pdf', pageCount: 6 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  },
  {
    id: 'sn-crm-2026-1535',
    type: 'CSN',
    refNumber: 'CSN 2026-1535-0',
    secondaryRef: 'CRM: FA-061940 | CVE-2026-142748 (CVSS 9.8) & CVE-2026-145705 (CVSS 7.5)',
    productId: 'all',
    title: 'All Ranges — Khuyến cáo Bảo mật Khẩn: Lỗ hổng NemesIIS & IIS2Bleed trên các hệ thống chạy Windows',
    issueDate: '2026-12-22',
    dueDate: '2027-03-22',
    milestones: 'Mức độ: Critical (CVSS 9.8) & High (7.5) — Đang bị khai thác thực tế | Hạn gửi Thư KH: 22-02-2027 | Hạn đóng: 22-03-2027',
    status: 'active',
    severity: 'critical',
    summary: 'Cảnh báo an ninh mạng toàn cầu cho tất cả hệ thống bioMérieux nền tảng Windows về 2 lỗ hổng nghiêm trọng: NemesIIS (CVE-2026-142748, CVSS 9.8 Critical — ảnh hưởng Microsoft IIS/ASP.NET) và IIS2Bleed (CVE-2026-145705, CVSS 7.5 High — ảnh hưởng Windows HTTP.sys HTTP/2-3). Cả hai lỗ hổng đều đã ghi nhận bị khai thác ngoài thực tế.',
    clinicalImpact: 'Kẻ tấn công từ xa không cần xác thực có thể thực thi mã tùy ý (RCE) hoặc đánh cắp dữ liệu nhạy cảm nếu máy trạm/máy chủ Windows có dịch vụ IIS/HTTP.sys bị phơi nhiễm ra mạng.',
    requiredActions: [
      'Gửi Thư Khuyến cáo Bảo mật (Att1 BMX.2.048512) cho khách hàng sử dụng các hệ thống bioMérieux chạy Windows càng sớm càng tốt (hạn chót 22/02/2027).',
      'Phối hợp IT bệnh viện cập nhật bản vá bảo mật Windows (Windows Security Updates) mới nhất đã được bioMérieux kiểm duyệt và đảm bảo phân đoạn mạng nội bộ (không mở trực tiếp ra Internet).'
    ],
    bioartRule: '',
    affectedItems: [
      { ref: 'All Windows Systems', name: 'VITEK 2, MYLA, MAESTRIA, VIDAS KUBE, VIRTUO, VITEK MS, BIOFIRE PC', detail: 'CVE-2026-142748 (NemesIIS — 9.8) & CVE-2026-145705 (IIS2Bleed — 7.5)' }
    ],
    attachments: [
      { manualId: 'lib-gcs-csn-2026-1535', name: 'CRM 2026-1535-0 - All Ranges Product Security Advisory NemesIIS & IIS2Bleed.pdf', pageCount: 5 }
    ],
    customerTracking: [],
    resourceUrl: 'https://gcs.biomerieux.fr/',
    updatedAt: '2026-12-24T11:10:00Z'
  }
];

export const SEED_SAFETY_NOTICES = BUNDLED_SAFETY_NOTICES;
