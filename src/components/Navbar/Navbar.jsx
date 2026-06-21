// React Router Link
import { Link } from "react-router-dom";
import "./Navbar.css";



// CSS
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      {/* Logo */}
      <div className="logo">
        AI Resume Builder<span>.</span>
      </div>

      {/* Navigation */}
      <nav className="nav-links">

      <a href="#hero">Home</a>
<a href="#advantages">Perks</a>
<a href="#features">Features</a>

      </nav>

      <div className="nav-actions">

        {/* Signup */}
       <Link to="/signup">
  <button className="start-btn">
    Get Started →
  </button>
</Link>

        {/* Login */}
     <Link to="/login">
  <button className="profile-btn">
    👤
  </button>
</Link>

      </div>

    </header>
  );
}

export default Navbar;