import { useAuth } from "../context/AuthContext";

const roles = [
  {
    role: "admin",
    label: "Admin",
    description: "Manage users, monitor activity, oversee all SMS operations.",
    icon: "⬛",
    accent: "#6366F1",
    bg: "#EEF2FF",
    border: "#C7D2FE",
  },
  {
    role: "trainer",
    label: "Trainer",
    description: "Compose messages and communicate directly with your students.",
    icon: "🎓",
    accent: "#0EA5E9",
    bg: "#E0F2FE",
    border: "#BAE6FD",
  },
  {
    role: "student",
    label: "Student",
    description: "View messages from your trainers and stay up to date.",
    icon: "📚",
    accent: "#4338CA",
    bg: "#EEF2FF",
    border: "#C7D2FE",
  },
];

export default function Login() {
  const { login } = useAuth();

  return (
    <div style={styles.page}>
      <div style={styles.panel}>
        {/* Logo */}
        <div style={styles.logoRow}>
          <div style={styles.logoDot} />
          <span style={styles.logoText}>Titan SMS</span>
        </div>

        <h1 style={styles.heading}>Welcome back</h1>
        <p style={styles.subheading}>Choose your role to continue. This is a demo environment.</p>

        <div style={styles.roleGrid}>
          {roles.map((r) => (
            <button
              key={r.role}
              onClick={() => login(r.role)}
              style={{ ...styles.roleCard, borderColor: r.border, background: r.bg }}
            >
              <div style={{ ...styles.roleIcon, background: r.accent }}>{r.icon}</div>
              <div style={{ ...styles.roleLabel, color: r.accent }}>{r.label}</div>
              <div style={styles.roleDesc}>{r.description}</div>
              <div style={{ ...styles.roleArrow, color: r.accent }}>Enter →</div>
            </button>
          ))}
        </div>

        <div style={styles.footer}>
          Titan SMS · Secure messaging for education
        </div>
      </div>

      {/* Decorative background */}
      <div style={styles.bgDecor} />
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Inter', system-ui, sans-serif",
    background: "linear-gradient(135deg, #1E1B4B 0%, #0F172A 60%, #082F49 100%)",
    padding: "24px",
    position: "relative",
    overflow: "hidden",
  },
  bgDecor: {
    position: "absolute",
    top: -200,
    right: -200,
    width: 600,
    height: 600,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  panel: {
    background: "#fff",
    borderRadius: 20,
    padding: "40px 36px 32px",
    width: "100%",
    maxWidth: 480,
    boxShadow: "0 24px 80px rgba(0,0,0,0.35)",
    position: "relative",
    zIndex: 1,
  },
  logoRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 28 },
  logoDot: { width: 12, height: 12, borderRadius: "50%", background: "#6366F1" },
  logoText: { fontSize: 16, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.3px" },
  heading: { margin: "0 0 6px", fontSize: 26, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.5px" },
  subheading: { margin: "0 0 28px", fontSize: 14, color: "#64748B", lineHeight: 1.6 },
  roleGrid: { display: "flex", flexDirection: "column", gap: 12 },
  roleCard: {
    display: "block",
    width: "100%",
    textAlign: "left",
    border: "1.5px solid",
    borderRadius: 14,
    padding: "16px 18px",
    cursor: "pointer",
    transition: "transform 0.15s, box-shadow 0.15s",
  },
  roleIcon: { width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, marginBottom: 10, color: "#fff" },
  roleLabel: { fontSize: 15, fontWeight: 700, marginBottom: 4 },
  roleDesc: { fontSize: 13, color: "#475569", lineHeight: 1.5, marginBottom: 10 },
  roleArrow: { fontSize: 13, fontWeight: 600 },
  footer: { textAlign: "center", fontSize: 12, color: "#94A3B8", marginTop: 24 },
};
