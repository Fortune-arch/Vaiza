import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

const KEY = "vaiza-user";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) localStorage.setItem(KEY, JSON.stringify(user));
      else localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }, [user]);

  const login = ({ role, name = "", phone = "", email = "", method = "phone", businessName = "" }) => {
    const displayName =
      name ||
      (phone
        ? phone.slice(0, 8)
        : email
        ? email.split("@")[0]
        : role === "tenant"
        ? "Renter"
        : role);
    const u = {
      role,
      name: displayName,
      phone,
      email,
      method,
      businessName,
      nin_verified: false,
      landlordVerified: false,
    };
    setUser(u);
    return u;
  };

  const verifyNIN = () =>
    setUser((prev) => (prev ? { ...prev, nin_verified: true } : prev));

  const verifyLandlord = () =>
    setUser((prev) => (prev ? { ...prev, landlordVerified: true } : prev));

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, verifyNIN, verifyLandlord, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
