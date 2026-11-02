import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function MachineSelection() {
  const navigate = useNavigate();

  const [machines, setMachines] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState("");

  useEffect(() => {
    function loadMachines() {
      const savedMachines = JSON.parse(
        localStorage.getItem("manualMindMachines") || "[]"
      );

      setMachines(savedMachines);

      setSelectedMachine((current) =>
        savedMachines.some((machine) => machine.id === current)
          ? current
          : ""
      );
    }

    loadMachines();

    window.addEventListener("storage", loadMachines);

    return () => {
      window.removeEventListener("storage", loadMachines);
    };
  }, []);

  function continueToAssistant() {
    const machine = machines.find(
      (item) => item.id === selectedMachine
    );

    if (!machine) {
      return;
    }

    sessionStorage.setItem(
      "manualMindSelectedMachine",
      JSON.stringify(machine)
    );

    navigate("/assistant");
  }

  return (
    <div className="machine-page">
      <header className="machine-header">
        <button
          className="machine-brand"
          onClick={() => navigate("/machines")}
        >
          <span className="machine-brand-icon">M</span>

          <span>
            <strong>Manual Mind</strong>
            <small>Manufacturing Intelligence</small>
          </span>
        </button>

        <button
          className="machine-back-button"
          onClick={() => navigate("/login")}
        >
          Sign out ↗
        </button>
      </header>

      <main className="machine-content">
        <div className="machine-eyebrow">
          WORKSPACE / MACHINE SELECTION
        </div>

        <h1>Select your machine</h1>

        <p className="machine-subtitle">
          Choose the machine you are working with. Manual Mind will use
          your selection to help keep answers relevant to its documentation.
        </p>

        <div className="machine-section-heading">
          <div>
            <h2>Available machines</h2>

            <p>
              {machines.length} registered{" "}
              {machines.length === 1 ? "machine" : "machines"}
            </p>
          </div>

          <span className="machine-section-icon">⚙</span>
        </div>

        {machines.length === 0 ? (
          <section className="machine-empty-state">
            <div className="machine-empty-icon">⚙</div>

            <h2>No machines available yet</h2>

            <p>
              Your administrator hasn't registered any machines.
              Register a machine in the Administrator Dashboard
              before continuing.
            </p>

            <button
              className="machine-primary-button"
              onClick={() => navigate("/admin")}
            >
              Go to Administrator Dashboard
            </button>
          </section>
        ) : (
          <>
            <div className="machine-grid">
              {machines.map((machine) => {
                const isSelected = selectedMachine === machine.id;

                return (
                  <button
                    type="button"
                    key={machine.id}
                    className={`machine-card ${
                      isSelected ? "selected" : ""
                    }`}
                    onClick={() => setSelectedMachine(machine.id)}
                    aria-pressed={isSelected}
                  >
                    <div className="machine-card-top">
                      <div className="machine-card-icon">⚙</div>

                      <span
                        className={`machine-radio ${
                          isSelected ? "checked" : ""
                        }`}
                      >
                        {isSelected ? "✓" : ""}
                      </span>
                    </div>

                    <h3>{machine.name}</h3>

                    <span className="machine-id-label">
                      {machine.id}
                    </span>

                    <p>{machine.description}</p>

                    <div className="machine-card-footer">
                      <span>Registered machine</span>

                      <span>
                        {isSelected ? "Selected ✓" : "Select →"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="machine-continue">
              <p>
                {selectedMachine
                  ? "Your selected machine will be passed to the assistant."
                  : "Select a machine to continue."}
              </p>

              <button
                className="machine-primary-button"
                disabled={!selectedMachine}
                onClick={continueToAssistant}
              >
                Ask Manual Mind →
              </button>
            </div>
          </>
        )}

        <div className="machine-notice">
          <span>ⓘ</span>

          <p>
            Select the correct machine before asking a question.
            Answers must be checked against that machine's approved manuals.
          </p>
        </div>
      </main>

      <footer className="machine-footer">
        <span>Manual Mind · Manufacturing Intelligence</span>
        <span>Frontend prototype</span>
      </footer>
    </div>
  );
}