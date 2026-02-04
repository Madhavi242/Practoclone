import React from "react";
import { useNavigate } from "react-router-dom";

const HealthFeed = () => {
  const navigate = useNavigate();

  // 6+ Health Articles with Images
  const articles = [
    {
      id: 1,
      title: "10 Tips for a Healthy Heart",
      category: "Cardio",
      time: "5 min read",
      img: "https://images.unsplash.com/photo-1505751172107-1601a43a051d?w=500",
    },
    {
      id: 2,
      title: "The Best Foods for Glowing Skin",
      category: "Skincare",
      time: "3 min read",
      img: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=500",
    },
    {
      id: 3,
      title: "Managing Daily Stress & Anxiety",
      category: "Mental Health",
      time: "7 min read",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500",
    },
    {
      id: 4,
      title: "Yoga Poses for Better Sleep",
      category: "Fitness",
      time: "4 min read",
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
    },
    {
      id: 5,
      title: "Is Coffee Good for Your Health?",
      category: "Nutrition",
      time: "2 min read",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
    },
    {
      id: 6,
      title: "Diabetes Management 101",
      category: "Diabetes",
      time: "6 min read",
      img: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=500",
    },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          ←
        </button>
        <h2 style={styles.headerTitle}>Health Feed</h2>
      </div>

      <p style={styles.subTitle}>
        Stay updated with the latest health tips and articles.
      </p>

      <div style={styles.grid}>
        {articles.map((art) => (
          <div key={art.id} style={styles.card}>
            <img src={art.img} alt={art.title} style={styles.cardImg} />
            <div style={styles.cardContent}>
              <span style={styles.category}>{art.category}</span>
              <h4 style={styles.articleTitle}>{art.title}</h4>
              <p style={styles.timeText}>🕒 {art.time}</p>
              <button style={styles.readBtn}>Read Article</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Styles for Health Feed
const styles = {
  container: {
    padding: "20px",
    backgroundColor: "#f4f7f6",
    minHeight: "100vh",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "10px",
  },
  backBtn: {
    fontSize: "20px",
    border: "none",
    background: "none",
    cursor: "pointer",
    color: "#1a1f4d",
  },
  headerTitle: {
    margin: 0,
    fontSize: "1.6rem",
    color: "#1a1f4d",
    fontWeight: "bold",
  },
  subTitle: { color: "#666", marginBottom: "30px", fontSize: "0.95rem" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
    transition: "0.3s",
  },
  cardImg: { width: "100%", height: "180px", objectFit: "cover" },
  cardContent: { padding: "20px" },
  category: {
    fontSize: "0.75rem",
    backgroundColor: "#eef2ff",
    color: "#28328c",
    padding: "4px 10px",
    borderRadius: "10px",
    fontWeight: "bold",
  },
  articleTitle: {
    margin: "15px 0 10px",
    fontSize: "1.1rem",
    color: "#333",
    lineHeight: "1.4",
  },
  timeText: { fontSize: "0.85rem", color: "#888", marginBottom: "15px" },
  readBtn: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#fff",
    border: "1px solid #00bfa5",
    color: "#00bfa5",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default HealthFeed; // Ee line undali!

