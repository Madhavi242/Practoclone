import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const VideoConsult = () => {
  const navigate = useNavigate();
  const [isCalling, setIsCalling] = useState(false);
  const [timer, setTimer] = useState(60);

  // Timer logic for the 60-second connection promise
  useEffect(() => {
    let interval;
    if (isCalling && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsCalling(false);
      alert("Doctor is busy. Please try again later.");
      setTimer(60);
    }
    return () => clearInterval(interval);
  }, [isCalling, timer]);

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          ←
        </button>
        <h2 style={styles.title}>Video Consultation</h2>
      </div>

      {!isCalling ? (
        <div style={styles.introCard}>
          <div style={styles.iconCircle}>📹</div>
          <h3>Connect with a Doctor in 60s</h3>
          <p style={styles.subText}>
            Private video consultation with top specialists starting at ₹399
          </p>

          <div style={styles.benefitList}>
            <div style={styles.benefit}>✅ Verified Doctors</div>
            <div style={styles.benefit}>✅ Digital Prescription</div>
            <div style={styles.benefit}>✅ 100% Private & Safe</div>
          </div>

          <button style={styles.callBtn} onClick={() => setIsCalling(true)}>
            Start Consultation Now
          </button>
        </div>
      ) : (
        <div style={styles.callingScreen}>
          <div style={styles.pulseContainer}>
            <div style={styles.pulseRing}></div>
            <div style={styles.userAvatar}>👨‍⚕️</div>
          </div>
          <h3>Connecting to a Doctor...</h3>
          <p style={styles.timerText}>
            Searching for available specialist in {timer}s
          </p>

          <button style={styles.cancelBtn} onClick={() => setIsCalling(false)}>
            Cancel Call
          </button>
        </div>
      )}
    </div>
  );
};

// Styles for Professional Video Consult UI
const styles = {
  container: {
    padding: "20px",
    background: "#f8fafc",
    minHeight: "100vh",
    fontFamily: "sans-serif",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "30px",
  },
  backBtn: {
    fontSize: "24px",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#1a1f4d",
  },
  title: { margin: 0, fontSize: "1.4rem", color: "#1a1f4d" },

  introCard: {
    background: "#fff",
    padding: "40px 20px",
    borderRadius: "24px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  },
  iconCircle: {
    width: "80px",
    height: "80px",
    background: "#eef2ff",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "40px",
    margin: "0 auto 20px",
  },
  subText: { color: "#64748b", marginBottom: "30px" },
  benefitList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    alignItems: "center",
    marginBottom: "35px",
  },
  benefit: { color: "#00bfa5", fontWeight: "600", fontSize: "0.9rem" },
  callBtn: {
    width: "100%",
    padding: "16px",
    background: "#1a1f4d",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
  },

  callingScreen: {
    background: "#1a1f4d",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    zIndex: 2000,
  },
  pulseContainer: { position: "relative", marginBottom: "40px" },
  userAvatar: {
    width: "100px",
    height: "100px",
    background: "#fff",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "50px",
    position: "relative",
    zIndex: 2,
  },
  pulseRing: {
    position: "absolute",
    top: "-10px",
    left: "-10px",
    right: "-10px",
    bottom: "-10px",
    border: "4px solid #00bfa5",
    borderRadius: "50%",
    animation: "pulse 1.5s infinite",
  },
  timerText: { color: "#94a3b8", marginTop: "10px" },
  cancelBtn: {
    marginTop: "50px",
    padding: "12px 30px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "#fff",
    borderRadius: "30px",
    cursor: "pointer",
  },
};

export default VideoConsult; // <--- Ee line kachithanga undali!
