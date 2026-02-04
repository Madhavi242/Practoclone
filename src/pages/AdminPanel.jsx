function AdminPanel() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  return (
    <div style={{ padding: 40 }}>
      <h2>Admin Panel</h2>

      <h3>All Users</h3>
      {users.map((u, i) => (
        <p key={i}>
          {u.name} - {u.role}
        </p>
      ))}

      <h3>All Appointments</h3>
      {appointments.map((a) => (
        <p key={a.id}>
          {a.patientName} → {a.doctorName} ({a.status})
        </p>
      ))}
    </div>
  );
}

export default AdminPanel;
