export default function WelcomeScreen({ onStart }) {
  return (
    <>
      <div style={{ textAlign: "center", padding: "28px 0 16px" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "#0F172A" }}>
          English <span style={{ background: "linear-gradient(135deg,#818CF8,#34D399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Mastery</span>
        </h1>
        <p style={{ fontSize: 13, color: "#94A3B8", marginTop: 4 }}>🇺🇸 AI-powered kişisel İngilizce öğretmenin</p>
      </div>

      <div style={card}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎯</div>
          <h2 style={{ fontSize: 18, fontWeight: 600, color: "#0F172A", marginBottom: 8 }}>Önce seviyeni ölçelim</h2>
          <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.6, marginBottom: 20 }}>
            8 soruluk kısa bir test. Grammar, çeviri ve iş İngilizcesi soruları var.
            Sonuçlara göre sana özel ders planı oluşturacağım.
          </p>
          <button style={btnPrimary} onClick={onStart}>
            Seviye testine başla →
          </button>
        </div>
      </div>

      <div style={card}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: "#0F172A", marginBottom: 12 }}>4 odak alanın:</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { icon: "🎤", title: "Interview English", desc: "ABD tech interview'larına hazırlan" },
            { icon: "🤖", title: "AI & Tech Terms", desc: "Teknik terimleri İngilizce açıkla" },
            { icon: "🇺🇸", title: "Daily American", desc: "NJ/NYC günlük hayat İngilizcesi" },
            { icon: "📧", title: "Business Email", desc: "Profesyonel e-posta yazma" },
          ].map((c, i) => (
            <div key={i} style={{ padding: 14, background: "#F8FAFC", borderRadius: 12, textAlign: "center" }}>
              <div style={{ fontSize: 28 }}>{c.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#334155", marginTop: 6 }}>{c.title}</div>
              <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 3 }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...card, background: "linear-gradient(135deg, #EEF2FF, #F0FDF4)", border: "1px solid #C7D2FE" }}>
        <div style={{ textAlign: "center" }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: "#312E81", marginBottom: 6 }}>💬 AI ile canlı konuşma pratiği</h3>
          <p style={{ fontSize: 12, color: "#4338CA", lineHeight: 1.5 }}>
            Claude AI sana İngilizce öğretiyor. Hata yaparsan düzeltiyor.
            Türkçe açıklama + İngilizce pratik — ikisi birlikte.
          </p>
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
  width: "100%", padding: "13px 24px", fontSize: 15, fontWeight: 600,
  border: "none", borderRadius: 12, cursor: "pointer", fontFamily: "inherit",
  background: "linear-gradient(135deg, #818CF8, #6366F1)", color: "#fff"
};
