import React from "react";
import { useNavigate } from "react-router-dom";

const HealthVault = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <button onClick={() => navigate(-1)} style={{ float: "left" }}>
        ← Back
      </button>
      <h1>🔐 Digital Health Vault</h1>
      <p>Keep your medical records safe and accessible 24/7.</p>
      <div
        style={{
          border: "2px dashed #28328c",
          padding: "60px",
          marginTop: "30px",
          borderRadius: "20px",
        }}
      >
        <p>No records uploaded yet.</p>
        <button
          style={{
            padding: "12px 25px",
            background: "#28328c",
            color: "#fff",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Upload New Record
        </button>
      </div>
    </div>
  );
};

export default HealthVault;
