"use client";

import React from "react";
import { useNotifications } from "@/contexts/NotificationContext";

type Props = {
  onClose: () => void;
};

// Module-level stable timestamp — pure, not called during render
const PANEL_NOW = new Date().getTime();

function timeAgo(date: Date): string {
  const diff = Math.floor((PANEL_NOW - date.getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function NotificationPanel({ onClose }: Props) {
  const { notifications, dismissNotification, markAllRead } = useNotifications();

  React.useEffect(() => {
    markAllRead();
  }, [markAllRead]);

  return (
    <div className="absolute top-14 right-0 left-0 mx-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl shadow-2xl z-50 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a2a]">
        <span className="text-sm font-bold text-white">Notifications</span>
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors text-xs font-semibold">
          Close
        </button>
      </div>
      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="px-4 py-8 text-center text-gray-500 text-sm">No notifications yet.</div>
        ) : (
          notifications.map((n) => (
            <div key={n.id} className="flex items-start gap-3 px-4 py-3 border-b border-[#2a2a2a]/50 last:border-0">
              <div className="flex-shrink-0 w-8 h-8 bg-[#22c55e]/10 rounded-full flex items-center justify-center mt-0.5">
                <svg className="w-4 h-4 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white leading-snug">{n.message}</p>
                <p className="text-xs text-gray-500 mt-0.5">{timeAgo(n.timestamp)}</p>
              </div>
              <button
                onClick={() => dismissNotification(n.id)}
                className="text-gray-600 hover:text-gray-400 transition-colors flex-shrink-0 mt-0.5"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
