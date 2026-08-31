"use client";

import { useEffect, useState } from "react";
import { randomizePassageOrder } from "@/lib/randomize";
import { defaultExamPassages } from "@/lib/examData";

function saveWord(word, meaning) {
  const trimmed = word.trim();
  if (!trimmed) return;
  const raw = localStorage.getItem("toeic_saved_words");
  const list = raw ? JSON.parse(raw) : [];
  list.push({ word: trimmed, meaning: (meaning || "").trim(), created_at: Date.now() });
  localStorage.setItem("toeic_saved_words", JSON.stringify(list));
}

// แยกข้อความเป็นคำๆ ให้คลิกได้ทีละคำ โดยรักษาการขึ้นบรรทัดใหม่ไว้ (ใช้ได้ทั้งบทความและโจทย์คำถาม)
function renderClickableText(text, onWordClick) {
  const lines = text.split("\n");
  return lines.map((line, li) => (
    <span key={li}>
      {line.split(/(\s+)/).map((token, ti) => {
        if (token.trim() === "") return token;
        const cleanWord = token.replace(/^[^a-zA-Z']+|[^a-zA-Z']+$/g, "");
        if (!cleanWord) return token;
        return (
          <span
            key={ti}
            onClick={() => onWordClick(cleanWord, text)}
            style={{ cursor: "pointer" }}
            className="clickable-word"
          >
            {token}
          </span>
        );
      })}
      {li < lines.length - 1 && <br />}
    </span>
  ));
}

export default function ExamPage() {
  const [passages, setPassages] = useState(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState({});
  const [revealed, setRevealed] = useState({});
  const [explanations, setExplanations] = useState({});
  const [explainLoading, setExplainLoading] = useState({});
  const [explainError, setExplainError] = useState({});
  const [suggestions, setSuggestions] = useState({});
  const [suggestLoading, setSuggestLoading] = useState({});
  const [suggestError, setSuggestError] = useState({});
  const [savedWordSet, setSavedWordSet] = useState({});
  const [savedMsg, setSavedMsg] = useState("");
  const [showTranslation, setShowTranslation] = useState({}); // { passage_id: true }
  const [wordPopup, setWordPopup] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState("");
  const [generateMsg, setGenerateMsg] = useState("");

  // แปลโจทย์ / แปลตัวเลือก แบบ on-demand ต่อข้อ
  const [qTranslation, setQTranslation] = useState({}); // { q_id: { question, choices, loading, error, show } }

  useEffect(() => {
    const raw = localStorage.getItem("toeic_exam");
    if (raw) {
      try {
        const exam = JSON.parse(raw);
        const list = exam.passages || [];
        if (list.length > 0) {
          setPassages(randomizePassageOrder(list));
          return;
        }
      } catch {
        /* fall through to default set below */
      }
    }
    setPassages(randomizePassageOrder(defaultExamPassages));
  }, []);

  function selectChoice(qId, letter) {
    setSelected((prev) => ({ ...prev, [qId]: letter }));
  }

  async function reveal(q, passageText) {
    setRevealed((prev) => ({ ...prev, [q.q_id]: true }));
    if (explanations[q.q_id]) return;

    setExplainLoading((prev) => ({ ...prev, [q.q_id]: true }));
    setExplainError((prev) => ({ ...prev, [q.q_id]: "" }));

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q.question,
          choices: q.choices,
          correct_answer: q.correct_answer,
          passage_text: passageText,
        }),
      });
      const rawText = await res.text();
      let data;
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(`เซิร์ฟเวอร์ไม่ได้ตอบกลับเป็น JSON (สถานะ ${res.status})`);
      }
      if (!res.ok) throw new Error(data.error || "ดึงคำอธิบายไม่สำเร็จ");

      setExplanations((prev) => ({ ...prev, [q.q_id]: data.explanation }));
    } catch (err) {
      setExplainError((prev) => ({ ...prev, [q.q_id]: err.message }));
    } finally {
      setExplainLoading((prev) => ({ ...prev, [q.q_id]: false }));
    }
  }

  async function fetchSuggestions(passageId, sourceText) {
    setSuggestLoading((prev) => ({ ...prev, [passageId]: true }));
    setSuggestError((prev) => ({ ...prev, [passageId]: "" }));
    try {
      const res = await fetch("/api/suggest-words", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passage_text: sourceText }),
      });
      const rawText = await res.text();
      let data;
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(`เซิร์ฟเวอร์ไม่ได้ตอบกลับเป็น JSON (สถานะ ${res.status})`);
      }
      if (!res.ok) throw new Error(data.error || "แนะนำคำศัพท์ไม่สำเร็จ");
      setSuggestions((prev) => ({ ...prev, [passageId]: data.words }));
    } catch (err) {
      setSuggestError((prev) => ({ ...prev, [passageId]: err.message }));
    } finally {
      setSuggestLoading((prev) => ({ ...prev, [passageId]: false }));
    }
  }

  function saveSuggestedWord(passageId, word, meaning) {
    saveWord(word, meaning);
    setSavedWordSet((prev) => ({ ...prev, [`${passageId}::${word}`]: true }));
  }

  async function handleWordClick(word, context) {
    setWordPopup({ word, meaning: "", part_of_speech: "", loading: true, error: "" });
    try {
      const res = await fetch("/api/define-word", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word, context }),
      });
      const rawText = await res.text();
      let data;
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(`เซิร์ฟเวอร์ไม่ได้ตอบกลับเป็น JSON (สถานะ ${res.status})`);
      }
      if (!res.ok) throw new Error(data.error || "แปลคำไม่สำเร็จ");
      setWordPopup({
        word: data.word,
        meaning: data.meaning,
        part_of_speech: data.part_of_speech,
        loading: false,
        error: "",
      });
    } catch (err) {
      setWordPopup((prev) => ({ ...prev, loading: false, error: err.message }));
    }
  }

  async function translateQuestion(q) {
    const current = qTranslation[q.q_id] || {};
    if (current.question) {
      setQTranslation((prev) => ({ ...prev, [q.q_id]: { ...current, showQ: !current.showQ } }));
      return;
    }
    setQTranslation((prev) => ({ ...prev, [q.q_id]: { ...current, loadingQ: true, showQ: true } }));
    try {
      const res = await fetch("/api/translate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: q.question }),
      });
      const rawText = await res.text();
      const data = JSON.parse(rawText);
      if (!res.ok) throw new Error(data.error || "แปลไม่สำเร็จ");
      setQTranslation((prev) => ({
        ...prev,
        [q.q_id]: { ...prev[q.q_id], question: data.translation, loadingQ: false },
      }));
    } catch (err) {
      setQTranslation((prev) => ({
        ...prev,
        [q.q_id]: { ...prev[q.q_id], errorQ: err.message, loadingQ: false },
      }));
    }
  }

  async function translateChoices(q) {
    const current = qTranslation[q.q_id] || {};
    if (current.choices) {
      setQTranslation((prev) => ({ ...prev, [q.q_id]: { ...current, showC: !current.showC } }));
      return;
    }
    setQTranslation((prev) => ({ ...prev, [q.q_id]: { ...current, loadingC: true, showC: true } }));
    try {
      const choicesText = Object.entries(q.choices || {})
        .map(([letter, text]) => `${letter}. ${text}`)
        .join("\n");
      const res = await fetch("/api/translate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: choicesText }),
      });
      const rawText = await res.text();
      const data = JSON.parse(rawText);
      if (!res.ok) throw new Error(data.error || "แปลไม่สำเร็จ");
      setQTranslation((prev) => ({
        ...prev,
        [q.q_id]: { ...prev[q.q_id], choices: data.translation, loadingC: false },
      }));
    } catch (err) {
      setQTranslation((prev) => ({
        ...prev,
        [q.q_id]: { ...prev[q.q_id], errorC: err.message, loadingC: false },
      }));
    }
  }

  async function generateNewSet() {
    setGenerating(true);
    setGenerateError("");
    setGenerateMsg("");
    try {
      const res = await fetch("/api/generate-exam", { method: "POST" });
      const rawText = await res.text();
      let data;
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(`เซิร์ฟเวอร์ไม่ได้ตอบกลับเป็น JSON (สถานะ ${res.status})`);
      }
      if (!res.ok) throw new Error(data.error || "สร้างชุดข้อสอบใหม่ไม่สำเร็จ");
      if (!data.passages || data.passages.length === 0) {
        throw new Error("AI ไม่ได้ส่งข้อสอบกลับมา ลองใหม่อีกครั้ง");
      }

      const merged = [...passages, ...data.passages];
      setPassages(randomizePassageOrder(merged));
      localStorage.setItem("toeic_exam", JSON.stringify({ passages: merged }));
      setIndex(passages.length);
      setGenerateMsg(`เพิ่มข้อสอบชุดใหม่แล้ว ${data.passages.length} กลุ่ม!`);
      setTimeout(() => setGenerateMsg(""), 3000);
    } catch (err) {
      setGenerateError(err.message);
    } finally {
      setGenerating(false);
    }
  }

  if (!passages) {
    return (
      <main className="container">
        <p>กำลังโหลด...</p>
      </main>
    );
  }

  const p = passages[index];
  const total = passages.length;
  const hasPassage = p.passage_text && p.passage_type !== "none";
  const suggestSourceText = hasPassage ? p.passage_text : p.questions.map((q) => q.question).join(" ");

  return (
    <main className="container">
      <style>{`.clickable-word:hover { background: #eef0fb; border-radius: 3px; }`}</style>

      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button
            className="btn secondary"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
          >
            ← ข้อก่อนหน้า
          </button>
          <span className="muted">
            Part {p.part} — กลุ่มที่ {index + 1} / {total}
          </span>
          <button
            className="btn secondary"
            onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
            disabled={index === total - 1}
          >
            ข้อถัดไป →
          </button>
        </div>
      </div>

      <div className="card">
        {hasPassage && (
          <>
            <div className="passage-text">
              {renderClickableText(p.passage_text, handleWordClick)}
            </div>

            {p.passage_translation && (
              <div style={{ marginBottom: "1rem" }}>
                <button
                  className="btn secondary"
                  onClick={() =>
                    setShowTranslation((prev) => ({ ...prev, [p.passage_id]: !prev[p.passage_id] }))
                  }
                >
                  {showTranslation[p.passage_id] ? "ซ่อนคำแปล" : "🌐 แปลทั้งบทความ"}
                </button>
                {showTranslation[p.passage_id] && (
                  <div className="translate-box" style={{ marginTop: "0.6rem" }}>
                    {p.passage_translation}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {wordPopup && (
          <div className="card" style={{ background: "#fffbe6", borderColor: "#f0dca0" }}>
            <b>{wordPopup.word}</b>{" "}
            {wordPopup.part_of_speech && <span className="muted">({wordPopup.part_of_speech})</span>}
            {wordPopup.loading && <p className="muted">กำลังแปล...</p>}
            {wordPopup.error && <div className="error-box">{wordPopup.error}</div>}
            {!wordPopup.loading && wordPopup.meaning && (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p style={{ margin: "0.3rem 0" }}>{wordPopup.meaning}</p>
                <button
                  className="btn"
                  style={{ padding: "0.3rem 0.7rem", fontSize: "0.85rem" }}
                  onClick={() => {
                    saveWord(wordPopup.word, wordPopup.meaning);
                    setSavedMsg(`บันทึก "${wordPopup.word}" แล้ว`);
                    setTimeout(() => setSavedMsg(""), 2000);
                  }}
                >
                  + เซฟ
                </button>
              </div>
            )}
          </div>
        )}
        {savedMsg && <p className="muted">{savedMsg}</p>}

        {/* AI แนะนำคำศัพท์ - ใช้ได้ทั้งข้อที่มีบทความและข้อสั้นๆ อย่าง Part 5 */}
        <div style={{ marginBottom: "1.5rem" }}>
          <button
            className="btn secondary"
            onClick={() => fetchSuggestions(p.passage_id, suggestSourceText)}
            disabled={suggestLoading[p.passage_id]}
          >
            {suggestLoading[p.passage_id]
              ? "กำลังให้ AI แนะนำคำศัพท์..."
              : suggestions[p.passage_id]
              ? "แนะนำใหม่อีกครั้ง"
              : "✨ ให้ AI แนะนำคำศัพท์"}
          </button>
          {suggestError[p.passage_id] && <div className="error-box">{suggestError[p.passage_id]}</div>}
          {suggestions[p.passage_id] && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.8rem" }}>
              {suggestions[p.passage_id].map((w, i) => {
                const key = `${p.passage_id}::${w.word}`;
                const isSaved = savedWordSet[key];
                return (
                  <div
                    key={i}
                    className="card"
                    style={{ margin: 0, padding: "0.6rem 0.8rem", display: "flex", alignItems: "center", gap: "0.6rem" }}
                  >
                    <div>
                      <b>{w.word}</b>
                      <span className="muted" style={{ marginLeft: "0.4rem" }}>
                        {w.meaning}
                      </span>
                    </div>
                    <button
                      className={isSaved ? "btn secondary" : "btn"}
                      onClick={() => saveSuggestedWord(p.passage_id, w.word, w.meaning)}
                      disabled={isSaved}
                      style={{ padding: "0.3rem 0.7rem", fontSize: "0.85rem" }}
                    >
                      {isSaved ? "บันทึกแล้ว ✓" : "+ เซฟ"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {p.questions.map((q) => {
          const userChoice = selected[q.q_id];
          const isRevealed = revealed[q.q_id];
          const qt = qTranslation[q.q_id] || {};

          return (
            <div key={q.q_id} style={{ marginBottom: "1.5rem" }}>
              <p>
                <b>{q.question_number}.</b>{" "}
                {hasPassage ? q.question : renderClickableText(q.question, handleWordClick)}
              </p>

              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.6rem", flexWrap: "wrap" }}>
                <button
                  className="btn secondary"
                  style={{ padding: "0.3rem 0.7rem", fontSize: "0.85rem" }}
                  onClick={() => translateQuestion(q)}
                >
                  {qt.loadingQ ? "กำลังแปล..." : qt.showQ ? "ซ่อนคำแปลโจทย์" : "แปลโจทย์"}
                </button>
                <button
                  className="btn secondary"
                  style={{ padding: "0.3rem 0.7rem", fontSize: "0.85rem" }}
                  onClick={() => translateChoices(q)}
                >
                  {qt.loadingC ? "กำลังแปล..." : qt.showC ? "ซ่อนคำแปลตัวเลือก" : "แปลตัวเลือก"}
                </button>
              </div>
              {qt.showQ && qt.question && <div className="translate-box">{qt.question}</div>}
              {qt.errorQ && <div className="error-box">{qt.errorQ}</div>}
              {qt.showC && qt.choices && (
                <div className="translate-box" style={{ whiteSpace: "pre-wrap" }}>
                  {qt.choices}
                </div>
              )}
              {qt.errorC && <div className="error-box">{qt.errorC}</div>}

              <div style={{ marginTop: "0.6rem" }}>
                {Object.entries(q.choices || {}).map(([letter, text]) => {
                  let cls = "choice-btn";
                  if (isRevealed) {
                    if (letter === q.correct_answer) cls += " correct";
                    else if (letter === userChoice) cls += " incorrect";
                  } else if (letter === userChoice) {
                    cls += " selected";
                  }
                  return (
                    <button
                      key={letter}
                      className={cls}
                      onClick={() => !isRevealed && selectChoice(q.q_id, letter)}
                      disabled={isRevealed}
                    >
                      {letter}. {text}
                    </button>
                  );
                })}
              </div>

              {!isRevealed ? (
                <button className="btn secondary" onClick={() => reveal(q, p.passage_text)}>
                  ดูเฉลย
                </button>
              ) : (
                <div className="card" style={{ background: "#fafbff" }}>
                  <p style={{ fontSize: "1.1rem", fontWeight: 700, color: "#2952e3" }}>
                    เฉลย: {q.correct_answer}
                  </p>
                  {explainLoading[q.q_id] && <p className="muted">กำลังสร้างคำอธิบาย...</p>}
                  {explainError[q.q_id] && <div className="error-box">{explainError[q.q_id]}</div>}
                  {explanations[q.q_id] && (
                    <p className="explanation-text">{explanations[q.q_id]}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button
            className="btn secondary"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
          >
            ← ข้อก่อนหน้า
          </button>
          <button
            className="btn"
            onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
            disabled={index === total - 1}
          >
            ข้อถัดไป →
          </button>
        </div>

        {index >= total - 3 && (
          <div className="card" style={{ marginTop: "1.5rem", textAlign: "center" }}>
            <p className="muted">ใกล้จะทำครบชุดข้อสอบที่มีอยู่แล้ว</p>
            <button className="btn" onClick={generateNewSet} disabled={generating}>
              {generating ? "กำลังให้ AI แต่งข้อสอบชุดใหม่..." : "🎲 สร้างชุดข้อสอบใหม่ด้วย AI"}
            </button>
            {generateError && <div className="error-box">{generateError}</div>}
            {generateMsg && <p className="muted">{generateMsg}</p>}
          </div>
        )}
      </div>
    </main>
  );
}
