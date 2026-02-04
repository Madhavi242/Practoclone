import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const FindDoctors = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const allDoctors = [
    // --- FEVER / GENERAL PHYSICIANS (High Exp first) ---
    {
      id: 1,
      name: "Dr. Ramesh Babu",
      spec: "General Physician",
      disease: "Fever",
      exp: "22 Years",
      fee: 600,
      rating: 4.9,
      img: "https://t4.ftcdn.net/jpg/03/20/52/31/360_F_320523164_L7E5pE5uY5V0vW8V5vW7V5vW7V5.jpg",
    },
    {
      id: 2,
      name: "Dr. Sathish Kumar",
      spec: "Cardiologist",
      disease: "Heart Pain",
      exp: "12 Years",
      fee: 500,
      rating: 4.8,
      img: "https://t3.ftcdn.net/jpg/02/60/04/09/360_F_260040900_o7K6S399qGNw9NWKBRyVn180viit7rva.jpg",
    },
    {
      id: 3,
      name: "Dr. Meera Iyer",
      spec: "Pediatrician",
      disease: "Fever",
      exp: "18 Years",
      fee: 400,
      rating: 4.7,
      img: "https://t3.ftcdn.net/jpg/01/34/29/42/360_F_134294273_I4K1V4nE5pE5uY5V0vW8V5vW7V5vW7V5.jpg",
    },
    {
      id: 4,
      name: "Dr. Vikram Sethi",
      spec: "Neurologist",
      disease: "Brain/Nerves",
      exp: "15 Years",
      fee: 800,
      rating: 4.9,
      img: "https://t4.ftcdn.net/jpg/01/32/20/25/360_F_132202511_I2y7v45n94IuXqW8Y35jGvVjXU5Q3C5O.jpg",
    },
    {
      id: 5,
      name: "Dr. Ananya Rao",
      spec: "Dermatologist",
      disease: "Skin Care",
      exp: "8 Years",
      fee: 400,
      rating: 4.6,
      img: "https://t4.ftcdn.net/jpg/03/17/85/49/360_F_317854905_2idSd8nxQRnAS69p67ShxlXv9shsh708.jpg",
    },
    {
      id: 6,
      name: "Dr. Sneha Reddy",
      spec: "Gynecologist",
      disease: "Women Health",
      exp: "10 Years",
      fee: 600,
      rating: 4.7,
      img: "https://t3.ftcdn.net/jpg/01/62/62/51/360_F_162625121_I4K1V4nE5pE5uY5V0vW8V5vW7V5vW7V5.jpg",
    },
    {
      id: 7,
      name: "Dr. Abdul Khan",
      spec: "Dentist",
      disease: "Teeth Pain",
      exp: "6 Years",
      fee: 350,
      rating: 4.5,
      img: "https://t4.ftcdn.net/jpg/02/43/39/70/360_F_243397003_96d76n9vU9nU9nU9nU9nU9nU9nU9nU9n.jpg",
    },
    {
      id: 8,
      name: "Dr. Rajesh Gupta",
      spec: "General Physician",
      disease: "Fever",
      exp: "25 Years",
      fee: 550,
      rating: 4.9,
      img: "https://t4.ftcdn.net/jpg/01/61/99/47/360_F_161994703_9V9V9V9V9V9V9V9V9V9V9V9V9V9V9V9.jpg",
    },
    {
      id: 9,
      name: "Dr. Kavita Singh",
      spec: "Pediatrician",
      disease: "Fever",
      exp: "14 Years",
      fee: 450,
      rating: 4.8,
      img: "https://t4.ftcdn.net/jpg/02/82/93/44/360_F_282934411_q9q9q9q9q9q9q9q9q9q9q9q9q9q9q9q.jpg",
    },
    {
      id: 10,
      name: "Dr. Sameer",
      spec: "Orthopedic",
      disease: "Body Pains",
      exp: "11 Years",
      fee: 700,
      rating: 4.6,
      img: "https://t4.ftcdn.net/jpg/03/05/41/27/360_F_305412791_q9q9q9q9q9q9q9q9q9q9q9q9q9q9q9q.jpg",
    },
    {
      id: 11,
      name: "Dr. Pallavi",
      spec: "Dermatologist",
      disease: "Skin Care",
      exp: "5 Years",
      fee: 500,
      rating: 4.4,
      img: "https://t3.ftcdn.net/jpg/01/30/50/70/360_F_130507001_q9q9q9q9q9q9q9q9q9q9q9q9q9q9q9q.jpg",
    },
    {
      id: 12,
      name: "Dr. Suresh",
      spec: "Cardiologist",
      disease: "Heart Pain",
      exp: "20 Years",
      fee: 900,
      rating: 5.0,
      img: "https://t4.ftcdn.net/jpg/02/11/44/90/360_F_211449077_q9q9q9q9q9q9q9q9q9q9q9q9q9q9q9q.jpg",
    },
    {
      id: 13,
      name: "Dr. Divya",
      spec: "General Physician",
      disease: "Fever",
      exp: "9 Years",
      fee: 300,
      rating: 4.5,
      img: "https://t3.ftcdn.net/jpg/01/34/29/42/360_F_134294273_I4K1V4nE5pE5uY5V0vW8V5vW7V5vW7V5.jpg",
    },
    {
      id: 14,
      name: "Dr. Manoj",
      spec: "Urologist",
      disease: "Kidney Stones",
      exp: "16 Years",
      fee: 650,
      rating: 4.7,
      img: "https://t4.ftcdn.net/jpg/03/13/77/17/360_F_313771701_q9q9q9q9q9q9q9q9q9q9q9q9q9q9q9q.jpg",
    },
    {
      id: 15,
      name: "Dr. Swathi",
      spec: "Gynecologist",
      disease: "Women Health",
      exp: "13 Years",
      fee: 550,
      rating: 4.8,
      img: "https://t4.ftcdn.net/jpg/01/62/62/51/360_F_162625121_I4K1V4nE5pE5uY5V0vW8V5vW7V5vW7V5.jpg",
    },
    {
      id: 16,
      name: "Dr. Nikhil",
      spec: "Dentist",
      disease: "Teeth Pain",
      exp: "4 Years",
      fee: 250,
      rating: 4.2,
      img: "https://t4.ftcdn.net/jpg/01/32/20/25/360_F_132202511_I2y7v45n94IuXqW8Y35jGvVjXU5Q3C5O.jpg",
    },
    {
      id: 17,
      name: "Dr. Aruna",
      spec: "Neurologist",
      disease: "Brain/Nerves",
      exp: "19 Years",
      fee: 850,
      rating: 4.9,
      img: "https://t4.ftcdn.net/jpg/03/17/85/49/360_F_317854905_2idSd8nxQRnAS69p67ShxlXv9shsh708.jpg",
    },
    {
      id: 18,
      name: "Dr. Vinay",
      spec: "General Physician",
      disease: "Fever",
      exp: "30 Years",
      fee: 700,
      rating: 5.0,
      img: "https://t4.ftcdn.net/jpg/03/20/52/31/360_F_320523164_L7E5pE5uY5V0vW8V5vW7V5vW7V5.jpg",
    },
    {
      id: 19,
      name: "Dr. Geetha",
      spec: "Ophthalmologist",
      disease: "Eye Checkup",
      exp: "15 Years",
      fee: 400,
      rating: 4.6,
      img: "https://t3.ftcdn.net/jpg/02/60/04/09/360_F_260040900_o7K6S399qGNw9NWKBRyVn180viit7rva.jpg",
    },
    {
      id: 20,
      name: "Dr. Varun",
      spec: "Psychiatrist",
      disease: "Mental Health",
      exp: "8 Years",
      fee: 1000,
      rating: 4.7,
      img: "https://t4.ftcdn.net/jpg/01/32/20/25/360_F_132202511_I2y7v45n94IuXqW8Y35jGvVjXU5Q3C5O.jpg",
    },
  ];

  const filteredDoctors = allDoctors
    .filter(
      (doc) =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.spec.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.disease.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => parseInt(b.exp) - parseInt(a.exp));

  return (
    <div style={styles.container}>
      {/* Top Header */}
      <div style={styles.header}>
        <button
          onClick={() => navigate("/patient-dashboard")}
          style={styles.backBtn}
        >
          {" "}
          ←{" "}
        </button>
        <div>
          <h2 style={styles.headerTitle}>Find Doctors</h2>
          <p style={styles.subTitle}>Book appointments with top specialists</p>
        </div>
      </div>

      {/* Search Bar */}
      <div style={styles.searchSection}>
        <input
          type="text"
          placeholder="Search by name, speciality, or disease (e.g. Fever)..."
          style={styles.searchBar}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Grid */}
      <div style={styles.gridContainer}>
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <div key={doc.id} style={styles.doctorCard}>
              <div style={styles.cardTop}>
                <img src={doc.img} alt={doc.name} style={styles.docImg} />
                <div style={styles.ratingBadge}>⭐ {doc.rating}</div>
              </div>

              <div style={styles.cardContent}>
                <h3 style={styles.docName}>{doc.name}</h3>
                <p style={styles.specText}>{doc.spec.toUpperCase()}</p>
                <p style={styles.expText}>💼 {doc.exp} Experience</p>

                <div style={styles.feeSection}>
                  <span style={styles.feeLabel}>Consultation Fee</span>
                  <span style={styles.feeAmount}>₹{doc.fee}</span>
                </div>

                <button
                  style={styles.bookBtn}
                  onClick={() =>
                    navigate(`/book/${doc.id}`, { state: { doctor: doc } })
                  }
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))
        ) : (
          <div
            style={{ textAlign: "center", gridColumn: "1/-1", padding: "40px" }}
          >
            <p style={{ color: "#888" }}>No doctors found for "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px 5%",
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
    fontFamily: "'Inter', sans-serif",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "30px",
  },
  backBtn: {
    width: "45px",
    height: "45px",
    border: "none",
    backgroundColor: "#fff",
    borderRadius: "12px",
    fontSize: "20px",
    cursor: "pointer",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    color: "#1a1f4d",
  },
  headerTitle: {
    margin: 0,
    fontSize: "1.8rem",
    color: "#1a1f4d",
    fontWeight: "800",
  },
  subTitle: { margin: 0, color: "#6b7280", fontSize: "0.95rem" },
  searchSection: { marginBottom: "40px" },
  searchBar: {
    width: "100%",
    padding: "16px 25px",
    borderRadius: "15px",
    border: "1px solid #e2e8f0",
    fontSize: "1rem",
    outline: "none",
    boxShadow: "0 4px 6px rgba(0,0,0,0.02)",
    backgroundColor: "#fff",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "25px",
  },
  doctorCard: {
    backgroundColor: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.05)",
    border: "1px solid #f1f5f9",
  },
  cardTop: { position: "relative", height: "180px", overflow: "hidden" },
  docImg: { width: "100%", height: "100%", objectFit: "cover" },
  ratingBadge: {
    position: "absolute",
    bottom: "10px",
    right: "10px",
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: "4px 10px",
    borderRadius: "8px",
    fontWeight: "bold",
    fontSize: "0.85rem",
    color: "#f59e0b",
  },
  cardContent: { padding: "20px" },
  docName: {
    margin: "0 0 5px",
    fontSize: "1.2rem",
    color: "#111827",
    fontWeight: "700",
  },
  specText: {
    margin: "0 0 10px",
    color: "#00bfa5",
    fontWeight: "600",
    fontSize: "0.9rem",
  },
  expText: { margin: "0 0 20px", color: "#6b7280", fontSize: "0.85rem" },
  feeSection: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    padding: "12px",
    backgroundColor: "#f8fafc",
    borderRadius: "10px",
  },
  feeLabel: { fontSize: "0.85rem", color: "#64748b" },
  feeAmount: { fontWeight: "800", color: "#1e293b", fontSize: "1.1rem" },
  bookBtn: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#1a1f4d",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "1rem",
  },
};

export default FindDoctors;
