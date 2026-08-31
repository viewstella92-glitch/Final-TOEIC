// app/api/generate-exam/route.js
// ให้ AI "แต่งข้อสอบ TOEIC Reading ชุดใหม่" ขึ้นเองทั้งหมด (ไม่ใช่ parse จากไฟล์ใดๆ)
// เรียกแบบ on-demand ตอนผู้ใช้ทำชุดข้อสอบที่มีอยู่ในแอปหมดแล้วและกดขอชุดใหม่
// ขนาดคำขอเล็กกว่า parse-exam มาก (10 ข้อ ไม่ใช่ทั้งเล่ม) จึงเร็วกว่าและไม่เสี่ยง timeout เท่า

import { callGeminiWithFallback } from "@/lib/gemini-fallback";
import { GENERATE_EXAM_PROMPT } from "@/lib/prompts";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST() {
  try {
    const { model, text } = await callGeminiWithFallback({ prompt: GENERATE_EXAM_PROMPT });

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return Response.json(
        { error: "โมเดลตอบกลับไม่ใช่ JSON ที่ถูกต้อง", raw: text, model },
        { status: 502 }
      );
    }

    return Response.json({ model_used: model, passages: parsed.passages ?? [] });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
