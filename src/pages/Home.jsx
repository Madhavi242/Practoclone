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

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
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
    {
      name: "Dr. Sneha Lata",
      spec: "Gynecologist",
      exp: "11 Years",
      img: "https://img.freepik.com/free-photo/portrait-smiling-female-doctor_23-2148139472.jpg",
    },
  ];

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((prev) => (prev + 1) % slides.length),
      4000,
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div style={styles.pageWrapper}>
      {/* 1. NAVBAR SECTION */}
      <nav style={styles.navbar}>
        <div style={styles.logoContainer} onClick={() => navigate("/")}>
          <div style={styles.logoIcon}>
            <svg
              width="22"
              height="22"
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
          {isAuthenticated ? (
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <span style={styles.userName}>Hi, {userName || "User"}</span>
              <button style={styles.logoutBtn} onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <button style={styles.loginBtn} onClick={() => navigate("/login")}>
              Login / Signup
            </button>
          )}
        </div>
      </nav>

      {/* 2. HERO CAROUSEL */}
      <div style={styles.carouselWrapper}>
        <div
          style={{
            ...styles.slide,
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${slides[current].img})`,
          }}
        >
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>{slides[current].title}</h1>
            <p style={styles.heroSub}>{slides[current].sub}</p>
            <button
              style={styles.heroBtn}
              onClick={() => handleProtectedClick("/find-doctors")}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* 3. TOP DOCTORS SECTION (6 in a row) */}
      <div style={styles.sectionContainer}>
        <div style={styles.headerBox}>
          <h2 style={styles.sectionTitle}>Consult Top Doctors Online</h2>
          <p style={styles.sectionSub}>
            Expert medical advice from verified specialists
          </p>
        </div>
        <div style={styles.doctorGrid}>
          {topDoctors.map((doc, index) => (
            <div
              key={index}
              style={styles.docCard}
              onClick={() => handleProtectedClick("/find-doctors")}
            >
              <div style={styles.imgCircle}>
                <img src={doc.img} alt={doc.name} style={styles.docImg} />
              </div>
              <h4 style={styles.dName}>{doc.name}</h4>
              <p style={styles.dSpec}>{doc.spec}</p>
              <p style={styles.dExp}>{doc.exp} Exp</p>
              <div style={styles.bookTag}>BOOK APPOINTMENT</div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. PREMIUM ABOUT & FOOTER SECTION */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          {/* About Section */}
          <div style={styles.footerColMain}>
            <div style={styles.footerLogoContainer}>
              <div style={styles.logoIconSmall}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <h3 style={styles.footerLogoText}>
                Practo<span style={{ color: "#00bfa5" }}>Clone</span>
              </h3>
            </div>
            <p style={styles.footerDesc}>
              PractoClone is a leading digital healthcare platform. We believe
              in making quality healthcare affordable and accessible for
              everyone by connecting patients with the best medical
              professionals instantly.
            </p>
          </div>

          {/* Quick Links */}
          <div style={styles.footerCol}>
            <h4 style={styles.footerHeader}>Quick Links</h4>
            <ul style={styles.footerList}>
              <li style={styles.footerListItem} onClick={() => navigate("/")}>
                Home
              </li>
              <li
                style={styles.footerListItem}
                onClick={() => handleProtectedClick("/find-doctors")}
              >
                Find Doctors
              </li>
              <li
                style={styles.footerListItem}
                onClick={() => handleProtectedClick("/medicines")}
              >
                Order Medicines
              </li>
            </ul>
          </div>

          {/* Support Section */}
          <div style={styles.footerCol}>
            <h4 style={styles.footerHeader}>Support</h4>
            <p style={styles.fPara}>📧 support@practoclone.com</p>
            <p style={styles.fPara}>📞 +91 98765 43210</p>
            <p style={styles.fPara}>📍 Guntur, AP, India</p>
          </div>
        </div>
        <div style={styles.footerBottomLine}>
          <p>© 2026 PractoClone Healthcare. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  pageWrapper: {
    width: "100vw",
    minHeight: "100vh",
    overflowX: "hidden",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#fff",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 8%",
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 2000,
    boxSizing: "border-box",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  },
  logoIcon: {
    width: "38px",
    height: "38px",
    background: "linear-gradient(135deg, #28328c 0%, #1e88e5 100%)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: "1.4rem",
    color: "#28328c",
    margin: 0,
    fontWeight: "bold",
  },
  navLinks: { display: "flex", alignItems: "center", gap: "20px" },
  userName: { color: "#28328c", fontWeight: "bold", fontSize: "0.9rem" },
  loginBtn: {
    padding: "10px 22px",
    backgroundColor: "#28328c",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  logoutBtn: {
    padding: "8px 15px",
    backgroundColor: "#ff4757",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  carouselWrapper: {
    width: "100%",
    height: "480px",
    marginTop: "62px",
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
  heroContent: { textAlign: "center", color: "#fff", padding: "0 20px" },
  heroTitle: { fontSize: "3rem", fontWeight: "bold", margin: "0 0 10px" },
  heroSub: { fontSize: "1.2rem", marginBottom: "25px", opacity: 0.9 },
  heroBtn: {
    padding: "14px 35px",
    backgroundColor: "#28328c",
    color: "#fff",
    border: "none",
    borderRadius: "30px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
  },

  sectionContainer: { padding: "60px 5% 80px", backgroundColor: "#f9faff" },
  headerBox: { textAlign: "center", marginBottom: "40px" },
  sectionTitle: { fontSize: "2.1rem", color: "#222", fontWeight: "800" },
  sectionSub: { color: "#666", fontSize: "1.1rem" },
  doctorGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(6, 1fr)",
    gap: "15px",
    width: "100%",
  },
  docCard: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "12px",
    textAlign: "center",
    border: "1px solid #eee",
    cursor: "pointer",
    transition: "0.3s",
    boxShadow: "0 4px 10px rgba(0,0,0,0.02)",
  },
  imgCircle: {
    width: "85px",
    height: "85px",
    borderRadius: "50%",
    overflow: "hidden",
    margin: "0 auto 12px",
    border: "2px solid #eef2ff",
  },
  docImg: { width: "100%", height: "100%", objectFit: "cover" },
  dName: { fontSize: "0.95rem", fontWeight: "bold", color: "#333" },
  dSpec: {
    color: "#1e88e5",
    fontWeight: "600",
    fontSize: "0.8rem",
    margin: "4px 0",
  },
  dExp: { fontSize: "0.75rem", color: "#777" },
  bookTag: {
    marginTop: "12px",
    paddingTop: "10px",
    borderTop: "1px solid #f0f0f5",
    color: "#28328c",
    fontWeight: "bold",
    fontSize: "0.75rem",
  },

  footer: {
    backgroundColor: "#1a1f4d",
    color: "#fff",
    padding: "60px 8% 20px",
  },
  footerContent: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "40px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  footerColMain: { flex: "2", minWidth: "280px" },
  footerCol: { flex: "1", minWidth: "180px" },
  footerLogoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "15px",
  },
  logoIconSmall: {
    width: "26px",
    height: "26px",
    background: "#28328c",
    borderRadius: "5px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  footerLogoText: { fontSize: "1.4rem", color: "#fff", margin: 0 },
  footerDesc: { fontSize: "0.9rem", color: "#cbd5e0", lineHeight: "1.7" },
  footerHeader: {
    fontSize: "1.1rem",
    marginBottom: "20px",
    borderBottom: "2px solid #00bfa5",
    display: "inline-block",
    paddingBottom: "5px",
  },
  footerList: { listStyle: "none", padding: 0 },
  footerListItem: {
    marginBottom: "10px",
    color: "#cbd5e0",
    fontSize: "0.9rem",
    cursor: "pointer",
  },
  fPara: { fontSize: "0.9rem", color: "#cbd5e0", marginBottom: "10px" },
  footerBottomLine: {
    textAlign: "center",
    marginTop: "40px",
    borderTop: "1px solid rgba(255,255,255,0.1)",
    paddingTop: "20px",
    fontSize: "0.8rem",
    color: "#a0aec0",
  },
};

export default Home;
