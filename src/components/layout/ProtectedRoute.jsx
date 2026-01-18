import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "../../utils/auth.guard";

const ProtectedRoute = () => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;
