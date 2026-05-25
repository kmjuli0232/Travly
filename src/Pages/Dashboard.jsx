import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  // ✅ safe parse (crash avoid)
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const logout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");

    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h1>Welcome 🎉</h1>

        {user ? (
          <>
            <h2>{user.name}</h2>
            <p>{user.email}</p>

            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <p>No user found. Please login first.</p>

            <button onClick={() => navigate("/login")}>Go to Login</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
