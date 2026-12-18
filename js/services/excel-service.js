// Dịch vụ Import/Export Excel & CSV (SheetJS) cho bảng CLSI / EUCAST Breakpoints & Service Logs

import { generateId } from './db.js';

export async function parseBreakpointsFile(file, defaultStandard = 'CLSI', defaultVersion = '2026') {
  if (!window.XLSX) {
    throw new Error('Thư viện SheetJS (xlsx) chưa được nạp.');
  }

  const data = await file.arrayBuffer();
  const workbook = window.XLSX.read(data, { type: 'array' });
  const imported = [];

  for (const sheetName of workbook.SheetNames) {
    const sheet = workbook.Sheets[sheetName];
    const rows = window.XLSX.utils.sheet_to_json(sheet, { defval: '' });
    if (!rows || rows.length === 0) continue;

    // Kiểm tra xem có phải định dạng bảng chuẩn của công cụ hoặc CSV tùy chỉnh không
    for (const row of rows) {
      const normalized = {};
      for (const [k, v] of Object.entries(row)) {
        normalized[k.trim().toLowerCase()] = String(v ?? '').trim();
      }

      const organism =
        normalized['organism'] ||
        normalized['vi khuan'] ||
        normalized['vi khuẩn'] ||
        normalized['species'] ||
        normalized['organism group'] ||
        (sheetName !== 'Sheet1' && normalized['antimicrobial'] ? sheetName : '');

      const antibiotic =
        normalized['antibiotic'] ||
        normalized['antimicrobial'] ||
        normalized['khang sinh'] ||
        normalized['kháng sinh'] ||
        normalized['agent'] ||
        normalized['drug'] ||
        '';

      if (!organism || !antibiotic) continue;
      // Bỏ qua dòng tiêu đề phụ hoặc dòng chú thích không có ngưỡng
      const micS = normalized['mic_s'] || normalized['mic s'] || normalized['s <='] || normalized['s≤'] || normalized['mic (s)'] || '-';
      const micI = normalized['mic_i'] || normalized['mic i'] || normalized['mic i/sdd'] || normalized['i'] || normalized['sdd'] || '-';
      const micR = normalized['mic_r'] || normalized['mic r'] || normalized['r >'] || normalized['r >='] || normalized['mic (r)'] || '-';
      const diskS = normalized['disk_s'] || normalized['disk s'] || normalized['zone s'] || normalized['disk (s)'] || '-';
      const diskI = normalized['disk_i'] || normalized['disk i'] || normalized['zone i'] || '-';
      const diskR = normalized['disk_r'] || normalized['disk r'] || normalized['zone r'] || normalized['disk (r)'] || '-';

      if (micS === '-' && micR === '-' && diskS === '-' && diskR === '-') continue;

      const stdRaw = (normalized['standard'] || normalized['tieu chuan'] || normalized['tiêu chuẩn'] || defaultStandard).toUpperCase();
      const standard = stdRaw.includes('EUCAST') ? 'EUCAST' : 'CLSI';

      imported.push({
        id: generateId('bp'),
        standard,
        version: normalized['version'] || normalized['phien ban'] || normalized['phiên bản'] || defaultVersion,
        organism,
        antibiotic,
        group: normalized['group'] || normalized['nhom'] || normalized['nhóm'] || '',
        micS,
        micI,
        micR,
        diskS,
        diskI,
        diskR,
        notes: normalized['notes'] || normalized['ghi chu'] || normalized['ghi chú'] || normalized['comments'] || ''
      });
    }
  }

  return imported;
}

export function downloadBreakpointTemplateXLSX() {
  if (!window.XLSX) {
    throw new Error('Thư viện SheetJS chưa sẵn sàng.');
  }
  const sampleRows = [
    {
      Standard: 'CLSI',
      Version: 'M100 Ed36 (2026)',
      Organism: 'Enterobacterales',
      Antibiotic: 'Meropenem',
      Group: 'Carbapenem',
      MIC_S: '<= 1',
      MIC_I: '2',
      MIC_R: '>= 4',
      Disk_S: '>= 23',
      Disk_I: '20-22',
      Disk_R: '<= 19',
      Notes: 'Kiểm tra Carbapenemase nếu MIC >= 2'
    },
    {
      Standard: 'EUCAST',
      Version: 'v16.0 (2026)',
      Organism: 'Enterobacterales',
      Antibiotic: 'Meropenem',
      Group: 'Carbapenem',
      MIC_S: '<= 2',
      MIC_I: '4-8',
      MIC_R: '> 8',
      Disk_S: '>= 22',
      Disk_I: '16-21',
      Disk_R: '< 16',
      Notes: 'I = Susceptible, increased exposure'
    },
    {
      Standard: 'CLSI',
      Version: 'M100 Ed36 (2026)',
      Organism: 'Pseudomonas aeruginosa',
      Antibiotic: 'Amikacin',
      Group: 'Aminoglycoside',
      MIC_S: '<= 16',
      MIC_I: '32',
      MIC_R: '>= 64',
      Disk_S: '>= 17',
      Disk_I: '15-16',
      Disk_R: '<= 14',
      Notes: 'Áp dụng cho nhiễm khuẩn đường tiết niệu (cập nhật theo bản M100 mới nhất của phòng XN)'
    }
  ];

  const ws = window.XLSX.utils.json_to_sheet(sampleRows);
  const wb = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(wb, ws, 'Breakpoints');
  window.XLSX.writeFile(wb, 'bMX_CLSI_EUCAST_Template.xlsx');
}

export function exportServiceLogsToXLSX(logs, productMap) {
  if (!window.XLSX) {
    throw new Error('Thư viện SheetJS chưa sẵn sàng.');
  }
  const statusLabels = {
    resolved: 'Đã hoàn thành',
    in_progress: 'Đang xử lý',
    waiting_parts: 'Chờ linh kiện'
  };
  const rows = logs.map((l) => {
    const prodObj = productMap[l.productId];
    const modName = (prodObj?.models || []).find((m) => m.id === l.modelId)?.shortName || '';
    return {
      'Ngày xử lý': l.date,
      'Khách hàng / Bệnh viện': l.customer,
      'Thiết bị': prodObj?.shortName || l.productId,
      'Model': modName,
      'Số Serial': l.serialNumber || '',
      'Loại công việc': l.jobType,
      'Trạng thái': statusLabels[l.status] || l.status,
      'Tóm tắt sự cố': l.summary,
      'Chi tiết xử lý': l.details,
      'Linh kiện sử dụng': l.partsUsed || '',
      'Thời lượng (giờ)': l.durationHours || 0
    };
  });
  const ws = window.XLSX.utils.json_to_sheet(rows);
  const wb = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(wb, ws, 'ServiceLogs');
  window.XLSX.writeFile(wb, `bMX_Service_Logs_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

export function exportBreakpointsToXLSX(breakpoints) {
  if (!window.XLSX) {
    throw new Error('Thư viện SheetJS chưa sẵn sàng.');
  }
  const rows = breakpoints.map((b) => ({
    Standard: b.standard,
    Version: b.version,
    Organism: b.organism,
    Antibiotic: b.antibiotic,
    Group: b.group || '',
    MIC_S: b.micS,
    MIC_I: b.micI,
    MIC_R: b.micR,
    Disk_S: b.diskS,
    Disk_I: b.diskI,
    Disk_R: b.diskR,
    Notes: b.notes || ''
  }));
  const ws = window.XLSX.utils.json_to_sheet(rows);
  const wb = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(wb, ws, 'CLSI_EUCAST');
  window.XLSX.writeFile(wb, `bMX_CLSI_EUCAST_Breakpoints_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

export function exportSafetyNoticeTrackingToXLSX(notice, productMap) {
  if (!window.XLSX) {
    throw new Error('Thư viện SheetJS chưa sẵn sàng.');
  }
  const prodName = productMap[notice.productId]?.name || notice.productId;
  const rows = (notice.customerTracking || []).map((c, idx) => ({
    STT: idx + 1,
    'Mã thông báo': `${notice.type} - ${notice.refNumber}`,
    'Thiết bị': prodName,
    'Bệnh viện / Phòng XN': c.customer,
    'Mã thẻ / Lot đang dùng': c.cardsUsed || '',
    'Đã gửi thư TB': c.notified ? 'Có' : 'Chưa',
    'Đã thực hiện (bioART/Hành động)': c.actionDone ? 'Hoàn thành' : 'Chưa',
    'Đã thu Phiếu xác nhận (Phụ lục A)': c.ackReceived ? 'Đã nhận' : 'Chưa nhận',
    'Ngày xác nhận': c.ackDate || '',
    'Ghi chú': c.note || ''
  }));
  if (rows.length === 0) {
    rows.push({
      STT: 1,
      'Mã thông báo': `${notice.type} - ${notice.refNumber}`,
      'Thiết bị': prodName,
      'Bệnh viện / Phòng XN': '(Chưa có khách hàng trong danh sách theo dõi)',
      'Mã thẻ / Lot đang dùng': '',
      'Đã gửi thư TB': '',
      'Đã thực hiện (bioART/Hành động)': '',
      'Đã thu Phiếu xác nhận (Phụ lục A)': '',
      'Ngày xác nhận': '',
      'Ghi chú': ''
    });
  }
  const ws = window.XLSX.utils.json_to_sheet(rows);
  const wb = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(wb, ws, 'CustomerTracking');
  const safeRef = (notice.refNumber || 'FSCA').replace(/[^a-zA-Z0-9_-]/g, '_');
  window.XLSX.writeFile(wb, `bMX_Tracking_${safeRef}_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

export function exportInstalledBaseToXLSX(items, productMap) {
  if (!window.XLSX) {
    throw new Error('Thư viện SheetJS chưa sẵn sàng.');
  }
  const rows = (items || []).map((item, idx) => {
    const prod = productMap[item.productId];
    const mod = (prod?.models || []).find((m) => m.id === item.modelId);
    return {
      STT: idx + 1,
      'Bệnh viện / Đơn vị': item.customer || '',
      'Tỉnh / Thành phố': item.province || '',
      'Hệ thống': prod?.shortName || (item.productId === 'other' ? 'Thiết bị nhuộm / Khác' : item.productId),
      'Model': mod?.shortName || '',
      'Module': item.moduleName || '',
      'Phiên bản phần mềm (SW)': item.softwareVersion || '',
      'Số Serial (S/N)': item.serialNumber || '',
      'Thẻ AST / Panel hay dùng': item.cardsUsed || '',
      'APP phụ trách': item.owner || 'Bảo Ngọc',
      'Ghi chú': item.notes || ''
    };
  });
  const ws = window.XLSX.utils.json_to_sheet(rows);
  const wb = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(wb, ws, 'InstalledBase');
  window.XLSX.writeFile(wb, `bMX_Installed_Base_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

export function exportContactsToXLSX(contacts) {
  if (!window.XLSX) {
    throw new Error('Thư viện SheetJS chưa sẵn sàng.');
  }
  const rows = (contacts || []).map((c, idx) => ({
    STT: idx + 1,
    'Bệnh viện / Đơn vị': c.customer || '',
    'Tỉnh / Thành phố': c.province || '',
    'Họ và tên': c.name || '',
    'Chức vụ / Vai trò': c.role || '',
    'Khoa / Phòng': c.department || '',
    'Số điện thoại': c.phone || '',
    Email: c.email || '',
    'Phụ trách hệ thống': c.systems || '',
    'Ghi chú': c.notes || ''
  }));
  const ws = window.XLSX.utils.json_to_sheet(rows);
  const wb = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(wb, ws, 'DanhBaKhachHang');
  window.XLSX.writeFile(wb, `bMX_Danh_Ba_Khach_Hang_${new Date().toISOString().slice(0, 10)}.xlsx`);
}
