import { Navigate } from "react-router-dom";
import { useAuth } from "./keycloakProvider";

export default function ProtectedRoute({ children }) {
  const { authenticated, initialized } = useAuth();

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700">
        Vérification de l'authentification...
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/accueil" replace />;
  }
  
  return children;
}
