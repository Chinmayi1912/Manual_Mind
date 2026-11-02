
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function History() {
  const navigate = useNavigate();

  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("manualMindHistory") || "[]");
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const filteredHistory = history.filter((item) => {
    const matchesMachine = filter === "ALL" || item.machine === filter;
    const matchesSearch = (item.question || "").toLowerCase().includes(search.toLowerCase());
    return matchesMachine && matchesSearch;
  });

  function clearHistory() {
    if (window.confirm("Are you sure you want to clear question history?")) {
      localStorage.removeItem("manualMindHistory");
      setHistory([]);
    }
  }

  const s = {
    page: { minHeight: "100vh", display: "flex", background: "#f1f5f9", color: "#172554", fontFamily: "Arial, sans-serif" },
    sidebar: { width: "245px", flexShrink: 0, background: "#ffffff", padding: "28px 18px", borderRight: "1px solid #dbeafe", boxSizing: "border-box" },
    logo: { color: "#1d4ed8", fontSize: "23px", fontWeight: "bold", marginBottom: "40px" },
    nav: { display: "block", width: "100%", padding: "13px", marginBottom: "9px", border: "none", borderRadius: "8px", background: "transparent", color: "#334155", textAlign: "left", cursor: "pointer", fontSize: "14px", fontWeight: "600" },
    active: { background: "#dbeafe", color: "#1d4ed8" },
    main: { flex: 1, minWidth: 0, padding: "35px" },
    heading: { color: "#172554", fontSize: "30px", fontWeight: "bold", marginBottom: "8px" },
    subtitle: { color: "#475569", marginBottom: "28px" },
    controls: { display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "22px" },
    input: { background: "#ffffff", color: "#172554", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "12px", fontSize: "14px" },
    clear: { background: "#dc2626", color: "#ffffff", border: "none", borderRadius: "8px", padding: "12px 18px", cursor: "pointer", fontWeight: "bold" },
    card: { background: "#ffffff", border: "1px solid #dbeafe", borderRadius: "12px", padding: "22px", marginBottom: "15px", boxShadow: "0 3px 12px rgba(15,23,42,0.05)" },
    question: { color: "#172554", fontSize: "17px", fontWeight: "bold", marginBottom: "12px" },
    details: { color: "#64748b", fontSize: "13px", marginBottom: "12px" },
    badge: { display: "inline-block", background: "#dbeafe", color: "#1e40af", padding: "6px 11px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" },
    answer: { color: "#475569", marginTop: "15px", lineHeight: "1.6" },
    ask: { background: "#1d4ed8", color: "#ffffff", border: "none", borderRadius: "7px", padding: "10px 16px", cursor: "pointer", fontWeight: "bold", marginTop: "10px" },
    empty: { textAlign: "center", padding: "40px", color: "#475569", background: "#ffffff", border: "1px solid #dbeafe", borderRadius: "12px" },
  };

  return (
    <div style={s.page}>
      <aside style={s.sidebar}>
        <div style={s.logo}>MANUALMIND</div>
        <button style={s.nav} onClick={() => navigate("/machines")}>Machines</button>
        <button style={s.nav} onClick={() => navigate("/assistant")}>AI Assistant</button>
        <button style={{ ...s.nav, ...s.active }}>Question History</button>

        {localStorage.getItem("userRole")?.toLowerCase() === "admin" && (
          <>
            <button style={s.nav} onClick={() => navigate("/pdf-viewer")}>PDF Viewer</button>
            <button style={s.nav} onClick={() => navigate("/admin")}>Admin Dashboard</button>
          </>
        )}

        {localStorage.getItem("userRole")?.toLowerCase() === "supervisor" && (
          <button style={s.nav} onClick={() => navigate("/supervisor")}>Supervisor Dashboard</button>
        )}

        <button style={s.nav} onClick={() => { localStorage.removeItem("userRole"); navigate("/login"); }}>Logout</button>
      </aside>

      <main style={s.main}>
        <h1 style={s.heading}>Question History</h1>
        <p style={s.subtitle}>Review and search previously asked machine questions.</p>

        <div style={s.controls}>
          <input style={s.input} placeholder="Search questions..." value={search} onChange={(e) => setSearch(e.target.value)} />

          <select style={s.input} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="ALL">All Machines</option>
            <option value="HP-200">HP-200</option>
            <option value="AC-90">AC-90</option>
          </select>

          <button style={s.clear} onClick={clearHistory}>Clear History</button>
        </div>

        {filteredHistory.length === 0 ? (
          <div style={s.empty}>
            <h3>No questions found</h3>
            <p>Ask a question in AI Assistant to see it here.</p>
            <button style={s.ask} onClick={() => navigate("/assistant")}>Go to AI Assistant</button>
          </div>
        ) : (
          filteredHistory.map((item, index) => (
            <div style={s.card} key={item.id || `${item.createdAt}-${index}`}>
              <div style={s.question}>{item.question || "Question unavailable"}</div>
              <div style={s.details}>
                {item.createdAt ? new Date(item.createdAt).toLocaleString() : "Date unavailable"}
              </div>
              <span style={s.badge}>{item.machine || "Unknown Machine"}</span>
              <p style={s.answer}>{item.answer || "Answer pending — AI backend connection is not yet active."}</p>
              <button
                style={s.ask}
                onClick={() => navigate("/assistant", { state: { question: item.question, machine: item.machine } })}
              >
                Ask Again
              </button>
            </div>
          ))
        )}
      </main>
    </div>
  );
}

export default History;
