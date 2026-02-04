import Navbar from "../components/Navbar";

function Profile() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <h2>Profile 👤</h2>
        <p>
          <b>Email:</b> {user.email}
        </p>
        <p>
          <b>Role:</b> {user.role}
        </p>
      </div>
    </>
  );
}

const styles = { container: { padding: "30px" } };

export default Profile;
