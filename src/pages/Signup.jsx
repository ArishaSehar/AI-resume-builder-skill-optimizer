// =====================================
// React Imports
// =====================================
import { useState } from "react";

// =====================================
// React Router Imports
// =====================================
import { Link, useNavigate } from "react-router-dom";

function Signup() {

  // Page Navigation Hook
  const navigate = useNavigate();

  // =====================================
  // States
  // =====================================

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  // =====================================
  // Signup Function
  // =====================================

  const handleSignup = () => {

    // Check Empty Fields
    if (!name || !email || !password) {

      alert("Please fill all fields");

      return;
    }

    // Password Length Check
    if (password.length < 6) {

      alert(
        "Password must be at least 6 characters"
      );

      return;
    }

    // Create User Object
    const user = {
      name,
      email,
      password,
    };

    // Save User In Local Storage
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    // Success Message
    alert("Signup Successful");

    // Redirect To Login Page
    navigate("/login");
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        {/* Page Heading */}
        <h1>Sign Up</h1>

        {/* Name Input */}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        {/* Email Input */}
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        {/* Password Input */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {/* Signup Button */}
        <button onClick={handleSignup}>
          Sign Up
        </button>

        {/* Login Link */}
        <p>
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Signup;