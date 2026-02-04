import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // 1. Role Detection Logic
    // Email lo 'doctor' ane string unte DoctorDashboard ki, ledante PatientDashboard ki.
    const role = email.toLowerCase().includes("doctor") ? "doctor" : "patient";

    const userData = {
      email: email,
      role: role,
    };

    // 2. Data ni LocalStorage lo save chestunnam (Navbar and ProtectedRoute kosam)
    localStorage.setItem("currentUser", JSON.stringify(userData));
    localStorage.setItem("isAuthenticated", "true");

    alert(`Login Successful as ${role.toUpperCase()}!`);

    // 3. Dynamic Navigation based on Role
    if (role === "doctor") {
      navigate("/doctor-dashboard");
    } else {
      navigate("/patient-dashboard");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        {/* Title ni dynamic ga marchachu user role ni batti */}
        <p style={styles.subtitle}>Login to access your dashboard</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" style={styles.mainBtn}>
            Login
          </button>
        </form>

        <p style={styles.footerText}>
          New to Practoclone?{" "}
          <span onClick={() => navigate("/register")} style={styles.link}>
            Register Here
          </span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=1200')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },
  title: { color: "#1e88e5", fontSize: "2rem", marginBottom: "10px" },
  subtitle: { color: "#666", marginBottom: "25px", fontSize: "0.9rem" },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    boxSizing: "border-box",
    fontSize: "1rem",
  },
  mainBtn: {
    width: "100%",
    padding: "12px",
    background: "#1e88e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "1.1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
  footerText: { marginTop: "20px", color: "#555" },
  link: {
    color: "#1e88e5",
    fontWeight: "bold",
    cursor: "pointer",
    textDecoration: "underline",
  },
};

export default Login;
