
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SupervisorDashboard() {
  const navigate = useNavigate();

  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("manualMindHistory") || "[]");
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const hpCount = history.filter((item) => item.machine === "HP-200").length;
  const acCount = history.filter((item) => item.machine === "AC-90").length;

  const filteredHistory = history.filter((item) => {
    const matchesMachine = filter === "ALL" || item.machine === filter;
    const matchesSearch = (item.question || "").toLowerCase().includes(search.toLowerCase());
    return matchesMachine && matchesSearch;
  });

  function refreshActivity() {
    try {
      setHistory(JSON.parse(localStorage.getItem("manualMindHistory") || "[]"));
    } catch {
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
    stats: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "18px", marginBottom: "28px" },
    card: { background: "#ffffff", border: "1px solid #dbeafe", borderRadius: "12px", padding: "23px", boxShadow: "0 3px 12px rgba(15,23,42,0.05)" },
    statLabel: { color: "#475569", fontSize: "14px", fontWeight: "600", marginBottom: "12px" },
    statValue: { color: "#1d4ed8", fontSize: "32px", fontWeight: "bold" },
    section: { background: "#ffffff", border: "1px solid #dbeafe", borderRadius: "12px", padding: "24px", boxShadow: "0 3px 12px rgba(15,23,42,0.05)" },
    sectionTitle: { color: "#172554", fontSize: "22px", fontWeight: "bold", margin: "0 0 20px" },
    controls: { display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "20px" },
    input: { background: "#ffffff", color: "#172554", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "11px", fontSize: "14px" },
    button: { background: "#1d4ed8", color: "#ffffff", border: "none", borderRadius: "8px", padding: "11px 17px", cursor: "pointer", fontWeight: "bold" },
    table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
    th: { background: "#eff6ff", color: "#1e40af", padding: "15px 12px", borderBottom: "1px solid #bfdbfe", fontSize: "13px" },
    td: { color: "#334155", padding: "16px 12px", borderBottom: "1px solid #e2e8f0", fontSize: "14px" },
    badge: { display: "inline-block", background: "#dbeafe", color: "#1e40af", padding: "6px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" },
    empty: { color: "#64748b", textAlign: "center", padding: "35px 10px" },
  };

  return (
    <div style={s.page}>
      <aside style={s.sidebar}>
        <div style={s.logo}>MANUALMIND</div>
        <button style={{ ...s.nav, ...s.active }}>Supervisor Dashboard</button>
        <button style={s.nav} onClick={() => navigate("/machines")}>Machines</button>
        <button style={s.nav} onClick={() => navigate("/assistant")}>AI Assistant</button>
        <button style={s.nav} onClick={() => navigate("/history")}>Question History</button>
        <button style={s.nav} onClick={() => { localStorage.removeItem("userRole"); navigate("/login"); }}>Logout</button>
      </aside>

      <main style={s.main}>
        <h1 style={s.heading}>Supervisor Dashboard</h1>
        <p style={s.subtitle}>Monitor machine-related questions and recent activity.</p>

        <div style={s.stats}>
          <div style={s.card}>
            <div style={s.statLabel}>Total Questions</div>
            <div style={s.statValue}>{history.length}</div>
          </div>
          <div style={s.card}>
            <div style={s.statLabel}>HP-200 Questions</div>
            <div style={s.statValue}>{hpCount}</div>
          </div>
          <div style={s.card}>
            <div style={s.statLabel}>AC-90 Questions</div>
            <div style={s.statValue}>{acCount}</div>
          </div>
        </div>

        <section style={s.section}>
          <h2 style={s.sectionTitle}>Recent Activity</h2>

          <div style={s.controls}>
            <select style={s.input} value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="ALL">All Machines</option>
              <option value="HP-200">HP-200</option>
              <option value="AC-90">AC-90</option>
            </select>

            <input
              style={s.input}
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button style={s.button} onClick={refreshActivity}>Refresh</button>
          </div>

          {filteredHistory.length === 0 ? (
            <div style={s.empty}>
              No recent activity found.
              <br />
              Questions asked in AI Assistant will appear here.
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={s.table}>
                <thead>
                  <tr>
                    <th style={s.th}>Machine</th>
                    <th style={s.th}>Question</th>
                    <th style={s.th}>Date & Time</th>
                    <th style={s.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHistory.map((item, index) => (
                    <tr key={item.id || `${item.createdAt}-${index}`}>
                      <td style={s.td}>
                        <span style={s.badge}>{item.machine || "Unknown"}</span>
                      </td>
                      <td style={s.td}>{item.question || "No question"}</td>
                      <td style={s.td}>
                        {item.createdAt ? new Date(item.createdAt).toLocaleString() : "Unavailable"}
                      </td>
                      <td style={s.td}>{item.answer ? "Answered" : "Pending"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default SupervisorDashboard;
