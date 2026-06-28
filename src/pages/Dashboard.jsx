import "./Dashboard.css";

import {
  useNavigate,
  Navigate,
} from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  // User Data

  const user =
    JSON.parse(localStorage.getItem("user"));

  // Agar login nahi hai
  // to landing page par bhej do

  if (!user) {
    return <Navigate to="/" />;
  }

  return (
    <div className="dashboard">

      {/* Navbar */}

      <div className="dashboard-navbar">

        <div className="dashboard-logo">
          AI Resume Builder<span>.</span>
        </div>

        <div className="dashboard-user">

          <p>
            Hi, {user.name}
          </p>

          <button className="logout-btn">
            Logout
          </button>

        </div>

      </div>

      {/* Main Area */}

      <div className="dashboard-content">

        {/* Create Resume */}

        <div
          className="dashboard-card"
          onClick={() =>
            navigate("/create-resume")
          }
        >
          <div className="card-icon blue">
            +
          </div>

          <h3>Create Resume</h3>
        </div>

      
{/* Upload Resume */}

<div
  className="dashboard-card"
  onClick={() =>
    navigate("/upload-resume")
  }
>

  {/* Upload Icon */}

  <div className="card-icon green">
    ↑
  </div>

  {/* Card Title */}

  <h3>
    Upload Resume
  </h3>

</div>



      </div>

    </div>
  );
}

export default Dashboard;