import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  // Load registered machines from localStorage.
  const [machines, setMachines] = useState(() =>
    JSON.parse(localStorage.getItem("manualMindMachines") || "[]")
  );

  // Load registered manuals from localStorage.
  const [manuals, setManuals] = useState(() =>
    JSON.parse(localStorage.getItem("manualMindManuals") || "[]")
  );

  const [machineForm, setMachineForm] = useState({
    id: "",
    name: "",
    description: "",
  });

  const [manualForm, setManualForm] = useState({
    name: "",
    machine: "",
    documentId: "",
    revision: "1.0",
    file: null,
  });

  const [message, setMessage] = useState("");

  function registerMachine(event) {
    event.preventDefault();

    const machineId = machineForm.id.trim();
    const machineName = machineForm.name.trim();

    const exists = machines.some(
      (machine) => machine.id.toLowerCase() === machineId.toLowerCase()
    );

    if (exists) {
      setMessage("A machine with this ID already exists.");
      return;
    }

    const newMachine = {
      id: machineId,
      name: machineName,
      description: machineForm.description.trim(),
    };

    const updatedMachines = [...machines, newMachine];

    setMachines(updatedMachines);

    localStorage.setItem(
      "manualMindMachines",
      JSON.stringify(updatedMachines)
    );

    setMachineForm({
      id: "",
      name: "",
      description: "",
    });

    setMessage(`${machineName} registered successfully.`);
  }

  function registerManual(event) {
    event.preventDefault();

    if (machines.length === 0) {
      setMessage("Please register a machine before adding a manual.");
      return;
    }

    if (!manualForm.file) {
      setMessage("Please select a PDF file.");
      return;
    }

    const documentId = manualForm.documentId.trim();

    const exists = manuals.some(
      (manual) =>
        manual.documentId.toLowerCase() === documentId.toLowerCase()
    );

    if (exists) {
      setMessage("A manual with this document ID already exists.");
      return;
    }

    const newManual = {
      name: manualForm.name.trim(),
      machine: manualForm.machine,
      documentId,
      revision: manualForm.revision.trim(),
      fileName: manualForm.file.name,
    };

    const updatedManuals = [...manuals, newManual];

    setManuals(updatedManuals);

    localStorage.setItem(
      "manualMindManuals",
      JSON.stringify(updatedManuals)
    );

    setManualForm({
      name: "",
      machine: machines[0]?.name || "",
      documentId: "",
      revision: "1.0",
      file: null,
    });

    event.target.reset();

    setMessage(
      "Manual added to the demo list. The PDF has not been uploaded to Django."
    );
  }

  const revisionCount = new Set(
    manuals.map((manual) => manual.revision)
  ).size;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-icon">M</div>

          <div>
            <h2>Manual Mind</h2>
            <p>Manufacturing Intelligence</p>
          </div>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <button className="sidebar-link active">
          <span>▦</span> Dashboard
        </button>

        <button
          className="sidebar-link"
          onClick={() =>
            document
              .getElementById("machines-section")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span>⚙</span> Machines
        </button>

        <button
          className="sidebar-link"
          onClick={() =>
            document
              .getElementById("manuals-section")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span>▤</span> Manuals
        </button>

        <div className="sidebar-bottom">
          <div className="admin-user-avatar">A</div>

          <div className="admin-user-info">
            <strong>Administrator</strong>
            <span>System Manager</span>
          </div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="breadcrumb">
              Workspace / Administration
            </span>

            <h1>Administrator Dashboard</h1>

            <p>
              Manage your machines and technical documentation.
            </p>
          </div>

          <button
            className="admin-logout"
            onClick={() => navigate("/login")}
          >
            ↗ Sign out
          </button>
        </header>

        {message && (
          <div className="admin-message" role="status">
            <span>{message}</span>

            <button
              onClick={() => setMessage("")}
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        <section className="admin-stats">
          <article className="stat-card">
            <div className="stat-icon machine-icon">⚙</div>
            <p>Registered Machines</p>
            <h2>{machines.length}</h2>
            <span>Saved in this browser</span>
          </article>

          <article className="stat-card">
            <div className="stat-icon manual-icon">▤</div>
            <p>Registered Manuals</p>
            <h2>{manuals.length}</h2>
            <span>Demo document records</span>
          </article>

          <article className="stat-card">
            <div className="stat-icon revision-icon">✓</div>
            <p>Document Revisions</p>
            <h2>{revisionCount}</h2>
            <span>Distinct revision labels</span>
          </article>
        </section>

        <section className="admin-forms-grid">
          <article className="admin-panel">
            <div className="panel-heading">
              <div>
                <span className="panel-kicker">
                  MACHINE MANAGEMENT
                </span>

                <h2>Register a Machine</h2>

                <p>Add a machine to your workspace.</p>
              </div>

              <span className="panel-symbol">⚙</span>
            </div>

            <form onSubmit={registerMachine} className="admin-form">
              <label htmlFor="machine-id">Machine ID</label>

              <input
                id="machine-id"
                placeholder="e.g. M-HP200"
                value={machineForm.id}
                onChange={(event) =>
                  setMachineForm({
                    ...machineForm,
                    id: event.target.value,
                  })
                }
                required
              />

              <label htmlFor="machine-name">Machine Name</label>

              <input
                id="machine-name"
                placeholder="e.g. HP-200"
                value={machineForm.name}
                onChange={(event) =>
                  setMachineForm({
                    ...machineForm,
                    name: event.target.value,
                  })
                }
                required
              />

              <label htmlFor="machine-description">
                Description
              </label>

              <input
                id="machine-description"
                placeholder="e.g. Hydraulic Press"
                value={machineForm.description}
                onChange={(event) =>
                  setMachineForm({
                    ...machineForm,
                    description: event.target.value,
                  })
                }
                required
              />

              <button
                className="admin-primary-button"
                type="submit"
              >
                + Register Machine
              </button>
            </form>
          </article>

          <article className="admin-panel">
            <div className="panel-heading">
              <div>
                <span className="panel-kicker">
                  DOCUMENT MANAGEMENT
                </span>

                <h2>Add a Technical Manual</h2>

                <p>
                  Associate a PDF with its machine and revision.
                </p>
              </div>

              <span className="panel-symbol">▤</span>
            </div>

            <form onSubmit={registerManual} className="admin-form">
              <label htmlFor="manual-name">Manual Name</label>

              <input
                id="manual-name"
                placeholder="e.g. HP-200 Operations Manual"
                value={manualForm.name}
                onChange={(event) =>
                  setManualForm({
                    ...manualForm,
                    name: event.target.value,
                  })
                }
                required
              />

              <label htmlFor="manual-machine">
                Associated Machine
              </label>

              <select
                id="manual-machine"
                value={manualForm.machine}
                onChange={(event) =>
                  setManualForm({
                    ...manualForm,
                    machine: event.target.value,
                  })
                }
                required
              >
                {machines.map((machine) => (
                  <option key={machine.id} value={machine.name}>
                    {machine.name} — {machine.id}
                  </option>
                ))}
              </select>

              <div className="admin-input-row">
                <div>
                  <label htmlFor="document-id">
                    Document ID
                  </label>

                  <input
                    id="document-id"
                    placeholder="HP-OPS-01"
                    value={manualForm.documentId}
                    onChange={(event) =>
                      setManualForm({
                        ...manualForm,
                        documentId: event.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div>
                  <label htmlFor="manual-revision">
                    Revision
                  </label>

                  <input
                    id="manual-revision"
                    placeholder="1.0"
                    value={manualForm.revision}
                    onChange={(event) =>
                      setManualForm({
                        ...manualForm,
                        revision: event.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <label htmlFor="manual-pdf">PDF Manual</label>

              <input
                id="manual-pdf"
                type="file"
                accept=".pdf,application/pdf"
                onChange={(event) =>
                  setManualForm({
                    ...manualForm,
                    file: event.target.files?.[0] || null,
                  })
                }
                required
              />

              <button
                className="admin-primary-button"
                type="submit"
                disabled={machines.length === 0}
              >
                ↑ Add Manual to Demo
              </button>

              {machines.length === 0 && (
                <small>
                  Register a machine before adding a manual.
                </small>
              )}
            </form>
          </article>
        </section>

        <section
          id="machines-section"
          className="admin-panel table-panel"
        >
          <div className="table-heading">
            <div>
              <span className="panel-kicker">
                EQUIPMENT DIRECTORY
              </span>

              <h2>Registered Machines</h2>
            </div>

            <span className="count-badge">
              {machines.length} machines
            </span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Machine</th>
                  <th>Machine ID</th>
                  <th>Description</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {machines.length === 0 ? (
                  <tr>
                    <td colSpan="4">
                      No machines registered yet.
                    </td>
                  </tr>
                ) : (
                  machines.map((machine) => (
                    <tr key={machine.id}>
                      <td>
                        <strong>{machine.name}</strong>
                      </td>

                      <td>
                        <span className="code-label">
                          {machine.id}
                        </span>
                      </td>

                      <td>{machine.description}</td>

                      <td>
                        <span className="status-badge">
                          ● Registered
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="manuals-section"
          className="admin-panel table-panel"
        >
          <div className="table-heading">
            <div>
              <span className="panel-kicker">
                TECHNICAL LIBRARY
              </span>

              <h2>Registered Manuals</h2>
            </div>

            <span className="count-badge">
              {manuals.length} manuals
            </span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Manual</th>
                  <th>Machine</th>
                  <th>Document ID</th>
                  <th>Revision</th>
                  <th>File</th>
                </tr>
              </thead>

              <tbody>
                {manuals.length === 0 ? (
                  <tr>
                    <td colSpan="5">
                      No manuals registered yet.
                    </td>
                  </tr>
                ) : (
                  manuals.map((manual) => (
                    <tr key={manual.documentId}>
                      <td>
                        <strong>{manual.name}</strong>
                      </td>

                      <td>{manual.machine}</td>

                      <td>
                        <span className="code-label">
                          {manual.documentId}
                        </span>
                      </td>

                      <td>
                        <span className="revision-badge">
                          Rev. {manual.revision}
                        </span>
                      </td>

                      <td className="file-name">
                        {manual.fileName}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="admin-footer">
          <span>
            Manual Mind · Manufacturing Intelligence
          </span>

          <span>
            Frontend prototype · Django integration pending
          </span>
        </footer>
      </main>
    </div>
  );
}