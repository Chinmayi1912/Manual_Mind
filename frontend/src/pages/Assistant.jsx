
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Assistant() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = (localStorage.getItem("userRole") || "engineer").toLowerCase();

  const [machine, setMachine] = useState(location.state?.machine || "HP-200");
  const [question, setQuestion] = useState(location.state?.question || "");
  const [messages, setMessages] = useState([]);

  const suggestions = [
    "What does error code E17 mean?",
    "What is the normal operating pressure range?",
    "How often should the filter be checked?",
    "What should be recorded before escalation?",
  ];

  function sendQuestion(event) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;

    const newQuestion = {
      id: new Date().toISOString(),
      machine,
      question: trimmed,
      answer: "",
      createdAt: new Date().toISOString(),
    };

    try {
      const oldHistory = JSON.parse(
        localStorage.getItem("manualMindHistory") || "[]"
      );
      localStorage.setItem(
        "manualMindHistory",
        JSON.stringify([newQuestion, ...oldHistory])
      );
    } catch {
      localStorage.setItem("manualMindHistory", JSON.stringify([newQuestion]));
    }

    setMessages((previous) => [...previous, newQuestion]);
    setQuestion("");
  }

  const s = {
    page: { minHeight: "100vh", display: "flex", background: "#f1f5f9", color: "#172554", fontFamily: "Arial, sans-serif" },
    sidebar: { width: "245px", flexShrink: 0, background: "#ffffff", padding: "28px 18px", borderRight: "1px solid #dbeafe", boxSizing: "border-box" },
    logo: { fontSize: "23px", fontWeight: "bold", color: "#1d4ed8", marginBottom: "40px" },
    nav: { display: "block", width: "100%", padding: "13px", marginBottom: "9px", border: "none", borderRadius: "8px", background: "transparent", color: "#334155", textAlign: "left", fontSize: "14px", fontWeight: "600", cursor: "pointer" },
    active: { background: "#dbeafe", color: "#1d4ed8" },
    main: { flex: 1, minWidth: 0, padding: "35px" },
    heading: { color: "#172554", fontSize: "30px", fontWeight: "bold", margin: "0 0 8px" },
    subtitle: { color: "#475569", marginBottom: "28px" },
    label: { display: "block", color: "#1e293b", fontWeight: "bold", marginBottom: "9px" },
    select: { background: "#ffffff", color: "#172554", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "12px", fontSize: "15px", marginBottom: "22px", minWidth: "180px" },
    chat: { background: "#ffffff", border: "1px solid #dbeafe", borderRadius: "13px", padding: "25px", minHeight: "330px", marginBottom: "20px", boxShadow: "0 3px 12px rgba(15,23,42,0.05)" },
    suggestion: { display: "block", width: "100%", background: "#eff6ff", color: "#1e3a8a", border: "1px solid #bfdbfe", borderRadius: "8px", padding: "13px", textAlign: "left", fontSize: "14px", fontWeight: "600", marginBottom: "10px", cursor: "pointer" },
    message: { background: "#eff6ff", border: "1px solid #bfdbfe", color: "#172554", padding: "16px", borderRadius: "9px", marginBottom: "13px", lineHeight: "1.6" },
    form: { display: "flex", gap: "10px", marginTop: "18px" },
    input: { flex: 1, minWidth: 0, background: "#ffffff", color: "#172554", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "15px", fontSize: "15px" },
    send: { background: "#1d4ed8", color: "#ffffff", border: "none", borderRadius: "8px", padding: "0 25px", fontWeight: "bold", cursor: "pointer" },
    notice: { color: "#854d0e", background: "#fef9c3", border: "1px solid #fde68a", padding: "13px", borderRadius: "8px", marginTop: "18px", fontSize: "13px" },
  };

  return (
    <div style={s.page}>
      <aside style={s.sidebar}>
        <div style={s.logo}>MANUALMIND</div>
        <button style={s.nav} onClick={() => navigate("/machines")}>Machines</button>
        <button style={{ ...s.nav, ...s.active }}>AI Assistant</button>
        <button style={s.nav} onClick={() => navigate("/history")}>Question History</button>

        {role === "admin" && (
          <>
            <button style={s.nav} onClick={() => navigate("/pdf-viewer")}>PDF Viewer</button>
            <button style={s.nav} onClick={() => navigate("/admin")}>Admin Dashboard</button>
          </>
        )}

        {role === "supervisor" && (
          <button style={s.nav} onClick={() => navigate("/supervisor")}>Supervisor Dashboard</button>
        )}

        <button style={s.nav} onClick={() => { localStorage.removeItem("userRole"); navigate("/login"); }}>Logout</button>
      </aside>

      <main style={s.main}>
        <h1 style={s.heading}>AI Manual Assistant</h1>
        <p style={s.subtitle}>Ask questions about your selected machine manuals.</p>

        <label style={s.label} htmlFor="machine">Select Machine</label>
        <select id="machine" style={s.select} value={machine} onChange={(e) => setMachine(e.target.value)}>
          <option value="HP-200">HP-200</option>
          <option value="AC-90">AC-90</option>
        </select>

        <section style={s.chat}>
          {messages.length === 0 ? (
            <>
              <h2 style={{ color: "#172554" }}>Welcome to ManualMind</h2>
              <p style={{ color: "#475569" }}>Select a machine and ask a question about its manuals.</p>
              <h3 style={{ color: "#1d4ed8", marginTop: "25px" }}>Suggested Questions</h3>
              {suggestions.map((item, index) => (
                <button key={index} style={s.suggestion} onClick={() => setQuestion(item)}>{item}</button>
              ))}
            </>
          ) : (
            messages.map((item, index) => (
              <div style={s.message} key={item.id || index}>
                <strong style={{ color: "#1d4ed8" }}>{item.machine}</strong>
                <p style={{ color: "#172554", fontWeight: "600" }}>{item.question}</p>
                <p style={{ color: "#b45309" }}>AI backend connection is pending.</p>
              </div>
            ))
          )}
        </section>

        <form style={s.form} onSubmit={sendQuestion}>
          <input style={s.input} type="text" placeholder="Ask a question about your machine..." value={question} onChange={(e) => setQuestion(e.target.value)} />
          <button style={s.send} type="submit">Send</button>
        </form>

        <div style={s.notice}>
          Prototype mode: Questions are saved locally. Actual manual-based AI answers will be connected through Django.
        </div>
      </main>
    </div>
  );
}

export default Assistant;
