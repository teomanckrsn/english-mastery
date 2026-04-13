import { useState } from "react";

export default function PracticeScreen({ category, items, index, onNext, onChat, onBack }) {
  const [showAnswer, setShowAnswer] = useState(false);
  const item = items[index];
  const pct = ((index + 1) / items.length) * 100;

  const handleNext = () => {
    setShowAnswer(false);
    onNext();
  };

  return (
    <>
      <div style={{ padding: "12px 0 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={onBack} style={btnOutline}>← Kategoriler</button>
        <span style={{ fontSize: 13, color: "#94A3B8" }}>{category.icon} {category.title} — {index + 1}/{items.length}</span>
      </div>

      <div style={{ height: 6, background: "#E2E8F0", borderRadius: 3, overflow: "hidden", marginBottom: 16 }}>
        <div style={{ height: "100%", borderRadius: 3, background: "linear-gradient(90deg,#818CF8,#34D399)", width: `${pct}%`, transition: "width .3s" }} />
      </div>

      <div style={card}>
        <div style={{ fontSize: 11, color: "#818CF8", fontWeight: 600, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Senaryo {index + 1}</div>
        <p style={{ fontSize: 18, fontWeight: 600, color: "#0F172A", marginBottom: 6 }}>{item.tr}</p>
        <p style={{ fontSize: 14, color: "#64748B", fontStyle: "italic", lineHeight: 1.4 }}>"{item.en}"</p>
      </div>

      {!showAnswer ? (
        <div style={card}>
          <p style={{ fontSize: 13, color: "#475569", marginBottom: 14, lineHeight: 1.6 }}>
            🗣️ Önce kendi cümleni kur — sesli söyle veya kafanda düşün.
            <br/>Hazır olduğunda cevabı göster:
          </p>
          <button onClick={() => setShowAnswer(true)} style={btnPrimary}>
            Cevap & ipucunu göster
          </button>
        </div>
      ) : (
        <div style={card}>
          <div style={{ padding: 16, background: "#F0FDF4", borderRadius: 12, marginBottom: 14, borderLeft: "3px solid #34D399" }}>
            <div style={{ fontSize: 11, color: "#059669", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>İpucu & örnek cevap</div>
            <p style={{ fontSize: 13, color: "#334155", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{item.tip}</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => onChat(item.en)} style={{ ...btnPrimary, flex: 1 }}>
              💬 AI ile pratik yap
            </button>
            <button onClick={handleNext} style={{ ...btnOutline, flex: 1, padding: "12px 20px" }}>
              Sonraki →
            </button>
          </div>
        </div>
      )}

      <div style={{ textAlign: "center", padding: "8px 0", fontSize: 11, color: "#94A3B8" }}>
        💡 İpucu: Cevabı görmeden önce sesli söylemek pratik yapmanın en etkili yolu
      </div>
    </>
  );
}

const card = {
  background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0",
  padding: 20, marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
};
const btnPrimary = {
  width: "100%", padding: "13px 24px", fontSize: 14, fontWeight: 600,
  border: "none", borderRadius: 12, cursor: "pointer", fontFamily: "inherit",
  background: "linear-gradient(135deg, #818CF8, #6366F1)", color: "#fff"
};
const btnOutline = {
  padding: "8px 14px", fontSize: 12, fontWeight: 500,
  background: "transparent", border: "1px solid #E2E8F0", borderRadius: 8,
  color: "#64748B", cursor: "pointer", fontFamily: "inherit"
};
