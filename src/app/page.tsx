"use client";

import React, { useState } from "react";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { NotificationProvider } from "@/contexts/NotificationContext";
import { AppProvider } from "@/contexts/AppContext";
import AuthScreen from "@/components/AuthScreen";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import DashboardScreen from "@/components/DashboardScreen";
import SplitterScreen from "@/components/SplitterScreen";
import BudgetsScreen from "@/components/BudgetsScreen";
import HistoryScreen from "@/components/HistoryScreen";
import ProfileScreen from "@/components/ProfileScreen";
import AdminDashboard from "@/components/AdminDashboard";

type Tab = "dashboard" | "splitter" | "budgets" | "history" | "profile";

function AppShell() {
  const { currentUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");

  if (!currentUser) {
    return <AuthScreen />;
  }

  // Admin dashboard - responsive layout
  if (currentUser.id === "admin") {
    return (
      <div className="flex flex-col h-screen bg-[#0a0a0a] max-w-md mx-auto relative overflow-hidden">
        <AdminDashboard />
      </div>
    );
  }

  // Regular user interface
  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] max-w-md mx-auto relative overflow-hidden">
      <Header onLogout={logout} onGoToProfile={() => setActiveTab("profile")} />
      <div className="flex-1 overflow-hidden relative flex flex-col">
        {activeTab === "dashboard" && <DashboardScreen />}
        {activeTab === "splitter" && <SplitterScreen />}
        {activeTab === "budgets" && <BudgetsScreen />}
        {activeTab === "history" && <HistoryScreen />}
        {activeTab === "profile" && <ProfileScreen />}
      </div>
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </div>
  );
}

export default function Home() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <AppProvider>
          <AppShell />
        </AppProvider>
      </AuthProvider>
    </NotificationProvider>
  );
}
