import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({
  children,
}) {
  const [token, setToken] =
    useState(null);

  const [role, setRole] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const savedToken =
      localStorage.getItem("token");

    const savedRole =
      localStorage.getItem("role");

    if (savedToken) {
      setToken(savedToken);
      setRole(savedRole);
    }

    setLoading(false);
  }, []);

  const login = (
    accessToken,
    userRole
  ) => {
    localStorage.setItem(
      "token",
      accessToken
    );

    localStorage.setItem(
      "role",
      userRole
    );

    setToken(accessToken);
    setRole(userRole);
  };

  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "role"
    );

    setToken(null);
    setRole(null);
  };

  const value = {
    token,
    role,
    loading,

    login,
    logout,

    isAuthenticated:
      !!token,

    isAdmin:
      role === "ADMIN",

    isCastingDirector:
      role ===
      "CASTING_DIRECTOR",

    isTalent:
      role === "TALENT",
  };

  return (
    <AuthContext.Provider
      value={value}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}