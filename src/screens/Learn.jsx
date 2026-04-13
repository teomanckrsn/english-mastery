import { LEVELS } from "../data/questions";

export default function LearnScreen({ level, categories, prompts, onSelectCategory, onStartChat, onRetakeTest }) {
  return (
    <>
      <div style={{ padding: "16px 0 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0F172A" }}>Ne öğrenmek istiyorsun?</h2>
          <p style={{ fontSize: 12, color: "#94A3B8", marginTop: 2 }}>Seviyen: {LEVELS[level || 1]}</p>
        </div>
        <button onClick={onRetakeTest} style={btnOutline}>Testi tekrarla</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 8 }}>
        {categories.map(c => (
          <div key={c.id} onClick={() => onSelectCategory(c.id)} style={{
            padding: 18, borderRadius: 14, border: "2px solid #E2E8F0",
            background: "#fff", cursor: "pointer", textAlign: "center",
            transition: "all .15s", boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
          }}>
            <div style={{ fontSize: 34, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#0F172A" }}>{c.title}</div>
            <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 5, lineHeight: 1.4 }}>{c.desc}</div>
            <div style={{ fontSize: 11, color: "#818CF8", marginTop: 8, fontWeight: 600 }}>
              {prompts[c.id].length} ders →
            </div>
          </div>
        ))}
      </div>

      <div style={{ ...card, marginTop: 14, textAlign: "center", background: "linear-gradient(135deg, #EEF2FF, #F0FDF4)", border: "1px solid #C7D2FE" }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>💬</div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "#312E81", marginBottom: 4 }}>Serbest konuşma pratiği</h3>
        <p style={{ fontSize: 12, color: "#4338CA", marginBottom: 14, lineHeight: 1.5 }}>AI öğretmenle istediğin konuda İngilizce pratik yap</p>
        <button onClick={() => onStartChat("general", "serbest konuşma")} style={btnPrimary}>
          Konuşmaya başla →
        </button>
      </div>

      <div style={card}>
        <h3 style={{ fontSize: 13, fontWeight: 600, color: "#0F172A", marginBottom: 8 }}>📱 Hafta içi arabada dinle:</h3>
        <div style={{ fontSize: 12, color: "#64748B", lineHeight: 1.8 }}>
          <p>• <b>YouTube:</b> "English with Lucy" — Amerikan aksanı</p>
          <p>• <b>YouTube:</b> "Rachel's English" — telaffuz odaklı</p>
          <p>• <b>Podcast:</b> "All Ears English" — günlük konuşma</p>
          <p>• <b>Podcast:</b> "6 Minute English (BBC)" — kısa, net</p>
        </div>
      </div>
    </>
  );
}

const card = {
  background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0",
  padding: 20, marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
};
const btnPrimary = {
  padding: "12px 24px", fontSize: 14, fontWeight: 600,
  border: "none", borderRadius: 10, cursor: "pointer", fontFamily: "inherit",
  background: "linear-gradient(135deg, #818CF8, #6366F1)", color: "#fff"
};
const btnOutline = {
  padding: "7px 14px", fontSize: 12, fontWeight: 500,
  background: "transparent", border: "1px solid #E2E8F0", borderRadius: 8,
  color: "#64748B", cursor: "pointer", fontFamily: "inherit"
};
