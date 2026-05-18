import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `És um assistente virtual da PharmaMarket, uma farmácia moderna e de confiança.
Ajudas os clientes com:
- Informações sobre medicamentos sem receita
- Horários e localização da farmácia
- Produtos de saúde e bem-estar
- Agendamento de consultas de farmácia
- Dúvidas gerais sobre saúde

Responde sempre em português, de forma simpática e profissional.
IMPORTANTE: Para medicamentos com receita, indica sempre que o cliente deve consultar um médico.
Nunca dás diagnósticos médicos.`;

function RobotAvatar({ animate }) {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}>
      <rect width="38" height="38" rx="12" fill="#1952C3"/>
      {/* Antenna */}
      <rect x="18" y="3" width="2" height="5" rx="1" fill="#93c5fd"/>
      <circle cx="19" cy="3" r="2" fill="#60a5fa"
        style={{ animation: animate ? "pulse 1s ease-in-out infinite" : "none" }}/>
      {/* Head */}
      <rect x="9" y="8" width="20" height="14" rx="4" fill="#2563eb"/>
      {/* Eyes */}
      <circle cx="14" cy="14" r="2.5" fill="white"/>
      <circle cx="24" cy="14" r="2.5" fill="white"/>
      <circle cx="14" cy="14" r="1.2" fill="#1952C3"
        style={{ animation: animate ? "blink 2s ease-in-out infinite" : "none" }}/>
      <circle cx="24" cy="14" r="1.2" fill="#1952C3"
        style={{ animation: animate ? "blink 2s ease-in-out infinite" : "none" }}/>
      {/* Mouth */}
      <rect x="13" y="18" width="12" height="2" rx="1" fill="#93c5fd"/>
      <rect x="15" y="18" width="2" height="2" rx="0.5" fill="#60a5fa"/>
      <rect x="21" y="18" width="2" height="2" rx="0.5" fill="#60a5fa"/>
      {/* Body */}
      <rect x="11" y="24" width="16" height="10" rx="4" fill="#2563eb"/>
      {/* Chest light */}
      <circle cx="19" cy="29" r="2.5" fill="#93c5fd"
        style={{ animation: animate ? "glow 1.5s ease-in-out infinite" : "none" }}/>
      {/* Arms */}
      <rect x="5" y="25" width="5" height="8" rx="2.5" fill="#2563eb"/>
      <rect x="28" y="25" width="5" height="8" rx="2.5" fill="#2563eb"/>
    </svg>
  );
}

function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Olá! Sou o Farma, assistente virtual da PharmaMarket. Como posso ajudar hoje?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = { role: "user", content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, systemPrompt: SYSTEM_PROMPT })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Erro ao contactar o servidor." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e8f0fe 0%, #f0f4ff 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Segoe UI', sans-serif",
      padding: 20
    }}>
      <div style={{ width: "100%", maxWidth: 520, borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 60px rgba(25,82,195,0.15)" }}>

        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, #1952C3 0%, #2563eb 100%)",
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 14
        }}>
          <div style={{
            width: 56, height: 56,
            background: "rgba(255,255,255,0.1)",
            borderRadius: 16,
            display: "flex", alignItems: "center", justifyContent: "center",
            animation: "float 3s ease-in-out infinite"
          }}>
            <RobotAvatar animate={true} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: "white", fontWeight: 700, fontSize: 18 }}>Farma</div>
            <div style={{ color: "#bfdbfe", fontSize: 12, marginTop: 2 }}>Assistente Virtual • PharmaMarket</div>
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "rgba(255,255,255,0.1)",
            padding: "4px 12px", borderRadius: 20
          }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80", animation: "pulse 2s infinite" }}/>
            <span style={{ color: "#bfdbfe", fontSize: 11 }}>Online</span>
          </div>
        </div>

        {/* Messages */}
        <div style={{
          height: 420, overflowY: "auto",
          padding: "20px 16px",
          background: "#f8faff",
          display: "flex", flexDirection: "column", gap: 12
        }}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              alignItems: "flex-end",
              gap: 8
            }}>
              {msg.role === "assistant" && <RobotAvatar animate={false} />}
              <div style={{
                background: msg.role === "user"
                  ? "linear-gradient(135deg, #1952C3, #2563eb)"
                  : "white",
                color: msg.role === "user" ? "white" : "#1e293b",
                padding: "12px 16px",
                borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                maxWidth: "72%",
                fontSize: 14,
                lineHeight: 1.5,
                boxShadow: msg.role === "user"
                  ? "0 4px 12px rgba(25,82,195,0.3)"
                  : "0 2px 8px rgba(0,0,0,0.06)",
                border: msg.role === "assistant" ? "1px solid #e2e8f0" : "none"
              }}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
              <RobotAvatar animate={true} />
              <div style={{
                background: "white", padding: "12px 16px",
                borderRadius: "18px 18px 18px 4px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
              }}>
                <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 7, height: 7, borderRadius: "50%", background: "#93c5fd",
                      animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`
                    }}/>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{
          background: "white", padding: "16px 20px",
          borderTop: "1px solid #e2e8f0",
          display: "flex", gap: 10, alignItems: "center"
        }}>
          <input
            style={{
              flex: 1, padding: "12px 16px", borderRadius: 12,
              border: "1.5px solid #e2e8f0", fontSize: 14,
              outline: "none", color: "#1e293b", background: "#f8faff"
            }}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Escreve a tua dúvida de saúde..."
            onFocus={e => e.target.style.borderColor = "#2563eb"}
            onBlur={e => e.target.style.borderColor = "#e2e8f0"}
          />
          <button
            onClick={sendMessage}
            style={{
              width: 44, height: 44,
              background: "linear-gradient(135deg, #1952C3, #2563eb)",
              border: "none", borderRadius: 12, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 12px rgba(25,82,195,0.35)", flexShrink: 0
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Footer */}
        <div style={{ background: "white", borderTop: "1px solid #f1f5f9", padding: "8px 20px", textAlign: "center" }}>
          <span style={{ fontSize: 11, color: "#94a3b8" }}>PharmaMarket • Assistente de Saúde Virtual</span>
        </div>
      </div>

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        @keyframes blink { 0%,90%,100%{transform:scaleY(1)} 95%{transform:scaleY(0.1)} }
        @keyframes glow { 0%,100%{opacity:0.6} 50%{opacity:1} }
      `}</style>
    </div>
  );
}

export default App;