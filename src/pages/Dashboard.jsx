import "./Dashboard.css";
import { useNavigate, Navigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  // =====================================
  // Check User Login Status
  // =====================================

  // LocalStorage se user data nikal rahe hain
  const user =
    JSON.parse(localStorage.getItem("user"));

  // Agar user login nahi hai
  // to Dashboard access na do
  // aur Landing Page par bhej do

  if (!user) {
    return <Navigate to="/" />;
  }

  // =====================================
  // Logout Function
  // =====================================

  const handleLogout = () => {

    // LocalStorage se user remove karo
    localStorage.removeItem("user");

    alert("Logout Successful");

    // Landing Page par redirect
    navigate("/");
  };

  return (
    <div className="dashboard">

      {/* ======================
          Navbar
      ====================== */}

      <div className="dashboard-navbar">

        {/* Logo */}
        <div className="dashboard-logo">
          AI Resume Builder <span>.</span>
        </div>

        {/* User Area */}
        <div className="dashboard-user">

          <p>
            Hi, {user.name}
          </p>

          {/* Logout Button */}
          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>

      {/* ======================
          Dashboard Cards
      ====================== */}

      <div className="dashboard-content">

        {/* Create Resume */}
        <div className="dashboard-card">

          <div className="card-icon blue">
            +
          </div>

          <h3>Create Resume</h3>

        </div>

        {/* Resume Analyze */}
        <div className="dashboard-card">

          <div className="card-icon purple">
            ↑
          </div>

          <h3>Resume Analyze</h3>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;