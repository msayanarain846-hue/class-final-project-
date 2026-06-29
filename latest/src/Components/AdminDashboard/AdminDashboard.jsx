import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const roleColor = {
  trainer: { bg: "#EEF2FF", text: "#4338CA" },
  student: { bg: "#F0FDF4", text: "#15803D" },
};

const initialUsers = [
  { id: 1, name: "Sara Khan", role: "trainer", status: "active", messages: 312 },
  { id: 2, name: "Ahmed Raza", role: "student", status: "active", messages: 89 },
  { id: 3, name: "Fatima Malik", role: "trainer", status: "inactive", messages: 204 },
  { id: 4, name: "Usman Ali", role: "student", status: "active", messages: 57 },
  { id: 5, name: "Zara Siddiqui", role: "student", status: "active", messages: 143 },
];

export default function AdminDashboard() {
  const { logout } = useAuth();
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [newUser, setNewUser] = useState({ name: "", role: "student", status: "active" });
  const [toast, setToast] = useState("");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === "all" || u.role === filterRole;
    return matchSearch && matchRole;
  });

  const handleAdd = () => {
    if (!newUser.name.trim()) return;
    const added = { ...newUser, id: Date.now(), messages: 0 };
    setUsers((prev) => [...prev, added]);
    setNewUser({ name: "", role: "student", status: "active" });
    setShowAddModal(false);
    showToast(`${added.name} added successfully`);
  };

  const handleRemove = (id) => {
    const user = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    showToast(`${user.name} removed`);
  };

  const handleEdit = (user) => { setEditUser({ ...user }); };

  const handleSaveEdit = () => {
    setUsers((prev) => prev.map((u) => u.id === editUser.id ? editUser : u));
    showToast(`${editUser.name} updated`);
    setEditUser(null);
  };

  const handleToggleStatus = (id) => {
    setUsers((prev) => prev.map((u) =>
      u.id === id ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u
    ));
  };

  const trainers = users.filter((u) => u.role === "trainer").length;
  const students = users.filter((u) => u.role === "student").length;
  const totalMsgs = users.reduce((a, u) => a + u.messages, 0);

  return (
    <div style={s.page}>
      {/* Toast */}
      {toast && <div style={s.toast}>{toast}</div>}

      {/* Add User Modal */}
      {showAddModal && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <h3 style={s.modalTitle}>Add new user</h3>
            <label style={s.label}>Full name</label>
            <input style={s.input} placeholder="e.g. Ali Hassan" value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} />
            <label style={s.label}>Role</label>
            <select style={s.input} value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
              <option value="student">Student</option>
              <option value="trainer">Trainer</option>
            </select>
            <label style={s.label}>Status</label>
            <select style={s.input} value={newUser.status}
              onChange={(e) => setNewUser({ ...newUser, status: e.target.value })}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <div style={s.modalBtns}>
              <button style={s.cancelBtn} onClick={() => setShowAddModal(false)}>Cancel</button>
              <button style={s.saveBtn} onClick={handleAdd}>Add user</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editUser && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <h3 style={s.modalTitle}>Edit user</h3>
            <label style={s.label}>Full name</label>
            <input style={s.input} value={editUser.name}
              onChange={(e) => setEditUser({ ...editUser, name: e.target.value })} />
            <label style={s.label}>Role</label>
            <select style={s.input} value={editUser.role}
              onChange={(e) => setEditUser({ ...editUser, role: e.target.value })}>
              <option value="student">Student</option>
              <option value="trainer">Trainer</option>
            </select>
            <label style={s.label}>Status</label>
            <select style={s.input} value={editUser.status}
              onChange={(e) => setEditUser({ ...editUser, status: e.target.value })}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <div style={s.modalBtns}>
              <button style={s.cancelBtn} onClick={() => setEditUser(null)}>Cancel</button>
              <button style={s.saveBtn} onClick={handleSaveEdit}>Save changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside style={s.sidebar}>
        <div style={s.brand}><span style={s.brandDot} /><span style={s.brandName}>Titan SMS</span></div>
        <nav style={s.nav}>
          {[{ icon: "⬛", label: "Dashboard", active: true }, { icon: "👥", label: "Users" }, { icon: "💬", label: "Messages" }, { icon: "📊", label: "Reports" }, { icon: "⚙️", label: "Settings" }].map((item) => (
            <div key={item.label} style={{ ...s.navItem, ...(item.active ? s.navActive : {}) }}>
              <span>{item.icon}</span><span>{item.label}</span>
            </div>
          ))}
        </nav>
        <div style={s.sbFooter}>
          <div style={s.avatarRow}>
            <div style={s.avatar}>A</div>
            <div><div style={s.avName}>Admin</div><div style={s.avRole}>System Admin</div></div>
          </div>
          <button onClick={logout} style={s.logoutBtn}>Sign out</button>
        </div>
      </aside>

      {/* Main */}
      <main style={s.main}>
        <div style={s.header}>
          <div>
            <h1 style={s.pageTitle}>Dashboard</h1>
            <p style={s.pageSub}>Manage users and monitor activity.</p>
          </div>
          <button style={s.primaryBtn} onClick={() => setShowAddModal(true)}>+ Add user</button>
        </div>

        {/* Stats */}
        <div style={s.statsGrid}>
          {[
            { icon: "💬", val: totalMsgs.toLocaleString(), label: "Total messages", delta: "All time" },
            { icon: "👥", val: users.length, label: "Total users", delta: `${users.filter(u => u.status === "active").length} active` },
            { icon: "🎓", val: trainers, label: "Trainers", delta: "Registered" },
            { icon: "📚", val: students, label: "Students", delta: "Enrolled" },
          ].map((st) => (
            <div key={st.label} style={s.statCard}>
              <div style={s.statIcon}>{st.icon}</div>
              <div style={s.statVal}>{st.val}</div>
              <div style={s.statLabel}>{st.label}</div>
              <div style={s.statDelta}>{st.delta}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={s.card}>
          <div style={s.cardHead}>
            <h2 style={s.cardTitle}>All users ({users.length})</h2>
            <div style={s.controls}>
              <input style={s.searchInput} placeholder="Search users…" value={search}
                onChange={(e) => setSearch(e.target.value)} />
              <select style={s.select} value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
                <option value="all">All roles</option>
                <option value="trainer">Trainer</option>
                <option value="student">Student</option>
              </select>
            </div>
          </div>
          <table style={s.table}>
            <thead>
              <tr style={s.thead}>
                {["Name", "Role", "Status", "Messages", "Actions"].map((h) => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} style={s.tr}>
                  <td style={s.td}>
                    <div style={s.userCell}>
                      <div style={{ ...s.miniAv, background: roleColor[u.role].bg, color: roleColor[u.role].text }}>{u.name[0]}</div>
                      {u.name}
                    </div>
                  </td>
                  <td style={s.td}><span style={{ ...s.badge, background: roleColor[u.role].bg, color: roleColor[u.role].text }}>{u.role}</span></td>
                  <td style={s.td}>
                    <span onClick={() => handleToggleStatus(u.id)} style={{ ...s.statusPill, background: u.status === "active" ? "#F0FDF4" : "#F8FAFC", color: u.status === "active" ? "#15803D" : "#94A3B8", cursor: "pointer" }}>
                      <span style={{ ...s.dot, background: u.status === "active" ? "#22C55E" : "#94A3B8" }} />
                      {u.status}
                    </span>
                  </td>
                  <td style={s.td}>{u.messages.toLocaleString()}</td>
                  <td style={s.td}>
                    <button style={s.editBtn} onClick={() => handleEdit(u)}>Edit</button>
                    <button style={s.removeBtn} onClick={() => handleRemove(u.id)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div style={s.empty}>No users found. Try a different search.</div>}
        </div>
      </main>
    </div>
  );
}

const s = {
  page: { display: "flex", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", background: "#F8FAFC" },
  toast: { position: "fixed", top: 20, right: 20, background: "#0F172A", color: "#fff", padding: "12px 20px", borderRadius: 10, fontSize: 14, zIndex: 9999, fontWeight: 500 },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "#fff", borderRadius: 14, padding: "28px 28px 24px", width: 380, display: "flex", flexDirection: "column", gap: 10 },
  modalTitle: { fontSize: 17, fontWeight: 600, color: "#0F172A", marginBottom: 4 },
  label: { fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.5px" },
  input: { border: "1px solid #E2E8F0", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#0F172A", outline: "none", width: "100%", boxSizing: "border-box" },
  modalBtns: { display: "flex", gap: 10, marginTop: 8 },
  cancelBtn: { flex: 1, padding: "10px", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, cursor: "pointer", color: "#64748B" },
  saveBtn: { flex: 1, padding: "10px", background: "#6366F1", border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer", color: "#fff", fontWeight: 600 },
  sidebar: { width: 220, background: "#0F172A", display: "flex", flexDirection: "column", padding: "24px 0", flexShrink: 0 },
  brand: { display: "flex", alignItems: "center", gap: 10, padding: "0 20px 28px" },
  brandDot: { width: 10, height: 10, borderRadius: "50%", background: "#6366F1" },
  brandName: { color: "#fff", fontWeight: 600, fontSize: 16 },
  nav: { flex: 1, display: "flex", flexDirection: "column", gap: 2, padding: "0 12px" },
  navItem: { display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, color: "#94A3B8", fontSize: 14, cursor: "pointer" },
  navActive: { background: "#1E293B", color: "#fff" },
  sbFooter: { padding: "20px 16px 0", borderTop: "1px solid #1E293B", marginTop: 24 },
  avatarRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 14 },
  avatar: { width: 36, height: 36, borderRadius: "50%", background: "#6366F1", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 15 },
  avName: { color: "#fff", fontSize: 13, fontWeight: 500 },
  avRole: { color: "#64748B", fontSize: 12 },
  logoutBtn: { width: "100%", padding: "8px", background: "transparent", border: "1px solid #1E293B", borderRadius: 8, color: "#64748B", fontSize: 13, cursor: "pointer" },
  main: { flex: 1, padding: "32px 36px", overflowY: "auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 },
  pageTitle: { margin: 0, fontSize: 22, fontWeight: 600, color: "#0F172A" },
  pageSub: { margin: "4px 0 0", fontSize: 14, color: "#64748B" },
  primaryBtn: { background: "#6366F1", color: "#fff", border: "none", borderRadius: 8, padding: "10px 18px", fontSize: 14, fontWeight: 500, cursor: "pointer" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 },
  statCard: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 12, padding: "20px 20px 16px" },
  statIcon: { fontSize: 22, marginBottom: 12 },
  statVal: { fontSize: 24, fontWeight: 600, color: "#0F172A" },
  statLabel: { fontSize: 13, color: "#64748B", marginTop: 3 },
  statDelta: { fontSize: 12, color: "#22C55E", marginTop: 6, fontWeight: 500 },
  card: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 12, overflow: "hidden" },
  cardHead: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 20px", borderBottom: "1px solid #F1F5F9" },
  cardTitle: { margin: 0, fontSize: 15, fontWeight: 600, color: "#0F172A" },
  controls: { display: "flex", gap: 10 },
  searchInput: { border: "1px solid #E2E8F0", borderRadius: 8, padding: "7px 12px", fontSize: 13, color: "#0F172A", outline: "none", width: 180 },
  select: { border: "1px solid #E2E8F0", borderRadius: 8, padding: "7px 10px", fontSize: 13, color: "#0F172A", outline: "none", background: "#fff" },
  table: { width: "100%", borderCollapse: "collapse" },
  thead: { background: "#F8FAFC" },
  th: { padding: "11px 20px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.5px" },
  tr: { borderTop: "1px solid #F1F5F9" },
  td: { padding: "13px 20px", fontSize: 14, color: "#0F172A", verticalAlign: "middle" },
  userCell: { display: "flex", alignItems: "center", gap: 10 },
  miniAv: { width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, flexShrink: 0 },
  badge: { display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 },
  statusPill: { display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 },
  dot: { width: 6, height: 6, borderRadius: "50%", display: "inline-block" },
  editBtn: { background: "none", border: "none", fontSize: 13, color: "#6366F1", cursor: "pointer", padding: "4px 8px", borderRadius: 6, marginRight: 4 },
  removeBtn: { background: "none", border: "none", fontSize: 13, color: "#EF4444", cursor: "pointer", padding: "4px 8px", borderRadius: 6 },
  empty: { textAlign: "center", padding: "32px", color: "#94A3B8", fontSize: 14 },
};