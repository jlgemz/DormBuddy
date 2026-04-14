"use client";

import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useApp } from "@/contexts/AppContext";
import { useNotifications } from "@/contexts/NotificationContext";
import { formatCurrency } from "@/lib/data";

// SVG Spending Trend Chart
function SpendingTrendChart({
  rentData,
  utilData,
}: {
  rentData: number[];
  utilData: number[];
}) {
  const months = ["JAN", "FEB", "MAR", "APR", "MAY"];
  const W = 280;
  const H = 100;
  const PAD = { top: 10, bottom: 20, left: 10, right: 10 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const allVals = [...rentData, ...utilData];
  const maxVal = Math.max(...allVals, 1);

  function toX(i: number) {
    return PAD.left + (i / (months.length - 1)) * chartW;
  }
  function toY(v: number) {
    return PAD.top + chartH - (v / maxVal) * chartH;
  }
  function pathD(data: number[]) {
    return data
      .map((v, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(v)}`)
      .join(" ");
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }}>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((pct) => (
        <line
          key={pct}
          x1={PAD.left}
          x2={W - PAD.right}
          y1={PAD.top + chartH * (1 - pct)}
          y2={PAD.top + chartH * (1 - pct)}
          stroke="#2a2a2a"
          strokeWidth={0.5}
        />
      ))}

      {/* Rent line */}
      <path d={pathD(rentData)} fill="none" stroke="#22c55e" strokeWidth={2} strokeLinejoin="round" />
      {rentData.map((v, i) => (
        <circle key={i} cx={toX(i)} cy={toY(v)} r={3} fill="#22c55e" />
      ))}

      {/* Utilities line */}
      <path d={pathD(utilData)} fill="none" stroke="#6b7280" strokeWidth={2} strokeLinejoin="round" />
      {utilData.map((v, i) => (
        <circle key={i} cx={toX(i)} cy={toY(v)} r={3} fill="#6b7280" />
      ))}

      {/* X-axis labels */}
      {months.map((m, i) => (
        <text
          key={m}
          x={toX(i)}
          y={H - 4}
          textAnchor="middle"
          fill="#6b7280"
          fontSize={8}
        >
          {m}
        </text>
      ))}
    </svg>
  );
}

// Request Payment Modal
function RequestPaymentModal({ onClose }: { onClose: () => void }) {
  const { currentUser, registeredUsers } = useAuth();
  const { addPaymentRequest, addRoommateActivity } = useApp();
  const { addNotification } = useNotifications();
  const [toUserId, setToUserId] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const otherUsers = registeredUsers.filter((u) => u.id !== currentUser?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!toUserId) return setError("Please select who to request from.");
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) return setError("Please enter a valid amount.");
    if (!description.trim()) return setError("Please add a description.");

    const toUser = registeredUsers.find((u) => u.id === toUserId);
    addPaymentRequest({
      fromUserId: currentUser!.id,
      toUserId,
      amount: amt,
      description: description.trim(),
      status: "pending",
    });
    addRoommateActivity({
      userId: currentUser!.id,
      description: `${currentUser!.name} requested a payment`,
      detail: description.trim(),
      amount: amt,
      timeAgo: "just now",
      isPositive: false,
    });
    addNotification(
      `Payment request of ${formatCurrency(amt)} sent to ${toUser?.name} for "${description}".`
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-[#1a1a1a] rounded-2xl w-full max-w-md overflow-hidden max-h-[90vh] flex flex-col">
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 bg-[#3a3a3a] rounded-full" />
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#2a2a2a] flex-shrink-0">
          <h2 className="text-white font-bold text-lg">Request Payment</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
            {/* From — read only */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                From (You)
              </label>
              <div className="flex items-center gap-3 bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-4 py-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-black text-xs font-bold flex-shrink-0"
                  style={{ backgroundColor: currentUser?.color ?? "#22c55e" }}
                >
                  {currentUser?.initials}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{currentUser?.name}</p>
                  <p className="text-gray-500 text-xs">{currentUser?.email}</p>
                </div>
                <div className="ml-auto">
                  <span className="text-xs text-[#22c55e] bg-[#22c55e]/10 px-2 py-0.5 rounded">YOU</span>
                </div>
              </div>
            </div>

            {/* To */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                Request From
              </label>
              <select
                value={toUserId}
                onChange={(e) => setToUserId(e.target.value)}
                className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#22c55e]/50 appearance-none"
              >
                <option value="">Select roommate...</option>
                {otherUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                Amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg font-bold">$</span>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl pl-8 pr-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this for?"
                className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#22c55e] text-black font-bold py-4 rounded-full hover:bg-[#16a34a] active:scale-[0.98] transition-all"
            >
              Send Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function DashboardScreen() {
  const { currentUser, registeredUsers } = useAuth();
  const { paymentRequests, roommateActivity, bills, transactions } = useApp();
  const { addNotification } = useNotifications();
  const [showRequestModal, setShowRequestModal] = useState(false);

  // Compute balances from actual data
  const owedToYou = paymentRequests
    .filter((r) => r.fromUserId === currentUser?.id && r.status === "pending")
    .reduce((s, r) => s + r.amount, 0);

  const youOwe = paymentRequests
    .filter((r) => r.toUserId === currentUser?.id && r.status === "pending")
    .reduce((s, r) => s + r.amount, 0);

  const houseBalance = owedToYou + youOwe + transactions.reduce((s, t) => s + Math.abs(t.amount), 0);

  // Spending trend data (last 5 months — grow from transactions)
  const rentData = [0, 0, 0, 0, 0];
  const utilData = [0, 0, 0, 0, 0];
  transactions.forEach((tx) => {
    const idx = 4; // put in latest month
    if (tx.category === "Utilities") utilData[idx] += tx.amount;
    else rentData[idx] += tx.amount;
  });

  const getUserById = (id: string) => registeredUsers.find((u) => u.id === id);

  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-6">
        {/* House Balance */}
        <div>
          <p className="text-xs font-semibold text-[#22c55e] tracking-widest uppercase mb-1">
            Total House Balance
          </p>
          <div className="flex items-end gap-2">
            <h1 className="text-4xl font-black text-white">{formatCurrency(houseBalance)}</h1>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <svg className="w-3.5 h-3.5 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            <span className="text-[#22c55e] text-sm font-semibold">+0%</span>
            <span className="text-gray-500 text-sm">this month</span>
          </div>
        </div>

        {/* Request Payment CTA */}
        <button
          onClick={() => setShowRequestModal(true)}
          className="w-full bg-[#22c55e] text-black font-bold py-4 rounded-full flex items-center justify-center gap-2 hover:bg-[#16a34a] active:scale-[0.98] transition-all text-base"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          Request Payment
        </button>

        {/* Owed to You */}
        <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
          <p className="text-xs text-gray-400 mb-2">Owed to You</p>
          <p className="text-3xl font-black text-white mb-3">{formatCurrency(owedToYou)}</p>
          <div className="h-1.5 bg-[#2a2a2a] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#22c55e] rounded-full transition-all duration-500"
              style={{ width: owedToYou > 0 ? "100%" : "0%" }}
            />
          </div>
        </div>

        {/* You Owe */}
        <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
          <p className="text-xs text-gray-400 mb-2">You Owe</p>
          <p className="text-3xl font-black text-white mb-2">{formatCurrency(youOwe)}</p>
          {youOwe > 0 && (
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-red-500 rounded-full" />
              <span className="text-xs text-red-400">Due in 3 days</span>
            </div>
          )}
        </div>

        {/* Spending Trends */}
        <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-white font-bold text-base">Spending Trends</h3>
              <p className="text-gray-500 text-xs">Monthly utility vs rent distribution</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
                <span className="text-[10px] text-gray-400">RENT</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-gray-500" />
                <span className="text-[10px] text-gray-400">UTILITIES</span>
              </div>
            </div>
          </div>
          <SpendingTrendChart rentData={rentData} utilData={utilData} />
        </div>

        {/* Roommate Activity */}
        <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-bold">Roommate Activity</h3>
            <button className="text-[#22c55e] text-xs font-bold tracking-wider">VIEW ALL</button>
          </div>
          {roommateActivity.length === 0 ? (
            <p className="text-gray-600 text-sm text-center py-4">No activity yet. Start by requesting a payment!</p>
          ) : (
            <div className="space-y-3">
              {roommateActivity.slice(0, 5).map((item) => {
                const user = getUserById(item.userId);
                return (
                  <div key={item.id} className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-black text-xs font-bold flex-shrink-0"
                      style={{ backgroundColor: user?.color ?? "#22c55e" }}
                    >
                      {user?.initials ?? "??"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white">
                        <span className="font-semibold">{user?.name}</span>{" "}
                        {item.description.replace(user?.name ?? "", "").trim()}
                      </p>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">{item.detail} · {item.timeAgo}</p>
                    </div>
                    <span
                      className={`text-sm font-bold ${
                        item.isPositive ? "text-[#22c55e]" : "text-white"
                      }`}
                    >
                      {item.isPositive ? "+" : ""}
                      {formatCurrency(item.amount)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Upcoming Bills */}
        <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="text-white font-bold">Upcoming Bills</h3>
          </div>
          {bills.length === 0 ? (
            <p className="text-gray-600 text-sm text-center py-4">No bills added yet.</p>
          ) : (
            <div className="space-y-3">
              {bills.map((bill) => {
                const statusColors = {
                  overdue: "text-red-400",
                  upcoming: "text-[#22c55e]",
                  draft: "text-gray-400",
                };
                const barColors = {
                  overdue: "bg-red-400",
                  upcoming: "bg-[#22c55e]",
                  draft: "bg-gray-600",
                };
                return (
                  <div key={bill.id} className="flex items-center gap-3">
                    <div className={`w-1 h-10 rounded-full ${barColors[bill.status]} flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">{bill.name}</p>
                      <p className="text-gray-500 text-xs">DUE: {bill.dueDate} · {bill.assignedTo}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white text-sm font-bold">{formatCurrency(bill.amount)}</p>
                      <p className={`text-xs font-semibold ${statusColors[bill.status]}`}>
                        {bill.status.toUpperCase()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Add bill for demo */}
        <AddBillForm />
      </div>

      {showRequestModal && (
        <RequestPaymentModal onClose={() => setShowRequestModal(false)} />
      )}
    </>
  );
}

function AddBillForm() {
  const { addBill } = useApp();
  const { addNotification } = useNotifications();
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState<"overdue" | "upcoming" | "draft">("upcoming");

  if (!show) {
    return (
      <button
        onClick={() => setShow(true)}
        className="w-full border border-dashed border-[#2a2a2a] rounded-2xl py-3 text-gray-600 text-sm hover:border-[#22c55e]/30 hover:text-gray-400 transition-colors"
      >
        + Add Bill
      </button>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!name || !amt || !dueDate) return;
    addBill({ name, amount: amt, dueDate, assignedTo: "HOUSE", status });
    addNotification(`Bill "${name}" of ${formatCurrency(amt)} added.`);
    setName(""); setAmount(""); setDueDate("");
    setShow(false);
  };

  return (
    <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-4">
      <h4 className="text-white font-semibold text-sm mb-3">Add New Bill</h4>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text" value={name} onChange={(e) => setName(e.target.value)}
          placeholder="Bill name" required
          className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
        />
        <input
          type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount ($)" required
          className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
        />
        <input
          type="text" value={dueDate} onChange={(e) => setDueDate(e.target.value)}
          placeholder="Due date (e.g. Jul 15)" required
          className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as "overdue" | "upcoming" | "draft")}
          className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22c55e]/50"
        >
          <option value="upcoming">UPCOMING</option>
          <option value="overdue">OVERDUE</option>
          <option value="draft">DRAFT</option>
        </select>
        <div className="flex gap-2">
          <button
            type="button" onClick={() => setShow(false)}
            className="flex-1 border border-[#2a2a2a] text-gray-400 py-2 rounded-xl text-sm hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-[#22c55e] text-black font-semibold py-2 rounded-xl text-sm hover:bg-[#16a34a] transition-colors"
          >
            Add Bill
          </button>
        </div>
      </form>
    </div>
  );
}
