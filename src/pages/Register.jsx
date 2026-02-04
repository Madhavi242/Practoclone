import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    // Simple Validation
    if (!formData.name || !formData.email || !formData.password) {
      alert("Please fill all fields!");
      return;
    }

    console.log("Registered User Data:", formData);

    // Database integration ledu kabatti, success alert icchi login ki pampisthunnam
    alert("Registration Successful! Now you can login.");
    navigate("/login");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Join Practoclone to manage your health</p>

        <form onSubmit={handleRegister}>
          <input
            name="name"
            placeholder="Full Name"
            style={styles.input}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            style={styles.input}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            style={styles.input}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Register as:</label>
          <select name="role" style={styles.input} onChange={handleChange}>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>

          <button type="submit" style={styles.mainBtn}>
            Sign Up
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <span onClick={() => navigate("/login")} style={styles.link}>
            Login Here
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
    // Hero carousel lo unna image URL ikkada background ga use chesthe theme matching ga untundi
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
  subtitle: { color: "#666", marginBottom: "20px", fontSize: "0.9rem" },
  label: {
    display: "block",
    textAlign: "left",
    marginBottom: "5px",
    color: "#555",
    fontSize: "0.8rem",
  },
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

export default Register;
