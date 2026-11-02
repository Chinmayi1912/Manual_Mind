
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("engineer");
  const [error, setError] = useState("");

  function handleLogin(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    // Save the selected role for route protection
    localStorage.setItem("userRole", role.toLowerCase());

    // Temporary frontend demonstration.
    // Replace with Django authentication later.
    if (role === "admin") {
      navigate("/admin");
    } else if (role === "supervisor") {
      navigate("/supervisor");
    } else {
      navigate("/machines");
    }
  }

  return (
    <main className="login-page">
      <section className="login-brand-panel">
        <div className="login-brand">
          <div className="brand-icon">M</div>
          <span>Manual Mind</span>
        </div>

        <div className="login-hero">
          <span className="login-eyebrow">SMART MANUFACTURING</span>

          <h1>
            The right answer.
            <br />
            From the right manual.
          </h1>

          <p>
            An intelligent assistant for manufacturing engineers.
            Find machine information, explore technical manuals,
            and verify answers with supporting sources.
          </p>

          <div className="login-feature">
            <span>01</span>
            <div>
              <strong>Machine-specific answers</strong>
              <p>Keep equipment information organized.</p>
            </div>
          </div>

          <div className="login-feature">
            <span>02</span>
            <div>
              <strong>Traceable documentation</strong>
              <p>Find the source behind every supported answer.</p>
            </div>
          </div>
        </div>

        <p className="login-footer">
          Manual Mind · Manufacturing Intelligence
        </p>
      </section>

      <section className="login-form-panel">
        <form className="login-form" onSubmit={handleLogin}>
          <span className="login-eyebrow">WELCOME BACK</span>

          <h2>Sign in to your workspace</h2>

          <p className="login-subtitle">
            Enter your details to continue.
          </p>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="username"
          />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />

          <label htmlFor="role">Workspace role (preview only)</label>

          <select
            id="role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
          >
            <option value="engineer">Engineer</option>
            <option value="admin">Administrator</option>
            <option value="supervisor">Supervisor</option>
          </select>

          <button type="submit" className="login-button">
            Sign In <span>→</span>
          </button>

          <p className="login-demo-note">
            Prototype mode: role selection is temporary.
            Real authentication will be handled by Django.
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;
