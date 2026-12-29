
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function GuestRoute({ children }) {
  const { user, admin } = useAuth();

  if (user) {
    return <Navigate to="/" replace />;
  }

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}

export default GuestRoute;
