import { createContext, useContext, useState, ReactNode } from "react";
import api from "../api/axios";
import { AuthResponse, Role, User } from "../types";

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string, phone: string, address: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("lms_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState<string | null>(localStorage.getItem("lms_token"));

  function persist(res: AuthResponse) {
    const loggedInUser: User = {
      id: res.userId,
      fullName: res.fullName,
      email: res.email,
      role: res.role as Role,
    };
    localStorage.setItem("lms_token", res.token);
    localStorage.setItem("lms_user", JSON.stringify(loggedInUser));
    setToken(res.token);
    setUser(loggedInUser);
  }

  async function login(email: string, password: string) {
    const { data } = await api.post<AuthResponse>("/auth/login", { email, password });
    persist(data);
  }

  async function register(fullName: string, email: string, password: string, phone: string, address: string) {
    const { data } = await api.post<AuthResponse>("/auth/register", {
      fullName, email, password, phone, address,
    });
    persist(data);
  }

  function logout() {
    localStorage.removeItem("lms_token");
    localStorage.removeItem("lms_user");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
