import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext/AuthContext";

export default function ProtectedRoute({
  children,
}: {
  children: ReactNode;
}) {
  const { userLogin } = useContext(AuthContext);

  if (!userLogin) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}