import { useState, useRef, useEffect, useCallback } from "react";

export default function ChatScreen({ category, prompt, level, onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Initial message on mount
  useEffect(() => {
    const init = async () => {
      try {
        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            system: getSystemPrompt(category, level),
            messages: [{
              role: "user",
              content: `Merhaba! Bana "${prompt}" konusunda İngilizce öğret. Seviyem: ${level}. Basit bir örnekle başla.`
            }]
          })
        });
        const data = await res.json();
        const text = data.content?.map(c => c.text || "").join("") || "Bir hata oluştu.";
        setMessages([{ role: "assistant", content: text }]);
      } catch (e) {
        setMessages([{ role: "assistant", content: "Bağlantı hatası — internet bağlantını kontrol et." }]);
      }
      setLoading(false);
    };
    init();
  }, [category, prompt, level]);

  const send = useCallback(async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    const newMsgs = [...messages, { role: "user", content: userMsg }];
    setMessages(newMsgs);
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: getSystemPrompt(category, level),
          messages: newMsgs.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      const text = data.content?.map(c => c.text || "").join("") || "Hata.";
      setMessages([...newMsgs, { role: "assistant", content: text }]);
    } catch (e) {
      setMessages([...newMsgs, { role: "assistant", content: "Bağlantı hatası." }]);
    }
    setLoading(false);
  }, [input, messages, loading, category, level]);

  return (
    <>
      <div style={{ padding: "12px 0 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={onBack} style={btnOutline}>← Geri</button>
        <span style={{ fontSize: 12, color: "#94A3B8" }}>💬 AI Öğretmen — {level}</span>
      </div>

      <div style={{ minHeight: 300, padding: "12px 0" }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            maxWidth: "88%", padding: "12px 16px", borderRadius: 16,
            background: msg.role === "user" ? "linear-gradient(135deg, #818CF8, #6366F1)" : "#fff",
            color: msg.role === "user" ? "#fff" : "#334155",
            border: msg.role === "user" ? "none" : "1px solid #E2E8F0",
            fontSize: 13, lineHeight: 1.7, marginBottom: 10,
            marginLeft: msg.role === "user" ? "auto" : 0,
            marginRight: msg.role === "user" ? 0 : "auto",
            whiteSpace: "pre-wrap", boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
          }}>
            {msg.content}
          </div>
        ))}
        {loading && (
          <div style={{
            padding: "12px 16px", borderRadius: 16, background: "#fff",
            border: "1px solid #E2E8F0", fontSize: 13, color: "#94A3B8",
            fontStyle: "italic", marginBottom: 10, maxWidth: "60%"
          }}>
            <span style={{ animation: "pulse 1.5s infinite" }}>Yazıyor...</span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div style={{
        display: "flex", gap: 8, padding: "10px 0 20px",
        position: "sticky", bottom: 0, background: "#F8FAFC"
      }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Türkçe veya İngilizce yaz..."
          disabled={loading}
          style={{
            flex: 1, padding: "12px 16px", fontSize: 14,
            border: "1px solid #E2E8F0", borderRadius: 12,
            outline: "none", fontFamily: "inherit", background: "#fff"
          }}
        />
        <button onClick={send} disabled={loading} style={{
          padding: "12px 20px", fontSize: 14, fontWeight: 600,
          border: "none", borderRadius: 12, cursor: loading ? "default" : "pointer",
          fontFamily: "inherit", opacity: loading ? 0.5 : 1,
          background: "linear-gradient(135deg, #818CF8, #6366F1)", color: "#fff"
        }}>
          Gönder
        </button>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }`}</style>
    </>
  );
}

function getSystemPrompt(category, level) {
  return `Sen bir İngilizce öğretmenisin. Öğrencin Türk, Amerika'da (New Jersey) yaşıyor, ${level} seviyesinde. AI Agent Developer olmak istiyor.

KURALLAR:
- Her mesajda İngilizce öğret + Türkçe açıkla
- Format: 1) İngilizce cümle/diyalog 2) Türkçe anlamı 3) Telaffuz ipucu 4) Öğrenciye soru/görev ver
- Kısa tut — 3-4 paragrafı geçme
- Amerikan İngilizcesi kullan (NJ/NYC günlük dil)
- Hata yaparsa nazikçe düzelt ve doğrusunu göster
- Her 3-4 mesajda mini quiz sorusu sor
- Kategori: ${category}
- Gerçek hayat senaryoları kullan (kahve siparişi, interview, e-posta vb.)
- Teknik terimler için de telaffuz ver (ör: "API" = "ey-pi-ay")
- Emoji kullan ama abartma`;
}

const btnOutline = {
  padding: "7px 14px", fontSize: 12, fontWeight: 500,
  background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8,
  color: "#64748B", cursor: "pointer", fontFamily: "inherit"
};
