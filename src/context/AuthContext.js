import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await api.get("/user");
      setUser(res.data.data);
    } catch {
      setToken(null);
      localStorage.removeItem("token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = async (email, password) => {
    const res = await api.post("/login", { email, password });
    const { user, token } = res.data.data;
    setUser(user);
    setToken(token);
    localStorage.setItem("token", token);
    return user;
  };

  const register = async (name, email, password, password_confirmation, role = "pelanggan") => {
    const res = await api.post("/register", {
      name,
      email,
      password,
      password_confirmation,
      role,
    });
    const { user, token } = res.data.data;
    setUser(user);
    setToken(token);
    localStorage.setItem("token", token);
    return user;
  };

  const logout = async () => {
    try {
      await api.post("/logout");
    } catch {
      // ignore
    }
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
