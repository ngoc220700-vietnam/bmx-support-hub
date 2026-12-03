// Dữ liệu mẫu tham khảo nhanh CLSI M100 & EUCAST Clinical Breakpoints + Intrinsic Resistance (AES)
// Lưu ý lâm sàng: Đây là bộ dữ liệu khởi tạo tiện tra cứu; người dùng có thể import trực tiếp bảng Excel/CSV
// phiên bản CLSI M100 / EUCAST chính thức mới nhất ngay trong ứng dụng.

export const SEED_BREAKPOINTS = [
  // Enterobacterales
  {
    id: 'bp-01',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Meropenem',
    group: 'Carbapenem',
    micS: '<= 1',
    micI: '2',
    micR: '>= 4',
    diskS: '>= 23',
    diskI: '20-22',
    diskR: '<= 19',
    notes: 'Xem xét kiểm tra Carbapenemase nếu MIC >= 2 hoặc không nhạy cảm với Ertapenem.'
  },
  {
    id: 'bp-02',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Meropenem',
    group: 'Carbapenem',
    micS: '<= 2',
    micI: '4-8',
    micR: '> 8',
    diskS: '>= 22',
    diskI: '16-21',
    diskR: '< 16',
    notes: 'EUCAST: Ngưỡng sàng lọc CPE khác ngưỡng lâm sàng (Meropenem MIC > 0.125 mg/L hoặc Disk < 28 mm). I = Nhạy liều cao.'
  },
  {
    id: 'bp-03',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Cefepime',
    group: 'Cephalosporin 4th',
    micS: '<= 2',
    micI: '4-8 (SDD)',
    micR: '>= 16',
    diskS: '>= 25',
    diskI: '19-24 (SDD)',
    diskR: '<= 18',
    notes: 'CLSI áp dụng mức SDD (Susceptible-Dose Dependent) cho MIC 4-8 µg/mL dựa trên phác đồ liều tối ưu.'
  },
  {
    id: 'bp-04',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Cefepime',
    group: 'Cephalosporin 4th',
    micS: '<= 1',
    micI: '2-4',
    micR: '> 4',
    diskS: '>= 27',
    diskI: '24-26',
    diskR: '< 24',
    notes: 'Chú ý vùng ATU (Area of Technical Uncertainty) trên đĩa giấy 30 µg.'
  },
  {
    id: 'bp-05',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Piperacillin-Tazobactam',
    group: 'Penicillin + BLI',
    micS: '<= 8/4',
    micI: '16/4 (SDD)',
    micR: '>= 32/4',
    diskS: '>= 25',
    diskI: '21-24 (SDD)',
    diskR: '<= 20',
    notes: 'CLSI cập nhật ngưỡng thấp hơn từ M100 Ed32 trở đi (SDD tại 16/4, R >= 32/4).'
  },
  {
    id: 'bp-06',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Piperacillin-Tazobactam',
    group: 'Penicillin + BLI',
    micS: '<= 8',
    micI: '-',
    micR: '> 8',
    diskS: '>= 20',
    diskI: '-',
    diskR: '< 20',
    notes: 'Đĩa 30-6 µg (khác đĩa CLSI 100-10 µg!). Vùng ATU: 19-20 mm.'
  },
  {
    id: 'bp-07',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Ciprofloxacin',
    group: 'Fluoroquinolone',
    micS: '<= 0.25',
    micI: '0.5',
    micR: '>= 1',
    diskS: '>= 26',
    diskI: '22-25',
    diskR: '<= 21',
    notes: 'Áp dụng cho Enterobacterales ngoại trừ Salmonella spp. (Salmonella có ngưỡng riêng S <= 0.06).'
  },
  {
    id: 'bp-08',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Ciprofloxacin',
    group: 'Fluoroquinolone',
    micS: '<= 0.25',
    micI: '0.5',
    micR: '> 0.5',
    diskS: '>= 25',
    diskI: '22-24',
    diskR: '< 22',
    notes: 'Kiểm tra lưu ý riêng đối với Salmonella spp. (Pefloxacin 5 µg disk screen).'
  },
  {
    id: 'bp-09',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Colistin',
    group: 'Polymyxin',
    micS: '-',
    micI: '<= 2',
    micR: '>= 4',
    diskS: '-',
    diskI: '-',
    diskR: '-',
    notes: 'CLSI KHÔNG có mức S cho Colistin (chỉ có I <= 2 và R >= 4). Chỉ dùng phương pháp vi pha loãng canh thang (BMD), không dùng đĩa giấy!'
  },
  {
    id: 'bp-10',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Enterobacterales',
    antibiotic: 'Colistin',
    group: 'Polymyxin',
    micS: '<= 2',
    micI: '-',
    micR: '> 2',
    diskS: '-',
    diskI: '-',
    diskR: '-',
    notes: 'Bắt buộc định lượng MIC bằng Broth Microdilution (BMD). Loại trừ các loài đề kháng tự nhiên (Proteus, Providencia, Morganella, Serratia).'
  },

  // Pseudomonas aeruginosa
  {
    id: 'bp-11',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Pseudomonas aeruginosa',
    antibiotic: 'Meropenem',
    group: 'Carbapenem',
    micS: '<= 2',
    micI: '4',
    micR: '>= 8',
    diskS: '>= 19',
    diskI: '16-18',
    diskR: '<= 15',
    notes: 'Theo dõi đồng thời Imipenem và cơ chế mất porin OprD hoặc bơm đẩy ngược.'
  },
  {
    id: 'bp-12',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Pseudomonas aeruginosa',
    antibiotic: 'Meropenem',
    group: 'Carbapenem',
    micS: '<= 2',
    micI: '4-8',
    micR: '> 8',
    diskS: '>= 24',
    diskI: '18-23',
    diskR: '< 18',
    notes: 'Với viêm màng não, ngưỡng R > 2 mg/L.'
  },
  {
    id: 'bp-13',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Pseudomonas aeruginosa',
    antibiotic: 'Ceftazidime',
    group: 'Cephalosporin 3rd',
    micS: '<= 8',
    micI: '16',
    micR: '>= 32',
    diskS: '>= 18',
    diskI: '15-17',
    diskR: '<= 14',
    notes: 'Đĩa giấy 30 µg (CLSI).'
  },
  {
    id: 'bp-14',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Pseudomonas aeruginosa',
    antibiotic: 'Ceftazidime',
    group: 'Cephalosporin 3rd',
    micS: '<= 0.001',
    micI: '0.002-8',
    micR: '> 8',
    diskS: '>= 50',
    diskI: '17-49',
    diskR: '< 17',
    notes: 'EUCAST đặt ngưỡng S <= 0.001 để tất cả chủng hoang dại (wild-type) được báo cáo là I (cần dùng liều cao chuẩn EUCAST!). Đĩa 10 µg.'
  },

  // Acinetobacter spp.
  {
    id: 'bp-15',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Acinetobacter spp.',
    antibiotic: 'Meropenem',
    group: 'Carbapenem',
    micS: '<= 2',
    micI: '4',
    micR: '>= 8',
    diskS: '>= 18',
    diskI: '15-17',
    diskR: '<= 14',
    notes: 'Phổ biến đề kháng qua OXA-23 / OXA-24 / OXA-58 trong bệnh viện.'
  },
  {
    id: 'bp-16',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Acinetobacter spp.',
    antibiotic: 'Meropenem',
    group: 'Carbapenem',
    micS: '<= 2',
    micI: '4-8',
    micR: '> 8',
    diskS: '>= 21',
    diskI: '15-20',
    diskR: '< 15',
    notes: 'I = Susceptible, increased exposure.'
  },

  // Staphylococcus spp.
  {
    id: 'bp-17',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Staphylococcus aureus',
    antibiotic: 'Oxacillin',
    group: 'Penicillinase-stable Penicillin',
    micS: '<= 2',
    micI: '-',
    micR: '>= 4',
    diskS: '-',
    diskI: '-',
    diskR: '-',
    notes: 'Khuyến cáo dùng Cefoxitin (MIC >= 8 hoặc Disk <= 21 mm) để phát hiện MRSA chính xác hơn.'
  },
  {
    id: 'bp-18',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Staphylococcus aureus',
    antibiotic: 'Cefoxitin (MRSA Screen)',
    group: 'Cephamycin Screen',
    micS: '<= 4',
    micI: '-',
    micR: '> 4',
    diskS: '>= 22',
    diskI: '-',
    diskR: '< 22',
    notes: 'Cefoxitin dương tính (MIC > 4 hoặc Disk < 22 mm) => Suy luận kháng toàn bộ Beta-lactam (trừ Ceftaroline/Ceftobiprole).'
  },
  {
    id: 'bp-19',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Staphylococcus aureus',
    antibiotic: 'Vancomycin',
    group: 'Glycopeptide',
    micS: '<= 2',
    micI: '4-8',
    micR: '>= 16',
    diskS: '-',
    diskI: '-',
    diskR: '-',
    notes: 'Bắt buộc dùng phương pháp MIC (không dùng đĩa giấy!). Gửi kiểm chứng ngay nếu phát hiện VISA (4-8) hoặc VRSA (>= 16).'
  },
  {
    id: 'bp-20',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Staphylococcus aureus',
    antibiotic: 'Vancomycin',
    group: 'Glycopeptide',
    micS: '<= 2',
    micI: '-',
    micR: '> 2',
    diskS: '-',
    diskI: '-',
    diskR: '-',
    notes: 'Không dùng đĩa giấy. Chú ý hVISA khi MIC = 2 mg/L trên bệnh nhân điều trị thất bại.'
  },

  // Enterococcus spp.
  {
    id: 'bp-21',
    standard: 'CLSI',
    version: 'M100 (Tham khảo)',
    organism: 'Enterococcus spp.',
    antibiotic: 'Vancomycin',
    group: 'Glycopeptide',
    micS: '<= 4',
    micI: '8-16',
    micR: '>= 32',
    diskS: '>= 17',
    diskI: '15-16',
    diskR: '<= 14',
    notes: 'Lưu ý E. gallinarum và E. casseliflavus đề kháng tự nhiên mức thấp với Vancomycin (gen vanC).'
  },
  {
    id: 'bp-22',
    standard: 'EUCAST',
    version: 'v15.0 (Tham khảo)',
    organism: 'Enterococcus spp.',
    antibiotic: 'Vancomycin',
    group: 'Glycopeptide',
    micS: '<= 4',
    micI: '-',
    micR: '> 4',
    diskS: '>= 12',
    diskI: '-',
    diskR: '< 12',
    notes: 'Quan sát kỹ bờ vùng ức chế đĩa 5 µg dưới ánh sáng truyền qua (fuzzy edge = nghi ngờ VRE).'
  }
];

export const SEED_INTRINSIC_RULES = [
  {
    id: 'ir-01',
    organism: 'Klebsiella pneumoniae / K. aerogenes',
    intrinsicAgents: 'Ampicillin, Ticarcillin',
    mechanism: 'Beta-lactamase SHV-1 mã hóa trên nhiễm sắc thể (K. pneumoniae); AmpC (K. aerogenes)',
    vitekAesNote: 'VITEK 2 AES tự động sửa báo cáo Ampicillin sang R ngay cả khi MIC đo thấp. K. aerogenes cần cảnh báo cảm ứng AmpC với Cephalosporin thế hệ 3.',
    source: 'CLSI Appendix B & EUCAST Expected Resistant Phenotypes'
  },
  {
    id: 'ir-02',
    organism: 'Enterobacter cloacae complex, Citrobacter freundii, Serratia marcescens',
    intrinsicAgents: 'Ampicillin, Amoxicillin-Clavulanate, Cefazolin (Cephalosporin 1st/2nd)',
    mechanism: 'Enzyme AmpC Beta-lactamase cảm ứng trên nhiễm sắc thể',
    vitekAesNote: 'AES cảnh báo nguy cơ xuất hiện đột biến tăng biểu hiện AmpC trong quá trình điều trị bằng Ceftriaxone/Cefotaxime/Ceftazidime.',
    source: 'CLSI & EUCAST Expert Rules'
  },
  {
    id: 'ir-03',
    organism: 'Proteus mirabilis, Proteus vulgaris, Morganella morganii, Providencia spp.',
    intrinsicAgents: 'Colistin (Polymyxin B), Nitrofurantoin, Tetracycline, Tigecycline',
    mechanism: 'Biến đổi cấu trúc LPS màng ngoài (arnBCADTEF) làm giảm ái lực gắn Colistin; bơm đẩy ngược',
    vitekAesNote: 'AES tự động áp dụng R cho Colistin/Nitrofurantoin/Tigecycline. Nếu thẻ AST cho kết quả S Colistin với nhóm này => kiểm tra lại định danh ID!',
    source: 'CLSI Appendix B & EUCAST'
  },
  {
    id: 'ir-04',
    organism: 'Pseudomonas aeruginosa',
    intrinsicAgents: 'Ampicillin, Amoxicillin-Clavulanate, Cefotaxime, Ceftriaxone, Ertapenem, Trimethoprim-Sulfamethoxazole, Tetracycline, Tigecycline',
    mechanism: 'Tính thấm màng ngoài thấp, bơm đẩy ngược MexAB-OprM và AmpC nhiễm sắc thể',
    vitekAesNote: 'Không báo cáo Ertapenem hoặc Ceftriaxone cho P. aeruginosa. Đối chiếu chế độ báo cáo I (liều cao) nếu phòng xét nghiệm áp dụng EUCAST.',
    source: 'CLSI & EUCAST'
  },
  {
    id: 'ir-05',
    organism: 'Stenotrophomonas maltophilia',
    intrinsicAgents: 'Carbapenems (Imipenem, Meropenem, Ertapenem), Aminoglycosides, phần lớn Beta-lactam',
    mechanism: 'Metallo-beta-lactamase L1 và Serine-beta-lactamase L2 cảm ứng nội tại',
    vitekAesNote: 'Kháng sinh đầu tay thường kiểm tra là TMP-SMX (Co-trimoxazole), Levofloxacin, Minocycline. Chú ý giới hạn thẻ VITEK 2 cho một số thuốc.',
    source: 'CLSI M100 & EUCAST'
  },
  {
    id: 'ir-06',
    organism: 'Enterococcus faecalis / Enterococcus faecium',
    intrinsicAgents: 'Cephalosporins (tất cả), Clindamycin, Aminoglycosides (nồng độ thường - trừ phối hợp hiệp đồng HLAR), TMP-SMX (in vivo)',
    mechanism: 'PBP có ái lực rất thấp với Cephalosporin; hấp thu folate ngoại sinh làm vô hiệu hóa TMP-SMX trên lâm sàng',
    vitekAesNote: 'Trên thẻ AST-GP67/P628: Kiểm tra riêng giếng High-Level Gentamicin/Streptomycin (HLAR). E. faecalis thường đề kháng tự nhiên Quinupristin-Dalfopristin.',
    source: 'CLSI & EUCAST'
  },
  {
    id: 'ir-07',
    organism: 'Staphylococcus aureus (MRSA - Cefoxitin Screen Positive)',
    intrinsicAgents: 'Toàn bộ Beta-lactam (Penicillins, Beta-lactam/BLI, Cephalosporins trừ Ceftaroline/Ceftobiprole, Carbapenems)',
    mechanism: 'Gen mecA / mecC tạo ra PBP2a không gắn được với đa số Beta-lactam',
    vitekAesNote: 'Khi giếng Cefoxitin Screen (OXSF) trên VITEK 2 dương tính -> AES tự động suy luận R cho Oxacillin và toàn bộ Beta-lactam liên quan.',
    source: 'CLSI & EUCAST Expert Rules'
  },
  {
    id: 'ir-08',
    organism: 'Staphylococcus spp. / Streptococcus spp. (ICR Positive - D-test)',
    intrinsicAgents: 'Clindamycin (Đề kháng cảm ứng qua Erythromycin)',
    mechanism: 'Gen erm cảm ứng methyl hóa tiểu đơn vị 23S rRNA (kiểu hình MLSBi)',
    vitekAesNote: 'Giếng Inducible Clindamycin Resistance (ICR) trên thẻ VITEK 2 dương tính -> AES chuyển Clindamycin từ S sang R kèm chú thích lâm sàng.',
    source: 'CLSI & EUCAST Expert Rules'
  }
];

export const OFFICIAL_CLSI_EUCAST_LINKS = [
  {
    title: 'CLSI M100 Online (Truy cập miễn phí bản đọc trực tuyến)',
    org: 'CLSI',
    url: 'https://em100.edaptivedocs.net/dashboard.aspx',
    description: 'Cổng chính thức của CLSI cho phép tra cứu miễn phí các bảng Breakpoint trong tài liệu M100 mới nhất.'
  },
  {
    title: 'EUCAST Clinical Breakpoint Tables (Excel & PDF)',
    org: 'EUCAST',
    url: 'https://www.eucast.org/clinical_breakpoints',
    description: 'Tải trực tiếp file Excel (.xlsx) và PDF bảng ngưỡng nhạy cảm lâm sàng EUCAST mới nhất (hỗ trợ import ngay vào công cụ này!).'
  },
  {
    title: 'EUCAST Expected Resistant Phenotypes (Intrinsic Resistance)',
    org: 'EUCAST',
    url: 'https://www.eucast.org/expert_rules_and_expected_phenotypes',
    description: 'Tài liệu chính thức về các kiểu hình đề kháng tự nhiên và quy tắc chuyên gia (Expert Rules).'
  },
  {
    title: 'EUCAST Guidance Documents (CPE, ESBL, Colistin, Disk)',
    org: 'EUCAST',
    url: 'https://www.eucast.org/guidance_documents',
    description: 'Hướng dẫn phát hiện cơ chế đề kháng (ESBL, Carbapenemase, AmpC) và xử lý các trường hợp khó.'
  },
  {
    title: 'EUCAST MIC & Zone Diameter Distributions (ECOFF)',
    org: 'EUCAST',
    url: 'https://mic.eucast.org/',
    description: 'Cơ sở dữ liệu phân bố MIC toàn cầu và ngưỡng dịch tễ ECOFF cho hàng trăm loài vi khuẩn.'
  },
  {
    title: 'bioMérieux Resource Center / Technical Library',
    org: 'bioMérieux',
    url: 'https://www.biomerieux.com/',
    description: 'Cổng thông tin chính thức của bioMérieux dành cho khách hàng lâm sàng và chuyên viên kỹ thuật.'
  }
];
