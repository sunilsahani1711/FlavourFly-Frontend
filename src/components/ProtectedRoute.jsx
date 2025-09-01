import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children, roles = [] }) => {
  const { token, role } = useSelector((state) => state.user);
  if (!token) return <Navigate to="/login" />;
  if (roles.length && !roles.includes(role)) return <Navigate to="/" />;
  return children;
};

export default ProtectedRoute;
