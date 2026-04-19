"use client";

import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNotifications } from "@/contexts/NotificationContext";
import NotificationPanel from "./NotificationPanel";

type Props = {
  onLogout: () => void;
  onGoToProfile: () => void;
};

export default function Header({ onLogout, onGoToProfile }: Props) {
  const { currentUser } = useAuth();
  const { unreadCount } = useNotifications();
  const [showNotif, setShowNotif] = useState(false);

  return (
    <div className="relative">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#1a1a1a]">
        <button
          onClick={onGoToProfile}
          className="flex items-center gap-2"
          title="Go to Profile"
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-black text-xs font-bold"
            style={{ backgroundColor: currentUser?.color ?? "#22c55e" }}
          >
            {currentUser?.initials}
          </div>
        </button>
        <div className="flex items-center gap-1">
          <span className="text-white font-bold text-base">DoBu</span>
          <span className="text-gray-500 text-xs ml-1">Finance</span>
        </div>
        <button
          onClick={() => setShowNotif(!showNotif)}
          className="relative p-2"
          aria-label="Notifications"
        >
          <svg
            className={`w-5 h-5 transition-colors ${unreadCount > 0 ? "text-[#22c55e]" : "text-gray-400"}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
      </div>
      {showNotif && <NotificationPanel onClose={() => setShowNotif(false)} />}
    </div>
  );
}
