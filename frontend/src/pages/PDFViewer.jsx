
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PDFViewer() {
  const navigate = useNavigate();

  const [machine, setMachine] = useState("HP-200");
  const [file, setFile] = useState(null);
  const [pdfUrl, setPdfUrl] = useState("");
  const [page, setPage] = useState(1);

  
const handleUpload = (event) => {
  const selectedFile = event.target.files?.[0];

  if (!selectedFile) return;

  if (selectedFile.type !== "application/pdf") {
    alert("Please upload a valid PDF file.");
    event.target.value = "";
    return;
  }

  const url = URL.createObjectURL(selectedFile);

  setFile(selectedFile);
  setPdfUrl(url);
  setPage(1);
};

  return (
    <div style={styles.page}>
      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>
          MANUAL<span style={{ color: "#3995ed" }}>MIND</span>
        </h2>

        <p style={styles.menuTitle}>WORKSPACE</p>

        <button style={styles.nav} onClick={() => navigate("/assistant")}>
          🤖 AI Assistant
        </button>

        <button style={styles.nav} onClick={() => navigate("/machines")}>
          ⚙️ Machines
        </button>

        <button style={styles.activeNav}>
          📄 PDF Viewer
        </button>

        <button style={styles.nav} onClick={() => navigate("/history")}>
          📚 History
        </button>

        <button
          style={styles.logout}
          onClick={() => navigate("/login")}
        >
          ↪ Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>PDF Source Viewer</h1>
            <p style={styles.subtitle}>
              Access and review technical machine manuals.
            </p>
          </div>

          <select
            style={styles.machineSelect}
            value={machine}
            onChange={(event) => {
              setMachine(event.target.value);
              setFile(null);
              setPage(1);
            }}
          >
            <option value="HP-200">HP-200</option>
            <option value="AC-90">AC-90</option>
          </select>
        </header>

        {/* DOCUMENT DETAILS */}
        <section style={styles.documentCard}>
          <div>
            <h3 style={styles.documentName}>
              {file ? file.name : "No document selected"}
            </h3>
            <p style={styles.documentSubtitle}>
              Machine: {machine}
            </p>
          </div>

          <label style={styles.uploadButton}>
            + Upload PDF
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleUpload}
              style={{ display: "none" }}
            />
          </label>
        </section>

        {/* PDF VIEWER */}
        <section style={styles.viewer}>
          <div style={styles.toolbar}>
            <strong>DOCUMENT PREVIEW</strong>

            {pdfUrl && (
              <div style={styles.pageControls}>
                <button
                  style={styles.pageButton}
                  disabled={page <= 1}
                  onClick={() => setPage((previous) => Math.max(1, previous - 1))}
                >
                  ← Previous
                </button>

                <span style={styles.pageNumber}>
                  Page {page}
                </span>

                <button
                  style={styles.pageButton}
                  onClick={() => setPage((previous) => previous + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </div>

          <div style={styles.preview}>
            {pdfUrl ? (
              <iframe
                key={`${pdfUrl}-${page}`}
                src={`${pdfUrl}#page=${page}&toolbar=1`}
                title="PDF Manual Viewer"
                style={styles.iframe}
              />
            ) : (
              <div style={styles.emptyState}>
                <div style={styles.pdfIcon}>📄</div>

                <h2>No PDF uploaded</h2>

                <p>
                  Upload the {machine} technical manual to view
                  its contents here.
                </p>

                <label style={styles.uploadButton}>
                  Choose PDF File
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleUpload}
                    style={{ display: "none" }}
                  />
                </label>
              </div>
            )}
          </div>
        </section>

        <p style={styles.footer}>
          MANUALMIND | Technical Documentation System
        </p>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    background: "#0b1220",
    color: "#e8eef8",
    fontFamily: "Arial, sans-serif",
  },

  sidebar: {
    width: "230px",
    flexShrink: 0,
    padding: "28px 18px",
    background: "#101b2c",
    borderRight: "1px solid #263449",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  },

  logo: {
    fontSize: "21px",
    letterSpacing: "1px",
    marginBottom: "45px",
  },

  menuTitle: {
    color: "#71839c",
    fontSize: "11px",
    letterSpacing: "2px",
  },

  nav: {
    background: "transparent",
    border: "none",
    color: "#aab8ca",
    textAlign: "left",
    padding: "14px 12px",
    marginTop: "8px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },

  activeNav: {
    background: "#203b5e",
    border: "1px solid #31577f",
    color: "#75baff",
    textAlign: "left",
    padding: "14px 12px",
    marginTop: "8px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },

  logout: {
    marginTop: "auto",
    background: "transparent",
    border: "none",
    color: "#aab8ca",
    textAlign: "left",
    padding: "14px 12px",
    cursor: "pointer",
  },

  main: {
    flex: 1,
    minWidth: 0,
    padding: "35px 40px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "28px",
  },

  heading: {
    fontSize: "27px",
    margin: 0,
  },

  subtitle: {
    color: "#8293a9",
    fontSize: "14px",
  },

  machineSelect: {
    background: "#172538",
    color: "white",
    border: "1px solid #354a63",
    borderRadius: "8px",
    padding: "12px 16px",
    fontSize: "14px",
  },

  documentCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    background: "#142237",
    border: "1px solid #293d56",
    padding: "16px 22px",
    borderRadius: "12px",
    marginBottom: "20px",
  },

  documentName: {
    fontSize: "16px",
    margin: "0 0 6px",
  },

  documentSubtitle: {
    color: "#8293a9",
    fontSize: "13px",
    margin: 0,
  },

  uploadButton: {
    background: "#2878cf",
    color: "white",
    padding: "12px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    display: "inline-block",
    fontSize: "13px",
    fontWeight: "bold",
  },

  viewer: {
    border: "1px solid #293d56",
    background: "#101c2d",
    borderRadius: "12px",
    overflow: "hidden",
  },

  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    padding: "16px 20px",
    borderBottom: "1px solid #293d56",
    fontSize: "12px",
    color: "#9aabc0",
  },

  pageControls: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  pageButton: {
    background: "#203b5e",
    border: "1px solid #365577",
    color: "white",
    borderRadius: "6px",
    padding: "8px 12px",
    cursor: "pointer",
  },

  pageNumber: {
    color: "#e8eef8",
  },

  preview: {
    height: "calc(100vh - 330px)",
    minHeight: "400px",
    background: "#202a38",
  },

  iframe: {
    width: "100%",
    height: "100%",
    border: "none",
  },

  emptyState: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "20px",
    boxSizing: "border-box",
  },

  pdfIcon: {
    fontSize: "48px",
  },

  footer: {
    color: "#71839c",
    fontSize: "12px",
    textAlign: "center",
    marginTop: "20px",
  },
};

export default PDFViewer;
