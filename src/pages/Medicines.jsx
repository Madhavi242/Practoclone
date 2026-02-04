import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Medicines = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const allMeds = [
    // --- FEVER ---
    {
      id: 1,
      name: "Dolo 650",
      type: "Fever",
      price: 30,
      img: "💊",
      desc: "For fever and body pain",
    },
    {
      id: 2,
      name: "Paracetamol 500",
      type: "Fever",
      price: 20,
      img: "💊",
      desc: "General fever relief",
    },
    {
      id: 3,
      name: "Crocin Advance",
      type: "Fever",
      price: 25,
      img: "💊",
      desc: "Fast relief from pain",
    },
    {
      id: 4,
      name: "Vicks Action 500",
      type: "Fever",
      price: 40,
      img: "🤧",
      desc: "For cold and fever",
    },
    {
      id: 5,
      name: "Calpol 650",
      type: "Fever",
      price: 28,
      img: "💊",
      desc: "Effective for high fever",
    },
    // --- DIABETES ---
    {
      id: 6,
      name: "Metformin",
      type: "Diabetes",
      price: 120,
      img: "🧪",
      desc: "Control blood sugar",
    },
    {
      id: 7,
      name: "Glycomet 500",
      type: "Diabetes",
      price: 85,
      img: "🧪",
      desc: "Type 2 diabetes care",
    },
    {
      id: 8,
      name: "Glynase",
      type: "Diabetes",
      price: 150,
      img: "🧪",
      desc: "Sugar level stabilizer",
    },
    {
      id: 9,
      name: "Januvia",
      type: "Diabetes",
      price: 600,
      img: "🧪",
      desc: "Advanced diabetes care",
    },
    // --- PAIN RELIEF ---
    {
      id: 10,
      name: "Ibuprofen 400",
      type: "Pain Relief",
      price: 55,
      img: "💪",
      desc: "Muscle & joint pain",
    },
    {
      id: 11,
      name: "Combiflam",
      type: "Pain Relief",
      price: 45,
      img: "💪",
      desc: "Effective pain killer",
    },
    {
      id: 12,
      name: "Diclofenac Gel",
      type: "Pain Relief",
      price: 95,
      img: "🧴",
      desc: "Instant spray for pain",
    },
    {
      id: 13,
      name: "Saridon",
      type: "Pain Relief",
      price: 15,
      img: "💊",
      desc: "Headache relief",
    },
    // --- VITAMINS ---
    {
      id: 14,
      name: "Limcee Vitamin C",
      type: "Vitamin",
      price: 40,
      img: "🍋",
      desc: "Immunity booster",
    },
    {
      id: 15,
      name: "Zincovit",
      type: "Vitamin",
      price: 110,
      img: "🍊",
      desc: "Multi-vitamin tablets",
    },
    {
      id: 16,
      name: "Neurobion Forte",
      type: "Vitamin",
      price: 35,
      img: "💊",
      desc: "Vitamin B complex",
    },
    {
      id: 17,
      name: "Evion 400",
      type: "Vitamin",
      price: 70,
      img: "💊",
      desc: "Vitamin E for skin",
    },
    // --- SKIN CARE ---
    {
      id: 18,
      name: "Betadine",
      type: "Skin Care",
      price: 120,
      img: "🧴",
      desc: "Antiseptic solution",
    },
    {
      id: 19,
      name: "Calamine Lotion",
      type: "Skin Care",
      price: 180,
      img: "🧴",
      desc: "For skin itching",
    },
    {
      id: 20,
      name: "B-Tex",
      type: "Skin Care",
      price: 40,
      img: "🧴",
      desc: "Itching and ringworm",
    },
    // --- ACIDITY & DIGESTION ---
    {
      id: 21,
      name: "Pan 40",
      type: "Acidity",
      price: 125,
      img: "🥤",
      desc: "Fast relief from gas",
    },
    {
      id: 22,
      name: "Digene Syrup",
      type: "Acidity",
      price: 160,
      img: "🥤",
      desc: "Stomach upset relief",
    },
    {
      id: 23,
      name: "Eno Powder",
      type: "Acidity",
      price: 10,
      img: "⚡",
      desc: "Works in 6 seconds",
    },
    {
      id: 24,
      name: "Zantac",
      type: "Acidity",
      price: 50,
      img: "💊",
      desc: "Hyperacidity care",
    },
    {
      id: 25,
      name: "Gelusil",
      type: "Acidity",
      price: 35,
      img: "🥤",
      desc: "Antacid tablets",
    },
  ];

  const filteredMeds = allMeds.filter(
    (m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.type.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button
          onClick={() => navigate("/patient-dashboard")}
          style={styles.backBtn}
        >
          {" "}
          ←{" "}
        </button>
        <div>
          <h2 style={styles.headerTitle}>Order Medicines</h2>
          <p style={styles.subTitle}>Quick delivery to your doorstep</p>
        </div>
      </div>

      {/* Modern Search Bar */}
      <div style={styles.searchSection}>
        <input
          type="text"
          placeholder="Search Fever, Diabetes, Skin Care..."
          style={styles.searchBar}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Medicines Cards Grid */}
      <div style={styles.gridContainer}>
        {filteredMeds.length > 0 ? (
          filteredMeds.map((m) => (
            <div key={m.id} style={styles.medCard}>
              <div style={styles.cardTop}>
                <div style={styles.medIcon}>{m.img}</div>
                <div style={styles.typeBadge}>{m.type}</div>
              </div>

              <div style={styles.cardContent}>
                <h3 style={styles.medName}>{m.name}</h3>
                <p style={styles.medDesc}>{m.desc}</p>

                <div style={styles.priceSection}>
                  <div>
                    <span style={styles.priceLabel}>Price</span>
                    <div style={styles.priceAmount}>₹{m.price}</div>
                  </div>
                  <button style={styles.addBtn}>Add +</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div
            style={{ textAlign: "center", gridColumn: "1/-1", padding: "40px" }}
          >
            <p style={{ color: "#888" }}>
              No medicines found for "{searchTerm}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px 5%",
    backgroundColor: "#f4f7f6",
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
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "25px",
  },

  medCard: {
    backgroundColor: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.05)",
    border: "1px solid #f1f5f9",
    transition: "0.3s",
  },
  cardTop: {
    height: "120px",
    background: "#eef2ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  medIcon: { fontSize: "50px" },
  typeBadge: {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "#00bfa5",
    color: "#fff",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "0.75rem",
    fontWeight: "bold",
  },

  cardContent: { padding: "20px" },
  medName: {
    margin: "0 0 5px",
    fontSize: "1.2rem",
    color: "#111827",
    fontWeight: "700",
  },
  medDesc: {
    margin: "0 0 15px",
    color: "#6b7280",
    fontSize: "0.85rem",
    height: "35px",
    overflow: "hidden",
  },

  priceSection: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #f1f5f9",
    paddingTop: "15px",
  },
  priceLabel: { fontSize: "0.75rem", color: "#94a3b8" },
  priceAmount: { fontWeight: "800", color: "#1e293b", fontSize: "1.2rem" },

  addBtn: {
    padding: "10px 20px",
    background: "#1a1f4d",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default Medicines;
