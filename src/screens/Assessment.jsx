import { useState, useCallback } from "react";

export default function AssessmentScreen({ questions, onComplete }) {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const q = questions[qIndex];
  const pct = (qIndex / questions.length) * 100;

  const handleAnswer = useCallback((idx) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = idx === q.correct;
    const newScore = correct ? score + 1 : score;
    const newAnswers = [...answers, { correct }];
    if (correct) setScore(newScore);
    setAnswers(newAnswers);

    setTimeout(() => {
      if (qIndex < questions.length - 1) {
        setQIndex(qIndex + 1);
        setSelected(null);
      } else {
        onComplete(newAnswers, newScore);
      }
    }, 1200);
  }, [qIndex, selected, q, score, answers, questions, onComplete]);

  const typeLabels = { translate: "Çeviri", fill: "Boşluk doldurma", meaning: "Anlam" };

  return (
    <>
      <div style={{ padding: "16px 0 8px", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, color: "#94A3B8" }}>Soru {qIndex + 1}/{questions.length}</span>
        <span style={{ fontSize: 13, color: "#34D399", fontWeight: 600 }}>{score} doğru</span>
      </div>
      <div style={{ height: 6, background: "#E2E8F0", borderRadius: 3, overflow: "hidden", marginBottom: 16 }}>
        <div style={{ height: "100%", borderRadius: 3, background: "linear-gradient(90deg,#818CF8,#34D399)", width: `${pct}%`, transition: "width .3s" }} />
      </div>
      <div style={card}>
        <div style={{ fontSize: 11, color: "#818CF8", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
          {typeLabels[q.type]}
        </div>
        <p style={{ fontSize: 15, color: "#334155", fontWeight: 500, marginBottom: 8 }}>{q.question}</p>
        <div style={{ padding: "14px 18px", background: "#F8FAFC", borderRadius: 12, marginBottom: 18, fontSize: 16, color: "#0F172A", fontWeight: 500, fontStyle: "italic", lineHeight: 1.5 }}>
          {q.prompt}
        </div>
        <div>
          {q.options.map((opt, i) => {
            const isCorrect = selected !== null && i === q.correct;
            const isWrong = selected === i && i !== q.correct;
            return (
              <div key={i} onClick={() => handleAnswer(i)} style={{
                padding: "13px 16px", borderRadius: 12, cursor: selected !== null ? "default" : "pointer",
                border: `2px solid ${isCorrect ? "#34D399" : isWrong ? "#EF4444" : selected === i ? "#818CF8" : "#E2E8F0"}`,
                background: isCorrect ? "#F0FDF4" : isWrong ? "#FEF2F2" : "transparent",
                marginBottom: 10, fontSize: 14, lineHeight: 1.5, color: "#334155",
                transition: "all .15s", display: "flex", alignItems: "center", gap: 12
              }}>
                {isCorrect && <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="#34D399" strokeWidth="2"/><path d="M6 10.5L8.5 13L14 7.5" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                {isWrong && <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="#EF4444" strokeWidth="2"/><path d="M7 7L13 13M13 7L7 13" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/></svg>}
                {!isCorrect && !isWrong && <div style={{ width: 20, height: 20, borderRadius: "50%", border: "2px solid #D1D5DB", flexShrink: 0 }} />}
                <span>{opt}</span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

const card = {
  background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0",
  padding: 20, marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
};
