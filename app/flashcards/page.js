"use client";

import { useEffect, useState } from "react";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function FlashcardsPage() {
  const [words, setWords] = useState([]);
  const [deck, setDeck] = useState([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mode, setMode] = useState("study"); // "study" | "manage"

  useEffect(() => {
    loadWords();
  }, []);

  function loadWords() {
    const raw = localStorage.getItem("toeic_saved_words");
    const list = raw ? JSON.parse(raw) : [];
    setWords(list);
    setDeck(shuffle(list));
    setPos(0);
    setFlipped(false);
  }

  function reshuffle() {
    setDeck(shuffle(words));
    setPos(0);
    setFlipped(false);
  }

  function next() {
    setFlipped(false);
    setPos((p) => (p + 1 < deck.length ? p + 1 : 0));
  }

  function prev() {
    setFlipped(false);
    setPos((p) => (p - 1 >= 0 ? p - 1 : deck.length - 1));
  }

  function removeWord(word) {
    const updated = words.filter((w) => w.word !== word || w.created_at !== deck[pos].created_at);
    setWords(updated);
    localStorage.setItem("toeic_saved_words", JSON.stringify(updated));
    const newDeck = shuffle(updated);
    setDeck(newDeck);
    setPos(0);
    setFlipped(false);
  }

  function removeFromManageList(idx) {
    const updated = words.filter((_, i) => i !== idx);
    setWords(updated);
    localStorage.setItem("toeic_saved_words", JSON.stringify(updated));
    setDeck(shuffle(updated));
    setPos(0);
    setFlipped(false);
  }

  return (
    <main className="container">
      <div className="card">
        <h2>Flashcards คำศัพท์ของฉัน</h2>
        <p className="muted">
          คำศัพท์ที่บันทึกไว้ระหว่างทำข้อสอบ (จากการคลิกคำในบทความ/โจทย์ หรือจาก AI แนะนำคำศัพท์)
        </p>
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.6rem" }}>
          <button
            className={mode === "study" ? "btn" : "btn secondary"}
            onClick={() => setMode("study")}
          >
            โหมดทบทวน
          </button>
          <button
            className={mode === "manage" ? "btn" : "btn secondary"}
            onClick={() => setMode("manage")}
          >
            จัดการคำศัพท์
          </button>
        </div>
      </div>

      {words.length === 0 && (
        <div className="card">
          <p className="muted">ยังไม่มีคำศัพท์ที่บันทึกไว้ — ลองไปที่หน้าทำข้อสอบแล้วคลิกคำที่อยากเก็บดูครับ</p>
          <a className="btn" href="/exam">
            ไปหน้าทำข้อสอบ
          </a>
        </div>
      )}

      {words.length > 0 && mode === "study" && (
        <div className="card">
          <p className="study-progress">
            การ์ดที่ {pos + 1} / {deck.length}
          </p>

          <div className="study-card" onClick={() => setFlipped((f) => !f)}>
            {!flipped ? (
              <span className="front-word">{deck[pos]?.word}</span>
            ) : (
              <span className="back-meaning">
                {deck[pos]?.meaning || <span className="muted">(ยังไม่มีความหมายบันทึกไว้)</span>}
              </span>
            )}
          </div>
          <p className="muted" style={{ textAlign: "center", marginTop: "0.5rem" }}>
            แตะการ์ดเพื่อพลิกดูความหมาย
          </p>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
            <button className="btn secondary" onClick={prev}>
              ← ก่อนหน้า
            </button>
            <button className="btn secondary" onClick={reshuffle}>
              🔀 สุ่มใหม่
            </button>
            <button className="btn" onClick={next}>
              ถัดไป →
            </button>
          </div>

          <div style={{ textAlign: "center", marginTop: "1rem" }}>
            <button
              className="btn secondary"
              style={{ color: "#a01d1d" }}
              onClick={() => removeWord(deck[pos].word)}
            >
              ลบคำนี้ออกจากชุดทบทวน
            </button>
          </div>
        </div>
      )}

      {words.length > 0 && mode === "manage" && (
        <div className="card">
          {words.map((w, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.6rem 0",
                borderBottom: idx < words.length - 1 ? "1px solid #eee" : "none",
              }}
            >
              <div>
                <b>{w.word}</b>
                <span className="muted" style={{ marginLeft: "0.6rem" }}>
                  {w.meaning}
                </span>
              </div>
              <button
                onClick={() => removeFromManageList(idx)}
                style={{ background: "transparent", border: "none", color: "#a01d1d", cursor: "pointer" }}
              >
                ลบ
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
