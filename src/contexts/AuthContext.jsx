import { createContext, useContext, useEffect, useState } from "react";
import { api, getToken, setToken } from "../api";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

const KEY = "vaiza-user";

const loadUser = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(loadUser);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(KEY, JSON.stringify(user));
      else localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }, [user]);

  useEffect(() => {
    if (!getToken()) return;
    api("/auth/me")
      .then(({ user: serverUser }) => setUser(serverUser))
      .catch(() => {
        /* keep local user if server unreachable */
      });
  }, []);

  const login = ({
    role,
    name = "",
    phone = "",
    email = "",
    method = "phone",
    businessName = "",
    nin_verified = false,
    landlordVerified = false,
  }) => {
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
      nin_verified,
      landlordVerified,
    };
    setUser(u);
    api("/auth/login", { method: "POST", body: u })
      .then(({ user: serverUser, token }) => {
        setToken(token);
        setUser(serverUser);
      })
      .catch(() => {});
    return u;
  };

  const verifyNIN = () => {
    setUser((prev) => (prev ? { ...prev, nin_verified: true } : prev));
    api("/auth/verify-nin", { method: "POST" }).catch(() => {});
  };

  const verifyLandlord = () => {
    setUser((prev) => (prev ? { ...prev, landlordVerified: true } : prev));
    api("/auth/verify-landlord", { method: "POST" }).catch(() => {});
  };

  const logout = () => {
    setUser(null);
    api("/auth/logout", { method: "POST" }).catch(() => {});
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, verifyNIN, verifyLandlord, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;