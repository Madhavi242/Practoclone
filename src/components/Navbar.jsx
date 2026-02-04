import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem("userToken");
  const userName = localStorage.getItem("userName");

  const handleProtectedClick = (path) => {
    if (isAuthenticated) {
      navigate(path);
    } else {
      alert("Please login to access this service!");
      navigate("/login");
    }
  };

  const slides = [
    {
      img: "https://images.pexels.com/photos/263473/pexels-photo-263473.jpeg?auto=compress&cs=tinysrgb&w=1600",
      title: "Medical Consultation",
      sub: "Connecting you with the best specialists online.",
    },
    {
      img: "https://images.pexels.com/photos/2324837/pexels-photo-2324837.jpeg?auto=compress&cs=tinysrgb&w=1600",
      title: "Your Health, Our Priority",
      sub: "Find expert doctors and book appointments instantly.",
    },
  ];

  const topDoctors = [
    {
      name: "Dr. Sathish Kumar",
      spec: "Cardiologist",
      exp: "12 Years",
      img: "https://t4.ftcdn.net/jpg/02/60/04/09/360_F_260040900_o7K6s339Y4SH29S1px3Ssh8bcEicTTVX.jpg",
    },
    {
      name: "Dr. Ananya Rao",
      spec: "Dermatologist",
      exp: "8 Years",
      img: "https://img.freepik.com/free-photo/doctor-with-stethoscope-hospital_23-2148329627.jpg",
    },
    {
      name: "Dr. Rakesh Varma",
      spec: "General Physician",
      exp: "15 Years",
      img: "https://t3.ftcdn.net/jpg/01/30/45/51/360_F_130455109_7pAt9ctS7YAnpY7YvB0vJgX9m9nF8M9N.jpg",
    },
    {
      name: "Dr. Kavita Reddy",
      spec: "Pediatrician",
      exp: "10 Years",
      img: "https://img.freepik.com/free-photo/pleased-young-female-doctor-wearing-medical-robe-stethoscope-around-neck-standing-with-folded-arms-isolated-white-background_141793-58762.jpg",
    },
    {
      name: "Dr. Sameer Khan",
      spec: "Psychiatrist",
      exp: "9 Years",
      img: "https://t4.ftcdn.net/jpg/03/20/52/31/360_F_320523164_L7aRoD6upwg9RRYqUe9JNo9YKOpc5X3O.jpg",
    },
  ];

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((prev) => (prev + 1) % slides.length),
      3500,
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div
      style={{ width: "100vw", overflowX: "hidden", backgroundColor: "#fff" }}
    >
      {/* 1. NAVBAR (Okkasare undali) */}
      <nav style={styles.navbar}>
        <div style={styles.logoContainer} onClick={() => navigate("/")}>
          <div style={styles.logoIcon}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <h2 style={styles.logoText}>
            Practo<span style={{ color: "#00bfa5" }}>Clone</span>
          </h2>
        </div>
        <div style={styles.navLinks}>
          <span style={styles.profileLink}>Profile</span>
          {isAuthenticated ? (
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <span style={{ color: "#666" }}>Hi, {userName}</span>
              <button
                style={styles.logoutBtn}
                onClick={() => {
                  localStorage.clear();
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <button style={styles.loginBtn} onClick={() => navigate("/login")}>
              Login
            </button>
          )}
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <div style={styles.carouselWrapper}>
        <div
          style={{
            ...styles.slide,
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${slides[current].img})`,
          }}
        >
          <div style={styles.heroText}>
            <h1 style={styles.mainTitle}>{slides[current].title}</h1>
            <p style={styles.subTitle}>{slides[current].sub}</p>
            <button
              style={styles.primaryBtn}
              onClick={() => handleProtectedClick("/find-doctors")}
            >
              Find Doctors
            </button>
          </div>
        </div>
      </div>

      {/* 3. DOCTORS SECTION */}
      <div style={styles.featuresContainer}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Consult Top Doctors Online</h2>
          <p style={styles.sectionSub}>
            Verified specialists for your health needs
          </p>
        </div>
        <div style={styles.doctorGrid}>
          {topDoctors.map((doc, index) => (
            <div
              key={index}
              style={styles.doctorCard}
              onClick={() => handleProtectedClick("/find-doctors")}
            >
              <div style={styles.imageWrapper}>
                <img src={doc.img} alt={doc.name} style={styles.doctorImage} />
              </div>
              <h4 style={styles.docName}>{doc.name}</h4>
              <p style={styles.docSpec}>{doc.spec}</p>
              <p style={styles.docExp}>{doc.exp} Exp</p>
              <p style={styles.consultText}>BOOK NOW</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <h3>PractoClone</h3>
            <p>Your trusted healthcare partner.</p>
          </div>
          <div style={styles.footerSection}>
            <h3>Contact</h3>
            <p>📧 support@practoclone.com</p>
          </div>
        </div>
        <div style={styles.footerBottom}>
          © 2026 PractoClone. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 8%",
    backgroundColor: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 1000,
    boxSizing: "border-box",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
  },
  logoIcon: {
    width: "40px",
    height: "40px",
    background: "linear-gradient(135deg, #28328c 0%, #1e88e5 100%)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: "1.5rem",
    color: "#28328c",
    margin: 0,
    fontWeight: "bold",
  },
  navLinks: { display: "flex", alignItems: "center", gap: "25px" },
  profileLink: { fontWeight: "600", cursor: "pointer" },
  logoutBtn: {
    backgroundColor: "#ff4d4d",
    color: "#fff",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  loginBtn: {
    backgroundColor: "#28328c",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  carouselWrapper: {
    position: "relative",
    width: "100%",
    height: "500px",
    marginTop: "70px",
    overflow: "hidden",
  },
  slide: {
    width: "100%",
    height: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  heroText: { textAlign: "center", color: "#fff" },
  mainTitle: { fontSize: "3rem", fontWeight: "bold" },
  subTitle: { fontSize: "1.1rem", margin: "15px 0" },
  primaryBtn: {
    padding: "12px 30px",
    background: "#28328c",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  featuresContainer: {
    padding: "60px 5%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  sectionHeader: { textAlign: "center", marginBottom: "40px" },
  sectionTitle: { fontSize: "2rem", color: "#333" },
  sectionSub: { color: "#666" },
  doctorGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    width: "100%",
    maxWidth: "1200px",
  },
  doctorCard: {
    padding: "20px",
    borderRadius: "15px",
    border: "1px solid #eee",
    cursor: "pointer",
    background: "#fff",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  imageWrapper: {
    width: "100px",
    height: "100px",
    margin: "0 auto 15px",
    borderRadius: "50%",
    overflow: "hidden",
    border: "2px solid #f0f0f5",
  },
  doctorImage: { width: "100%", height: "100%", objectFit: "cover" },
  docName: { fontSize: "1rem", fontWeight: "bold" },
  docSpec: { color: "#1e88e5", fontSize: "0.9rem" },
  docExp: { fontSize: "0.8rem", color: "#777" },
  consultText: {
    color: "#28328c",
    fontWeight: "bold",
    fontSize: "0.8rem",
    marginTop: "10px",
    borderTop: "1px solid #eee",
    paddingTop: "10px",
  },
  footer: {
    backgroundColor: "#28328c",
    color: "#fff",
    padding: "40px 10% 20px",
  },
  footerContent: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "20px",
  },
  footerSection: { flex: 1 },
  footerBottom: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "0.8rem",
    opacity: 0.6,
  },
};

export default Home;
