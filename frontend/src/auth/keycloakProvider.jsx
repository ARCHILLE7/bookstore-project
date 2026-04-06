
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import keycloak from "./keycloack";

const AuthContext = createContext({
  keycloak,
  authenticated: false,
  initialized: false,
});

export default function KeycloakProvider({ children }) {
  const [initialized, setInitialized] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    keycloak
      .init({ onLoad: "check-sso", pkceMethod: "S256" })
      .then((auth) => {
        setAuthenticated(auth);
      })
      .catch(() => {
        setAuthenticated(false);
      })
      .finally(() => {
        setInitialized(true);
      });
  }, []);

  const authValue = useMemo(
    () => ({ keycloak, authenticated, initialized }),
    [authenticated, initialized]
  );

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700">
        Chargement de la sécurité...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export { keycloak };
