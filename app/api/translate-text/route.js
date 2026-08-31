// app/api/translate-text/route.js
// แปลข้อความสั้นๆ (โจทย์คำถาม หรือตัวเลือกคำตอบ) เป็นภาษาไทย - เรียกแบบ on-demand ตอนผู้ใช้กดปุ่มแปลเท่านั้น
// request เล็ก เร็ว ไม่เสี่ยง timeout เหมือนตอน parse ข้อสอบทั้งชุด

import { callGeminiWithFallback } from "@/lib/gemini-fallback";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request) {
  try {
    const { text } = await request.json();

    if (!text || !text.trim()) {
      return Response.json({ error: "ไม่พบข้อความที่ต้องการแปล" }, { status: 400 });
    }

    const prompt = `แปลข้อความภาษาอังกฤษต่อไปนี้เป็นภาษาไทย (แปลให้กระชับ เข้าใจง่าย ตรงความหมาย):

"""
${text}
"""

ตอบกลับเป็น JSON เท่านั้น ห้ามมีข้อความอื่นนอก JSON:
{
  "translation": "คำแปลภาษาไทย"
}`;

    const { model, text: raw } = await callGeminiWithFallback({ prompt });

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return Response.json(
        { error: "โมเดลตอบกลับไม่ใช่ JSON ที่ถูกต้อง", raw, model },
        { status: 502 }
      );
    }

    return Response.json({ model_used: model, translation: parsed.translation || "" });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
