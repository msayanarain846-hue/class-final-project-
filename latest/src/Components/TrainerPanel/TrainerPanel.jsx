import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const initialStudents = [
  { id: 1, name: "Ahmed Raza", phone: "+92-300-1234567", status: "delivered" },
  { id: 2, name: "Fatima Noor", phone: "+92-321-9876543", status: "read" },
  { id: 3, name: "Bilal Hussain", phone: "+92-333-5556677", status: "delivered" },
  { id: 4, name: "Sana Yousuf", phone: "+92-345-7788990", status: "failed" },
];

const statusColor = {
  delivered: { bg: "#EFF6FF", text: "#2563EB" },
  read: { bg: "#F0FDF4", text: "#15803D" },
  failed: { bg: "#FFF1F2", text: "#BE123C" },
};

export default function TrainerPanel() {
  const { logout } = useAuth();
  const [students, setStudents] = useState(initialStudents);
  const [message, setMessage] = useState("");
  const [selected, setSelected] = useState([]);
  const [broadcasts, setBroadcasts] = useState([
    { id: 1, text: "Reminder: Assignment due tomorrow", recipients: 4, time: "09:15 AM" },
    { id: 2, text: "Welcome to Batch 7!", recipients: 4, time: "Yesterday" },
  ]);
  const [sent, setSent] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: "", phone: "" });
  const [toast, setToast] = useState("");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const toggleStudent = (id) => {
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const selectAll = () => {
    setSelected(selected.length === students.length ? [] : students.map(s => s.id));
  };

  const handleSend = () => {
    if (!message.trim() || selected.length === 0) return;
    const newBroadcast = { id: Date.now(), text: message, recipients: selected.length, time: "Just now" };
    setBroadcasts((prev) => [newBroadcast, ...prev]);
    setStudents((prev) => prev.map((s) =>
      selected.includes(s.id) ? { ...s, status: "delivered" } : s
    ));
    setSent(true);
    setTimeout(() => { setSent(false); setMessage(""); setSelected([]); }, 2500);
  };

  const handleAddStudent = () => {
    if (!newStudent.name.trim()) return;
    const added = { id: Date.now(), name: newStudent.name, phone: newStudent.phone || "—", status: "delivered" };
    setStudents((prev) => [...prev, added]);
    setNewStudent({ name: "", phone: "" });
    setShowAddStudent(false);
    showToast(`${added.name} added to your students`);
  };

  const handleRemoveStudent = (id) => {
    const st = students.find(s => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setSelected((prev) => prev.filter((x) => x !== id));
    showToast(`${st.name} removed`);
  };

  return (
    <div style={s.page}>
      {toast && <div style={s.toast}>{toast}</div>}

      {showAddStudent && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <h3 style={s.modalTitle}>Add student</h3>
            <label style={s.label}>Full name</label>
            <input style={s.input} placeholder="e.g. Ali Hassan" value={newStudent.name}
              onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} />
            <label style={s.label}>Phone number</label>
            <input style={s.input} placeholder="+92-300-0000000" value={newStudent.phone}
              onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })} />
            <div style={s.modalBtns}>
              <button style={s.cancelBtn} onClick={() => setShowAddStudent(false)}>Cancel</button>
              <button style={s.saveBtn} onClick={handleAddStudent}>Add student</button>
            </div>
          </div>
        </div>
      )}

      <aside style={s.sidebar}>
        <div style={s.brand}><span style={s.brandDot} /><span style={s.brandName}>Titan SMS</span></div>
        <nav style={s.nav}>
          {[{ icon: "⬛", label: "Overview", active: true }, { icon: "💬", label: "Compose" }, { icon: "📋", label: "Students" }, { icon: "📜", label: "History" }].map((item) => (
            <div key={item.label} style={{ ...s.navItem, ...(item.active ? s.navActive : {}) }}>
              <span>{item.icon}</span><span>{item.label}</span>
            </div>
          ))}
        </nav>
        <div style={s.sbFooter}>
          <div style={s.avatarRow}>
            <div style={{ ...s.avatar, background: "#0EA5E9" }}>T</div>
            <div><div style={s.avName}>Trainer</div><div style={s.avRole}>Batch 5 & 7</div></div>
          </div>
          <button onClick={logout} style={s.logoutBtn}>Sign out</button>
        </div>
      </aside>

      <main style={s.main}>
        <div style={s.header}>
          <div>
            <h1 style={s.pageTitle}>Trainer panel</h1>
            <p style={s.pageSub}>Compose and send messages to your students.</p>
          </div>
        </div>

        <div style={s.grid}>
          {/* Compose */}
          <div style={s.composeCard}>
            <h2 style={s.secTitle}>Compose message</h2>
            <label style={s.label}>Send to</label>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: "#0369A1" }}>{selected.length} of {students.length} selected</span>
              <button style={s.selectAllBtn} onClick={selectAll}>
                {selected.length === students.length ? "Deselect all" : "Select all"}
              </button>
            </div>
            <div style={s.chips}>
              {students.map((st) => (
                <div key={st.id} onClick={() => toggleStudent(st.id)}
                  style={{ ...s.chip, ...(selected.includes(st.id) ? s.chipOn : {}) }}>
                  <div style={{ ...s.chipAv, ...(selected.includes(st.id) ? { background: "#0EA5E9", color: "#fff" } : {}) }}>
                    {st.name[0]}
                  </div>
                  <span style={{ fontSize: 12 }}>{st.name.split(" ")[0]}</span>
                  {selected.includes(st.id) && <span style={{ fontSize: 10, color: "#0EA5E9", fontWeight: 700 }}>✓</span>}
                </div>
              ))}
            </div>

            <label style={s.label}>Message</label>
            <textarea style={s.textarea} placeholder="Write your message here…" value={message}
              onChange={(e) => setMessage(e.target.value)} rows={5} maxLength={160} />
            <div style={s.charCount}>{message.length} / 160</div>

            {sent ? (
              <div style={s.successBanner}>✓ Message sent to {selected.length} student{selected.length > 1 ? "s" : ""}</div>
            ) : (
              <button onClick={handleSend}
                disabled={!message.trim() || selected.length === 0}
                style={{ ...s.sendBtn, opacity: (!message.trim() || selected.length === 0) ? 0.4 : 1, cursor: (!message.trim() || selected.length === 0) ? "not-allowed" : "pointer" }}>
                Send message →
              </button>
            )}
          </div>

          {/* Right column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Students */}
            <div style={s.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <h2 style={s.secTitle}>My students ({students.length})</h2>
                <button style={s.addBtn} onClick={() => setShowAddStudent(true)}>+ Add</button>
              </div>
              {students.map((st) => (
                <div key={st.id} style={s.stRow}>
                  <div style={s.stAv}>{st.name[0]}</div>
                  <div style={{ flex: 1 }}>
                    <div style={s.stName}>{st.name}</div>
                    <div style={s.stPhone}>{st.phone}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ ...s.stBadge, background: statusColor[st.status].bg, color: statusColor[st.status].text }}>
                      {st.status}
                    </span>
                    <button style={s.removeBtn} onClick={() => handleRemoveStudent(st.id)}>✕</button>
                  </div>
                </div>
              ))}
              {students.length === 0 && <div style={s.empty}>No students yet. Add one above.</div>}
            </div>

            {/* Broadcasts */}
            <div style={s.card}>
              <h2 style={{ ...s.secTitle, marginBottom: 12 }}>Recent broadcasts ({broadcasts.length})</h2>
              {broadcasts.map((b) => (
                <div key={b.id} style={s.actRow}>
                  <div style={{ fontSize: 16 }}>💬</div>
                  <div style={{ flex: 1 }}>
                    <div style={s.actText}>{b.text}</div>
                    <div style={s.actMeta}>{b.recipients} recipients · {b.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const s = {
  page: { display: "flex", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", background: "#F0F9FF" },
  toast: { position: "fixed", top: 20, right: 20, background: "#082F49", color: "#fff", padding: "12px 20px", borderRadius: 10, fontSize: 14, zIndex: 9999, fontWeight: 500 },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "#fff", borderRadius: 14, padding: "28px 28px 24px", width: 360, display: "flex", flexDirection: "column", gap: 10 },
  modalTitle: { fontSize: 17, fontWeight: 600, color: "#082F49", marginBottom: 4 },
  label: { display: "block", fontSize: 11, fontWeight: 600, color: "#0369A1", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 7, marginTop: 4 },
  input: { border: "1px solid #BAE6FD", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#082F49", outline: "none", width: "100%", boxSizing: "border-box" },
  modalBtns: { display: "flex", gap: 10, marginTop: 8 },
  cancelBtn: { flex: 1, padding: "10px", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, cursor: "pointer", color: "#64748B" },
  saveBtn: { flex: 1, padding: "10px", background: "#0EA5E9", border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer", color: "#fff", fontWeight: 600 },
  sidebar: { width: 210, background: "#082F49", display: "flex", flexDirection: "column", padding: "24px 0", flexShrink: 0 },
  brand: { display: "flex", alignItems: "center", gap: 10, padding: "0 20px 28px" },
  brandDot: { width: 10, height: 10, borderRadius: "50%", background: "#0EA5E9" },
  brandName: { color: "#fff", fontWeight: 600, fontSize: 16 },
  nav: { flex: 1, display: "flex", flexDirection: "column", gap: 2, padding: "0 12px" },
  navItem: { display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, color: "#7DD3FC", fontSize: 14, cursor: "pointer" },
  navActive: { background: "#0C4A6E", color: "#fff" },
  sbFooter: { padding: "20px 16px 0", borderTop: "1px solid #0C4A6E", marginTop: 24 },
  avatarRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 14 },
  avatar: { width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 15, color: "#fff" },
  avName: { color: "#fff", fontSize: 13, fontWeight: 500 },
  avRole: { color: "#7DD3FC", fontSize: 12 },
  logoutBtn: { width: "100%", padding: "8px", background: "transparent", border: "1px solid #0C4A6E", borderRadius: 8, color: "#7DD3FC", fontSize: 13, cursor: "pointer" },
  main: { flex: 1, padding: "32px 36px", overflowY: "auto" },
  header: { marginBottom: 24 },
  pageTitle: { margin: 0, fontSize: 22, fontWeight: 600, color: "#082F49" },
  pageSub: { margin: "4px 0 0", fontSize: 14, color: "#0369A1" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 },
  composeCard: { background: "#fff", border: "1px solid #BAE6FD", borderRadius: 14, padding: 24 },
  card: { background: "#fff", border: "1px solid #BAE6FD", borderRadius: 14, padding: 20 },
  secTitle: { margin: 0, fontSize: 15, fontWeight: 600, color: "#082F49" },
  selectAllBtn: { fontSize: 12, color: "#0EA5E9", background: "none", border: "none", cursor: "pointer", fontWeight: 500 },
  chips: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  chip: { display: "flex", alignItems: "center", gap: 7, padding: "6px 12px 6px 8px", border: "1px solid #BAE6FD", borderRadius: 20, cursor: "pointer", background: "#F0F9FF" },
  chipOn: { border: "1px solid #0EA5E9", background: "#E0F2FE" },
  chipAv: { width: 22, height: 22, borderRadius: "50%", background: "#BAE6FD", color: "#0369A1", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" },
  textarea: { width: "100%", border: "1px solid #BAE6FD", borderRadius: 10, padding: "12px", fontSize: 14, color: "#082F49", outline: "none", resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" },
  charCount: { textAlign: "right", fontSize: 11, color: "#94A3B8", marginTop: 4, marginBottom: 14 },
  sendBtn: { width: "100%", background: "#0EA5E9", color: "#fff", border: "none", borderRadius: 10, padding: "12px", fontSize: 14, fontWeight: 600 },
  successBanner: { background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 10, padding: "12px 16px", fontSize: 14, color: "#15803D", fontWeight: 500, textAlign: "center" },
  addBtn: { background: "#0EA5E9", color: "#fff", border: "none", borderRadius: 7, padding: "5px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer" },
  stRow: { display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: "1px solid #F0F9FF" },
  stAv: { width: 32, height: 32, borderRadius: "50%", background: "#E0F2FE", color: "#0369A1", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  stName: { fontSize: 13, fontWeight: 500, color: "#082F49" },
  stPhone: { fontSize: 11, color: "#7DD3FC" },
  stBadge: { display: "inline-block", padding: "2px 8px", borderRadius: 12, fontSize: 11, fontWeight: 500 },
  removeBtn: { background: "none", border: "none", color: "#EF4444", cursor: "pointer", fontSize: 13, padding: "2px 6px", borderRadius: 4 },
  actRow: { display: "flex", gap: 10, padding: "9px 0", borderBottom: "1px solid #F0F9FF" },
  actText: { fontSize: 12, color: "#082F49", fontWeight: 500 },
  actMeta: { fontSize: 11, color: "#94A3B8", marginTop: 2 },
  empty: { textAlign: "center", padding: "20px", color: "#94A3B8", fontSize: 13 },
};