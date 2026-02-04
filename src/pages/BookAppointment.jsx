import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const BookAppointment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const doctor = state?.doctor;

  const [step, setStep] = useState(1); // 1: Details, 2: Payment
  const [formData, setFormData] = useState({
    patientName: "",
    date: "",
    time: "",
    problem: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const processPayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Dummy Payment Delay (2 seconds)
    setTimeout(() => {
      const existingAppointments = JSON.parse(
        localStorage.getItem("doctorAppointments") || "[]",
      );
      const newAppointment = {
        id: `APT-${Date.now()}`,
        doctorName: doctor?.name,
        patientName: formData.patientName,
        date: formData.date,
        time: formData.time,
        problem: formData.problem,
        amount: doctor?.fee,
        status: "Paid & Upcoming",
        color: "#10b981",
      };

      localStorage.setItem(
        "doctorAppointments",
        JSON.stringify([newAppointment, ...existingAppointments]),
      );
      setIsProcessing(false);
      alert("💳 Payment Successful! Appointment Confirmed.");
      navigate("/patient-dashboard");
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {step === 1 ? (
          <>
            <h2 style={{ color: "#1a1f4d" }}>Appointment Details</h2>
            <div style={styles.form}>
              <input
                type="text"
                placeholder="Patient Name"
                onChange={(e) =>
                  setFormData({ ...formData, patientName: e.target.value })
                }
                style={styles.input}
              />
              <input
                type="date"
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                style={styles.input}
              />
              <select
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
                style={styles.input}
              >
                <option>Select Time</option>
                <option>10:00 AM</option>
                <option>02:00 PM</option>
              </select>
              <button onClick={() => setStep(2)} style={styles.btn}>
                Proceed to Pay ₹{doctor?.fee}
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center" }}>
            <h2 style={{ color: "#1a1f4d" }}>Secure Payment</h2>
            <p>
              Paying <b>₹{doctor?.fee}</b> to <b>{doctor?.name}</b>
            </p>
            <form onSubmit={processPayment} style={styles.form}>
              <input
                type="text"
                placeholder="Card Number (XXXX XXXX XXXX XXXX)"
                maxLength="16"
                required
                style={styles.input}
              />
              <div style={{ display: "flex", gap: "10px" }}>
                <input
                  type="text"
                  placeholder="MM/YY"
                  required
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="CVV"
                  maxLength="3"
                  required
                  style={styles.input}
                />
              </div>
              <button
                type="submit"
                disabled={isProcessing}
                style={styles.payBtn}
              >
                {isProcessing
                  ? "🔄 Processing Payment..."
                  : `Pay Now ₹${doctor?.fee}`}
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#666",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "50px 5%",
    backgroundColor: "#f0f4f8",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "24px",
    width: "100%",
    maxWidth: "450px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginTop: "20px",
  },
  input: {
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    fontSize: "16px",
    outline: "none",
  },
  btn: {
    padding: "16px",
    backgroundColor: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  payBtn: {
    padding: "16px",
    backgroundColor: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default BookAppointment;
