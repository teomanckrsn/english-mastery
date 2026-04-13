export default function ResultScreen({ score, total, level, levelInfo, onContinue }) {
  const pct = Math.round((score / total) * 100);
  return (
    <>
      <div style={{ textAlign: "center", padding: "24px 0 12px" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: "#0F172A" }}>Sonuçların hazır!</h1>
      </div>
      <div style={card}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{
            width: 90, height: 90, borderRadius: "50%",
            background: `${levelInfo.color}15`,
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 14px",
            border: `3px solid ${levelInfo.color}`
          }}>
            <span style={{ fontSize: 30, fontWeight: 700, color: levelInfo.color }}>{pct}%</span>
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#0F172A" }}>{levelInfo.title}</div>
          <div style={{ fontSize: 13, color: "#64748B", marginTop: 4 }}>{score}/{total} doğru cevap</div>
        </div>

        <div style={{ padding: 16, background: "#F8FAFC", borderRadius: 12, marginBottom: 20 }}>
          <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.7 }}>{levelInfo.desc}</p>
        </div>

        <div style={{ padding: 16, background: "#EEF2FF", borderRadius: 12, marginBottom: 20, borderLeft: "3px solid #818CF8" }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "#312E81", marginBottom: 6 }}>Senin için hazırladığım plan:</p>
          <ul style={{ fontSize: 12, color: "#4338CA", lineHeight: 1.8, paddingLeft: 16 }}>
            <li>🎤 Interview soruları — {level <= 1 ? "basit cümlelerle başlayacağız" : "doğal ve akıcı konuşma pratiği"}</li>
            <li>🤖 Tech terimleri — RAG, LLM, API'yi İngilizce açıklama</li>
            <li>🇺🇸 Günlük hayat — {level <= 1 ? "temel konuşmalar" : "idiomlar ve kültürel nüanslar"}</li>
            <li>📧 E-posta — profesyonel iş yazışmaları</li>
          </ul>
        </div>

        <button onClick={onContinue} style={btnPrimary}>
          Öğrenmeye başla →
        </button>
      </div>
    </>
  );
}

const card = {
  background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0",
  padding: 24, marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
};

const btnPrimary = {
  width: "100%", padding: "13px 24px", fontSize: 15, fontWeight: 600,
  border: "none", borderRadius: 12, cursor: "pointer", fontFamily: "inherit",
  background: "linear-gradient(135deg, #818CF8, #6366F1)", color: "#fff"
};
