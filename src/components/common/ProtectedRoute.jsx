
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function ProtectedRoute({ children }) {
  const { user, admin } = useAuth();

  if (!user || admin) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
