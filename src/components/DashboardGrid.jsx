import { useNavigate } from "react-router-dom";

function DashboardGrid() {
  const navigate = useNavigate();

  const gridItems = [
    { title: "Doctors", path: "/doctors" },
    { title: "Appointments", path: "/my-appointments" },
    { title: "Reports", path: "/reports" }, // Route create chesi undali
    { title: "Medicines", path: "/order-medicine" },
    { title: "Support", path: "/support" },
    { title: "Profile", path: "/profile" },
  ];

  return (
    <div style={styles.gridContainer}>
      {gridItems.map((item, index) => (
        <div
          key={index}
          style={styles.gridButton}
          onClick={() => navigate(item.path)} // Button motham click chesthe navigate avthundi
        >
          {item.title}
        </div>
      ))}
    </div>
  );
}

const styles = {
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    padding: "40px",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  gridButton: {
    background: "#1e88e5",
    color: "white",
    padding: "30px",
    borderRadius: "10px",
    textAlign: "center",
    cursor: "pointer",
    fontSize: "1.2rem",
    fontWeight: "500",
    transition: "0.3s",
  },
};

export default DashboardGrid;
