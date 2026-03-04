import type { ReactNode } from "react";
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }: { children: ReactNode }){
    const { user } = useAuth();
    return user ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;