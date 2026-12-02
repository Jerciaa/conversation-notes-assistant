import { useState } from "react";
import { apiRequest } from "../api";

const DEMO_DOCTORS = [
  {
    name: "Dr. Anjali Rao",
    specialty: "Primary Care",
    email: "dr.anjali@clinic.demo",
    password: "DemoPass123!",
  },
  {
    name: "Dr. Vikram Nair",
    specialty: "Internal Medicine",
    email: "dr.vikram@clinic.demo",
    password: "DemoPass123!",
  },
];

const DEMO_PATIENTS = [
  { code: "PAT-101", name: "Rahul Sharma", email: "rahul.sharma@patient.demo", password: "DemoPass123!" },
  { code: "PAT-102", name: "Meera Krishnan", email: "meera.krishnan@patient.demo", password: "DemoPass123!" },
  { code: "PAT-103", name: "Arjun Menon", email: "arjun.menon@patient.demo", password: "DemoPass123!" },
  { code: "PAT-104", name: "Priya Nair", email: "priya.nair@patient.demo", password: "DemoPass123!" },
  { code: "PAT-105", name: "Suresh Iyer", email: "suresh.iyer@patient.demo", password: "DemoPass123!" },
  { code: "PAT-106", name: "Kavita Desai", email: "kavita.desai@patient.demo", password: "DemoPass123!" },
];

export default function LoginView({ onLogin }) {
  const [portalRole, setPortalRole] = useState("clinician");
  const [email, setEmail] = useState(DEMO_DOCTORS[0].email);
  const [password, setPassword] = useState(DEMO_DOCTORS[0].password);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function switchPortalRole(role) {
    setPortalRole(role);
    setError("");
    if (role === "clinician") {
      setEmail(DEMO_DOCTORS[0].email);
      setPassword(DEMO_DOCTORS[0].password);
    } else {
      setEmail(DEMO_PATIENTS[0].email);
      setPassword(DEMO_PATIENTS[0].password);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const userProfile = data.role === "patient" ? data.patient : data.provider;
      onLogin(data.token, data.role, userProfile);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const isPatient = portalRole === "patient";

  return (
    <div
      className="auth-shell"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
        padding: "1.5rem",
        boxSizing: "border-box",
      }}
    >
      <div
        className="auth-card"
        style={{
          width: "100%",
          maxWidth: isPatient ? "540px" : "460px",
          background: "#ffffff",
          borderRadius: "16px",
          padding: "2rem",
          boxShadow: "0 12px 32px rgba(15, 23, 42, 0.08)",
          border: "1px solid #e2e8f0",
          boxSizing: "border-box",
          transition: "max-width 0.2s ease",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1.4rem" }}>
          <h1
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "#0f172a",
              marginTop: 0,
              marginBottom: "0.35rem",
            }}
          >
            Conversation Notes Assistant
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "0.88rem",
              color: "#64748b",
            }}
          >
            {isPatient
              ? "Patient Portal — Join live calls, view summaries & manage consent"
              : "Clinician Workspace — Ambient SOAP notes & live consultations"}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.4rem",
            background: "#f1f5f9",
            padding: "0.3rem",
            borderRadius: "10px",
            marginBottom: "1.25rem",
          }}
        >
          <button
            type="button"
            onClick={() => switchPortalRole("clinician")}
            style={{
              padding: "0.6rem",
              borderRadius: "8px",
              border: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
              background: !isPatient ? "#ffffff" : "transparent",
              color: !isPatient ? "#2563eb" : "#475569",
              boxShadow: !isPatient ? "0 1px 4px rgba(0, 0, 0, 0.08)" : "none",
            }}
          >
            Clinician
          </button>
          <button
            type="button"
            onClick={() => switchPortalRole("patient")}
            style={{
              padding: "0.6rem",
              borderRadius: "8px",
              border: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
              background: isPatient ? "#ffffff" : "transparent",
              color: isPatient ? "#2563eb" : "#475569",
              boxShadow: isPatient ? "0 1px 4px rgba(0, 0, 0, 0.08)" : "none",
            }}
          >
            Patient
          </button>
        </div>

        {error && (
          <div className="alert alert-error" style={{ marginBottom: "1rem" }}>
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="form-stack"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.95rem",
            width: "100%",
          }}
        >
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem",
              fontSize: "0.86rem",
              fontWeight: 600,
              color: "#334155",
              width: "100%",
            }}
          >
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.65rem 0.8rem",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "0.92rem",
                boxSizing: "border-box",
              }}
            />
          </label>

          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem",
              fontSize: "0.86rem",
              fontWeight: 600,
              color: "#334155",
              width: "100%",
            }}
          >
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.65rem 0.8rem",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "0.92rem",
                boxSizing: "border-box",
              }}
            />
          </label>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "0.25rem",
              padding: "0.72rem",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "0.95rem",
              boxSizing: "border-box",
            }}
          >
            {loading
              ? "Signing in..."
              : isPatient
              ? "Sign In to Patient Portal"
              : "Sign In to Workspace"}
          </button>
        </form>

        <div
          style={{
            marginTop: "1.35rem",
            paddingTop: "1.05rem",
            borderTop: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              fontSize: "0.76rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              color: "#64748b",
              marginBottom: "0.6rem",
            }}
          >
            {isPatient ? "Quick-Fill Demo Patient Account" : "Quick-Fill Demo Clinician Account"}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "0.55rem",
            }}
          >
            {!isPatient
              ? DEMO_DOCTORS.map((doc) => {
                  const isSelected = email === doc.email;
                  return (
                    <button
                      key={doc.email}
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        setEmail(doc.email);
                        setPassword(doc.password);
                      }}
                      style={{
                        width: "100%",
                        minWidth: 0,
                        textAlign: "left",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        justifyContent: "center",
                        gap: "0.15rem",
                        padding: "0.55rem 0.7rem",
                        borderRadius: "8px",
                        border: isSelected ? "1.5px solid #2563eb" : "1px solid #e2e8f0",
                        background: isSelected ? "#eff6ff" : "#f8fafc",
                        boxSizing: "border-box",
                      }}
                    >
                      <strong
                        style={{
                          fontSize: "0.82rem",
                          color: "#0f172a",
                          width: "100%",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {doc.name}
                      </strong>
                      <span
                        style={{
                          fontSize: "0.73rem",
                          color: "#64748b",
                          width: "100%",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {doc.email}
                      </span>
                    </button>
                  );
                })
              : DEMO_PATIENTS.map((p) => {
                  const isSelected = email === p.email;
                  return (
                    <button
                      key={p.code}
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        setEmail(p.email);
                        setPassword(p.password);
                      }}
                      style={{
                        width: "100%",
                        minWidth: 0,
                        textAlign: "left",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        justifyContent: "center",
                        gap: "0.15rem",
                        padding: "0.55rem 0.7rem",
                        borderRadius: "8px",
                        border: isSelected ? "1.5px solid #2563eb" : "1px solid #e2e8f0",
                        background: isSelected ? "#eff6ff" : "#f8fafc",
                        boxSizing: "border-box",
                      }}
                    >
                      <strong
                        style={{
                          fontSize: "0.82rem",
                          color: "#0f172a",
                          width: "100%",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {p.code}: {p.name}
                      </strong>
                      <span
                        style={{
                          fontSize: "0.73rem",
                          color: "#64748b",
                          width: "100%",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {p.email}
                      </span>
                    </button>
                  );
                })}
          </div>
        </div>
      </div>
    </div>
  );
}