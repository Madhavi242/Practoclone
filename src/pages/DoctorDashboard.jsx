import React, { useState, useEffect } from "react";

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState("Overview");
  const [appointments, setAppointments] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [prescription, setPrescription] = useState({
    medicines: "",
    advice: "",
  });

  // Live data load cheyadaniki
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("doctorAppointments") || "[]");
    setAppointments(data);
  }, []);

  const handlePrescribe = (e) => {
    e.preventDefault();
    const allPres = JSON.parse(localStorage.getItem("prescriptions") || "[]");
    const newPres = {
      id: `PRE-${Date.now()}`,
      patientName: selectedApp.patientName,
      doctorName: "Dr. Sathish Kumar",
      medicines: prescription.medicines,
      advice: prescription.advice,
      date: new Date().toLocaleDateString(),
    };
    localStorage.setItem(
      "prescriptions",
      JSON.stringify([newPres, ...allPres]),
    );
    alert("Prescription sent successfully!");
    setSelectedApp(null);
  };

  return (
    <div style={styles.wrapper}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>💙 DocPulse</div>
        <nav style={styles.navGroup}>
          <div
            onClick={() => setActiveTab("Overview")}
            style={activeTab === "Overview" ? styles.activeNav : styles.navItem}
          >
            📊 Overview
          </div>
          <div
            onClick={() => setActiveTab("Schedule")}
            style={activeTab === "Schedule" ? styles.activeNav : styles.navItem}
          >
            📅 Schedule
          </div>
          <div
            onClick={() => setActiveTab("Patients")}
            style={activeTab === "Patients" ? styles.activeNav : styles.navItem}
          >
            👥 Patients
          </div>
        </nav>
        <div style={styles.logout}>🚪 Logout</div>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <header style={styles.header}>
          <h2>{activeTab}</h2>
          <div style={styles.drProfile}>
            <span>Dr. Sathish Kumar</span>
            <img
              src="https://t3.ftcdn.net/jpg/02/60/04/09/360_F_260040900_o7K6S399qGNw9NWKBRyVn180viit7rva.jpg"
              style={styles.avatar}
              alt="dr"
            />
          </div>
        </header>

        {selectedApp ? (
          <div style={styles.formCard}>
            <h3>Prescription for {selectedApp.patientName}</h3>
            <form onSubmit={handlePrescribe} style={styles.form}>
              <textarea
                placeholder="Enter Medicines..."
                onChange={(e) =>
                  setPrescription({
                    ...prescription,
                    medicines: e.target.value,
                  })
                }
                style={styles.textarea}
                required
              />
              <textarea
                placeholder="Advice..."
                onChange={(e) =>
                  setPrescription({ ...prescription, advice: e.target.value })
                }
                style={styles.textarea}
              />
              <div style={{ display: "flex", gap: "10px" }}>
                <button type="submit" style={styles.saveBtn}>
                  Send to Patient
                </button>
                <button
                  onClick={() => setSelectedApp(null)}
                  style={styles.cancelBtn}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : activeTab === "Overview" ? (
          <>
            <div style={styles.statsRow}>
              <div
                style={{
                  ...styles.statCard,
                  background: "#4f46e5",
                  color: "#fff",
                }}
              >
                <p>New Appointments</p>
                <h2>{appointments.length}</h2>
              </div>
              <div style={styles.statCard}>
                <p>Today's Earnings</p>
                <h2>
                  ₹
                  {appointments.reduce(
                    (sum, app) => sum + (app.amount || 0),
                    0,
                  )}
                </h2>
              </div>
            </div>

            <div style={styles.tableCard}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.thRow}>
                    <th>Patient</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((app) => (
                    <tr key={app.id} style={styles.tr}>
                      <td>
                        <b>{app.patientName}</b>
                        <br />
                        <small>{app.date}</small>
                      </td>
                      <td>
                        <span style={styles.statusBadge}>{app.status}</span>
                      </td>
                      <td>₹{app.amount}</td>
                      <td>
                        <button
                          onClick={() => setSelectedApp(app)}
                          style={styles.actionBtn}
                        >
                          Prescribe
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div style={styles.tableCard}>
            <h3>{activeTab} coming soon...</h3>
          </div>
        )}
      </main>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    height: "100vh",
    backgroundColor: "#f3f4f9",
    fontFamily: "Inter, sans-serif",
  },
  sidebar: {
    width: "250px",
    backgroundColor: "#fff",
    padding: "30px",
    borderRight: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#4f46e5",
    marginBottom: "40px",
  },
  navGroup: { flex: 1 },
  navItem: {
    padding: "12px 20px",
    cursor: "pointer",
    color: "#64748b",
    borderRadius: "10px",
  },
  activeNav: {
    padding: "12px 20px",
    backgroundColor: "#4f46e5",
    color: "#fff",
    fontWeight: "bold",
    borderRadius: "10px",
  },
  logout: { color: "red", cursor: "pointer", fontWeight: "bold" },
  main: { flex: 1, padding: "40px", overflowY: "auto" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "30px",
  },
  drProfile: { display: "flex", alignItems: "center", gap: "10px" },
  avatar: { width: "40px", height: "40px", borderRadius: "50%" },
  statsRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "30px",
  },
  statCard: {
    padding: "25px",
    backgroundColor: "#fff",
    borderRadius: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.03)",
  },
  tableCard: { backgroundColor: "#fff", padding: "25px", borderRadius: "20px" },
  table: { width: "100%", borderCollapse: "collapse" },
  thRow: { textAlign: "left", color: "#94a3b8", fontSize: "13px" },
  tr: { borderBottom: "1px solid #f8fafc" },
  statusBadge: {
    padding: "4px 8px",
    backgroundColor: "#dcfce7",
    color: "#166534",
    borderRadius: "6px",
    fontSize: "12px",
  },
  actionBtn: {
    padding: "6px 12px",
    backgroundColor: "#eef2ff",
    color: "#4f46e5",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  formCard: { backgroundColor: "#fff", padding: "30px", borderRadius: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  textarea: {
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    minHeight: "100px",
  },
  saveBtn: {
    padding: "12px 20px",
    backgroundColor: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  },
  cancelBtn: {
    padding: "12px 20px",
    backgroundColor: "#64748b",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  },
};

export default DoctorDashboard;
