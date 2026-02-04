import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const PatientDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const userName = localStorage.getItem("userName") || "User";

  const actions = [
    {
      title: "Find Doctors",
      desc: "Book confirmed appointments",
      icon: "👨‍⚕️",
      color: "#eef2ff",
      path: "/find-doctors",
    },
    {
      title: "Video Consult",
      desc: "Connect within 60 seconds",
      icon: "📹",
      color: "#fff7ed",
      path: "/video-consult",
    },
    {
      title: "Medicines",
      desc: "Essentials at your doorstep",
      icon: "💊",
      color: "#f0fdf4",
      path: "/medicines",
    },
    {
      title: "Lab Tests",
      desc: "Sample pickup from home",
      icon: "🔬",
      color: "#fdf2f8",
      path: "/lab-tests",
    },
    {
      title: "Health Vault",
      desc: "Securely store medical records",
      icon: "🔐",
      color: "#e0f2fe",
      path: "/health-vault",
    },
    {
      title: "Health Feed",
      desc: "Daily tips for a better life",
      icon: "📰",
      color: "#fef3c7",
      path: "/health-feed",
    },
  ];

  return (
    <div style={styles.dashboardContainer}>
      {isSidebarOpen && (
        <div style={styles.overlay} onClick={() => setSidebarOpen(false)}></div>
      )}

      <aside
        style={{
          ...styles.sidebar,
          transform: isSidebarOpen ? "translateX(0)" : "translateX(-100%)",
        }}
      >
        <div style={styles.sidebarHeader}>
          <div style={styles.sidebarLogo}>✚ Healthcare</div>
          <button style={styles.closeBtn} onClick={() => setSidebarOpen(false)}>
            ✕
          </button>
        </div>
        <div style={styles.sidebarMenu}>
          <div style={styles.menuItemActive}>🏠 Dashboard</div>
          <div
            style={styles.menuItem}
            onClick={() => navigate("/my-appointments")}
          >
            📅 Appointments
          </div>
          <div style={styles.menuItem} onClick={() => navigate("/profile")}>
            👤 My Profile
          </div>
        </div>
        <button style={styles.sidebarLogout} onClick={() => navigate("/login")}>
          Logout
        </button>
      </aside>

      <main style={styles.mainArea}>
        <div style={styles.topNav}>
          <div style={styles.navLeft}>
            <button style={styles.menuBtn} onClick={() => setSidebarOpen(true)}>
              ☰
            </button>
            <div style={styles.mainLogo}>
              <span style={{ color: "#00bfa5", fontSize: "1.8rem" }}>✚</span>
              <span style={{ marginLeft: "8px", fontWeight: "800" }}>
                HealthCare
              </span>
              <span style={styles.roleTag}>PATIENT</span>
            </div>
          </div>
          <div style={styles.userIcon}>{userName[0].toUpperCase()}</div>
        </div>

        <div style={styles.welcomeSection}>
          <h1 style={styles.greetingText}>
            Hello, <span style={{ color: "#28328c" }}>{userName}</span>! 👋
          </h1>
          <p style={styles.subText}>Find the best healthcare services here.</p>
        </div>

        <div style={styles.gridContainer}>
          {actions.map((action, index) => (
            <div
              key={index}
              style={{ ...styles.actionCard, backgroundColor: action.color }}
              onClick={() => navigate(action.path)}
            >
              <span style={styles.actionIcon}>{action.icon}</span>
              <h3 style={styles.actionTitle}>{action.title}</h3>
              <p style={styles.actionDesc}>{action.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

const styles = {
  dashboardContainer: {
    display: "flex",
    width: "100vw",
    height: "100vh",
    backgroundColor: "#fff",
    position: "relative",
    overflow: "hidden",
  },
  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    bottom: 0,
    width: "280px",
    backgroundColor: "#1a1f4d",
    color: "#fff",
    zIndex: 1000,
    transition: "0.3s ease",
    display: "flex",
    flexDirection: "column",
    padding: "30px 20px",
  },
  sidebarHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "40px",
  },
  sidebarLogo: { fontSize: "1.5rem", fontWeight: "bold", color: "#00bfa5" },
  closeBtn: {
    background: "none",
    border: "none",
    color: "#fff",
    fontSize: "22px",
    cursor: "pointer",
  },
  sidebarMenu: { flex: 1 },
  menuItem: {
    padding: "12px 15px",
    borderRadius: "8px",
    marginBottom: "10px",
    cursor: "pointer",
    opacity: 0.8,
  },
  menuItemActive: {
    padding: "12px 15px",
    borderRadius: "8px",
    marginBottom: "10px",
    backgroundColor: "rgba(255,255,255,0.1)",
    fontWeight: "bold",
  },
  sidebarLogout: {
    padding: "12px",
    backgroundColor: "#ff4757",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 999,
  },
  mainArea: { flex: 1, padding: "20px 40px", overflowY: "auto" },
  topNav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "40px",
    paddingBottom: "15px",
    borderBottom: "1px solid #f0f0f0",
  },
  navLeft: { display: "flex", alignItems: "center", gap: "20px" },
  menuBtn: {
    fontSize: "28px",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#1a1f4d",
  },
  mainLogo: { display: "flex", alignItems: "center", cursor: "pointer" },
  roleTag: {
    fontSize: "0.65rem",
    backgroundColor: "#eef2ff",
    color: "#28328c",
    padding: "2px 8px",
    borderRadius: "10px",
    marginLeft: "10px",
    fontWeight: "bold",
    border: "1px solid #28328c",
  },
  userIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#28328c",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  welcomeSection: { marginBottom: "40px" },
  greetingText: { fontSize: "2.8rem", fontWeight: "800", margin: 0 },
  subText: { color: "#777", fontSize: "1.1rem" },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "30px",
  },
  actionCard: {
    padding: "35px",
    borderRadius: "24px",
    cursor: "pointer",
    transition: "0.2s",
  },
  actionIcon: { fontSize: "3.2rem", display: "block", marginBottom: "15px" },
  actionTitle: { fontSize: "1.3rem", fontWeight: "700", margin: "0 0 10px" },
  actionDesc: { color: "#666", margin: 0 },
};

export default PatientDashboard;
