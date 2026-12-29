
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function AdminProtectedRoute({ children }) {
  const { admin, user } = useAuth();

  if (!admin || user) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default AdminProtectedRoute;
