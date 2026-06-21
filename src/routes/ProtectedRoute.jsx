// React Router
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  // Check Login Status
  const isLoggedIn =
    localStorage.getItem("isLoggedIn");

  // If Not Logged In
  if (!isLoggedIn) {

    return <Navigate to="/login" />;
  }

  // If Logged In
  return children;
}

export default ProtectedRoute;