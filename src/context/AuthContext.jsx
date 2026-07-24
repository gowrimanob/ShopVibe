import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import api, { USERS_ENDPOINT } from "../api/client";

const AuthContext = createContext(null);
const STORAGE_KEY = "shopvibe_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // restoring session from localStorage
  const [authError, setAuthError] = useState("");

  // Restore session on first load — this is the "remember me" bit
  // that reads whatever was saved to localStorage the last time
  // someone logged in on this browser.
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed to restore session:", err);
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const persistUser = (userData) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    setUser(userData);
  };

  const register = useCallback(async ({ username, email, password }) => {
    setAuthError("");
    try {
      const { data: existing } = await api.get(USERS_ENDPOINT);
      const emailTaken = existing.some(
        (u) => (u.email || "").toLowerCase() === email.toLowerCase()
      );
      if (emailTaken) {
        throw new Error("An account with this email already exists.");
      }

      const { data: created } = await api.post(USERS_ENDPOINT, {
        username,
        email,
        password, // NOTE: demo only — MockAPI has no hashing/auth of its own
        createdAt: new Date().toISOString(),
      });

      const { password: _pw, ...safeUser } = created;
      persistUser(safeUser);
      return safeUser;
    } catch (err) {
      const message = err.response
        ? "Could not reach the server. Please try again."
        : err.message || "Registration failed.";
      setAuthError(message);
      throw new Error(message);
    }
  }, []);

  const login = useCallback(async ({ email, password }) => {
    setAuthError("");
    try {
      const { data: allUsers } = await api.get(USERS_ENDPOINT);
      const match = allUsers.find(
        (u) =>
          (u.email || "").toLowerCase() === email.toLowerCase() &&
          u.password === password
      );

      if (!match) {
        throw new Error("Invalid email or password.");
      }

      const { password: _pw, ...safeUser } = match;
      persistUser(safeUser);
      return safeUser;
    } catch (err) {
      const message = err.response
        ? "Could not reach the server. Please try again."
        : err.message || "Login failed.";
      setAuthError(message);
      throw new Error(message);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    authError,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
