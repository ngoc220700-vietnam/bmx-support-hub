// Dịch vụ Dịch sang Tiếng Việt chuyên ngành Kỹ thuật & Vi sinh Lâm sàng (bioMérieux / CLSI / EUCAST)
// - Ưu tiên AI (Gemini / OpenAI) nếu người dùng đã cấu hình API Key -> dịch sát thuật ngữ y sinh & giữ nguyên mã lỗi/REF#
// - Tự động dùng máy dịch miễn phí (Google Translate GTX -> dự phòng MyMemory) khi chưa nhập API Key
// - Lưu bộ nhớ đệm (Cache) trong IndexedDB để các trang tài liệu đã dịch mở lại tức thì ngay cả khi ngoại tuyến!

import { STORES, getById, putItem, getSetting, openDB } from './db.js';

function splitIntoChunks(text, maxLen = 1400) {
  const clean = (text || '').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const chunks = [];
  const paragraphs = clean.split(/\n+/);
  let current = '';

  for (const para of paragraphs) {
    if ((current + '\n' + para).length <= maxLen) {
      current = current ? `${current}\n${para}` : para;
      continue;
    }
    if (current) {
      chunks.push(current);
      current = '';
    }
    if (para.length <= maxLen) {
      current = para;
    } else {
      // Cắt theo câu nếu đoạn quá dài (thường gặp khi trích xuất từ PDF)
      const sentences = para.match(/[^.!?]+[.!?]*\s*/g) || [para];
      for (const s of sentences) {
        if ((current + s).length <= maxLen) {
          current += s;
        } else {
          if (current) chunks.push(current.trim());
          if (s.length > maxLen) {
            for (let i = 0; i < s.length; i += maxLen) {
              chunks.push(s.slice(i, i + maxLen));
            }
            current = '';
          } else {
            current = s;
          }
        }
      }
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

async function translateViaAI(text, aiConfig) {
  const systemPrompt =
    'Bạn là biên dịch viên chuyên ngành kỹ thuật thiết bị xét nghiệm y tế (bioMérieux: VITEK 2, BACT/ALERT, VIRTUO, FilmArray, VIDAS, VITEK MS, MAESTRIA) và vi sinh lâm sàng (CLSI / EUCAST / FSCA / CSN).\n' +
    'Hãy dịch chính xác đoạn tài liệu sau sang tiếng Việt tự nhiên, rõ ràng, dễ hiểu cho kỹ sư và nhân viên phòng xét nghiệm:\n' +
    '- Giữ nguyên các mã lỗi (Error Code), mã sản phẩm (REF#), tên kháng sinh, tên vi sinh vật, thuật ngữ viết tắt chuẩn (MIC, AST, QCV, SPR, bioART, AES, FSCA, CSN, IFU, IVDR, HL7).\n' +
    '- Giữ cấu trúc xuống dòng, gạch đầu dòng rõ ràng. Chỉ trả về bản dịch tiếng Việt, không thêm lời bình thừa.';

  const provider = aiConfig.provider || 'gemini';
  if (provider === 'gemini') {
    const model = aiConfig.model || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(aiConfig.apiKey.trim())}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text }] }],
        generationConfig: { temperature: 0.15 }
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `Gemini API (${res.status})`);
    return data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('').trim() || '';
  }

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
      temperature: 0.15,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: text }
      ]
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `OpenAI API (${res.status})`);
  return data?.choices?.[0]?.message?.content?.trim() || '';
}

async function translateChunkGoogleGTX(chunk) {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=vi&dt=t&q=${encodeURIComponent(chunk)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Google Translate HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) {
    throw new Error('Định dạng phản hồi dịch không hợp lệ.');
  }
  return data[0].map((seg) => (Array.isArray(seg) ? seg[0] : '')).join('');
}

async function translateChunkMyMemory(chunk) {
  const subChunks = splitIntoChunks(chunk, 450);
  const parts = [];
  for (const sc of subChunks) {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sc)}&langpair=en|vi`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`MyMemory HTTP ${res.status}`);
    const data = await res.json();
    if (data?.responseData?.translatedText) {
      parts.push(data.responseData.translatedText);
    } else {
      throw new Error('Không nhận được kết quả từ dịch vụ dịch dự phòng.');
    }
  }
  return parts.join(' ');
}

export async function translateToVietnamese(text, options = {}) {
  const clean = (text || '').trim();
  if (!clean) {
    return { translatedText: '', engine: 'none' };
  }

  const aiConfig = options.aiConfig || (await getSetting('ai_config', null));
  const useAI = Boolean(aiConfig && aiConfig.apiKey && aiConfig.apiKey.trim() && options.forceFree !== true);

  // 1. Thử dịch bằng AI chuyên ngành nếu có API Key
  if (useAI) {
    try {
      const chunks = splitIntoChunks(clean, 5500);
      const out = [];
      for (const ch of chunks) {
        out.push(await translateViaAI(ch, aiConfig));
      }
      return {
        translatedText: out.join('\n\n'),
        engine: aiConfig.provider === 'openai' ? 'OpenAI AI (Chuyên ngành)' : 'Gemini AI (Chuyên ngành)'
      };
    } catch (aiErr) {
      console.warn('AI translate fallback to free translator:', aiErr);
    }
  }

  // 2. Máy dịch miễn phí tức thì (Google Translate GTX -> dự phòng MyMemory)
  const chunks = splitIntoChunks(clean, 1400);
  const translatedChunks = [];
  let engineUsed = 'Google Dịch (Miễn phí)';

  for (const ch of chunks) {
    try {
      const t = await translateChunkGoogleGTX(ch);
      translatedChunks.push(t);
    } catch {
      try {
        const t2 = await translateChunkMyMemory(ch);
        translatedChunks.push(t2);
        engineUsed = 'MyMemory (Dự phòng)';
      } catch (err2) {
        throw new Error(
          'Không kết nối được dịch vụ dịch trực tuyến (có thể đang ngoại tuyến hoặc mạng chặn cổng dịch). Hãy kiểm tra Internet hoặc nhập Gemini API Key trong mục Cài đặt.'
        );
      }
    }
  }

  return {
    translatedText: translatedChunks.join('\n\n'),
    engine: engineUsed
  };
}

export async function getCachedPageTranslation(manualId, page) {
  return getById(STORES.TRANSLATIONS, `${manualId}_p${page}`);
}

export async function saveCachedPageTranslation(manualId, page, translatedText, engine) {
  const rec = {
    id: `${manualId}_p${page}`,
    manualId,
    page,
    text: translatedText,
    engine,
    updatedAt: new Date().toISOString()
  };
  await putItem(STORES.TRANSLATIONS, rec);
  return rec;
}

export async function getAllCachedTranslationsForManual(manualId) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES.TRANSLATIONS, 'readonly');
    const idx = tx.objectStore(STORES.TRANSLATIONS).index('manualId');
    const req = idx.getAll(IDBKeyRange.only(manualId));
    req.onsuccess = () => resolve((req.result || []).sort((a, b) => a.page - b.page));
    req.onerror = () => reject(req.error);
  });
}
