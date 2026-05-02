"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

// Notification Modal
function NotificationModal({ onClose }: { onClose: () => void }) {
  const notifications = [
    { id: 1, message: "New user registration: john@example.com", time: "2 minutes ago", type: "user" },
    { id: 2, message: "System backup completed successfully", time: "1 hour ago", type: "system" },
    { id: 3, message: "High memory usage detected", time: "3 hours ago", type: "alert" },
  ];

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-[#1a1a1a] rounded-2xl w-full max-w-md overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a2a2a] flex-shrink-0">
          <h2 className="text-white font-bold text-lg">Notifications</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto flex-1">
          <div className="p-4 space-y-3">
            {notifications.map((notif) => (
              <div key={notif.id} className="bg-[#111111] rounded-xl p-4 border border-[#2a2a2a]">
                <p className="text-white text-sm">{notif.message}</p>
                <p className="text-gray-400 text-xs mt-1">{notif.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// User Modal
function UserModal({ user, onClose, onSave, isAdd }: {
  user?: any;
  onClose: () => void;
  onSave: (userData: any) => void;
  isAdd: boolean;
}) {
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    date: user?.date || new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-[#1a1a1a] rounded-2xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a2a2a]">
          <h2 className="text-white font-bold text-lg">{isAdd ? 'Add User' : 'Edit User'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
              Full Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#22c55e] transition-colors"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#22c55e] transition-colors"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
              Registration Date
            </label>
            <input
              type="text"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#22c55e] transition-colors"
              required
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-[#2a2a2a] text-gray-400 py-3 rounded-xl text-sm hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-[#22c55e] text-black font-bold py-3 rounded-xl text-sm hover:bg-[#16a34a] transition-colors"
            >
              {isAdd ? 'Add User' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Delete Confirmation Modal
function DeleteModal({ user, onClose, onConfirm }: { user: any; onClose: () => void; onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] rounded-2xl w-full max-w-sm p-6">
        <h3 className="text-white font-bold text-lg mb-2">Delete User</h3>
        <p className="text-gray-400 text-sm mb-6">
          Are you sure you want to delete {user.name}? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 border border-[#2a2a2a] text-gray-400 py-3 rounded-xl text-sm hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-red-600 text-white font-bold py-3 rounded-xl text-sm hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// Simple bar chart component
function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="space-y-3">
      {data.map((item, index) => (
        <div key={index} className="flex items-center gap-3">
          <div className="w-28 sm:w-32 text-xs sm:text-sm text-gray-400 truncate">{item.label}</div>
          <div className="flex-1">
            <div className="bg-[#1a1a1a] rounded-full h-6 sm:h-8 relative overflow-hidden">
              <div
                className="bg-[#22c55e] h-full rounded-full transition-all duration-500"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-xs sm:text-sm">{item.value}</span>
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

  // State management
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [deletingUser, setDeletingUser] = useState<any>(null);
  const [notificationCount, setNotificationCount] = useState(3);

  // Mock data for admin dashboard
  const [users, setUsers] = useState([
    { id: 1, name: "Alex Corda", email: "ak@dobu.sys", date: "Oct 24, 2023" },
    { id: 2, name: "Milan Romanov", email: "mr@dobu.sys", date: "Oct 25, 2023" },
    { id: 3, name: "Jules Thorne", email: "jt@dobu.sys", date: "Oct 26, 2023" },
  ]);

  const stats = [
    {
      title: "Total Users",
      value: users.length.toString(),
      change: "+14%",
      changeText: "from last month",
      icon: (
        <svg className="w-10 h-10 sm:w-12 sm:h-12 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
        <svg className="w-10 h-10 sm:w-12 sm:h-12 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
  ];

  const chartData = [
    { label: "Weekly Growth", value: 185 },
    { label: "Peak Registrations", value: 412 },
    { label: "Average Daily", value: 700 },
  ];

  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // User management functions
  const handleAddUser = () => {
    setEditingUser(null);
    setShowUserModal(true);
  };

  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setShowUserModal(true);
  };

  const handleDeleteUser = (user: any) => {
    setDeletingUser(user);
    setShowDeleteModal(true);
  };

  const handleSaveUser = (userData: any) => {
    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...userData } : u));
    } else {
      const newUser = { ...userData, id: Date.now() };
      setUsers([...users, newUser]);
    }
    setShowUserModal(false);
    setEditingUser(null);
  };

  const handleConfirmDelete = () => {
    setUsers(users.filter(u => u.id !== deletingUser.id));
    setShowDeleteModal(false);
    setDeletingUser(null);
  };

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      setNotificationCount(prev => prev > 0 ? prev : Math.floor(Math.random() * 5) + 1);
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-6">
      {/* Mobile Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-black text-white">DOBU Admin</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowNotifications(true)}
            className="relative p-2 text-gray-400 hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {notificationCount > 9 ? "9+" : notificationCount}
              </span>
            )}
          </button>
          <button
            onClick={logout}
            className="text-gray-400 hover:text-white px-3 py-1.5 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-colors text-sm"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#22c55e] transition-colors"
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {stats.map((stat, index) => (
          <div key={index} className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-base mb-1">{stat.title}</h3>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-black text-white">{stat.value}</span>
                  <span className="text-[#22c55e] font-bold text-sm">{stat.change}</span>
                </div>
                <p className="text-gray-500 text-xs">{stat.changeText}</p>
              </div>
              <div className="text-[#22c55e] ml-3 flex-shrink-0">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* User Management */}
      <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-bold text-lg">User Management</h2>
          <div className="flex gap-2">
            <button
              onClick={handleAddUser}
              className="bg-[#22c55e] text-black font-bold px-3 py-1.5 rounded-lg text-xs hover:bg-[#16a34a] transition-colors flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add
            </button>
            <button className="text-[#22c55e] text-xs font-semibold tracking-wider hover:text-[#16a34a] px-3 py-1.5 border border-[#22c55e] rounded-lg hover:bg-[#22c55e]/10 transition-colors">
              EXPORT
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <p>No users found matching &ldquo;{searchTerm}&rdquo;</p>
            </div>
          ) : (
            filteredUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-3 bg-[#0a0a0a] rounded-xl">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#22c55e]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{user.name}</p>
                    <p className="text-gray-400 text-xs truncate">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                  <p className="text-gray-400 text-xs mr-2">{user.date}</p>
                  <button
                    onClick={() => handleEditUser(user)}
                    className="p-1.5 text-gray-400 hover:text-[#22c55e] hover:bg-[#22c55e]/10 rounded transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDeleteUser(user)}
                    className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Registration Trends */}
      <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-bold text-lg">Registration Trends</h2>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
            <span className="text-gray-400 text-xs">Last 30 Days Growth</span>
          </div>
        </div>
        <BarChart data={chartData} />
      </div>

      {/* Footer */}
      <div className="text-center text-gray-600 text-xs mt-6">
        <p className="mb-1">DOBU Admin Dashboard • Smart House Boarding System</p>
        <p>© 2026 All Rights Reserved</p>
      </div>

      {/* Modals */}
      {showNotifications && (
        <NotificationModal onClose={() => setShowNotifications(false)} />
      )}

      {showUserModal && (
        <UserModal
          user={editingUser}
          onClose={() => {
            setShowUserModal(false);
            setEditingUser(null);
          }}
          onSave={handleSaveUser}
          isAdd={!editingUser}
        />
      )}

      {showDeleteModal && (
        <DeleteModal
          user={deletingUser}
          onClose={() => {
            setShowDeleteModal(false);
            setDeletingUser(null);
          }}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}