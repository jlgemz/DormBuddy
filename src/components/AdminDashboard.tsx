"use client";

import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

// Simple bar chart component
function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <div key={index} className="flex items-center gap-4">
          <div className="w-32 text-sm text-gray-400">{item.label}</div>
          <div className="flex-1">
            <div className="bg-[#1a1a1a] rounded-full h-8 relative overflow-hidden">
              <div
                className="bg-[#22c55e] h-full rounded-full transition-all duration-500"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-sm">{item.value}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const { currentUser, logout } = useAuth();

  // Mock data for admin dashboard
  const stats = [
    {
      title: "Total Users",
      value: "12,842",
      change: "+14%",
      changeText: "from last month",
      icon: (
        <svg className="w-12 h-12 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      ),
    },
    {
      title: "Physical Devices",
      value: "14,021",
      change: "+8%",
      changeText: "last month",
      icon: (
        <svg className="w-12 h-12 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
  ];

  const users = [
    { name: "Alex Corda", email: "ak@dobu.sys", date: "Oct 24, 2023" },
    { name: "Milan Romanov", email: "mr@dobu.sys", date: "Oct 25, 2023" },
    { name: "Jules Thorne", email: "jt@dobu.sys", date: "Oct 26, 2023" },
  ];

  const chartData = [
    { label: "Weekly Growth", value: 185 },
    { label: "Peak Registrations", value: 412 },
    { label: "Average Daily", value: 700 },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-white">DOBU Dashboard</h1>
        <button
          onClick={logout}
          className="text-gray-400 hover:text-white px-4 py-2 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-colors"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-[#111111] rounded-2xl p-6 border border-[#1e1e1e]">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-white font-bold text-lg mb-2">{stat.title}</h3>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-4xl font-black text-white">{stat.value}</span>
                  <span className="text-[#22c55e] font-bold">{stat.change}</span>
                </div>
                <p className="text-gray-500 text-sm">{stat.changeText}</p>
              </div>
              <div className="text-[#22c55e]">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* User Management */}
      <div className="bg-[#111111] rounded-2xl p-6 border border-[#1e1e1e]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-bold text-xl">User Management</h2>
          <button className="text-[#22c55e] text-sm font-semibold tracking-wider hover:text-[#16a34a]">
            EXPORT LOGS
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#2a2a2a]">
                <th className="text-gray-400 text-sm font-semibold uppercase tracking-wider pb-3">
                  User Identity
                </th>
                <th className="text-gray-400 text-sm font-semibold uppercase tracking-wider pb-3">
                  Name
                </th>
                <th className="text-gray-400 text-sm font-semibold uppercase tracking-wider pb-3">
                  Registration
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {users.map((user, index) => (
                <tr key={index}>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#22c55e]/20 flex items-center justify-center">
                        <svg className="w-4 h-4 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <span className="text-white text-sm">{user.email}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="text-white">{user.name}</span>
                  </td>
                  <td className="py-4">
                    <span className="text-gray-400 text-sm">{user.date}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Registration Trends */}
      <div className="bg-[#111111] rounded-2xl p-6 border border-[#1e1e1e]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white font-bold text-xl">Registration Trends</h2>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
            <span className="text-gray-400 text-sm">Last 30 Days Growth</span>
          </div>
        </div>
        <BarChart data={chartData} />
      </div>

      {/* Footer */}
      <div className="text-center text-gray-600 text-sm mt-8">
        <p>DOBU Admin Dashboard • Smart House Boarding System</p>
        <p className="mt-1">© 2026 All Rights Reserved</p>
      </div>
    </div>
  );
}