import { useContext } from "react";
import { authContext } from "../context/AuthProvider";
import { Navigate } from "react-router";
import toast from "react-hot-toast"
interface ProtectedRoutesProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

const ProtectedRoutes = ({
  children,
  allowedRoles,
}: ProtectedRoutesProps) => {
  const { user,loading } = useContext(authContext)!;

  if(loading)return <h1>loading.....</h1>

  if (!user) {
    toast.error("login first ")
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    toast.error("permission denied")
    return <Navigate to={`/`} replace />;
  }

  return children;
};

export default ProtectedRoutes;