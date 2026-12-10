// Dịch vụ Trợ lý AI RAG cục bộ:
// - Tự động tìm & xếp hạng các trang PDF Manual, ca Troubleshooting, Service Log và CLSI/EUCAST liên quan nhất
// - Gửi ngữ cảnh tới Gemini API hoặc OpenAI-Compatible API (hoặc trả về kết quả tra cứu cục bộ nếu chưa có API Key)

import { normalizeText } from './pdf-service.js';
import { PRODUCT_MAP, getModelMeta, inferItemModelIds } from '../data/products.js';

const STOP_WORDS = new Set([
  'la', 'gi', 'cua', 'cho', 'va', 'cac', 'nhung', 'voi', 'trong', 'khi', 'thi', 'bi',
  'may', 'loi', 'cach', 'xu', 'ly', 'the', 'nao', 'bao', 'nhieu', 'hay', 'hoac', 'co',
  'khong', 'duoc', 'toi', 'can', 'muon', 'xem', 'tim', 'tra', 'cuu', 've', 'theo', 'tu',
  'the', 'is', 'are', 'for', 'and', 'with', 'how', 'what', 'when', 'from', 'that', 'this'
]);

function extractKeywords(query) {
  return normalizeText(query)
    .replace(/[^a-z0-9.\-/\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

function scoreText(text, keywords, fullNormQuery) {
  if (!text) return 0;
  const norm = normalizeText(text);
  let score = 0;
  if (fullNormQuery.length >= 4 && norm.includes(fullNormQuery)) {
    score += 20;
  }
  for (const kw of keywords) {
    if (norm.includes(kw)) {
      // Từ dài / mã lỗi có trọng số cao hơn
      score += kw.length >= 5 ? 4 : 2;
    }
  }
  return score;
}

export function retrieveContext(query, state, scope = 'all') {
  const keywords = extractKeywords(query);
  const fullNorm = normalizeText(query).trim();
  const citations = [];

  const allowProduct = (pid) => scope === 'all' || scope === pid;

  // 1. Tìm trong các trang PDF Manual đã trích xuất
  if (state.pdfPages && state.pdfPages.length > 0) {
    const manualMap = Object.fromEntries((state.manuals || []).map((m) => [m.id, m]));
    const pageHits = [];
    for (const p of state.pdfPages) {
      const m = manualMap[p.manualId];
      if (!m) continue;
      if (scope === 'clsi_eucast') {
        if (m.category !== 'clsi_doc' && m.category !== 'eucast_doc') continue;
      } else if (!allowProduct(m.productId)) {
        continue;
      }
      const s = scoreText(`${m.title} ${p.text}`, keywords, fullNorm);
      if (s > 0) {
        pageHits.push({
          type: 'manual_page',
          score: s,
          manualId: m.id,
          page: p.page,
          title: `${m.title} (Trang ${p.page})`,
          productId: m.productId,
          content: p.text.slice(0, 1400)
        });
      }
    }
    pageHits.sort((a, b) => b.score - a.score);
    citations.push(...pageHits.slice(0, 6));
  }

  // 1.5. Tìm trong danh mục 136 tài liệu Manual / Service Manual / IFU PDF tích hợp (metadata: tên, mã thẻ, phiên bản, Model, ghi chú)
  if (state.manuals && state.manuals.length > 0) {
    const docHits = [];
    for (const m of state.manuals) {
      if (scope === 'clsi_eucast') {
        if (m.productId !== 'clsi_eucast' && m.category !== 'clsi_doc' && m.category !== 'eucast_doc') continue;
      } else if (!allowProduct(m.productId) && !(Array.isArray(m.alsoForProducts) && m.alsoForProducts.includes(scope))) {
        continue;
      }
      const modText = inferItemModelIds(m).map((mid) => getModelMeta(m.productId, mid)?.name || '').join(' ');
      const blob = `${m.title} ${m.version || ''} ${m.year || ''} ${m.notes || ''} ${m.fileName || ''} ${m.category || ''} ${modText}`;
      const s = scoreText(blob, keywords, fullNorm);
      if (s > 0) {
        const prod = m.productId === 'clsi_eucast' ? 'CLSI / EUCAST' : (PRODUCT_MAP[m.productId]?.shortName || m.productId);
        docHits.push({
          type: 'manual_doc',
          score: s + 1,
          manualId: m.id,
          page: 1,
          productId: m.productId,
          title: `[PDF] ${m.title}`,
          content: `Thiết bị: ${prod}${modText ? ` (${modText})` : ''} | Phân loại: ${m.category} | Phiên bản: ${m.version || 'N/A'} (${m.year || ''})\nGhi chú: ${m.notes || 'Tài liệu chính hãng tích hợp sẵn — bấm thẻ nguồn bên dưới để mở đọc hoặc dịch tiếng Việt trực tiếp.'}`
        });
      }
    }
    docHits.sort((a, b) => b.score - a.score);
    citations.push(...docHits.slice(0, 4));
  }

  // 2. Tìm trong Kho Troubleshooting
  if (scope !== 'clsi_eucast') {
    const tsHits = [];
    for (const item of state.troubleshooting || []) {
      if (!allowProduct(item.productId)) continue;
      const blob = `${item.code} ${item.title} ${item.subsystem} ${item.symptoms} ${item.causes} ${(item.steps || []).join(' ')} ${(item.tags || []).join(' ')}`;
      const s = scoreText(blob, keywords, fullNorm) + (item.code && fullNorm.includes(normalizeText(item.code)) ? 25 : 0);
      if (s > 0) {
        const prod = PRODUCT_MAP[item.productId]?.shortName || item.productId;
        tsHits.push({
          type: 'troubleshooting',
          score: s + 2,
          id: item.id,
          productId: item.productId,
          title: `[${prod}] ${item.code ? item.code + ' - ' : ''}${item.title}`,
          content: `Triệu chứng: ${item.symptoms}\nNguyên nhân: ${item.causes}\nCác bước xử lý:\n${(item.steps || []).map((st, i) => `${i + 1}. ${st}`).join('\n')}\nTài liệu tham chiếu: ${item.manualRef || 'N/A'}`
        });
      }
    }
    tsHits.sort((a, b) => b.score - a.score);
    citations.push(...tsHits.slice(0, 4));
  }

  // 2.5. Tìm trong Thông báo an toàn FSCA / CSN
  if (scope !== 'clsi_eucast') {
    const fscaHits = [];
    for (const sn of state.safetyNotices || []) {
      if (sn.productId !== 'all' && !allowProduct(sn.productId)) continue;
      const affectedText = (sn.affectedItems || []).map((a) => `${a.ref} ${a.name} ${a.detail}`).join(' ; ');
      const blob = `${sn.type} ${sn.refNumber} ${sn.secondaryRef} ${sn.title} ${sn.summary} ${sn.clinicalImpact} ${(sn.requiredActions || []).join(' ')} ${sn.bioartRule} ${affectedText}`;
      const s =
        scoreText(blob, keywords, fullNorm) +
        (sn.refNumber && fullNorm.includes(normalizeText(sn.refNumber)) ? 30 : 0);
      if (s > 0) {
        const prod = PRODUCT_MAP[sn.productId]?.shortName || sn.productId;
        fscaHits.push({
          type: 'safety_notice',
          score: s + 4,
          id: sn.id,
          productId: sn.productId,
          title: `[${sn.type}] ${sn.refNumber} (${prod})`,
          content: `Tiêu đề: ${sn.title}\nNgày ban hành: ${sn.issueDate || 'N/A'} | Hạn chót: ${sn.dueDate || 'Không'}\nSản phẩm / REF# bị ảnh hưởng: ${affectedText || 'N/A'}\nTóm tắt: ${sn.summary}\nHành động bắt buộc:\n${(sn.requiredActions || []).map((a, i) => `${i + 1}. ${a}`).join('\n')}${sn.bioartRule ? `\nQuy tắc bioART:\n${sn.bioartRule}` : ''}`
        });
      }
    }
    fscaHits.sort((a, b) => b.score - a.score);
    citations.push(...fscaHits.slice(0, 4));
  }

  // 3. Tìm trong Service Logs
  if (scope !== 'clsi_eucast') {
    const logHits = [];
    for (const log of state.serviceLogs || []) {
      if (!allowProduct(log.productId)) continue;
      const blob = `${log.customer} ${log.serialNumber} ${log.summary} ${log.details} ${log.partsUsed}`;
      const s = scoreText(blob, keywords, fullNorm);
      if (s > 0) {
        logHits.push({
          type: 'service_log',
          score: s,
          id: log.id,
          productId: log.productId,
          title: `Service Log (${log.date}) - ${log.customer}`,
          content: `Tóm tắt: ${log.summary}\nChi tiết: ${log.details}\nLinh kiện: ${log.partsUsed || 'Không'}`
        });
      }
    }
    logHits.sort((a, b) => b.score - a.score);
    citations.push(...logHits.slice(0, 2));
  }

  // 4. Tìm trong CLSI / EUCAST Breakpoints & Intrinsic Rules
  if (scope === 'all' || scope === 'clsi_eucast' || scope === 'vitek2' || scope === 'maestria') {
    const bpHits = [];
    for (const bp of state.breakpoints || []) {
      const blob = `${bp.standard} ${bp.organism} ${bp.antibiotic} ${bp.group} ${bp.notes}`;
      const s = scoreText(blob, keywords, fullNorm);
      if (s > 0) {
        bpHits.push({
          type: 'breakpoint',
          score: s + 1,
          id: bp.id,
          title: `${bp.standard} ${bp.version} | ${bp.organism} - ${bp.antibiotic}`,
          content: `MIC: S ${bp.micS} | I/SDD ${bp.micI} | R ${bp.micR} ; Disk (mm): S ${bp.diskS} | I ${bp.diskI} | R ${bp.diskR}. Ghi chú: ${bp.notes}`
        });
      }
    }
    bpHits.sort((a, b) => b.score - a.score);
    citations.push(...bpHits.slice(0, 4));

    const irHits = [];
    for (const ir of state.intrinsicRules || []) {
      const blob = `${ir.organism} ${ir.intrinsicAgents} ${ir.mechanism} ${ir.vitekAesNote}`;
      const s = scoreText(blob, keywords, fullNorm);
      if (s > 0) {
        irHits.push({
          type: 'intrinsic_rule',
          score: s + 1,
          id: ir.id,
          title: `Intrinsic Resistance / AES: ${ir.organism}`,
          content: `Đề kháng tự nhiên: ${ir.intrinsicAgents}\nCơ chế: ${ir.mechanism}\nLưu ý VITEK 2 AES: ${ir.vitekAesNote}`
        });
      }
    }
    irHits.sort((a, b) => b.score - a.score);
    citations.push(...irHits.slice(0, 3));
  }

  citations.sort((a, b) => b.score - a.score);
  return citations.slice(0, 10);
}

export async function askAIAssistant(question, state, aiConfig, scope = 'all') {
  const citations = retrieveContext(question, state, scope);

  const contextBlock = citations.length > 0
    ? citations
        .map((c, idx) => `[Nguồn ${idx + 1}: ${c.title}]\n${c.content}`)
        .join('\n\n---\n\n')
    : 'Chưa tìm thấy đoạn tài liệu nội bộ khớp trực tiếp trong kho đã nạp.';

  // Nếu chưa cấu hình API Key -> Trả về chế độ Tra cứu thông minh cục bộ (Local RAG Preview)
  if (!aiConfig || !aiConfig.apiKey || !aiConfig.apiKey.trim()) {
    let localAnswer = '';
    if (citations.length === 0) {
      localAnswer =
        'Hiện bạn chưa cấu hình **AI API Key** (đang chạy chế độ Tra cứu cục bộ miễn phí) và hệ thống chưa tìm thấy mục nào khớp từ khóa trong kho tài liệu hiện tại.\n\n' +
        'Gợi ý:\n' +
        '- Hãy tải lên file **User Manual / Service Manual PDF** ở mục *Thư viện Manual* để hệ thống tự động lập chỉ mục từng trang.\n' +
        '- Hoặc nhập **Gemini API Key** trong mục *Cài đặt & Cloud* để bật khả năng tổng hợp và phân tích bằng AI.';
    } else {
      localAnswer =
        `Đang chạy **Chế độ Tra cứu cục bộ (chưa nhập API Key)**. Hệ thống tìm thấy **${citations.length} nguồn dữ liệu nội bộ** liên quan nhất đến câu hỏi của bạn:\n\n` +
        citations
          .slice(0, 5)
          .map((c, i) => `**${i + 1}. ${c.title}**\n${c.content.slice(0, 380)}${c.content.length > 380 ? '...' : ''}`)
          .join('\n\n') +
        '\n\n💡 *Mẹo: Vào mục **Cài đặt & Cloud** để nhập Gemini API Key nếu bạn muốn AI phân tích sâu và tổng hợp quy trình xử lý từng bước từ các nguồn này.*';
    }
    return { answer: localAnswer, citations, mode: 'local' };
  }

  const systemPrompt =
    'Bạn là Trợ lý Kỹ thuật & Chuyên gia Ứng dụng Lâm sàng (Field Service & Clinical Application Specialist) chuyên sâu về các thiết bị bioMérieux ' +
    '(VITEK 2 Compact, BACT/ALERT 3D, VIRTUO, BIOFIRE FILMARRAY, VIDAS, VITEK MS, MAESTRIA) và tiêu chuẩn vi sinh CLSI / EUCAST.\n' +
    'QUY TẮC BẮT BUỘC:\n' +
    '1. Luôn trả lời bằng tiếng Việt rõ ràng, mạch lạc, thực tế theo từng bước kiểm tra để kỹ sư/chuyên viên dễ thao tác tại phòng xét nghiệm.\n' +
    '2. Ưu tiên tuyệt đối thông tin trong phần [NGỮ CẢNH TÀI LIỆU ĐÃ NẠP] bên dưới. Khi sử dụng thông tin từ nguồn nào, hãy trích dẫn rõ [Nguồn X: Tên tài liệu / Trang].\n' +
    '3. Nếu tài liệu đã nạp chưa đề cập đủ chi tiết, hãy nói rõ phần nào lấy từ tài liệu đã nạp và phần nào là kiến thức chuyên môn bổ sung, đồng thời nhắc kỹ sư đối chiếu Service Manual / bản CLSI-EUCAST chính thức trước khi thao tác phần cứng hoặc trả kết quả lâm sàng.';

  const userPrompt = `[NGỮ CẢNH TÀI LIỆU ĐÃ NẠP]\n${contextBlock}\n\n[CÂU HỎI CỦA NGƯỜI DÙNG]\n${question}`;

  const provider = aiConfig.provider || 'gemini';

  if (provider === 'gemini') {
    const model = aiConfig.model || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(aiConfig.apiKey.trim())}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: { temperature: 0.25 }
      })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error?.message || `Lỗi Gemini API (${res.status})`);
    }
    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || 'Không nhận được phản hồi từ Gemini.';
    return { answer: text, citations, mode: 'gemini' };
  }

  // OpenAI-compatible provider (OpenAI / OpenRouter / DeepSeek / Ollama)
  const baseUrl = (aiConfig.baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const model = aiConfig.model || 'gpt-4o-mini';
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${aiConfig.apiKey.trim()}`
    },
    body: JSON.stringify({
      model,
      temperature: 0.25,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    })
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || `Lỗi AI API (${res.status})`);
  }
  const text = data?.choices?.[0]?.message?.content || 'Không nhận được phản hồi từ AI.';
  return { answer: text, citations, mode: 'openai' };
}
