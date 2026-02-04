import React from "react";
import { useNavigate } from "react-router-dom";

const LabTests = () => {
  const navigate = useNavigate();
  const packages = [
    { id: 1, name: "Full Body Checkup", tests: "60 Tests", price: "999" },
    { id: 2, name: "Diabetes Care", tests: "5 Tests", price: "499" },
  ];

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#f4f7f6",
        minHeight: "100vh",
      }}
    >
      <button onClick={() => navigate(-1)} style={styles.backBtn}>
        ← Back
      </button>
      <h1 style={{ color: "#28328c" }}>Lab Tests & Health Packages</h1>
      <div style={styles.grid}>
        {packages.map((pkg) => (
          <div key={pkg.id} style={styles.card}>
            <h3>{pkg.name}</h3>
            <p>{pkg.tests}</p>
            <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
              ₹{pkg.price}
            </p>
            <button style={styles.bookBtn}>Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  backBtn: {
    padding: "8px 15px",
    backgroundColor: "#28328c",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  bookBtn: {
    marginTop: "10px",
    padding: "10px 20px",
    background: "#00bfa5",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default LabTests;
