// =====================================
// React Imports
// =====================================
import { useState } from "react";

// =====================================
// React Router Imports
// =====================================
import { Link, useNavigate } from "react-router-dom";

function Login() {

  // Dashboard redirect ke liye
  const navigate = useNavigate();

  // Input states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Login Function
  const handleLogin = () => {

    // LocalStorage se user data lena
    const savedUser =
      JSON.parse(localStorage.getItem("user"));

    // Credentials check
    if (
      savedUser?.email === email &&
      savedUser?.password === password
    ) {

      alert("Login Successful");

      // Dashboard Page Open
      navigate("/dashboard");

    } else {

      alert("Invalid Credentials");

    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        {/* Heading */}
        <h1>Login</h1>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Email"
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

        {/* Login Button */}
        <button onClick={handleLogin}>
          Login
        </button>

        {/* Signup Link */}
        <p>
          Don't have account?{" "}
          <Link to="/signup">
            Signup
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;