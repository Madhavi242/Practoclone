import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem("isAuthenticated");

  if (!isAuth) {
    // User login avvakapothe login page ki redirect chestundi
    return <Navigate replace to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
