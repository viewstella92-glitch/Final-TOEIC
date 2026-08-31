// app/api/define-word/route.js
// แปลคำศัพท์เดียวในบริบทของบทความ (ใช้ตอนผู้ใช้คลิกคำในบทความ)
// เป็น request เล็กมาก (คำเดียว) เลยเร็วและไม่ค่อยเสี่ยง timeout เหมือนตอน parse ทั้งข้อสอบ

import { callGeminiWithFallback } from "@/lib/gemini-fallback";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request) {
  try {
    const { word, context } = await request.json();

    if (!word || !word.trim()) {
      return Response.json({ error: "ไม่พบคำที่ต้องการแปล" }, { status: 400 });
    }

    const prompt = `คำว่า "${word}" ปรากฏในบริบทประโยคนี้:
"""
${context || "(ไม่มีบริบทเพิ่มเติม)"}
"""

จงบอกความหมายภาษาไทยของคำนี้ในบริบทดังกล่าว (สั้นกระชับ) และชนิดของคำ (part of speech)

ตอบกลับเป็น JSON เท่านั้น ห้ามมีข้อความอื่นนอก JSON:
{
  "word": "${word}",
  "part_of_speech": "n. | v. | adj. | adv. | prep. | phrase",
  "meaning": "ความหมายภาษาไทยสั้นๆ ในบริบทนี้"
}`;

    const { model, text } = await callGeminiWithFallback({ prompt });

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return Response.json(
        { error: "โมเดลตอบกลับไม่ใช่ JSON ที่ถูกต้อง", raw: text, model },
        { status: 502 }
      );
    }

    return Response.json({
      model_used: model,
      word: parsed.word || word,
      part_of_speech: parsed.part_of_speech || "",
      meaning: parsed.meaning || "",
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
