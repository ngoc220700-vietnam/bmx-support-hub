// Nhật ký ca xử lý mẫu (Service Logs) để người dùng thấy rõ quy trình quản lý thực tế

export const SEED_SERVICE_LOGS = [
  {
    id: 'log-001',
    date: '2026-11-28',
    customer: 'BV Đa khoa Trung ương (Khoa Vi sinh)',
    productId: 'vitek2',
    serialNumber: 'VK2C-10482',
    jobType: 'Troubleshooting',
    status: 'resolved',
    summary: 'Xử lý lỗi Vacuum Filling Timeout (VAC-104) khi chạy cassette AST',
    details: 'Kiểm tra Vacuum Verification thấy tốc độ rò rỉ cao. Phát hiện gioăng cửa buồng nạp thẻ có vết nứt nhỏ ở mép dưới. Đã vệ sinh buồng, thay gioăng mới (P/N 510738), chạy lại Leak Test đạt chuẩn và chạy thử 2 cassette thực tế ổn định.',
    partsUsed: 'Filling Door Gasket (1 cái)',
    durationHours: 1.5,
    images: [],
    createdAt: '2026-11-28T15:30:00Z'
  },
  {
    id: 'log-002',
    date: '2026-11-26',
    customer: 'BV Nhi Đồng - Phòng XN Sinh học phân tử',
    productId: 'filmarray',
    serialNumber: 'FA-TORCH-8821',
    jobType: 'PM - Bảo dưỡng',
    status: 'resolved',
    summary: 'Bảo dưỡng định kỳ 6 tháng & kiểm tra quạt tản nhiệt 4 Module Torch',
    details: 'Vệ sinh lưới lọc bụi phía sau Base và các Module Bay 1-4, kiểm tra firmware mới nhất, xuất log hệ thống kiểm tra áp suất Bladder và đường cong chuẩn. Tất cả 4 bay hoạt động bình thường.',
    partsUsed: 'Bộ lọc bụi khí nạp (2 cái)',
    durationHours: 2.0,
    images: [],
    createdAt: '2026-11-26T11:00:00Z'
  },
  {
    id: 'log-003',
    date: '2026-11-24',
    customer: 'BV Hữu Nghị - Khoa Xét nghiệm Miễn dịch',
    productId: 'vidas',
    serialNumber: 'VD3-55209',
    jobType: 'QCV / Calibration',
    status: 'waiting_parts',
    summary: 'QCV Section B vị trí B2 không đạt TV1 - đề xuất thay bộ phớt bơm',
    details: 'Đã vệ sinh đầu côn SPR và chạy lại bằng thanh QCV lot mới nhưng vị trí B2 vẫn giảm thể tích hút (TV1 thấp hơn ngưỡng). Tạm khóa vị trí B2 cho khách hàng tiếp tục chạy các vị trí khác, đã đặt hàng Pump Seal Kit để thay thế.',
    partsUsed: 'Chờ cấp Pump Seal Kit (1 bộ)',
    durationHours: 1.0,
    images: [],
    createdAt: '2026-11-24T16:45:00Z'
  }
];
