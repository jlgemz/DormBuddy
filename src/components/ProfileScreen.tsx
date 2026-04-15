"use client";

import React from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function ProfileScreen() {
  const { currentUser, logout } = useAuth();

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-6">
      {/* Profile Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-black text-base font-bold"
            style={{ backgroundColor: currentUser?.color ?? "#22c55e" }}
          >
            {currentUser?.initials}
          </div>
          <h1 className="text-2xl font-black text-white">Profile</h1>
        </div>
        <button className="text-gray-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>

      {/* User Avatar & Name */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative">
          <div className="w-36 h-36 rounded-full border-4 border-[#22c55e] flex items-center justify-center bg-[#1a1a1a]">
            <div
              className="w-32 h-32 rounded-full flex items-center justify-center text-white text-4xl font-bold"
              style={{ backgroundColor: currentUser?.color ?? "#22c55e" }}
            >
              {currentUser?.initials}
            </div>
          </div>
          <div className="absolute bottom-3 right-0 bg-[#22c55e] text-black text-xs font-bold px-3 py-1 rounded-full">
            PRO
          </div>
        </div>
        <h2 className="text-4xl font-black text-white mt-4">{currentUser?.name}</h2>
        <div className="flex items-center gap-1 mt-2">
          <svg className="w-5 h-5 text-[#22c55e]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          <span className="text-xl font-semibold text-[#22c55e]">House Lead</span>
        </div>
      </div>

      {/* Total Contributed */}
      <div className="bg-[#111111] rounded-2xl p-5 border border-[#1e1e1e]">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-2">
          TOTAL CONTRIBUTED THIS MONTH
        </p>
        <div className="flex items-end gap-2">
          <span className="text-5xl font-black text-white">$1,240.00</span>
          <span className="text-lg font-bold text-[#22c55e] mb-1">+12%</span>
        </div>
      </div>

      {/* Balance & Rank */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#111111] rounded-2xl p-5 border border-[#1e1e1e]">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-2">
            PERSONAL BALANCE
          </p>
          <span className="text-3xl font-black text-white">+$42.50</span>
          <div className="flex items-center gap-1.5 mt-1">
            <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
            <span className="text-sm text-[#22c55e] font-semibold">SETTLED</span>
          </div>
        </div>
        <div className="bg-[#111111] rounded-2xl p-5 border border-[#1e1e1e] border-r-[#22c55e]/30">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-2">
            HOUSEHOLD RANK
          </p>
          <span className="text-3xl font-black text-white">#2 / 8</span>
          <p className="text-sm text-gray-400 mt-1">Top Contributor</p>
        </div>
      </div>

      {/* Residence Card */}
      <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-[#22c55e]/10 flex items-center justify-center">
            <svg className="w-7 h-7 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white">Vantedge Heights</h3>
            <p className="text-gray-400">Active Resident since Feb 2023</p>
          </div>
          <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Account Settings */}
      <div className="mt-4">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-3">
          ACCOUNT SETTINGS
        </p>
        <div className="bg-[#111111] rounded-2xl overflow-hidden border border-[#1e1e1e]">
          <button className="w-full flex items-center justify-between p-4 border-b border-[#1e1e1e] hover:bg-[#161616] transition-colors">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span className="text-white text-xl">Payment Methods</span>
            </div>
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button className="w-full flex items-center justify-between p-4 border-b border-[#1e1e1e] hover:bg-[#161616] transition-colors">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="text-white text-xl">Subscription Details</span>
              <span className="ml-2 text-xs font-bold bg-[#22c55e] text-black px-2 py-0.5 rounded-full">
                PREMIUM
              </span>
            </div>
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button className="w-full flex items-center justify-between p-4 border-b border-[#1e1e1e] hover:bg-[#161616] transition-colors">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.31 2.31 0 0118 14.235V11a6 6 0 10-12 0v3.234c0 .517.196 1.014.53 1.397L5 17" />
              </svg>
              <span className="text-white text-xl">Notification Settings</span>
            </div>
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-[#161616] transition-colors">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-white text-xl">Security</span>
            </div>
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={logout}
        className="w-full border border-[#2a2a2a] text-red-400 font-bold py-4 rounded-full mt-6 flex items-center justify-center gap-2 text-xl hover:bg-red-400/10 hover:border-red-400/30 transition-all"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Log Out
      </button>

      <p className="text-center text-xs text-gray-600 mt-6">
        VERSION 2.4.0 · SMART HOUSE BOARDING
      </p>
    </div>
  );
}