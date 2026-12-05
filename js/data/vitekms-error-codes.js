// Toàn bộ 64 Mã lỗi, Cảnh báo Supervision (AS001–AS304), Sự cố Chân không/Laser/Cao áp HV, Lỗi Phổ khối/Hiệu chuẩn & Quy trình FSE của VITEK® MS (V3.3)
// Trích xuất chính xác từ 4 tài liệu chính hãng bioMérieux:
// - VITEK® MS Instrument User Manual (161150-1303-B — lib-vms-um-inst, 78 trang: Lights p.32, Spot Colors p.52, Table B-1 pp.71–74)
// - VITEK® MS Workflow User Manual (161150-1304-F — lib-vms-um-wf, 79 trang: Appendix C pp.74–75)
// - VITEK® MS Software User Manual (161150-1124-D — lib-vms-um-sw, 81 trang: Supervision & AS001–AS304 pp.68–78)
// - VITEK® MS V3.3 System Service Manual (161150-1649-M — lib-vms-sm-33, 399 trang: Ch.12 pp.204–229, App F pp.291–300, App G pp.331–333)
// Gồm đủ 3 nhóm:
// - 'instrument' (26 mục): Chân không (Vacuum/Turbo/Gate), Laser, Cao áp HV & Cháy phiến, Nhiệt độ, Bàn mẫu, ICS/ISS, Fine Tuning & Manual Cal
// - 'operator'   (16 mục): Hiệu chuẩn Calibrant, Chứng nội/âm, Không định danh (No ID), Lỗi Phổ khối (Peaks/Noisy/Bad Spectrum), Màu giếng & Barcode
// - 'software'   (22 mục): Supervision AS001–AS304, tệp mzML, Đăng nhập/Server/UI, Degraded Mode, LIS/FTP, ActiveMQ Lock, Chứng chỉ & Logs

const NOW = '2026-12-05T11:02:00Z';

function makeVmsCode({
  code,
  enTitle,
  viTitle,
  errorGroup, // 'instrument' | 'operator' | 'software'
  subsystem,
  severity = 'warning',
  symptoms,
  causes,
  steps,
  manualId = 'lib-vms-um-inst',
  manualPage = 71,
  smPage = 204,
  manualRef = '',
  tags = []
}) {
  return {
    id: `vitekms-code-${String(code).replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}`,
    productId: 'vitekms',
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
    smPage,
    manualRef: manualRef || `VITEK® MS Manual — Trang ${manualPage}`,
    tags: ['vitek ms', 'vitekms', 'maldi', 'tof', String(code).toLowerCase(), ...tags],
    images: [],
    updatedAt: NOW
  };
}

export const VITEKMS_ERROR_CODES = [
  // =========================================================================
  // NHÓM 1: CHÂN KHÔNG, LASER, CAO ÁP HV, NHIỆT ĐỘ & PHẦN CỨNG (26 MỤC)
  // =========================================================================
  makeVmsCode({
    code: 'VAC-PUMP',
    enTitle: 'Attempts to pump / unable to pump / unable to rough the sample chamber / source',
    viTitle: 'Không thể hút chân không sơ cấp hoặc bơm hút buồng nạp mẫu (Source Chamber)',
    errorGroup: 'instrument',
    subsystem: 'Vacuum System / Door Seal',
    severity: 'critical',
    symptoms: 'Acquisition Station báo một trong các thông báo (Table B-1): "Attempts to pump the sample chamber have failed", "Instrument was unable to pump the source", hoặc "Instrument was unable to rough the source". Đèn Vacuum có thể nhấp nháy.',
    causes: '1. Gioăng cao su cửa trước buồng mẫu (Front door seal / O-ring) bị bẩn, dính sợi bụi, lắp lệch hoặc lão hóa gây rò khí.\n2. Van xả khí (Vent valve) bị hở/lỗi không đóng kín.',
    steps: [
      'Mở cửa buồng mẫu (khi đã xả khí xong) và kiểm tra kỹ gioăng cao su cửa trước (Front door seal) xem có tóc, sợi vải, bụi, vết xước hoặc biến dạng không.',
      'Lau sạch gioăng cửa và bề mặt tiếp xúc kim loại bằng khăn không xơ khô/cồn nhẹ, đảm bảo không có vật cản kẹt mép cửa rồi đóng cửa lại.',
      'Thử chạy lại chu trình bơm hút chân không buồng mẫu.',
      'Nếu lỗi vẫn tái diễn -> khả năng hỏng van xả khí (Vent valve) hoặc rò rỉ đường chân không, liên hệ kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 71,
    smPage: 209,
    manualRef: 'VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 71–72',
    tags: ['vacuum', 'pump', 'rough', 'door seal', 'vent valve', 'chan khong']
  }),
  makeVmsCode({
    code: 'VAC-VENT',
    enTitle: 'Instrument failed to vent the source / Front door cannot be opened',
    viTitle: 'Không thể xả khí buồng nguồn hoặc không mở được cửa trước buồng mẫu',
    errorGroup: 'instrument',
    subsystem: 'Vacuum System / Vent Valve',
    severity: 'critical',
    symptoms: 'Hiển thị lỗi "Instrument failed to vent the source" (UM p.72) hoặc cửa trước buồng nạp phiến không thể mở ra (SM 12.6 p.210 — bơm sơ cấp và bơm turbo tự động tắt, van đóng kín, đôi khi không hiện thông báo lỗi).',
    causes: '1. Cảm biến đo chân không (Vacuum gauge) hoặc van xả khí (Vent valve) bị lỗi.\n2. Buồng nguồn chưa xả áp hoàn toàn về áp suất khí quyển.',
    steps: [
      'Tuyệt đối KHÔNG dùng lực cạy cưỡng bức cửa trước buồng mẫu khi buồng còn chân không.',
      'Mở sơ đồ trạng thái Supervision (Supervision status diagram) trên Acquisition Station để kiểm tra xem hệ thống đã báo "System vented" chưa.',
      'Nếu không xả khí được hoặc đã báo "System vented" nhưng cửa vẫn khóa -> liên hệ kỹ sư bioMérieux chẩn đoán qua phần mềm Engineering và kiểm tra Vent valve / Vacuum gauge.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 72,
    smPage: 210,
    manualRef: 'VITEK® MS Instrument UM tr.72 / V3.3 Service Manual Section 12.6 tr.210',
    tags: ['vent', 'door cannot be opened', 'vacuum gauge', 'vent valve']
  }),
  makeVmsCode({
    code: 'VAC-TURBO',
    enTitle: 'Problem with one of the analyser turbo pumps / source turbo pump',
    viTitle: 'Lỗi bơm chân không Turbo buồng phân tích (Analyser) hoặc buồng nguồn (Source)',
    errorGroup: 'instrument',
    subsystem: 'Vacuum / Turbo Pumps',
    severity: 'critical',
    symptoms: 'Báo lỗi "Problem with one of the analyser turbo pumps" hoặc "Problem with the source turbo pump" (Table B-1 tr.73). Máy dừng không thể đạt mức chân không cao (SAC < 5.0e-6 mbar).',
    causes: '1. Bơm Turbo (Analyser hoặc Source turbo pump) bị lỗi vòng bi/bộ điều khiển.\n2. Rò rỉ chân không trong buồng nguồn hoặc áp suất chân không tổng quá thấp không đủ điều kiện cho bơm Turbo hoạt động.',
    steps: [
      'Kiểm tra cửa buồng mẫu và gioăng cửa trước đã đóng kín hoàn toàn chưa.',
      'Kiểm tra đèn Vacuum trên mặt trước và trạng thái các bơm/áp suất trong sơ đồ Supervision.',
      'KHÔNG cố bật tắt nguồn máy liên tục nhiều lần để tránh hỏng cánh bơm Turbo đang quay tốc độ cao.',
      'Ghi lại chính xác tên bơm báo lỗi (Analyser hay Source turbo) và gọi ngay kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 73,
    smPage: 209,
    manualRef: 'VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 73',
    tags: ['turbo pump', 'analyser', 'source turbo', 'vacuum']
  }),
  makeVmsCode({
    code: 'VAC-BACK',
    enTitle: 'Problem with backing pump / backing gauge / source gauge / flight tube gauge',
    viTitle: 'Lỗi bơm sơ cấp (Backing/Rotary Pump) hoặc cảm biến đo chân không (Gauge)',
    errorGroup: 'instrument',
    subsystem: 'Vacuum / Gauges & Rotary Pump',
    severity: 'critical',
    symptoms: 'Table B-1 tr.73 báo một trong các lỗi: "Problem with the backing pump", "Problem with the backing gauge", "Problem with the source gauge", hoặc "Problem with the flight tube gauge. The system will continue to pump."',
    causes: '1. Hỏng bơm hút sơ cấp (Rotary backing pump), thiếu dầu bơm/rò rỉ đường ống backing line.\n2. Hỏng cảm biến đo chân không (Backing gauge, Source gauge hoặc Flight tube gauge).',
    steps: [
      'Kiểm tra xem bơm sơ cấp (Backing/Rotary pump) bên dưới/cạnh máy còn chạy êm hay có tiếng kêu lạ, mất nguồn hoặc rò dầu không.',
      'Ghi lại chính xác loại cảm biến/bơm bị báo lỗi (Backing / Source / Flight tube).',
      'Liên hệ ngay kỹ sư bioMérieux (lưu ý: riêng lỗi Flight tube gauge hệ thống vẫn tiếp tục duy trì bơm hút để bảo vệ chân không trong khi chờ kỹ sư).'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 73,
    smPage: 209,
    manualRef: 'VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 73',
    tags: ['backing pump', 'rotary pump', 'backing gauge', 'source gauge', 'flight tube gauge']
  }),
  makeVmsCode({
    code: 'VAC-GATE',
    enTitle: 'Problem while closing / Unable to open or close the gate valve',
    viTitle: 'Lỗi đóng hoặc mở van cổng chân không (Gate Valve)',
    errorGroup: 'instrument',
    subsystem: 'Vacuum / Gate Valve',
    severity: 'critical',
    symptoms: 'Table B-1 tr.72 & 74 báo: "Problem while closing the gate valve", "Unable to close the gate valve", hoặc "Unable to open the gate valve".',
    causes: '1. Van cổng cách ly giữa buồng nguồn (SAC) và ống bay (Flight tube) bị kẹt cơ khí, lỗi khí nén/motor hoặc hỏng cảm biến hành trình van.',
    steps: [
      'Chờ máy hoàn tất thao tác hiện tại, không tắt đột ngột nguồn máy.',
      'Ghi lại thời điểm phát sinh lỗi và gọi ngay kỹ sư bioMérieux kiểm tra cụm Gate Valve (lưu ý trong Engineering Module, lệnh Initialize Motors sẽ tự đóng FT Gate — cần chuyển Standby rồi Operate).'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 74,
    smPage: 212,
    manualRef: 'VITEK® MS Instrument UM tr.72, 74 / Service Manual tr.212',
    tags: ['gate valve', 'ft gate', 'vacuum']
  }),
  makeVmsCode({
    code: 'VAC-LED',
    enTitle: 'Front Panel Lights & Vacuum Light Flashing',
    viTitle: 'Giải mã Đèn mặt trước máy (Power, Operating, Vacuum) & Đèn Vacuum nhấp nháy',
    errorGroup: 'instrument',
    subsystem: 'Front Panel / Vacuum Alert',
    severity: 'warning',
    symptoms: 'Mặt trước máy VITEK® MS có 4 đèn: Power (Xanh lá = có nguồn), Operating (Vàng = máy sẵn sàng thu nhận dữ liệu), Vacuum (Xanh lá sáng liên tục = mọi cảm biến chân không đã đạt ngưỡng thu nhận; NHẤP NHÁY = phần mềm phát hiện lỗi hệ thống chân không), Negative (không dùng).',
    causes: '1. Đèn Vacuum nhấp nháy báo hiệu lỗi hệ thống chân không (rò khí cửa, lỗi bơm hoặc lỗi cảm biến chân không) kèm cảnh báo trên Supervision.',
    steps: [
      'Mở ngay phần mềm Acquisition Station -> kiểm tra hộp thoại Supervision để đọc chính xác thông báo lỗi chân không cụ thể.',
      'Kiểm tra cửa buồng mẫu và gioăng cửa trước nếu lỗi xảy ra ngay sau khi nạp phiến.',
      'Nếu đèn Vacuum vẫn tiếp tục nhấp nháy -> liên hệ kỹ sư bioMérieux kiểm tra Source Vacuum theo Instrument Service Manual.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 32,
    smPage: 209,
    manualRef: 'VITEK® MS Instrument UM tr.32 & 69 / Service Manual Section 12.5 tr.209',
    tags: ['vacuum light flashing', 'front panel lights', 'operating', 'power']
  }),
  makeVmsCode({
    code: 'HV-INTERLOCK',
    enTitle: 'The high voltage interlock has operated',
    viTitle: 'Khóa liên động bảo vệ cao áp đã kích hoạt (High Voltage Interlock)',
    errorGroup: 'instrument',
    subsystem: 'High Voltage / Safety Interlock',
    severity: 'critical',
    symptoms: 'Table B-1 tr.73 báo: "The high voltage interlock has operated". Nguồn cao áp (20 kV) bị ngắt tự động để bảo vệ thiết bị và người vận hành.',
    causes: '1. Hệ thống chân không bị sụt áp đột ngột khiến mạch bảo vệ ngắt cao áp.\n2. Lỗi mạch điện tử nguồn cao áp (HV supply), đánh lửa cao áp (arcing) trong buồng SAC hoặc nắp bảo vệ/khóa liên động bị hở.',
    steps: [
      'Ngưng ngay các thao tác thu nhận phổ trên máy.',
      'Kiểm tra xem có thông báo lỗi chân không hay hiện tượng cháy phiến (Burnt Slide) kèm theo trong Supervision không.',
      'Gọi ngay kỹ sư bioMérieux kiểm tra hệ thống chân không, buồng SAC và mạch nguồn cao áp (HV).'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 73,
    smPage: 221,
    manualRef: 'VITEK® MS Instrument UM tr.73 / Service Manual Section 12.12 tr.221',
    tags: ['high voltage', 'hv', 'interlock', 'cao ap']
  }),
  makeVmsCode({
    code: 'HV-BURNT',
    enTitle: 'Burnt Slide Issue — HV Breakdown / Arcing in SAC (Service Manual 12.12)',
    viTitle: 'Sự cố cháy phiến trượt / Đánh lửa cao áp trong buồng nguồn SAC (Burnt Slide)',
    errorGroup: 'instrument',
    subsystem: 'SAC / High Voltage / Ion Optics',
    severity: 'critical',
    symptoms: 'Trên phiến mục tiêu VITEK® MS-DS xuất hiện vết cháy đen/phóng điện sau khi chạy, mất tín hiệu phổ hoặc kích hoạt lỗi cao áp (HV Breakdown / Arcing).',
    causes: '1. Phết khuẩn lạc quá dày/nặng (too heavy) hoặc nạp phiến vào máy khi dung dịch CHCA/Formic Acid CHƯA KHÔ hoàn toàn (loaded wet).\n2. Đọng ẩm hoặc có vết cháy bám bẩn bên trong buồng SAC (trên bàn mẫu Stage, thành SAC hoặc cụm Ion Optics).',
    steps: [
      'PHÒNG NGỪA THAO TÁC: Hướng dẫn kỹ thuật viên chỉ phết lớp khuẩn lạc thật MỎNG đều, đợi khô hoàn toàn sau khi nhỏ FA và CHCA trước khi nạp vào máy, và thay gói hút ẩm (desiccant) định kỳ.',
      'Nếu chỉ xảy ra 1 lần do nạp phiến còn ướt: hủy bỏ phiến bị cháy, chuẩn bị phiến mới thật khô để chạy lại.',
      'NẾU XẢY RA LẶP LẠI (Quy trình FSE — SM 12.12 tr.221–223): Gọi kỹ sư bioMérieux tháo kiểm tra và vệ sinh vết cháy trên Stage & Ion Optics (dùng Scotch-Brite® + Ethanol 90% cho chi tiết kim loại; thay trụ cách điện gốm/chi tiết phi kim nếu bị cháy đen), sau đó thực hiện quy trình High Voltage Conditioning.'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 221,
    smPage: 221,
    manualRef: 'VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 12.12 trang 221–223',
    tags: ['burnt slide', 'arcing', 'hv breakdown', 'sac', 'ion optics', 'chay phien', 'wet']
  }),
  makeVmsCode({
    code: 'LASER-ERR',
    enTitle: 'Problem with the laser / Problem while calibrating the laser power',
    viTitle: 'Lỗi nguồn phát Laser hoặc lỗi hiệu chuẩn công suất Laser',
    errorGroup: 'instrument',
    subsystem: 'Laser / Optics',
    severity: 'critical',
    symptoms: 'Table B-1 tr.72–73 báo: "Problem with the laser" hoặc "Problem while calibrating the laser power".',
    causes: '1. Nguồn Laser Nitơ (337 nm) suy giảm năng lượng (< 40–50 µJ), gần hết tuổi thọ bắn hoặc hỏng mạch kích Laser.\n2. Lỗi bộ suy hao công suất Laser (attenuator) hoặc bụi bẩn trong hộp quang học Laser.',
    steps: [
      'Ghi lại thông báo lỗi và số lần bắn Laser (shots count) nếu xem được trên phần mềm.',
      'Thử khởi động lại PC và máy 1 lần nếu mới xuất hiện lần đầu.',
      'Nếu thông báo vẫn tiếp diễn -> gọi kỹ sư bioMérieux kiểm tra năng lượng Laser (mục tiêu > 40–50 µJ, Laser Power 150–160), vệ sinh bụi hộp quang học hoặc thay bóng Laser (SM 12.13 tr.223–226).'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 72,
    smPage: 223,
    manualRef: 'VITEK® MS Instrument UM tr.72–73 / Service Manual Section 12.13 tr.223',
    tags: ['laser', 'laser power', 'calibrating laser', 'optics']
  }),
  makeVmsCode({
    code: 'TEMP-HIGH',
    enTitle: 'Instrument ambient / internal air temperature too high / overheating (>= 33°C shutdown)',
    viTitle: 'Nhiệt độ phòng hoặc nhiệt độ bên trong máy quá cao (Quá nhiệt / Tự ngắt bơm >= 33°C)',
    errorGroup: 'instrument',
    subsystem: 'Thermal / Airflow / Cooling',
    severity: 'critical',
    symptoms: 'Table B-1 tr.71–72 & SM 12.6 tr.210: "Instrument ambient temperature is too high", "Instrument internal air temperature is critical", "Instrument is overheating". Nếu nhiệt độ bên trong đạt >= 33°C quá 5 phút, máy tự ngắt bơm, tự reset và báo lỗi.',
    causes: '1. Nhiệt độ phòng xét nghiệm vượt quá giới hạn cho phép (chuẩn vận hành 18°C – 26°C; ngưỡng báo lỗi > 28°C / > 30°C).\n2. Máy đặt quá sát tường sau (cần khoảng trống tản nhiệt phía sau 200–350 mm) hoặc quạt tản nhiệt bị hỏng/bám bụi.',
    steps: [
      'Kiểm tra và hạ nhiệt độ phòng xét nghiệm xuống <= 26°C (dải chuẩn 18°C – 26°C).',
      'Kiểm tra khoảng cách phía sau máy đến tường tối thiểu 200–350 mm, đảm bảo luồng khí tản nhiệt và các quạt làm mát hoạt động thông thoáng.',
      'Nếu máy đã tự ngắt bơm do >= 33°C (SM 12.6 tr.210): bấm OK -> đóng Acquisition SW -> tắt nguồn Acquisition Station PC trước rồi tắt nguồn máy -> chờ vài giây -> bật nguồn máy trước rồi bật PC (kiểm tra cài lại USB driver nếu bị mất sau reset).',
      'Nếu phòng mát <= 26°C nhưng máy vẫn báo quá nhiệt -> gọi ngay kỹ sư bioMérieux kiểm tra quạt tản nhiệt và cảm biến nhiệt.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 71,
    smPage: 210,
    manualRef: 'VITEK® MS Instrument UM tr.69, 71–72 / Service Manual Section 12.5–12.6 tr.209–210',
    tags: ['temperature', 'overheating', '26c', '33c', 'nhiet do', 'airflow', 'cooling fan']
  }),
  makeVmsCode({
    code: 'STAGE-ERR',
    enTitle: 'Problem while calibrating sample stage / sending stage to load location',
    viTitle: 'Lỗi hiệu chuẩn bàn đặt phiến mẫu (Sample Stage) hoặc lỗi đưa về vị trí nạp',
    errorGroup: 'instrument',
    subsystem: 'Sample Stage / Mechanics',
    severity: 'critical',
    symptoms: 'Table B-1 tr.72 báo: "Problem while calibrating the sample stage" hoặc "Problem while sending the stage to the load location".',
    causes: '1. Bàn di chuyển mẫu X/Y (Sample stage) bị kẹt cơ khí, lắp khay adapter phiến trượt lệch hoặc hỏng động cơ/cảm biến hành trình stage.',
    steps: [
      'Nếu mở được cửa buồng mẫu, kiểm tra xem khay Adapter giữ phiến trượt có đặt đúng khớp hay bị kênh/vướng vật lạ không.',
      'Thử khởi động lại phần mềm Acquisition Station và thiết bị 1 lần.',
      'Nếu lỗi vẫn tiếp diễn -> gọi kỹ sư bioMérieux kiểm tra và hiệu chuẩn lại Sample Stage.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 72,
    smPage: 212,
    manualRef: 'VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 72',
    tags: ['sample stage', 'load location', 'calibrating stage', 'adapter']
  }),
  makeVmsCode({
    code: 'DOOR-ERR',
    enTitle: 'The Door operation has failed',
    viTitle: 'Thao tác đóng hoặc mở cửa trước buồng mẫu thất bại',
    errorGroup: 'instrument',
    subsystem: 'Front Door / Interlock',
    severity: 'critical',
    symptoms: 'Table B-1 tr.73 báo: "The Door operation has failed" — cửa trước buồng mẫu không mở ra hoặc không đóng khớp được.',
    causes: '1. Cơ cấu chốt/đóng mở cửa trước bị vướng hoặc buồng chưa xả/hút chân không hoàn tất.',
    steps: [
      'Chờ cho đến khi máy tự thử hoàn tất thao tác đóng/mở cửa (không cạy cửa bằng sức).',
      'Kiểm tra mép cửa và gioăng cửa không bị kẹt vật lạ.',
      'Nếu cửa vẫn lỗi không đóng/mở được -> gọi kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 73,
    smPage: 210,
    manualRef: 'VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 73',
    tags: ['door', 'front door', 'open', 'close']
  }),
  makeVmsCode({
    code: 'DIST-BOARD',
    enTitle: 'Distribution board communication error',
    viTitle: 'Lỗi giao tiếp bo mạch phân phối nội bộ (Distribution Board)',
    errorGroup: 'instrument',
    subsystem: 'Electronics / Power',
    severity: 'critical',
    symptoms: 'Table B-1 tr.71 báo: "Distribution board communication error" hoặc "Instrument communication problem".',
    causes: '1. Nguồn điện lưới chập chờn không ổn định (cần kiểm tra UPS).\n2. Lỏng cáp nội bộ hoặc hỏng bo mạch PCB phân phối.',
    steps: [
      'Kiểm tra nguồn điện cấp và bộ lưu điện (UPS) của máy VITEK® MS có ổn định không.',
      'Thử khởi động lại PC và máy theo đúng quy trình nếu nguồn điện vừa bị dao động.',
      'Nếu lỗi vẫn tiếp diễn -> gọi ngay kỹ sư bioMérieux kiểm tra bo mạch phân phối (Distribution board) và dây cáp.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 71,
    smPage: 209,
    manualRef: 'VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 71–72',
    tags: ['distribution board', 'pcb', 'mains power', 'communication']
  }),
  makeVmsCode({
    code: 'COMM-ICS',
    enTitle: 'Instrument communication error (ICS problem)',
    viTitle: 'Mất giao tiếp với dịch vụ điều khiển thiết bị ICS (Instrument Control Service)',
    errorGroup: 'instrument',
    subsystem: 'Acquisition PC / ICS Service',
    severity: 'critical',
    symptoms: 'Table B-1 tr.71 báo: "Instrument communication error (ICS problem)" — dịch vụ Shimadzu Biotech Instrument Control đã dừng hoạt động.',
    causes: '1. Dịch vụ nền ICS trên máy tính Acquisition Station bị treo hoặc dừng đột ngột.',
    steps: [
      'Đóng phần mềm Acquisition Station và khởi động lại máy tính Acquisition Station (Restart the PC).',
      'Kiểm tra log ICS tại D:\\biomerieux\\data\\vitekms\\logs\\InstrumentControl\\ICS-YYYY-MM-DD.log nếu cần chẩn đoán sâu.',
      'Nếu lỗi ICS vẫn lặp lại sau khi khởi động lại PC -> gọi kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 71,
    smPage: 213,
    manualRef: 'VITEK® MS Instrument UM tr.71 / Service Manual Section 12.9 tr.213',
    tags: ['ics', 'instrument control service', 'communication']
  }),
  makeVmsCode({
    code: 'COMM-ISS',
    enTitle: 'Instrument communication error (ISS problem)',
    viTitle: 'Mất giao tiếp với dịch vụ trạng thái thiết bị ISS (Instrument Status Service)',
    errorGroup: 'instrument',
    subsystem: 'Acquisition PC / ISS Service',
    severity: 'critical',
    symptoms: 'Table B-1 tr.71 báo: "Instrument communication error (ISS problem)" — trạng thái thiết bị không khả dụng do mất liên lạc với dịch vụ ISS.',
    causes: '1. Dịch vụ nền Shimadzu Biotech Instrument Status (ISS) trên PC bị dừng hoặc mất đồng bộ.',
    steps: [
      'Đóng ứng dụng và khởi động lại máy tính Acquisition Station (Restart the PC).',
      'Nếu cần gửi log kỹ thuật: kiểm tra tại D:\\biomerieux\\data\\vitekms\\logs\\InstrumentStatus\\ISS-YYYY-MM-DD.log.',
      'Nếu lỗi vẫn tiếp diễn sau khi khởi động lại PC -> gọi kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 71,
    smPage: 213,
    manualRef: 'VITEK® MS Instrument UM tr.71 / Service Manual Section 12.9 tr.213',
    tags: ['iss', 'instrument status service', 'communication']
  }),
  makeVmsCode({
    code: 'COMM-USB',
    enTitle: 'VITEK MS cannot communicate with instrument / USB driver lost after reset',
    viTitle: 'Máy tính không giao tiếp được với máy VITEK® MS (Kiểm tra cáp USB & USB Driver)',
    errorGroup: 'instrument',
    subsystem: 'USB / PC Communication',
    severity: 'critical',
    symptoms: 'Table B-1 tr.74 báo: "VITEK® MS cannot communicate with the instrument" hoặc "The acquisition system reported an error". Sau một lần báo lỗi/reset, Windows có thể mất USB driver điều khiển máy (SM 12.6 tr.210).',
    causes: '1. Cáp USB kết nối giữa máy tính Acquisition Station và thiết bị VITEK® MS bị lỏng/tuột.\n2. Windows mất nhận diện trình điều khiển USB (USB driver) sau sự cố alarm/reset.',
    steps: [
      'Kiểm tra cắm chặt lại dây cáp USB kết nối giữa thiết bị VITEK® MS và máy tính Acquisition Station.',
      'Khởi động lại máy tính Acquisition Station (Restart the PC); nếu vẫn báo lỗi hệ thống thu nhận -> tắt rồi bật lại nguồn thiết bị theo quy trình.',
      'Nếu trình điều khiển USB bị mất sau alarm/reset (SM 12.6 tr.210): cài đặt lại USB driver điều khiển VITEK® MS (Windows sẽ tự động phát hiện khi khởi động lại). Nếu vẫn lỗi -> gọi kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 74,
    smPage: 210,
    manualRef: 'VITEK® MS Instrument UM tr.73–74 / Service Manual Section 12.6 tr.210',
    tags: ['usb', 'driver', 'cannot communicate', 'acquisition system']
  }),
  makeVmsCode({
    code: 'INST-UNAVAIL',
    enTitle: 'Instrument unavailable / Waiting for instrument / Application already running',
    viTitle: 'Thiết bị không khả dụng, đang bị khóa phiên khác hoặc ứng dụng đang chạy sẵn',
    errorGroup: 'instrument',
    subsystem: 'Acquisition Station Lock',
    severity: 'warning',
    symptoms: 'Table B-1 tr.71–74: "Instrument unavailable" (không khóa được quyền điều khiển máy), "Waiting for instrument to become available", "Waiting for acquisition group to complete", hoặc "Application already running".',
    causes: '1. Mở cùng lúc 2 cửa sổ Acquisition Station hoặc một tiến trình/người dùng khác (Engineering/nhóm đọc cũ) đang giữ khóa thiết bị.',
    steps: [
      'Nếu đang chạy dở nhóm đọc ("Waiting for acquisition group to complete"): chờ nhóm hiện tại chạy xong hoàn toàn.',
      'Nếu báo "Application already running": đóng toàn bộ các cửa sổ ứng dụng đang mở (kiểm tra Task Manager), nếu cần hãy khởi động lại máy tính.',
      'Nếu báo "Instrument unavailable": khởi động lại cả máy tính PC và thiết bị. Nếu vẫn lặp lại -> gọi kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 72,
    smPage: 210,
    manualRef: 'VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 71, 72, 74',
    tags: ['instrument unavailable', 'already running', 'waiting', 'lock']
  }),
  makeVmsCode({
    code: 'INST-RESET',
    enTitle: 'Instrument has been reset / The instrument has reported an error',
    viTitle: 'Thiết bị vừa tự động khởi động lại (Reset) hoặc báo lỗi phần cứng tổng',
    errorGroup: 'instrument',
    subsystem: 'Instrument Supervision',
    severity: 'warning',
    symptoms: 'Table B-1 tr.72–73: "Instrument has been reset" (hiện sau một lỗi trước đó khi máy tự khắc phục) hoặc "The instrument has reported an error". Khi hết lỗi sẽ báo "The instrument indicates that there is no longer any problem".',
    causes: '1. Thiết bị gặp một sự cố phần cứng/phần mềm trước đó và vừa tự reset để xóa lỗi.',
    steps: [
      'Mở Supervision kiểm tra lịch sử lỗi ngay trước thời điểm máy tự reset để xác định nguyên nhân gốc (nhiệt độ, chân không, cao áp...).',
      'Nếu lỗi đã tự xóa và máy chuyển trạng thái bình thường ("no longer any problem") -> có thể thử chạy lại 1 lượt kiểm tra.',
      'Nếu máy liên tục báo lỗi hoặc tự reset lặp lại -> gọi ngay kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 72,
    smPage: 209,
    manualRef: 'VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 72–73',
    tags: ['reset', 'reported an error', 'supervision']
  }),
  makeVmsCode({
    code: 'INST-FREEZE',
    enTitle: 'Instrument freezes during acquisition / Start-Stop operation failed',
    viTitle: 'Máy bị treo trong khi thu nhận phổ hoặc lỗi lệnh Start / Stop chu trình',
    errorGroup: 'instrument',
    subsystem: 'Acquisition Station',
    severity: 'critical',
    symptoms: 'Workflow UM Appendix C tr.74: máy bị treo đứng giữa quá trình đọc phổ; hoặc Table B-1 tr.73 báo "The start/stop operation on the acquisition has failed".',
    causes: '1. Lỗi treo giao tiếp giữa Acquisition Station và thiết bị hoặc lỗi dừng/bắt đầu profile thu nhận.',
    steps: [
      'Nếu lỗi dừng đọc giữa chu trình (giếng đỏ): bấm nút Stop -> sau khi dừng xong, chọn lại giếng đỏ để đọc lại (re-acquire) (Instrument UM tr.68).',
      'Nếu phần mềm treo cứng hoàn toàn hoặc màn hình vẫn hiển thị giếng xanh dương nhạt (đang đọc) trong khi Supervision báo lỗi: khởi động lại máy tính Acquisition Station và thiết bị (Restart instrument and computer).',
      'Nếu lỗi Start/Stop tiếp tục lặp lại -> gọi kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-wf',
    manualPage: 74,
    smPage: 210,
    manualRef: 'VITEK® MS Workflow UM Appendix C tr.74 / Instrument UM tr.68, 73',
    tags: ['freeze', 'treo', 'start/stop', 're-acquire']
  }),
  makeVmsCode({
    code: 'PHOTO-TIMEOUT',
    enTitle: 'Acquisition stopped, spot stays light blue + Hyperterminal timeout (Photodiode Issue)',
    viTitle: 'Dừng đọc phổ, giếng kẹt màu xanh dương nhạt & lỗi Timeout (Sự cố Photodiode)',
    errorGroup: 'instrument',
    subsystem: 'Optics / Photodiode',
    severity: 'critical',
    symptoms: 'Theo Service Manual 12.6 tr.210: Quá trình thu nhận dừng lại, Supervision báo lỗi, giếng trên màn hình đứng yên màu xanh dương nhạt (light blue) và kiểm tra Hyperterminal báo timeout.',
    causes: '1. Đường truyền tín hiệu của cảm biến Photodiode đồng bộ xung Laser bị che chắn, bẩn hoặc hỏng Photodiode.',
    steps: [
      'Khởi động lại phần mềm Acquisition Station (hoặc khởi động lại PC) và nạp lại phiến trượt thử 1 lần.',
      'Nếu tình trạng giếng kẹt xanh dương nhạt + timeout vẫn lặp lại (FSE — SM 12.6 tr.210): kiểm tra đường quang của Photodiode đảm bảo không bị che cản, thay thế Photodiode nếu cần, sau đó khởi động lại Acquisition SW và nạp lại phiến.'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 210,
    smPage: 210,
    manualRef: 'VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 12.6 trang 210',
    tags: ['photodiode', 'light blue', 'hyperterminal', 'timeout']
  }),
  makeVmsCode({
    code: 'SPOT-SKIP',
    enTitle: 'Spots are skipped during the run (Workflow UM Appendix C)',
    viTitle: 'Hệ thống tự động bỏ qua một số giếng mẫu trong khi chạy (Skipped Spots)',
    errorGroup: 'instrument',
    subsystem: 'Acquisition Station',
    severity: 'warning',
    symptoms: 'Theo Workflow UM tr.74: Quá trình đọc dừng lại ở một giếng trong nhóm rồi nhảy cóc sang nhóm đọc tiếp theo (nếu có) trước khi chạy tiếp.',
    causes: '1. Lỗi ngẫu nhiên của phần mềm Acquisition Station khi PC chạy liên tục lâu ngày không khởi động lại.',
    steps: [
      'Thoát ứng dụng Acquisition và khởi động lại máy tính Acquisition Station (Reboot PC).',
      'Mở lại ứng dụng Acquisition -> mở cửa buồng mẫu -> quét lại mã vạch tất cả các phiến mục tiêu trên khay adapter.',
      'Chọn thủ công tất cả các giếng bị bỏ qua (skipped spots) để đọc lại (re-acquire) rồi bấm Start.',
      'PHÒNG NGỪA: Theo khuyến cáo chính thức của hãng, nên khởi động lại máy tính Acquisition PC định kỳ 1 lần mỗi tuần.'
    ],
    manualId: 'lib-vms-um-wf',
    manualPage: 74,
    smPage: 210,
    manualRef: 'VITEK® MS Workflow UM (161150-1304-F) — Appendix C trang 74',
    tags: ['skipped spots', 'bo qua gieng', 'reboot', 'weekly']
  }),
  makeVmsCode({
    code: 'OOM-ACQ',
    enTitle: 'Software Out of Memory — Application closes during acquisition',
    viTitle: 'Phần mềm Acquisition Station bị tràn bộ nhớ và tự đóng giữa chu trình đọc',
    errorGroup: 'instrument',
    subsystem: 'Acquisition Software Memory',
    severity: 'warning',
    symptoms: 'Theo Workflow UM tr.74: Phần mềm Acquisition bị tràn bộ nhớ (Out of memory), tự đóng đột ngột trong khi đang thu nhận phổ và mọi phép đọc bị dừng.',
    causes: '1. Ứng dụng Acquisition chạy liên tục nhiều ngày liền gây rò rỉ/đầy bộ nhớ RAM.',
    steps: [
      'Mở lại ứng dụng Acquisition Station.',
      'Chọn lại các giếng thuộc nhóm đọc đang dang dở (current acquisition group) để tiến hành thu nhận lại phổ (re-acquire spectra).',
      'PHÒNG NGỪA: Theo khuyến cáo chính thức của bioMérieux (Workflow UM tr.74), nên tắt và khởi động lại ứng dụng Acquisition mỗi ngày một lần.'
    ],
    manualId: 'lib-vms-um-wf',
    manualPage: 74,
    smPage: 210,
    manualRef: 'VITEK® MS Workflow UM (161150-1304-F) — Appendix C trang 74',
    tags: ['out of memory', 'tran bo nho', 'closes', 'daily restart']
  }),
  makeVmsCode({
    code: 'PM-DUE',
    enTitle: 'Routine maintenance is due (Instrument / Sample Stage)',
    viTitle: 'Thông báo đến hạn bảo trì định kỳ cho thiết bị hoặc bàn mẫu (Sample Stage)',
    errorGroup: 'instrument',
    subsystem: 'Preventive Maintenance',
    severity: 'info',
    symptoms: 'Table B-1 tr.73 báo: "Routine maintenance is due to be performed on the instrument" hoặc "Routine maintenance is due to be performed on the instrument\'s sample stage".',
    causes: '1. Bộ đếm thời gian/số lượt vận hành của thiết bị hoặc bàn mẫu đã chạm mốc bảo trì phòng ngừa định kỳ (PM).',
    steps: [
      'Liên hệ kỹ sư dịch vụ bioMérieux hoặc nhà phân phối ủy quyền để lên lịch thực hiện bảo trì phòng ngừa (Preventive Maintenance Procedure 060554-03).'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 73,
    smPage: 223,
    manualRef: 'VITEK® MS Instrument UM tr.73 / PM Procedure (060554-03)',
    tags: ['routine maintenance', 'pm', 'sample stage', 'bao tri']
  }),
  makeVmsCode({
    code: 'ROLL-CAL',
    enTitle: 'The rolling calibration is not set on the Instrument',
    viTitle: 'Chưa thiết lập đường hiệu chuẩn trượt (Rolling Calibration) trên máy',
    errorGroup: 'instrument',
    subsystem: 'Calibration / Fine Tuning',
    severity: 'critical',
    symptoms: 'Table B-1 tr.73 báo: "The rolling calibration is not set on the Instrument" — thiết bị không có đường chuẩn khối lượng hợp lệ trước khi bắt đầu phiên chạy.',
    causes: '1. Tệp hiệu chuẩn trượt bị mất/lỗi sau cài đặt lại hoặc hiệu chuẩn trước đó chưa được lưu.',
    steps: [
      'Kiểm tra xem giếng Calibrant (E. coli ATCC 8739) có được nạp đúng vị trí hay không.',
      'Nếu thông báo vẫn xuất hiện và không chạy được thí nghiệm -> gọi kỹ sư bioMérieux thực hiện Fine Tuning / Manual Calibration và bấm "Save to the rolling calibration" (Service Manual Appendix F tr.297–300).'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 73,
    smPage: 297,
    manualRef: 'VITEK® MS Instrument UM tr.73 / Service Manual Appendix F tr.297–300',
    tags: ['rolling calibration', 'hieu chuan truot']
  }),
  makeVmsCode({
    code: 'FT-LOW',
    enTitle: 'Fine Tuning Difficulties & Acceptance Criteria (Table F.1 / SM 12.13)',
    viTitle: 'Khó khăn khi Fine Tuning / Cảnh báo VILINK Low & Tiêu chuẩn phổ (Table F.1)',
    errorGroup: 'instrument',
    subsystem: 'Fine Tuning / Detector / Laser',
    severity: 'warning',
    symptoms: 'Chất lượng Fine Tuning suy giảm (VILINK báo "Low" hoặc "Low_Notification" 2 ngày liên tiếp), cường độ tín hiệu thấp, độ phân giải kém hoặc nhanh trôi (drifting too fast).',
    causes: '1. Chủng E. coli ATCC 8739 quá già (>24h) hoặc phết kém / CHCA hỏng.\n2. Chân không SAC chưa đạt (< 5.0e-6 mbar) hoặc nhiệt độ phòng > 28°C.\n3. Detector tuyến tính (LD gain >= 3000–3200V, đạt 15–20 triệu shots) hoặc Laser (LP 150–160 / < 40–50 µJ) suy giảm.',
    steps: [
      'KIỂM TRA ĐẦU VÀO: Xác minh chủng E. coli ATCC 8739 cấy mới 18–24h ở 35°C±2°C (hoặc SmartCalibrant 423710), ma trận CHCA còn hạn, SAC < 5.0e-6 mbar, nhiệt độ khí vào < 28°C.',
      'ĐỐI CHIẾU TIÊU CHUẨN TABLE F.1 (SM tr.292–294): Cường độ >= 20 mV/profile (mục tiêu > 100 mV), trung bình >= 30 mV; tốc độ đọc ~30s (tối đa 45s/100 profiles); Độ phân giải > 700 (tối thiểu 600) tại 4000/5000/7000 Da; S/N >= 20; đủ các đỉnh E. coli 7872.1 Da, >10 kDa (10139/10300/10464 Da), 11220/11450 Da, 12200 Da; chứng âm CHCA <= 10 mV.',
      'QUY TẮC CHỈNH FSE (SM 12.13): Chỉnh Laser Power (LP) trước khi giữ cố định LD, KHÔNG BAO GIỜ chỉnh LP và LD cùng lúc. Nếu LD >= 3000V (>3200V) hoặc LP 150–160 (<40–50 µJ) -> lên kế hoạch thay Detector / Laser và vệ sinh bụi hộp quang học.'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 223,
    smPage: 292,
    manualRef: 'VITEK® MS V3.3 Service Manual — Section 12.13 tr.223–227 & Appendix F Table F.1 tr.292–294',
    tags: ['fine tuning', 'table f.1', 'ld', 'lp', '3000v', '3200v', 'vilink', 'resolution', 'intensity']
  }),
  makeVmsCode({
    code: 'MAN-CAL',
    enTitle: 'Calibration Failure Recovery & Manual Calibration (Service Manual Appendix F)',
    viTitle: 'Khôi phục lỗi Hiệu chuẩn (700 -> 1500 ppm) & Quy trình Hiệu chuẩn thủ công (Manual Calibration)',
    errorGroup: 'instrument',
    subsystem: 'Calibration / Engineering',
    severity: 'warning',
    symptoms: 'Chỉ báo hiệu chuẩn màu Đỏ ở dung sai chuẩn 700 ppm trong Engineering Software (Appendix F tr.297–300).',
    causes: '1. Độ lệch khối lượng (mass shift) vượt ngưỡng 700 ppm hoặc thiếu 1 đến nhiều đỉnh khối tham chiếu của E. coli.',
    steps: [
      'Bước 1: Tăng dung sai (Tolerance) từ 700 ppm lên 1500 ppm -> nếu chỉ báo chuyển Xanh lá -> đưa ngược lại 700 ppm và lưu.',
      'Bước 2: Nếu vẫn Đỏ -> kiểm tra số đỉnh tham chiếu bị thiếu: nếu chỉ thiếu ĐÚNG 1 đỉnh -> xóa đỉnh thiếu đó bằng dấu X đỏ rồi hiệu chuẩn lại.',
      'Bước 3: Nếu thiếu từ 2 đỉnh trở lên -> thử trên một lượt thu nhận khác HOẶC thực hiện Manual Calibration: chọn thủ công >= 3 đỉnh lớn quanh các mốc 4365, 5381, 6255, 7274 Da (có thể dịch tối đa 80–100 Da).',
      'Bước 4: Sau khi hiệu chuẩn thủ công đạt, nạp lại tệp tham chiếu chuẩn E. coli và bấm "Save to the rolling calibration".'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 297,
    smPage: 297,
    manualRef: 'VITEK® MS V3.3 Service Manual (161150-1649-M) — Appendix F trang 297–300',
    tags: ['manual calibration', '700 ppm', '1500 ppm', '4365', '5381', '6255', '7274', 'rolling calibration']
  }),

  // =========================================================================
  // NHÓM 2: PHỔ KHỐI (SPECTRUM), HIỆU CHUẨN, ĐỊNH DANH & PHIẾN SLIDE (16 MỤC)
  // =========================================================================
  makeVmsCode({
    code: 'CAL-BAD',
    enTitle: 'Calibration — Bad calibration',
    viTitle: 'Hiệu chuẩn nhóm đọc thất bại (Bad Calibration — toàn bộ nhóm không chạy)',
    errorGroup: 'operator',
    subsystem: 'Calibration / Calibrant Spot',
    severity: 'critical',
    symptoms: 'Software UM tr.74 báo "Bad calibration" (ô giếng Calibrant màu đỏ). Khi giếng hiệu chuẩn ban đầu của một nhóm đọc (acquisition group) thất bại, máy sẽ bỏ qua không đọc 16 giếng mẫu trong nhóm đó và chuyển sang nhóm tiếp theo.',
    causes: '1. Quên phết chủng hiệu chuẩn E. coli ATCC 8739 (hoặc SmartCalibrant 423710) hay quên nhỏ dung dịch ma trận CHCA vào giếng giữa (E1/E2/E3).\n2. Chủng E. coli quá cũ (>24h), phết quá dày/quá mỏng hoặc CHCA bị bay hơi/hết hạn.',
    steps: [
      'Kiểm tra xem chủng hiệu chuẩn (E. coli ATCC 8739 tươi 18–24h hoặc SmartCalibrant) và 1 µL dung dịch CHCA đã được phết đúng và khô hoàn toàn trên giếng Calibrant của phiến VITEK® MS-DS chưa.',
      'Thử chạy thu nhận lại (repeat acquisition) toàn bộ các giếng trong nhóm đọc đó.',
      'Nếu vẫn báo "Bad calibration": phết mới lại giếng Calibrant (dùng chủng tươi + lọ CHCA mới) và cả nhóm mẫu rồi chạy lại.',
      'Nếu tái diễn liên tục trên các giếng phết chuẩn -> gọi hỗ trợ kỹ thuật bioMérieux kiểm tra Fine Tuning / Manual Calibration.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 74,
    smPage: 297,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) tr.74 / Instrument UM tr.40, 50',
    tags: ['bad calibration', 'calibrant', 'e. coli', '8739', 'smartcalibrant', 'chca']
  }),
  makeVmsCode({
    code: 'CTRL-NOID',
    enTitle: 'Control — Control no identification',
    viTitle: 'Chứng kiểm soát nội bộ (Calibrant sau nhóm) không định danh được',
    errorGroup: 'operator',
    subsystem: 'Internal Control / Calibrant',
    severity: 'critical',
    symptoms: 'Software UM tr.74 báo "Control no identification" — không có định danh cho chủng hiệu chuẩn khi chạy bước kiểm tra nội bộ sau nhóm đọc.',
    causes: '1. Chất lượng phết chủng E. coli ATCC 8739 kém, chủng già/nhiễm tạp hoặc CHCA kết tinh kém.\n2. Suy giảm tín hiệu Laser/Detector giữa phiên đọc.',
    steps: [
      'Chạy thu nhận lại (repeat acquisition) toàn bộ các giếng trong nhóm đọc đó.',
      'Nếu vẫn báo lỗi: phết lại toàn bộ nhóm đọc trên vị trí mới (theo hướng dẫn VITEK® FLEXPREP™), đảm bảo chủng hiệu chuẩn E. coli tươi (18–24h) và được duy trì đúng chuẩn.',
      'Nếu vẫn lặp lại -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 74,
    smPage: 223,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 74',
    tags: ['control no identification', 'internal check', 'calibrant']
  }),
  makeVmsCode({
    code: 'CTRL-BADID',
    enTitle: 'Control — Control bad identification',
    viTitle: 'Chứng kiểm soát nội bộ định danh sai hoặc độ phân biệt thấp',
    errorGroup: 'operator',
    subsystem: 'Internal Control / Calibrant',
    severity: 'critical',
    symptoms: 'Software UM tr.74 báo "Control bad identification" — định danh kém hoặc phân biệt thấp (low discrimination) đối với chủng hiệu chuẩn nội kiểm.',
    causes: '1. Chủng E. coli ATCC 8739 bị ngoại nhiễm, quá già hoặc phết lẫn mẫu khác.\n2. Lệch chuẩn khối lượng hoặc ma trận CHCA không đạt chất lượng.',
    steps: [
      'Chạy thu nhận lại toàn bộ các giếng trong nhóm đọc.',
      'Nếu vẫn lỗi: cấy kiểm tra độ thuần khiết chủng E. coli ATCC 8739 (hoặc dùng VITEK MS SmartCalibrant), phết lại toàn bộ nhóm đọc với CHCA mới và chạy lại.',
      'Nếu vẫn tái diễn -> gọi hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 74,
    smPage: 223,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 74',
    tags: ['control bad identification', 'low discrimination', 'calibrant']
  }),
  makeVmsCode({
    code: 'CTRL-PROB',
    enTitle: 'Control — Control bad probability',
    viTitle: 'Giá trị độ tin cậy (Confidence Value) của chứng kiểm soát nội bộ quá thấp',
    errorGroup: 'operator',
    subsystem: 'Internal Control / Calibrant',
    severity: 'critical',
    symptoms: 'Software UM tr.74 báo "Control bad probability" — xác suất tin cậy định danh của chủng E. coli hiệu chuẩn dưới ngưỡng chấp nhận.',
    causes: '1. Lớp khuẩn lạc E. coli phết chưa tối ưu (quá dày/mỏng), ma trận CHCA suy giảm hoặc máy cần Fine Tuning.',
    steps: [
      'Chạy thu nhận lại toàn bộ các giếng trong nhóm đọc.',
      'Nếu tiếp tục hiển thị: phết lại nhóm đọc với chủng E. coli tươi (18–24h) và CHCA đạt chuẩn rồi chạy lại.',
      'Nếu vẫn lặp lại -> liên hệ hỗ trợ kỹ thuật bioMérieux kiểm tra Fine Tuning.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 74,
    smPage: 223,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 74',
    tags: ['control bad probability', 'confidence', 'calibrant']
  }),
  makeVmsCode({
    code: 'CTRL-NEGID',
    enTitle: 'Negative Control Identification — CHCA Matrix Issue (Service Manual 12.13.3)',
    viTitle: 'Chứng âm (chỉ nhỏ CHCA) bị lên tín hiệu/định danh giả (Negative Control ID)',
    errorGroup: 'operator',
    subsystem: 'CHCA Matrix / Laser Optics',
    severity: 'warning',
    symptoms: 'Theo Service Manual 12.13.3 tr.226: Giếng chứng âm chỉ nhỏ dung dịch CHCA lại xuất hiện đỉnh phổ cao (> 10 mV) hoặc ra định danh giả.',
    causes: '1. Ống dung dịch CHCA bị hết hạn, bay hơi dung môi do đậy nắp không kín hoặc nhiễm bẩn vi sinh.\n2. Công suất/độ lợi Laser bị đẩy quá cao (do lệch gương quang học) làm tạo đỉnh nhiễu ma trận CHCA.',
    steps: [
      'Kiểm tra ống VITEK® MS-CHCA (REF 411071): đảm bảo chưa hết hạn, không bị bay hơi/kết tủa và luôn đậy kín nắp ngay sau khi dùng — thử thay ống CHCA mới hoàn toàn.',
      'Kiểm tra kỹ kỹ thuật phết tránh dây khuẩn lạc từ giếng bên cạnh sang giếng chứng âm.',
      'Quy trình FSE (SM 12.13.3 tr.226): kiểm tra chế độ Processed view của giếng chỉ nhỏ CHCA phải < 10 mV trong khi E. coli >= 20 mV; tối ưu lại gương 1, gương 2 và gương trong buồng chân không để có thể hạ Laser Gain xuống mức tối ưu.'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 226,
    smPage: 226,
    manualRef: 'VITEK® MS V3.3 Service Manual — Section 12.13.3 tr.226 / IFU CHCA (411071)',
    tags: ['negative control', 'chca', '10 mv', '411071', 'false id']
  }),
  makeVmsCode({
    code: 'ID-NOID-BACT',
    enTitle: 'Sample — No identification (Bacteria and Yeasts)',
    viTitle: 'Không định danh được mẫu Vi khuẩn hoặc Nấm men (No Identification)',
    errorGroup: 'operator',
    subsystem: 'Sample Preparation / ID',
    severity: 'warning',
    symptoms: 'Software UM tr.74 báo "No identification" (không tìm thấy hoặc có quá nhiều loài khớp) đối với mẫu Vi khuẩn hoặc Nấm men.',
    causes: '1. Phết khuẩn lạc quá dày/quá mỏng, lấy khuẩn lạc quá già (>48h), phết lẫn thạch môi trường hoặc khuẩn lạc hỗn hợp nhiều loài.\n2. Với Nấm men (Yeasts): quên bước nhỏ 0.5 µL VITEK® MS-FA (Formic Acid, REF 411072) và để khô hoàn toàn trước khi nhỏ CHCA.\n3. Loài không nằm trong Knowledge Base V3.3.',
    steps: [
      'Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên chính giếng đã phết đó.',
      'Bước 2: Nếu vẫn "No identification" -> phết mới lại giếng (lớp mỏng đều từ khuẩn lạc thuần 18–24h; với nấm men BẮT BUỘC nhỏ 0.5 µL Formic Acid để khô rồi mới nhỏ 1 µL CHCA) và chạy lại.',
      'Bước 3: Nếu vẫn không định danh được -> tra cứu danh mục loài trong Knowledge Base V3.3 (161150-1502-A) và chuyển định danh bằng phương pháp thay thế (VITEK® 2, API, sinh hóa hoặc sinh học phân tử).'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 74,
    smPage: 223,
    manualRef: 'VITEK® MS Software UM tr.74 / KB V3.3 / IFU FA (411072)',
    tags: ['no identification', 'bacteria', 'yeast', 'formic acid', 'kb 3.3']
  }),
  makeVmsCode({
    code: 'ID-NOID-EXT',
    enTitle: 'Sample — No identification (Extraction: Mycobacterium, Nocardia, Moulds, Brucella)',
    viTitle: 'Không định danh được mẫu chiết xuất (Mycobacterium, Nocardia, Nấm sợi Mould, Brucella)',
    errorGroup: 'operator',
    subsystem: 'Extraction Protocols / IFU',
    severity: 'warning',
    symptoms: 'Software UM tr.74 báo "No identification" đối với mẫu cần quy trình chiết xuất (Mycobacterium, Nocardia, Streptomyces, Moulds) hoặc chuẩn bị đặc biệt (Brucella, Mycoplasma).',
    causes: '1. Chưa thực hiện đúng từng bước bất hoạt/phá vách bằng hạt thủy tinh, ethanol, formic acid và acetonitrile trong bộ kit chiết xuất.\n2. Nồng độ dịch chiết quá loãng/quá đặc hoặc chưa để khô hoàn toàn trước khi nhỏ CHCA.',
    steps: [
      'Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên chính giếng đã phết.',
      'Bước 2: Nếu vẫn báo lỗi -> phết lại giếng mới từ cùng ống dịch chiết đó và chạy lại.',
      'Bước 3: Nếu vẫn tái diễn -> thực hiện lại toàn bộ quy trình chiết xuất/chuẩn bị theo đúng IFU bộ kit VITEK® MS Mycobacterium/Nocardia (415659) hoặc VITEK® MS MOULD Kit (415680) rồi chạy lại.',
      'Bước 4: Nếu vẫn không ra định danh -> sử dụng phương pháp thay thế (sinh học phân tử).'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 74,
    smPage: 223,
    manualRef: 'VITEK® MS Software UM tr.74 / IFU Myco (415659) & Mould (415680)',
    tags: ['no identification', 'mycobacterium', 'nocardia', 'mould', 'brucella', 'extraction']
  }),
  makeVmsCode({
    code: 'ID-UNCLAIMED',
    enTitle: 'VITEK MITUBE — Unclaimed species (Red confidence indicator)',
    viTitle: 'Loài chưa được thẩm định lâm sàng trên VITEK® MITUBE™ (Unclaimed species)',
    errorGroup: 'operator',
    subsystem: 'Knowledge Base / MITUBE',
    severity: 'info',
    symptoms: 'Theo Software UM tr.55–56: Cột Message hiển thị "Unclaimed species" kèm chỉ báo độ tin cậy màu Đỏ — kết quả không thể gửi sang Middleware/LIS và chỉ có thể từ chối (Reject).',
    causes: '1. Chủng vi sinh vật phát hiện nằm ngoài danh sách loài đã được thẩm định cho mục đích chẩn đoán lâm sàng (IVD Claimed) trong phiên bản Knowledge Base hiện tại.',
    steps: [
      'Kiểm tra xem loài có thuộc danh mục IVD trong tài liệu VITEK® MS Knowledge Base V3.3 (161150-1502-A) không.',
      'Từ chối (Reject) kết quả Unclaimed species này trên giao diện VITEK® MS Software (không truyền kết quả chưa thẩm định ra LIS).',
      'Xác nhận định danh chủng bằng phương pháp chuẩn khác (VITEK® 2, sinh hóa, giải trình tự/PCR).'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 55,
    smPage: 204,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) tr.55–56 / KB V3.3 (161150-1502-A)',
    tags: ['unclaimed species', 'mitube', 'reject', 'kb 3.3']
  }),
  makeVmsCode({
    code: 'SPEC-MANY',
    enTitle: 'Sample or Calibration — Too many peaks',
    viTitle: 'Phổ khối có quá nhiều đỉnh (Too many peaks — không phân tích)',
    errorGroup: 'operator',
    subsystem: 'Spectrum Quality',
    severity: 'warning',
    symptoms: 'Software UM tr.75 báo "Too many peaks" — tệp mzML gửi từ máy chứa quá nhiều đỉnh phổ nên hệ thống không thực hiện phân tích.',
    causes: '1. Phết khuẩn lạc hỗn hợp hoặc quá dày, lẫn tạp chất môi trường nuôi cấy.\n2. Công suất Laser quá cao gây nhiễu đỉnh nền hoặc lỗi tinh thể CHCA.',
    steps: [
      'Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên cùng giếng mẫu/hiệu chuẩn.',
      'Bước 2: Nếu vẫn báo "Too many peaks" -> phết lại giếng mới (lớp thật mỏng từ 1 khuẩn lạc đơn thuần khiết + 1 µL CHCA chuẩn) và chạy lại.',
      'Bước 3: Nếu xảy ra hàng loạt trên nhiều giếng -> liên hệ hỗ trợ kỹ thuật bioMérieux kiểm tra Laser Power / Fine Tuning.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 75,
    smPage: 332,
    manualRef: 'VITEK® MS Software UM tr.75 / Service Manual Appendix G tr.332',
    tags: ['too many peaks', 'mzml', 'spectrum', 'laser too high']
  }),
  makeVmsCode({
    code: 'SPEC-FEW',
    enTitle: 'Sample or Calibration — Not enough peaks',
    viTitle: 'Phổ khối không đủ số đỉnh cần thiết (Not enough peaks — không phân tích)',
    errorGroup: 'operator',
    subsystem: 'Spectrum Quality',
    severity: 'warning',
    symptoms: 'Software UM tr.75 báo "Not enough peaks" — tệp mzML không có đủ số đỉnh phổ protein ribosom tối thiểu để định danh.',
    causes: '1. Phết quá ít khuẩn lạc, quên nhỏ CHCA, chưa ly giải thành tế bào (quên Formic Acid với nấm men) hoặc lấy khuẩn lạc quá già.\n2. Công suất Laser quá thấp (Figure G.2, SM tr.331) hoặc suy giảm Detector.',
    steps: [
      'Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên cùng giếng.',
      'Bước 2: Nếu vẫn báo "Not enough peaks" -> phết lại giếng mới đảm bảo đủ lượng sinh khối mỏng đều, bổ sung FA nếu là nấm men/nấm và nhỏ đủ 1 µL CHCA mới rồi chạy lại.',
      'Bước 3: Nếu lỗi xảy ra trên cả giếng Calibrant E. coli -> gọi kỹ sư bioMérieux kiểm tra Laser Power và Detector.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 75,
    smPage: 331,
    manualRef: 'VITEK® MS Software UM tr.75 / Service Manual Appendix G tr.331',
    tags: ['not enough peaks', 'mzml', 'spectrum', 'laser too low']
  }),
  makeVmsCode({
    code: 'SPEC-NOISY',
    enTitle: 'Sample or Calibration — Too noisy',
    viTitle: 'Phổ khối bị nhiễu nền quá cao (Too noisy — không phân tích)',
    errorGroup: 'operator',
    subsystem: 'Spectrum Quality / Noise',
    severity: 'warning',
    symptoms: 'Software UM tr.75 báo "Too noisy" — tệp mzML có tỷ lệ tín hiệu trên nhiễu (S/N) kém / mức nhiễu quá cao nên không phân tích được.',
    causes: '1. Nhiễu hóa học (Chemical noise — vùng 11000–13000 Da): nhiễm bẩn CHCA, tạp chất thạch/muối, phết quá dày.\n2. Nhiễu điện tử (Electronic noise) hoặc công suất Laser quá cao.',
    steps: [
      'Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên cùng giếng.',
      'Bước 2: Nếu vẫn báo "Too noisy" -> phết lại giếng mới (tránh dính thạch/máu, dùng ống CHCA mới) và chạy lại.',
      'Bước 3: Nếu vẫn lặp lại trên nhiều giếng -> gọi kỹ sư bioMérieux kiểm tra Electronic vs Chemical noise (Table F.1 tr.293) và công suất Laser.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 75,
    smPage: 293,
    manualRef: 'VITEK® MS Software UM tr.75 / Service Manual Table F.1 tr.293',
    tags: ['too noisy', 'noise', 's/n', 'chemical noise', 'electronic noise']
  }),
  makeVmsCode({
    code: 'SPEC-BAD',
    enTitle: 'Bad spectrum (during acquisition) — GOOD vs BAD Spectrum (Appendix G)',
    viTitle: 'Phổ khối xấu trong khi thu nhận (Bad Spectrum — Phân biệt Laser quá thấp / quá cao)',
    errorGroup: 'operator',
    subsystem: 'Spectrum Quality / Laser Tuning',
    severity: 'warning',
    symptoms: 'Software UM tr.75 báo "Bad spectrum (during acquisition)" — máy đánh giá phổ thu nhận không đạt yêu cầu (< 30 profiles đạt chuẩn trong mục tiêu 100 profiles).',
    causes: '1. Phết mẫu không đồng đều, tinh thể CHCA xấu hoặc giếng bị cháy.\n2. Laser quá thấp (Figure G.2 tr.331: cường độ rất thấp, ít đỉnh) HOẶC Laser quá cao (Figure G.3 tr.332: độ phân giải đỉnh rất xấu, đường nền dâng cao).',
    steps: [
      'Bước 1: Thử chạy thu nhận lại (repeat acquisition) trên cùng giếng.',
      'Bước 2: Nếu vẫn báo "Bad spectrum" -> phết mới lại giếng đúng quy chuẩn mỏng đều + để khô hoàn toàn trước khi nạp.',
      'Bước 3: Nếu lặp lại trên nhiều giếng/cả giếng Calibrant -> đối chiếu hình mẫu GOOD vs BAD Spectrum trong Service Manual Appendix G (tr.331–333) và gọi kỹ sư bioMérieux chỉnh lại Laser Power / LD Gain.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 75,
    smPage: 331,
    manualRef: 'VITEK® MS Software UM tr.75 / Service Manual Appendix G tr.331–333',
    tags: ['bad spectrum', 'good spectrum', 'laser too low', 'laser too high', '30 profiles']
  }),
  makeVmsCode({
    code: 'SPOT-COLOR',
    enTitle: 'Acquisition Station Spot Progress Colors (Red/Green Border & Discrepancy)',
    viTitle: 'Giải mã màu sắc giếng mẫu trên Acquisition Station (Viền đỏ / Giếng đỏ nhưng Software xanh)',
    errorGroup: 'operator',
    subsystem: 'Acquisition UI / Spot Status',
    severity: 'info',
    symptoms: 'Instrument UM tr.52 & SM 12.6 tr.210: Giếng Xanh lá viền Đỏ (đạt chất lượng nhưng chưa gửi được do lỗi mạng), Giếng Đỏ viền Xanh lá (không đạt chất lượng phổ nhưng vẫn gửi danh sách đỉnh sang Software -> đôi khi vẫn định danh Xanh trên VITEK MS Software/Middleware!), Giếng Đỏ viền Đỏ (vừa lỗi phổ vừa lỗi gửi).',
    causes: '1. Viền ĐỎ: gián đoạn truyền thông tạm thời từ Acquisition Station sang VITEK® MS Software (hệ thống tự động gửi lại).\n2. Giếng ĐỎ trên Acquisition nhưng XANH trên Software: số profile đạt chuẩn chưa đủ mục tiêu nhưng danh sách đỉnh vẫn đủ để Computation Engine định danh thành công.',
    steps: [
      'Với giếng có VIỀN ĐỎ (Green/Red with red border): kiểm tra kết nối mạng LAN tới máy chủ VITEK® MS Software; hệ thống sẽ tự động thử gửi lại (auto-retry).',
      'Với giếng ĐỎ VIỀN XANH (Red with green border): kiểm tra kết quả bên VITEK® MS Software — nếu đã ra định danh độ tin cậy cao thì vẫn hợp lệ; nếu báo No ID thì chọn lại giếng (màu vàng nhạt) để đọc lại (re-acquire).',
      'Ghi nhớ màu chuẩn: Xám = trống, Xanh dương đậm = chờ đọc, Xanh dương nhạt = đang đọc (mục tiêu 100 profiles, tối thiểu 30), Vàng nhạt = đang chọn đọc lại.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 52,
    smPage: 210,
    manualRef: 'VITEK® MS Instrument UM tr.52 / Service Manual Section 12.6 tr.210',
    tags: ['spot color', 'red border', 'green border', 'mau gieng', 'profiles']
  }),
  makeVmsCode({
    code: 'SLIDE-BC',
    enTitle: 'Duplicate bar code / Unknown bar code / Invalid slide data',
    viTitle: 'Lỗi mã vạch phiến mục tiêu (Trùng barcode, Không nhận diện, Dữ liệu phiến không hợp lệ)',
    errorGroup: 'operator',
    subsystem: 'Target Slide / Barcode',
    severity: 'warning',
    symptoms: 'Table B-1 tr.71, 72, 74: "Duplicate bar code" (đã nhập mã vạch này rồi), "Unknown bar code" (không nhận diện mã vạch phiến), hoặc "Invalid slide data" (dữ liệu phiến nhận về sai định dạng).',
    causes: '1. Quét trùng một phiến trượt 2 lần hoặc lấy nhầm phiến đã dùng.\n2. Mã vạch phiến VITEK® MS-DS chưa được lưu từ VITEK® FLEXPREP™ hoặc bị trầy xước/đọc sai ký tự.',
    steps: [
      'Với "Duplicate bar code": xóa dòng nhập phiến bị trùng (hoặc xóa toàn bộ danh sách đang nhập) rồi quét lại từng phiến.',
      'Với "Unknown bar code": xác nhận phiến đã được khai báo và Lưu (Save) trên VITEK® FLEXPREP™; xóa các mã vạch đã nhập và quét lại cẩn thận.',
      'Với "Invalid slide data" hoặc vẫn không nhận mã vạch -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 71,
    smPage: 208,
    manualRef: 'VITEK® MS Instrument UM (161150-1303-B) — Table B-1 trang 71, 72, 74',
    tags: ['duplicate bar code', 'unknown bar code', 'invalid slide data', 'slide']
  }),
  makeVmsCode({
    code: 'SLIDE-FLEX',
    enTitle: 'Error retrieving slide data from VITEK FLEXPREP / Not authenticated on FLEXPREP',
    viTitle: 'Lỗi lấy dữ liệu phiến từ VITEK® FLEXPREP™ hoặc báo chưa xác thực trên FLEXPREP',
    errorGroup: 'operator',
    subsystem: 'VITEK FLEXPREP / Certificates',
    severity: 'warning',
    symptoms: 'Table B-1 tr.71: "Error while retrieving slide data from the VITEK® FLEXPREP™". Hoặc SM 12.4 tr.208: Đã kết nối Portal nhưng FLEXPREP vẫn hiển thị chưa xác thực (not authenticated).',
    causes: '1. Mất kết nối mạng giữa máy tính Acquisition Station, FLEXPREP và máy chủ VITEK® MS.\n2. Tên máy chủ / địa chỉ IP VITEK® MS khai báo trên FLEXPREP không khớp với chứng chỉ bảo mật (platform certificates).',
    steps: [
      'Kiểm tra kết nối mạng LAN giữa trạm VITEK® FLEXPREP™, máy chủ VITEK® MS và Acquisition Station.',
      'Đảm bảo phiến đã được bấm lưu hoàn tất trên VITEK® FLEXPREP™.',
      'Nếu FLEXPREP báo chưa xác thực dù Portal vào được (SM 12.4 tr.208): mở FLEXPrep Advanced Configuration wizard để chỉnh lại chính xác Tên/IP máy chủ VITEK® MS khớp với chứng chỉ nền tảng, hoặc liên hệ kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 71,
    smPage: 208,
    manualRef: 'VITEK® MS Instrument UM tr.71 / Service Manual Section 12.4 tr.208',
    tags: ['flexprep', 'slide data', 'authenticated', 'certificates']
  }),
  makeVmsCode({
    code: 'ACC-DUP',
    enTitle: 'Duplicate Accession ID for two VITEK 2 cards in the same cassette',
    viTitle: 'Không thể dùng trùng Accession ID cho 2 thẻ VITEK® 2 trong cùng 1 Cassette',
    errorGroup: 'operator',
    subsystem: 'Workflow / VITEK 2 Integration',
    severity: 'info',
    symptoms: 'Theo Workflow UM Appendix C tr.75: Hệ thống không cho phép gán cùng một mã bệnh phẩm (Accession ID) cho hai thẻ VITEK® 2 đặt trong cùng một cassette.',
    causes: '1. Hai thẻ xét nghiệm mang trùng Accession ID đang được khai báo trong cùng 1 khay cassette VITEK® 2.',
    steps: [
      'Chuyển thẻ VITEK® 2 mang mã Accession ID trùng sang một khay cassette mới khác rồi tiếp tục quy trình.'
    ],
    manualId: 'lib-vms-um-wf',
    manualPage: 75,
    smPage: 204,
    manualRef: 'VITEK® MS Workflow UM (161150-1304-F) — Appendix C trang 75',
    tags: ['accession id', 'duplicate', 'cassette', 'vitek 2']
  }),

  // =========================================================================
  // NHÓM 3: SUPERVISION (AS001–AS304), PHẦN MỀM, LIS/BCI & FSE (22 MỤC)
  // =========================================================================
  makeVmsCode({
    code: 'AS001',
    enTitle: 'AS001 | Communication_Instrument',
    viTitle: 'Mất kết nối giữa VITEK® MS Software và thiết bị phân tích (AS001)',
    errorGroup: 'software',
    subsystem: 'Supervision / Network',
    severity: 'critical',
    symptoms: 'Màn hình System Supervision hiển thị mã lỗi AS001|Communication_Instrument (biểu tượng Đỏ/Cam).',
    causes: '1. Phần mềm Acquisition Station đang tắt hoặc bị treo.\n2. Đứt kết nối mạng LAN giữa Acquisition PC và máy chủ VITEK® MS Software.\n3. Dịch vụ nền (Service) trên máy chủ hoặc Acquisition PC bị dừng.',
    steps: [
      'Bước 1: Kiểm tra xem phần mềm Acquisition Station có đang mở và chạy bình thường không.',
      'Bước 2: Kiểm tra dây cáp mạng LAN, switch và khả năng ping giữa Acquisition PC với máy chủ VITEK® MS.',
      'Bước 3: Kiểm tra các dịch vụ nền (Windows Services) của VITEK® MS đang ở trạng thái Running.',
      'Bước 4: Nếu vẫn mất kết nối -> liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 71,
    smPage: 208,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 71',
    tags: ['as001', 'communication_instrument', 'supervision', 'network']
  }),
  makeVmsCode({
    code: 'AS002',
    enTitle: 'AS002 | Communication_CE',
    viTitle: 'Mất kết nối giữa VITEK® MS Software và bộ tính toán Computation Engine (AS002)',
    errorGroup: 'software',
    subsystem: 'Supervision / BRICE Server',
    severity: 'critical',
    symptoms: 'Màn hình System Supervision báo mã AS002|Communication_CE — phần mềm không liên lạc được với máy chủ tính toán phổ khối (Computation Engine / BRICE).',
    causes: '1. Mất kết nối mạng tới máy chủ Computation Engine (BRICE) hoặc dịch vụ BRICE đã dừng.',
    steps: [
      'Kiểm tra kết nối mạng LAN và kiểm tra dịch vụ Computation Engine (BRICE) đang chạy bình thường.',
      'Kiểm tra tệp nhật ký tại D:\\biomerieux\\programs\\brice\\logs\\ (brice.log, brice_serviceerr.log, msce.log) nếu là FSE.',
      'Nếu lỗi AS002 vẫn tiếp diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 71,
    smPage: 214,
    manualRef: 'VITEK® MS Software UM tr.71 / Service Manual Section 12.9 tr.214',
    tags: ['as002', 'communication_ce', 'computation engine', 'brice']
  }),
  makeVmsCode({
    code: 'AS003',
    enTitle: 'AS003 | Communication_BCI',
    viTitle: 'Mất kết nối giữa VITEK® MS Software và BCI Connect (AS003)',
    errorGroup: 'software',
    subsystem: 'Supervision / BCI Connect',
    severity: 'warning',
    symptoms: 'Màn hình System Supervision báo mã AS003|Communication_BCI — mất giao tiếp với cổng kết nối LIS BCI Connect.',
    causes: '1. Dịch vụ BCI Connect bị dừng hoặc gián đoạn kết nối mạng giữa máy chủ VITEK® MS và BCI Connect.',
    steps: [
      'Kiểm tra kết nối mạng LAN và kiểm tra dịch vụ BCI Connect đang chạy (Running).',
      'Nếu lỗi AS003 vẫn tiếp diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux (tham khảo thêm SM 12.1 tr.204).'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 71,
    smPage: 204,
    manualRef: 'VITEK® MS Software UM tr.71 / Service Manual Section 12.1 tr.204',
    tags: ['as003', 'communication_bci', 'bci connect', 'lis']
  }),
  makeVmsCode({
    code: 'AS101',
    enTitle: 'AS101 | Instrument_Error',
    viTitle: 'Có cảnh báo hoặc báo động từ thiết bị VITEK® MS (AS101)',
    errorGroup: 'software',
    subsystem: 'Supervision / Instrument',
    severity: 'critical',
    symptoms: 'Màn hình System Supervision trên VITEK® MS Software báo AS101|Instrument_Error.',
    causes: '1. Thiết bị VITEK® MS đang phát sinh một cảnh báo (Alert) hoặc báo động (Alarm) về chân không, laser, nhiệt độ, cao áp hoặc cơ khí.',
    steps: [
      'Mở ngay phần mềm Acquisition Station trên máy tính đi kèm thiết bị để đọc chi tiết thông báo lỗi cụ thể từ Table B-1.',
      'Tra cứu đúng tên lỗi chi tiết trên Acquisition Station trong nhóm "Chân không, Laser & Phần cứng" tại đây để xử lý.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 71,
    smPage: 209,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 71',
    tags: ['as101', 'instrument_error', 'supervision']
  }),
  makeVmsCode({
    code: 'AS103',
    enTitle: 'AS103 | BCIConnect_Error',
    viTitle: 'Có cảnh báo hoặc báo động trên phần mềm BCI Connect (AS103)',
    errorGroup: 'software',
    subsystem: 'Supervision / BCI Connect',
    severity: 'warning',
    symptoms: 'Màn hình System Supervision báo AS103|BCIConnect_Error.',
    causes: '1. Cổng BCI Connect đang gặp cảnh báo/lỗi truyền nhận dữ liệu với hệ thống LIS/HIS bệnh viện.',
    steps: [
      'Mở trực tiếp giao diện phần mềm BCI Connect để xem chi tiết mã lỗi truyền nhận với LIS.',
      'Kiểm tra trạng thái kết nối LIS, kênh FTP (SM 12.1.2) hoặc phối hợp IT bệnh viện/kỹ sư bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 71,
    smPage: 204,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 71',
    tags: ['as103', 'bciconnect_error', 'bci connect', 'lis']
  }),
  makeVmsCode({
    code: 'AS201',
    enTitle: 'AS201 | Backup_Failure',
    viTitle: 'Sao lưu dữ liệu hệ thống thất bại (AS201)',
    errorGroup: 'software',
    subsystem: 'Supervision / Backup',
    severity: 'warning',
    symptoms: 'Màn hình System Supervision báo AS201|Backup_Failure — không thể thực hiện tác vụ sao lưu dữ liệu.',
    causes: '1. Thư mục / ổ đĩa sao lưu không truy cập được (mất kết nối ổ USB/NAS hoặc sai quyền) hoặc hết dung lượng trống.',
    steps: [
      'Bước 1: Kiểm tra khả năng truy cập và dung lượng trống của thư mục/ổ đĩa sao lưu (backup folder).',
      'Bước 2: Sau khi ổ đĩa khả dụng và đủ chỗ trống -> tạo bản sao lưu thủ công (manual backup) hoặc chờ lịch sao lưu tự động hằng ngày tiếp theo.',
      'Bước 3: Nếu lỗi AS201 vẫn lặp lại -> kiểm tra log BackupRestore-YYYY-MM-DD.log và liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 71,
    smPage: 213,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 71',
    tags: ['as201', 'backup_failure', 'sao luu']
  }),
  makeVmsCode({
    code: 'AS202',
    enTitle: 'AS202 | Disk_Failure',
    viTitle: 'Cảnh báo ổ cứng máy chủ sắp hỏng (AS202 — Disk Failure)',
    errorGroup: 'software',
    subsystem: 'Supervision / Server Hardware',
    severity: 'critical',
    symptoms: 'Màn hình System Supervision báo AS202|Disk_Failure — phát hiện ổ đĩa cứng trên máy chủ VITEK® MS gần hỏng (S.M.A.R.T / RAID alert).',
    causes: '1. Một ổ cứng vật lý trên máy chủ/mảng RAID đang bị lỗi hoặc suy giảm tuổi thọ nghiêm trọng.',
    steps: [
      'Nếu hệ thống KHÔNG kết nối VILINK®: Liên hệ NGAY bộ phận hỗ trợ kỹ thuật bioMérieux hoặc nhà phân phối địa phương để thay ổ cứng kịp thời (và đảm bảo có bản sao lưu dữ liệu gần nhất).',
      'Nếu hệ thống CÓ kết nối VILINK®: bioMérieux đã được tự động thông báo qua VILINK® — không cần thao tác tay (tuy nhiên vẫn nên đảm bảo sao lưu an toàn).'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 72,
    smPage: 204,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72',
    tags: ['as202', 'disk_failure', 'o cung', 'raid', 'vilink']
  }),
  makeVmsCode({
    code: 'AS301',
    enTitle: 'AS301 | Data_Archive_Failure',
    viTitle: 'Lưu trữ dữ liệu (Data Archive) thất bại (AS301)',
    errorGroup: 'software',
    subsystem: 'Supervision / Archiving',
    severity: 'warning',
    symptoms: 'Màn hình System Supervision báo AS301|Data_Archive_Failure — dữ liệu không thể chuyển lưu trữ vào thư mục Archive.',
    causes: '1. Thư mục lưu trữ `<archive folder>` không truy cập được (mất mạng/quyền ghi) hoặc đã hết dung lượng trống.',
    steps: [
      'Kiểm tra quyền truy cập và dung lượng trống trong thư mục `<archive folder>`.',
      'Nếu thư mục đã sẵn sàng và đủ dung lượng -> chờ đợt lưu trữ tự động hằng ngày tiếp theo.',
      'Nếu lỗi AS301 vẫn tiếp diễn -> liên hệ bộ phận hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 72,
    smPage: 206,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72',
    tags: ['as301', 'data_archive_failure', 'archive']
  }),
  makeVmsCode({
    code: 'AS302',
    enTitle: 'AS302 | QCReport_Archive_Failure',
    viTitle: 'Lưu trữ báo cáo nội kiểm (QC Reports Archive) thất bại (AS302)',
    errorGroup: 'software',
    subsystem: 'Supervision / Archiving',
    severity: 'warning',
    symptoms: 'Màn hình System Supervision báo AS302|QCReport_Archive_Failure — không thể lưu trữ các báo cáo QC.',
    causes: '1. Thư mục `<archive folder>` bị đầy, ngắt kết nối hoặc thiếu quyền ghi.',
    steps: [
      'Kiểm tra khả năng truy cập và dung lượng trống trong thư mục `<archive folder>`.',
      'Chờ đợt lưu trữ tự động hằng ngày tiếp theo; nếu vẫn báo AS302 -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 72,
    smPage: 206,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72',
    tags: ['as302', 'qcreport_archive_failure', 'qc report', 'archive']
  }),
  makeVmsCode({
    code: 'AS303',
    enTitle: 'AS303 | SpotReport_Archive_Failure',
    viTitle: 'Lưu trữ báo cáo giếng mẫu (Spot Reports Archive) thất bại (AS303)',
    errorGroup: 'software',
    subsystem: 'Supervision / Archiving',
    severity: 'warning',
    symptoms: 'Màn hình System Supervision báo AS303|SpotReport_Archive_Failure — không thể lưu trữ các báo cáo Spot.',
    causes: '1. Thư mục `<archive folder>` bị đầy hoặc không truy cập được.',
    steps: [
      'Kiểm tra khả năng truy cập và dung lượng trống của `<archive folder>`.',
      'Chờ đợt lưu trữ tự động hằng ngày tiếp theo; nếu lỗi AS303 vẫn tái diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 72,
    smPage: 206,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72',
    tags: ['as303', 'spotreport_archive_failure', 'spot report', 'archive']
  }),
  makeVmsCode({
    code: 'AS304',
    enTitle: 'AS304 | UsageReport_Archive_Failure',
    viTitle: 'Lưu trữ báo cáo tần suất sử dụng (Usage Reports Archive) thất bại (AS304)',
    errorGroup: 'software',
    subsystem: 'Supervision / Archiving',
    severity: 'warning',
    symptoms: 'Màn hình System Supervision báo AS304|UsageReport_Archive_Failure — không thể lưu trữ báo cáo sử dụng.',
    causes: '1. Thư mục `<archive folder>` bị đầy hoặc mất quyền truy cập.',
    steps: [
      'Kiểm tra khả năng truy cập và dung lượng trống của `<archive folder>`.',
      'Chờ đợt lưu trữ hằng ngày tiếp theo; nếu vẫn tiếp diễn -> liên hệ hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 72,
    smPage: 206,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 72',
    tags: ['as304', 'usagereport_archive_failure', 'usage report', 'archive']
  }),
  makeVmsCode({
    code: 'MZML-VER',
    enTitle: 'Mzml version not supported',
    viTitle: 'Phiên bản tệp phổ khối mzML không được hỗ trợ',
    errorGroup: 'software',
    subsystem: 'Computation Engine / mzML',
    severity: 'critical',
    symptoms: 'Software UM tr.75 báo "Mzml version not supported" — phân tích không được thực hiện.',
    causes: '1. Phiên bản phần mềm trên thiết bị/Acquisition Station không tương thích với phiên bản Computation Engine (BRICE / KB).',
    steps: [
      'Ghi lại phiên bản phần mềm trên Acquisition Station và trên VITEK® MS Software.',
      'Liên hệ ngay bộ phận hỗ trợ kỹ thuật bioMérieux để kiểm tra tương thích và nâng cấp đồng bộ phiên bản.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 75,
    smPage: 204,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 75',
    tags: ['mzml', 'version not supported', 'incompatible']
  }),
  makeVmsCode({
    code: 'MZML-ERR',
    enTitle: 'Mzml not readable',
    viTitle: 'Tệp dữ liệu phổ khối mzML bị lỗi không thể đọc',
    errorGroup: 'software',
    subsystem: 'Computation Engine / mzML',
    severity: 'warning',
    symptoms: 'Software UM tr.75 báo "Mzml not readable" — tệp mzML gửi từ thiết bị sang máy chủ bị hỏng nên không phân tích được.',
    causes: '1. Lỗi ghi tệp hoặc gián đoạn mạng trong lúc truyền tệp phổ khối mzML.',
    steps: [
      'Thực hiện thu nhận lại (repeat the acquisition) cho giếng bị lỗi.',
      'Nếu lỗi vẫn tái diễn -> tải tệp mzML từ Administration tasks > Download MZML from server (tr.73) và gọi hỗ trợ kỹ thuật bioMérieux.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 75,
    smPage: 204,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) — Appendix A trang 75',
    tags: ['mzml', 'not readable', 'damaged']
  }),
  makeVmsCode({
    code: 'SW-LOGIN',
    enTitle: 'Authentication / Login Error / E-Signature Failure / Username starts with digit',
    viTitle: 'Lỗi đăng nhập, khóa chữ ký điện tử (e-signature) hoặc tên tài khoản bắt đầu bằng chữ số',
    errorGroup: 'software',
    subsystem: 'User Management / Security',
    severity: 'warning',
    symptoms: 'Gồm các lỗi: "Authentication error" / "A problem was encountered while logging on" (Instrument UM tr.71), "Session will be closed due to e-signature failure" (Software UM tr.76), hoặc không thể đăng nhập Acquisition SW (SM 12.6 tr.210).',
    causes: '1. Sai tên đăng nhập/mật khẩu hoặc nhập sai 3 lần ở chính sách bảo mật High (khóa e-signature).\n2. Tên đăng nhập tạo trong User Management bắt đầu bằng một chữ số (không được phép trên Acquisition SW).\n3. Mất kết nối tới dịch vụ xác thực mạng.',
    steps: [
      'Kiểm tra kỹ chữ hoa/thường, bộ gõ bàn phím (tắt Unikey/Telex) và nhập lại đúng tên đăng nhập + mật khẩu.',
      'Nếu bị khóa do sai e-signature 3 lần: yêu cầu quản trị viên (Admin) đặt lại mật khẩu rồi đăng nhập lại.',
      'Nếu tạo tài khoản mới nhưng không đăng nhập được Acquisition SW (SM 12.6 tr.210): kiểm tra đảm bảo username KHÔNG bắt đầu bằng chữ số (0–9).'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 76,
    smPage: 210,
    manualRef: 'VITEK® MS Software UM tr.76 / Instrument UM tr.71 / Service Manual tr.210',
    tags: ['login', 'authentication', 'e-signature', 'password', 'digit']
  }),
  makeVmsCode({
    code: 'SW-SERVER',
    enTitle: 'Unable to connect to bioMérieux server / Database communication error',
    viTitle: 'Không kết nối được máy chủ bioMérieux hoặc lỗi giao tiếp cơ sở dữ liệu',
    errorGroup: 'software',
    subsystem: 'Server / Database / webservices.ini',
    severity: 'critical',
    symptoms: 'Table B-1 tr.71, 73, 74: "Unable to connect to the bioMérieux server", "Database communication error", "The database has reported an error".',
    causes: '1. Mất kết nối mạng LAN tới máy chủ VITEK® MS Software.\n2. Tệp cấu hình `webservices.ini` bị thiếu hoặc hỏng.\n3. Dịch vụ cơ sở dữ liệu trên máy chủ gặp sự cố hoặc chưa khởi động xong.',
    steps: [
      'Kiểm tra kết nối mạng LAN giữa máy trạm/Acquisition PC và máy chủ VITEK® MS Software (nếu vừa khởi động lại máy chủ, chờ thêm 2–3 phút để toàn bộ dịch vụ lên hoàn tất).',
      'Nếu báo lỗi cơ sở dữ liệu ("The database has reported an error"): khởi động lại máy tính PC theo Table B-1 tr.73.',
      'Nếu báo "Unable to connect to bioMérieux server": phối hợp quản trị mạng / kỹ sư bioMérieux kiểm tra kết nối và tệp `webservices.ini`.'
    ],
    manualId: 'lib-vms-um-inst',
    manualPage: 74,
    smPage: 208,
    manualRef: 'VITEK® MS Instrument UM tr.71, 73–74 / Service Manual Section 12.4 tr.208',
    tags: ['database', 'webservices.ini', 'server', 'network']
  }),
  makeVmsCode({
    code: 'SW-UI',
    enTitle: 'Software UI Errors — Already Reviewed / Isolate Validated / Print Truncation / CSV UTF-8',
    viTitle: 'Các lỗi giao diện phần mềm (Đã duyệt kết quả, Trùng số chủng, Lỗi in cắt chữ, Lỗi font CSV)',
    errorGroup: 'software',
    subsystem: 'Web UI / Reporting / CSV',
    severity: 'info',
    symptoms: 'Software UM tr.75–78 & Workflow UM tr.75: "Already reviewed by <user>", "Isolate number is not allowed because validated", "Configuration is not valid", lỗi hiển thị web, in báo cáo bị cắt chữ bằng dấu chấm (...), lỗi ký tự đặc biệt khi mở file CSV bằng Excel.',
    causes: '1. Hai người dùng cùng duyệt 1 kết quả hoặc dùng lại số isolate đã gửi LIS.\n2. In trực tiếp từ trình duyệt web thay vì mở file PDF để in.\n3. Mở thẳng file CSV xuất ra bằng Excel không chọn mã hóa UTF-8 và dấu phân cách "|".',
    steps: [
      'LỖI HIỂN THỊ WEB / LỖI KỸ THUẬT: Nhấn F5 tải lại trang (hoặc khởi động lại trình duyệt). Với "Configuration is not valid": bấm OK, sửa các mục tô đỏ rồi Save.',
      'TRÙNG ISOLATE ĐÃ DUYỆT LIS: Dùng một số thứ tự chủng (isolate number) khác.',
      'IN BÁO CÁO BỊ CẮT CHỮ (...): Xuất báo cáo ra PDF và in từ phần mềm đọc PDF (Adobe Reader/PDF viewer), KHÔNG in trực tiếp từ trình duyệt.',
      'LỖI FONT KHI MỞ CSV BẰNG EXCEL: Trong Excel chọn Data > From Text/CSV -> chọn File origin: Unicode (UTF-8), Delimiter: --Custom-- nhập dấu gạch đứng `|` -> lưu lại dạng `.xls/.xlsx`.'
    ],
    manualId: 'lib-vms-um-sw',
    manualPage: 76,
    smPage: 204,
    manualRef: 'VITEK® MS Software UM (161150-1124-D) tr.75–78 / Workflow UM tr.75',
    tags: ['already reviewed', 'isolate', 'csv', 'utf-8', 'print', 'f5']
  }),
  makeVmsCode({
    code: 'SW-DEGRADED',
    enTitle: 'Degraded Mode — Middleware / MYLA Unavailable (Service Manual 11.10)',
    viTitle: 'Kích hoạt Chế độ suy giảm (Degraded Mode) khi máy chủ Middleware/MYLA ngừng hoạt động',
    errorGroup: 'software',
    subsystem: 'Middleware / MYLA / Degraded Mode',
    severity: 'warning',
    symptoms: 'Hệ thống Middleware (MYLA / MAESTRIA) bị gián đoạn không kết nối được nhưng phòng xét nghiệm vẫn cần tiếp tục phết phiến và thu nhận phổ trên VITEK® MS.',
    causes: '1. Máy chủ Middleware bảo trì, hỏng mạng hoặc ngưng dịch vụ tạm thời.',
    steps: [
      'Mở công cụ `VitekMS-Software Configuration Wizard` theo hướng dẫn Service Manual Section 11.10 (tr.169–173).',
      'Tích chọn mục `VITEK MS Degraded network` để kích hoạt Chế độ suy giảm.',
      'LƯU Ý: Ở Chế độ suy giảm, người dùng chỉ có thể chuẩn bị phiến (preparation) và thu nhận phổ (acquisition); KHÔNG thể xem duyệt kết quả (review) cho đến khi Middleware được khôi phục lại.'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 169,
    smPage: 169,
    manualRef: 'VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 11.10 trang 169–173',
    tags: ['degraded mode', 'middleware', 'myla', 'maestria']
  }),
  makeVmsCode({
    code: 'SW-LIS',
    enTitle: 'LIS Connectivity Issues — VitekMS 3.0 Compatibility & FTP after Data Restore (SM 12.1)',
    viTitle: 'Khắc phục lỗi kết nối LIS (Script tương thích 3.0 & Mất mật khẩu FTP sau Data Restore)',
    errorGroup: 'software',
    subsystem: 'LIS / BCI Connect / FTP',
    severity: 'warning',
    symptoms: 'Sau khi nâng cấp lên V3.3 hoặc sau khi khôi phục dữ liệu (Data Restore), bản tin định danh không gửi được sang LIS hoặc kênh FTP LIS báo lỗi.',
    causes: '1. Chưa bật script tương thích `VitekMS 3.0 Compatibility` cho hệ thống LIS cũ.\n2. Sau quá trình Data Restore, mật khẩu kênh FTP trong BCI Connect bị xóa trắng cần nhập lại.',
    steps: [
      'BẬT TƯƠNG THÍCH LIS 3.0 (SM 12.1.1 tr.204): Vào `BCI Connect > Configuration > Scripting > AI to LIS` -> bật script `VitekMS 3.0 Compatibility`.',
      'SỬA KÊNH FTP SAU DATA RESTORE (SM 12.1.2 tr.205): Vào `BCI Connect > Configuration > LIS > FTP LIS > Edit` -> nhập lại mật khẩu kênh FTP rồi lưu lại.'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 204,
    smPage: 204,
    manualRef: 'VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 12.1 trang 204–205',
    tags: ['lis', 'ftp', 'data restore', 'bci connect', 'compatibility']
  }),
  makeVmsCode({
    code: 'SW-LOCK',
    enTitle: 'Software inaccessible after setting future date/time — activemq_lock (SM 12.4)',
    viTitle: 'Không truy cập được phần mềm sau khi chỉnh nhầm ngày giờ tương lai (activemq_lock)',
    errorGroup: 'software',
    subsystem: 'PostgreSQL / ActiveMQ Lock',
    severity: 'critical',
    symptoms: 'Theo Service Manual 12.4 tr.209: Sau khi vô tình đặt ngày/giờ hệ thống sang tương lai rồi chỉnh lại, phần mềm VITEK® MS không thể khởi động/truy cập được.',
    causes: '1. Bảng khóa `activemq_lock` trong cơ sở dữ liệu PostgreSQL `vitekms_db` vẫn lưu mốc thời gian tương lai khiến dịch vụ hàng đợi bị khóa cứng.',
    steps: [
      'Chỉnh lại chính xác ngày giờ và múi giờ hiện tại của máy chủ nền tảng VITEK® MS.',
      'Quy trình FSE (SM 12.4 tr.209): Kết nối vào cơ sở dữ liệu PostgreSQL (qua DBeaver/pgAdmin) -> mở bảng `vitekms_db/public/activemq_lock` -> xóa toàn bộ các dòng (clear all rows) trong bảng này.',
      'Khởi động lại toàn bộ nền tảng (restart platform) và kiểm tra truy cập lại Portal.'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 209,
    smPage: 209,
    manualRef: 'VITEK® MS V3.3 Service Manual (161150-1649-M) — Section 12.4 trang 209',
    tags: ['activemq_lock', 'future date', 'postgres', 'inaccessible']
  }),
  makeVmsCode({
    code: 'SW-CERT',
    enTitle: 'Infinite Loading Loop / Certificates Mismatch / WiFi Subnet Firewall (SM 12.4, 12.10–12.11)',
    viTitle: 'Vòng lặp tải vô hạn, Lỗi chứng chỉ bảo mật (Certificates) & Chặn Firewall khác lớp mạng',
    errorGroup: 'software',
    subsystem: 'Network / Certificates / Firewall',
    severity: 'warning',
    symptoms: 'SM 12.4 & 12.10–12.11: Trang VITEK® MS / FSE lặp tải vô hạn, Portal không vào được bằng hostname, lỗi `PEM key file is password protected`, hoặc máy trạm khác lớp mạng WiFi bị chặn chia sẻ.',
    causes: '1. Cấu hình IP/Hostname nền tảng không đồng nhất với chứng chỉ bảo mật (hoặc máy trạm khác subnet).\n2. Windows Firewall chặn quy tắc `File and Printer Sharing (NB-Session-In / SMB-In)` qua lớp mạng khác.',
    steps: [
      'Nếu Portal không vào được bằng hostname: kiểm tra máy trạm cắm đúng cáp mạng Ethernet cùng subnet.',
      'Nếu bị vòng lặp tải vô hạn trên VITEK® MS / FSE Software: thực hiện quy trình `Reconfigure Network Addresses` và kiểm tra chứng chỉ qua `certificate-control-panel.cmd` / `certmgr.msc` (lưu ý Firefox dùng kho chứng chỉ riêng).',
      'Nếu báo lỗi tường lửa khi truy cập qua WiFi/khác subnet (SM 12.11 tr.219–221): mở quy tắc Windows Firewall `File and Printer Sharing (NB-Session-In / SMB-In)` cho dải IP hợp lệ.'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 208,
    smPage: 214,
    manualRef: 'VITEK® MS V3.3 Service Manual — Section 12.4 tr.208 & 12.10–12.11 tr.214–221',
    tags: ['certificates', 'infinite loop', 'firewall', 'smb', 'hostname', 'pem']
  }),
  makeVmsCode({
    code: 'SW-LOGS',
    enTitle: 'Consulting Log Files, Service Tools & Exporting mzML (SM 12.9, 11.18)',
    viTitle: 'Đường dẫn thu thập Nhật ký (Logs), Công cụ FSE & Xuất tệp mzML gửi hỗ trợ',
    errorGroup: 'software',
    subsystem: 'FSE Diagnostics / Logs',
    severity: 'info',
    symptoms: 'Cần thu thập tệp nhật ký lỗi (lưu 35 ngày), báo cáo Fine Tuning hoặc tệp phổ mzML để gửi kỹ sư bioMérieux phân tích sự cố chuyên sâu.',
    causes: '1. Yêu cầu điều tra nguyên nhân gốc từ hỗ trợ kỹ thuật cấp 2 / GCS bioMérieux.',
    steps: [
      'XUẤT TỪ GIAO DIỆN NGƯỜI DÙNG (Software UM tr.72–73): Vào `Administration tasks > Export system events` để xuất sự kiện, hoặc `Download MZML from server` để tải tệp phổ hiệu chuẩn/mẫu.',
      'LOG ACQUISITION STATION (lưu 35 ngày, SM 12.9 tr.213): `D:\\biomerieux\\data\\vitekms\\logs\\` (gồm `MicrobiolIdentification`, `InstrumentControl\\ICS`, `InstrumentStatus\\ISS`, `BackupRestore`, `Engineering\\DataAcquisition`) hoặc truy cập từ xa qua `http://[IP_Acquisition_Station]/vitekms_logs` & `/vitekms_fine_tuning_reports`.',
      'LOG BRICE & PREP STATION: BRICE tại `D:\\biomerieux\\programs\\brice\\logs\\` (`brice.log`, `msce.log`); Prep Station tại `D:\\Programs\\biomerieux\\VitekMSPrepStation\\usbds`.',
      'CÔNG CỤ FSE (SM 11.18 tr.192): `C:\\Program Files\\Shimadzu Biotech MALDI solutions\\Service Tools` (PHẢI dừng 2 dịch vụ `Shimadzu Biotech Instrument Control` và `Instrument Status` trước khi chạy).'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 212,
    smPage: 212,
    manualRef: 'VITEK® MS V3.3 Service Manual — Section 12.9 tr.212–214 & 11.18 tr.192',
    tags: ['logs', 'mzml', 'brice.log', 'ics', 'iss', 'service tools']
  }),
  makeVmsCode({
    code: 'SW-SARAMIS',
    enTitle: 'SARAMIS SQL Server 2022 Patch & SSMS Installation Troubleshooting (SM App I.6)',
    viTitle: 'Khắc phục sự cố nâng cấp bản vá SARAMIS SQL Server 2022 & SSMS (Appendix I.6)',
    errorGroup: 'software',
    subsystem: 'SARAMIS / SQL Server 2022',
    severity: 'warning',
    symptoms: 'Theo Service Manual Appendix I.6 tr.391–392: Quá trình chạy công cụ nâng cấp SARAMIS SQL Server 2022 hoặc cài đặt SSMS 2022 báo lỗi.',
    causes: '1. Thiếu Microsoft Visual C++ Redistributable mới nhất, thiếu .NET 4.8 hoặc đang mở sẵn SARAMIS Premium/SSMS trong lúc chạy bản vá.',
    steps: [
      'Kiểm tra đầy đủ điều kiện tiên quyết trước khi chạy bản vá: đăng nhập tài khoản `bmx_admin`, dịch vụ `MSSQLSERVER` đang chạy, phiên bản KB 4.17, đã cài .NET 4.8 và ĐÓNG hoàn toàn SARAMIS Premium & SSMS.',
      'Nếu cài đặt SSMS 2022 báo lỗi: cài đặt bổ sung bản Microsoft Visual C++ Redistributable mới nhất rồi chạy lại.',
      'Kiểm tra chi tiết tệp nhật ký cài đặt tại thư mục: `D:\\bioMerieux\\programs\\installer\\saramis-migration-tool-1.0.1-0`.'
    ],
    manualId: 'lib-vms-sm-33',
    manualPage: 391,
    smPage: 391,
    manualRef: 'VITEK® MS V3.3 Service Manual (161150-1649-M) — Appendix I.6 trang 391–392',
    tags: ['saramis', 'sql server 2022', 'ssms', 'vc++', 'bmx_admin']
  })
];
