function MyAppointments() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  const myApps = appointments.filter((a) => a.patientName === user.name);

  return (
    <div style={{ padding: 40 }}>
      <h2>My Appointments</h2>
      {myApps.map((app) => (
        <div key={app.id} style={styles.card}>
          <p>Doctor: {app.doctorName}</p>
          <p>Date: {app.date}</p>
          <p>
            Status: <b>{app.status}</b>
          </p>
        </div>
      ))}
    </div>
  );
}

const styles = { card: { padding: 20, background: "#f5f5f5", margin: 10 } };
export default MyAppointments;
