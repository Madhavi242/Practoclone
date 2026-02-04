import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();

  const data = [
    { title: "Find Doctors", action: () => navigate("/doctors") },
    { title: "Book Appointment", action: () => navigate("/doctors") },
    { title: "Ask a Question", action: () => navigate("/ask-question") },
    { title: "Order Medicine", action: () => navigate("/order-medicine") },
    { title: "Health Checkup", action: () => navigate("/health-checkup") },
  ];

  return (
    <div style={styles.container}>
      {data.map((item, index) => (
        <div key={index} style={styles.card}>
          <h3 style={styles.title}>{item.title}</h3>
          <button onClick={item.action} style={styles.btn}>
            Open
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center", // Cards ni center chestundi
    gap: "12px", // Gap konchem thaggincham pakkana pattadaniki
    padding: "30px 10px",
    flexWrap: "nowrap", // Cards ni kachithanga okka line lo unchuthundi
    overflowX: "auto", // Screen chinnadaithe scroll bar vasthundi, layout paadu avvadu
  },
  card: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    minWidth: "160px", // Fixed width badulu minWidth use chesam
    flex: "1", // Anni cards samaanamga distribute avthayi
    maxWidth: "200px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: "140px",
  },
  title: {
    fontSize: "1rem",
    color: "#333",
    fontWeight: "600",
    marginBottom: "10px",
  },
  btn: {
    padding: "8px 15px",
    border: "none",
    background: "#1e88e5",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    width: "100%",
  },
};

export default Services;
