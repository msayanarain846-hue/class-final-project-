import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const initialMessages = [
  { id: 1, from: "Sara Khan (Trainer)", preview: "Reminder: Assignment due tomorrow", body: "Hi everyone — just a reminder that your Module 3 assignment is due tomorrow at 11:59 PM. Please submit via the portal. Reach out if you have any questions.", time: "09:15 AM", date: "Today", read: false, tag: "reminder", tagBg: "#FFF7ED", tagTxt: "#C2410C" },
  { id: 2, from: "Sara Khan (Trainer)", preview: "Welcome to Batch 7!", body: "Welcome to Batch 7! We're so excited to have you. Your first live session will be on Monday at 6:00 PM PKT via Zoom. The link will be shared 30 minutes before.", time: "11:30 AM", date: "Yesterday", read: true, tag: "announcement", tagBg: "#EEF2FF", tagTxt: "#4338CA" },
  { id: 3, from: "Admin", preview: "Your profile has been verified", body: "Your Titan SMS student profile has been verified. You now have full access to all course materials and trainer messages.", time: "4:00 PM", date: "Mon", read: true, tag: "system", tagBg: "#F0FDF4", tagTxt: "#15803D" },
  { id: 4, from: "Sara Khan (Trainer)", preview: "Class cancelled — will reschedule", body: "Hi all — unfortunately tonight's class is cancelled due to a scheduling conflict. I'll send a new time within 24 hours. Apologies for the inconvenience.", time: "10:00 AM", date: "Mon", read: false, tag: "update", tagBg: "#FFF1F2", tagTxt: "#BE123C" },
];

export default function StudentInbox() {
  const { logout } = useAuth();
  const [messages, setMessages] = useState(initialMessages);
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const unread = messages.filter((m) => !m.read).length;

  const openMessage = (msg) => {
    setActive(msg.id);
    setMessages((prev) => prev.map((m) => m.id === msg.id ? { ...m, read: true } : m));
  };

  const deleteMessage = (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (active === id) setActive(null);
  };

  const markAllRead = () => {
    setMessages((prev) => prev.map((m) => ({ ...m, read: true })));
  };

  const filtered = messages.filter((m) => {
    const matchFilter = filter === "all" || (filter === "unread" && !m.read);
    const matchSearch = m.from.toLowerCase().includes(search.toLowerCase()) || m.preview.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const activeMsg = messages.find((m) => m.id === active);

  return (
    <div style={s.page}>
      <aside style={s.sidebar}>
        <div style={s.brand}><span style={s.brandDot} /><span style={s.brandName}>Titan SMS</span></div>
        <div style={s.profile}>
          <div style={s.profileAv}>S</div>
          <div style={s.profileName}>Student</div>
          <div style={s.profileRole}>Batch 7</div>
        </div>
        <nav style={s.nav}>
          {[
            { icon: "📬", label: "Inbox", badge: unread, active: true },
            { icon: "📎", label: "Attachments" },
            { icon: "👤", label: "Profile" },
          ].map((item) => (
            <div key={item.label} style={{ ...s.navItem, ...(item.active ? s.navActive : {}) }}>
              <span style={{ fontSize: 15 }}>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge > 0 && <span style={s.navBadge}>{item.badge}</span>}
            </div>
          ))}
        </nav>
        <div style={s.sbFooter}>
          <button onClick={logout} style={s.logoutBtn}>Sign out</button>
        </div>
      </aside>

      {/* Message list */}
      <div style={s.msgList}>
        <div style={s.listHead}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={s.listTitle}>Inbox</span>
            {unread > 0 && (
              <button style={s.markAllBtn} onClick={markAllRead}>Mark all read</button>
            )}
          </div>
          <input style={s.searchInput} placeholder="Search messages…" value={search}
            onChange={(e) => setSearch(e.target.value)} />
          <div style={s.filterRow}>
            {["all", "unread"].map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ ...s.filterBtn, ...(filter === f ? s.filterBtnActive : {}) }}>
                {f === "all" ? `All (${messages.length})` : `Unread (${unread})`}
              </button>
            ))}
          </div>
        </div>

        <div style={{ overflowY: "auto", flex: 1 }}>
          {filtered.length === 0 && (
            <div style={s.emptyList}>No messages found.</div>
          )}
          {filtered.map((msg) => (
            <div key={msg.id} onClick={() => openMessage(msg)}
              style={{ ...s.msgItem, ...(active === msg.id ? s.msgItemActive : {}), ...(!msg.read ? s.msgItemUnread : {}) }}>
              <div style={s.msgAv}>{msg.from[0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...s.msgFrom, fontWeight: msg.read ? 400 : 700 }}>{msg.from}</div>
                <div style={s.msgPreview}>{msg.preview}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={s.msgDate}>{msg.date}</div>
                {!msg.read && <span style={s.unreadDot} />}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div style={s.detail}>
        {activeMsg ? (
          <div>
            <div style={s.detailHeader}>
              <div>
                <div style={s.detailFrom}>{activeMsg.from}</div>
                <div style={s.detailTime}>{activeMsg.date} at {activeMsg.time}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ ...s.tagBadge, background: activeMsg.tagBg, color: activeMsg.tagTxt }}>{activeMsg.tag}</span>
                <button style={s.deleteBtn} onClick={() => deleteMessage(activeMsg.id)}>🗑 Delete</button>
              </div>
            </div>
            <div style={s.detailSubject}>{activeMsg.preview}</div>
            <div style={s.detailBody}>{activeMsg.body}</div>
            <div style={s.detailFooter}>This is a one-way message from your trainer.</div>
          </div>
        ) : (
          <div style={s.emptyDetail}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>📬</div>
            <div style={s.emptyTitle}>Select a message</div>
            <div style={s.emptyText}>Choose a message from your inbox to read it here.</div>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  page: { display: "flex", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", background: "#F8FAFC" },
  sidebar: { width: 200, background: "#1E1B4B", display: "flex", flexDirection: "column", padding: "24px 0 16px", flexShrink: 0 },
  brand: { display: "flex", alignItems: "center", gap: 10, padding: "0 20px 20px" },
  brandDot: { width: 10, height: 10, borderRadius: "50%", background: "#818CF8" },
  brandName: { color: "#fff", fontWeight: 600, fontSize: 16 },
  profile: { textAlign: "center", padding: "14px 20px 18px", borderBottom: "1px solid #312E81" },
  profileAv: { width: 46, height: 46, borderRadius: "50%", background: "#4338CA", color: "#fff", fontSize: 19, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 9px" },
  profileName: { color: "#fff", fontWeight: 600, fontSize: 14 },
  profileRole: { color: "#A5B4FC", fontSize: 12, marginTop: 2 },
  nav: { flex: 1, padding: "14px 12px 0", display: "flex", flexDirection: "column", gap: 2 },
  navItem: { display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, color: "#A5B4FC", fontSize: 14, cursor: "pointer" },
  navActive: { background: "#312E81", color: "#fff" },
  navBadge: { background: "#818CF8", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 10 },
  sbFooter: { padding: "16px 16px 0", borderTop: "1px solid #312E81", marginTop: 16 },
  logoutBtn: { width: "100%", padding: "8px", background: "transparent", border: "1px solid #312E81", borderRadius: 8, color: "#A5B4FC", fontSize: 13, cursor: "pointer" },
  msgList: { width: 300, borderRight: "1px solid #E2E8F0", background: "#fff", display: "flex", flexDirection: "column", flexShrink: 0 },
  listHead: { padding: "16px 14px 10px", borderBottom: "1px solid #F1F5F9" },
  listTitle: { fontSize: 15, fontWeight: 600, color: "#0F172A" },
  markAllBtn: { fontSize: 11, color: "#4338CA", background: "none", border: "none", cursor: "pointer", fontWeight: 500 },
  searchInput: { width: "100%", border: "1px solid #E2E8F0", borderRadius: 8, padding: "7px 10px", fontSize: 12, outline: "none", boxSizing: "border-box", marginBottom: 8 },
  filterRow: { display: "flex", gap: 6 },
  filterBtn: { flex: 1, padding: "5px 8px", border: "1px solid #E2E8F0", borderRadius: 7, fontSize: 11, background: "#F8FAFC", color: "#64748B", cursor: "pointer" },
  filterBtnActive: { background: "#EEF2FF", color: "#4338CA", border: "1px solid #C7D2FE" },
  msgItem: { display: "flex", alignItems: "flex-start", gap: 10, padding: "12px 14px", cursor: "pointer", borderBottom: "1px solid #F8FAFC" },
  msgItemActive: { background: "#EEF2FF" },
  msgItemUnread: { background: "#FAFAFA" },
  msgAv: { width: 34, height: 34, borderRadius: "50%", background: "#E0E7FF", color: "#4338CA", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  msgFrom: { fontSize: 12, color: "#0F172A", marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  msgPreview: { fontSize: 11, color: "#64748B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  msgDate: { fontSize: 10, color: "#94A3B8", marginBottom: 5 },
  unreadDot: { display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#4338CA" },
  emptyList: { padding: "24px", textAlign: "center", fontSize: 13, color: "#94A3B8" },
  detail: { flex: 1, padding: "32px 40px", overflowY: "auto" },
  detailHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 },
  detailFrom: { fontSize: 15, fontWeight: 600, color: "#0F172A" },
  detailTime: { fontSize: 12, color: "#94A3B8", marginTop: 3 },
  tagBadge: { display: "inline-block", padding: "4px 12px", borderRadius: 12, fontSize: 12, fontWeight: 500 },
  deleteBtn: { background: "none", border: "1px solid #FEE2E2", color: "#EF4444", borderRadius: 7, padding: "5px 12px", fontSize: 12, cursor: "pointer" },
  detailSubject: { fontSize: 20, fontWeight: 600, color: "#1E1B4B", marginBottom: 20, lineHeight: 1.4 },
  detailBody: { fontSize: 15, color: "#374151", lineHeight: 1.75, borderLeft: "3px solid #C7D2FE", paddingLeft: 20, marginBottom: 32 },
  detailFooter: { borderTop: "1px solid #F1F5F9", paddingTop: 16, fontSize: 13, color: "#94A3B8", fontStyle: "italic" },
  emptyDetail: { height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", paddingTop: 80 },
  emptyTitle: { fontSize: 16, fontWeight: 600, color: "#0F172A", marginBottom: 8 },
  emptyText: { fontSize: 14, color: "#94A3B8", maxWidth: 260 },
};