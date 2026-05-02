"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { User, DEMO_USERS, generateId, getInitials } from "@/lib/data";

type AuthContextType = {
  currentUser: User | null;
  registeredUsers: User[];
  login: (email: string, password: string) => { success: boolean; error?: string };
  signup: (name: string, email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([...DEMO_USERS]);

  const login = useCallback(
    (email: string, password: string): { success: boolean; error?: string } => {
      // Check for admin login first
      if (email.toLowerCase() === "admin@dobu.app" && password === "admin123") {
        const adminUser: User = {
          id: "admin",
          name: "Admin",
          email: "admin@dobu.app",
          password: "admin123",
          initials: "AD",
          color: "#22c55e",
        };
        setCurrentUser(adminUser);
        return { success: true };
      }

      const user = registeredUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (!user) {
        return { success: false, error: "Invalid email or password." };
      }
      setCurrentUser(user);
      return { success: true };
    },
    [registeredUsers]
  );

  const signup = useCallback(
    (name: string, email: string, password: string): { success: boolean; error?: string } => {
      if (name.trim().length < 2) {
        return { success: false, error: "Name must be at least 2 characters." };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { success: false, error: "Please enter a valid email address." };
      }
      if (registeredUsers.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: "An account with this email already exists." };
      }
      if (password.length < 6) {
        return { success: false, error: "Password must be at least 6 characters." };
      }

      const COLORS = ["#22c55e", "#3b82f6", "#a855f7", "#f59e0b", "#ec4899", "#14b8a6"];
      const newUser: User = {
        id: `user_${generateId()}`,
        name: name.trim(),
        email: email.toLowerCase(),
        password,
        initials: getInitials(name.trim()),
        color: COLORS[registeredUsers.length % COLORS.length],
      };
      setRegisteredUsers((prev) => [...prev, newUser]);
      // Do NOT auto login after signup - user must confirm login manually
      return { success: true };
    },
    [registeredUsers]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, registeredUsers, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
