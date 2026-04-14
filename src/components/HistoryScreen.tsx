"use client";

import React, { useState, useMemo } from "react";
import { useApp } from "@/contexts/AppContext";
import { useAuth } from "@/contexts/AuthContext";
import { formatCurrency, Transaction } from "@/lib/data";

type FilterTab = "month" | "category" | "status";

// Stable timestamp computed once at module load (pure, not during render)
const MODULE_NOW = new Date().getTime();

function computeBuckets(transactions: Transaction[]): number[] {
  const b = Array(8).fill(0) as number[];
  const range = 56 * 24 * 60 * 60 * 1000;
  transactions.forEach((tx) => {
    const age = MODULE_NOW - tx.date.getTime();
    if (age <= range) {
      const idx = Math.min(7, Math.floor((age / range) * 8));
      b[7 - idx] = (b[7 - idx] ?? 0) + tx.amount;
    }
  });
  return b;
}

// SVG Bar chart
function MonthlyBarChart({ transactions }: { transactions: Transaction[] }) {
  const W = 280;
  const H = 80;
  const PAD = { top: 8, bottom: 16, left: 8, right: 8 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const buckets = useMemo(() => computeBuckets(transactions), [transactions]);

  const maxVal = Math.max(...buckets, 1);
  const barW = chartW / buckets.length - 4;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }}>
      {buckets.map((val, i) => {
        const barH = (val / maxVal) * chartH;
        const x = PAD.left + i * (chartW / buckets.length) + 2;
        const y = PAD.top + chartH - barH;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={barW}
            height={barH}
            rx={2}
            fill={val > 0 ? "#22c55e" : "#1a1a1a"}
          />
        );
      })}
    </svg>
  );
}

function groupByDate(transactions: Transaction[]): { label: string; items: Transaction[] }[] {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const groups: Map<string, Transaction[]> = new Map();

  transactions.forEach((tx) => {
    const txDate = new Date(tx.date.getFullYear(), tx.date.getMonth(), tx.date.getDate());
    let label: string;
    if (txDate.getTime() === today.getTime()) {
      label = "TODAY";
    } else if (txDate.getTime() === yesterday.getTime()) {
      label = "YESTERDAY";
    } else {
      label = tx.date.toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase();
    }
    const existing = groups.get(label) ?? [];
    groups.set(label, [...existing, tx]);
  });

  return Array.from(groups.entries()).map(([label, items]) => ({ label, items }));
}

export default function HistoryScreen() {
  const { transactions, splitExpenses } = useApp();
  const { registeredUsers } = useAuth();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("month");

  const totalSpending = transactions.reduce((s, t) => s + (t.isIncome ? 0 : t.amount), 0);
  const activeSplitters = splitExpenses.filter((e) => e.status !== "confirmed").length;

  // Filter transactions
  const filtered = useMemo(() => {
    let list = [...transactions].sort((a, b) => b.date.getTime() - a.date.getTime());

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (tx) =>
          tx.description.toLowerCase().includes(q) ||
          tx.category.toLowerCase().includes(q) ||
          tx.status.toLowerCase().includes(q)
      );
    }

    if (activeFilter === "month") {
      const now = new Date();
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      list = list.filter((tx) => tx.date >= start);
    } else if (activeFilter === "category") {
      list = list.sort((a, b) => a.category.localeCompare(b.category));
    } else if (activeFilter === "status") {
      list = list.sort((a, b) => a.status.localeCompare(b.status));
    }

    return list;
  }, [transactions, search, activeFilter]);

  const grouped = groupByDate(filtered);

  const statusColors: Record<string, string> = {
    settled: "text-[#22c55e]",
    pending: "text-yellow-400",
    approved: "text-blue-400",
  };
  const statusDotColors: Record<string, string> = {
    settled: "#22c55e",
    pending: "#f59e0b",
    approved: "#3b82f6",
  };

  // Stacked avatar chips for active splitters
  const avatarUsers = registeredUsers.slice(0, 4);
  const extraCount = Math.max(0, activeSplitters - 4);

  const FILTER_TABS: { id: FilterTab; label: string }[] = [
    { id: "month", label: "Current Month" },
    { id: "category", label: "Category" },
    { id: "status", label: "Status" },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-6">
      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search transactions..."
          className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
        />
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              activeFilter === tab.id
                ? "bg-[#22c55e] text-black"
                : "bg-[#1a1a1a] text-gray-400 border border-[#2a2a2a] hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Monthly Spending Chart */}
      <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
        <div className="flex items-start justify-between mb-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Monthly Spending</p>
          <span className="text-[#22c55e] text-xs font-semibold">
            {totalSpending > 0 ? "+12.4%" : "0%"}
          </span>
        </div>
        <p className="text-3xl font-black text-white mb-3">{formatCurrency(totalSpending)}</p>
        <MonthlyBarChart transactions={transactions} />
      </div>

      {/* Active Splitters */}
      <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Active Splitters</p>
        <p className="text-3xl font-black text-white mb-3">{activeSplitters}</p>
        {activeSplitters > 0 ? (
          <div className="flex items-center">
            <div className="flex -space-x-2">
              {avatarUsers.map((u) => (
                <div
                  key={u.id}
                  className="w-8 h-8 rounded-full border-2 border-[#111111] flex items-center justify-center text-black text-[10px] font-bold"
                  style={{ backgroundColor: u.color }}
                >
                  {u.initials}
                </div>
              ))}
              {extraCount > 0 && (
                <div className="w-8 h-8 rounded-full border-2 border-[#111111] bg-[#2a2a2a] flex items-center justify-center text-gray-400 text-[10px] font-bold">
                  +{extraCount}
                </div>
              )}
            </div>
          </div>
        ) : (
          <p className="text-gray-600 text-sm">No active splits.</p>
        )}
      </div>

      {/* Transaction Ledger */}
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Transaction Ledger</h3>

        {grouped.length === 0 ? (
          <div className="bg-[#111111] rounded-2xl p-8 border border-[#1e1e1e] text-center">
            <p className="text-gray-600 text-sm">
              {search ? `No transactions matching "${search}".` : "No transactions yet."}
            </p>
            <p className="text-gray-700 text-xs mt-1">Add expenses in Budgets to see them here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {grouped.map(({ label, items }) => (
              <div key={label}>
                <p className="text-xs font-bold text-gray-500 mb-2">{label}</p>
                <div className="space-y-2">
                  {items.map((tx) => {
                    return (
                      <div key={tx.id} className="bg-[#111111] rounded-2xl p-3.5 border border-[#1e1e1e] flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#22c55e]/10 flex items-center justify-center text-lg flex-shrink-0">
                          {tx.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium truncate">{tx.description}</p>
                          <div className="flex items-center gap-1">
                            <div
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: statusDotColors[tx.status] ?? "#6b7280" }}
                            />
                            <p className={`text-xs font-semibold uppercase ${statusColors[tx.status] ?? "text-gray-400"}`}>
                              {tx.status}
                            </p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className={`text-sm font-bold ${tx.isIncome ? "text-[#22c55e]" : "text-white"}`}>
                            {tx.isIncome ? "+" : ""}{formatCurrency(tx.amount)}
                          </p>
                          <p className="text-xs text-gray-500">{tx.category}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
