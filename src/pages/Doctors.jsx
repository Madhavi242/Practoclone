import doctors from "../data/doctors";
import { useNavigate } from "react-router-dom";

function Doctors() {
  const navigate = useNavigate();

  return (
    <div style={styles.grid}>
      {doctors.map((doc) => (
        <div key={doc.id} style={styles.card}>
          <img src={doc.image} style={styles.img} />
          <h3>{doc.name}</h3>
          <p>{doc.specialization}</p>
          <button onClick={() => navigate(`/book/${doc.id}`)}>Book</button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: { display: "flex", gap: 20, padding: 40 },
  card: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    textAlign: "center",
  },
  img: { width: 100, borderRadius: "50%" },
};

export default Doctors;
