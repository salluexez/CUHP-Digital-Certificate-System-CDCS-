import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getCurrentAdmin } from "../api/authApi";

const AuthContext = createContext(null);

export function AppProviders({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = window.localStorage.getItem("cdcs_token");

    if (!token) {
      setLoading(false);
      return;
    }

    getCurrentAdmin()
      .then((response) => setAdmin(response.admin))
      .catch(() => {
        window.localStorage.removeItem("cdcs_token");
        setAdmin(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(
    () => ({
      admin,
      loading,
      login(token, profile) {
        window.localStorage.setItem("cdcs_token", token);
        setAdmin(profile);
      },
      logout() {
        window.localStorage.removeItem("cdcs_token");
        setAdmin(null);
      },
    }),
    [admin, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AppProviders.");
  }
  return context;
}
