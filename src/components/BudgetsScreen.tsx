"use client";

import React, { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { useNotifications } from "@/contexts/NotificationContext";
import { formatCurrency } from "@/lib/data";

// View All bottom sheet
function ViewAllSheet({ onClose }: { onClose: () => void }) {
  const { transactions, budgetCategories } = useApp();

  // All budget activity: expenses added + transactions
  const allActivity = [...transactions].sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center">
      <div className="bg-[#1a1a1a] rounded-t-2xl w-full max-w-md max-h-[85vh] flex flex-col">
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 bg-[#3a3a3a] rounded-full" />
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#2a2a2a] flex-shrink-0">
          <h2 className="text-white font-bold text-lg">All Budget Activity</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto flex-1 px-5 py-4">
          {allActivity.length === 0 ? (
            <div className="text-center py-12 text-gray-600 text-sm">
              No activity recorded yet. Add expenses to see them here.
            </div>
          ) : (
            <div className="space-y-3">
              {allActivity.map((tx) => {
                const cat = budgetCategories.find((c) => c.name === tx.category);
                return (
                  <div key={tx.id} className="flex items-center gap-3 bg-[#111111] rounded-xl p-3 border border-[#1e1e1e]">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: (cat?.color ?? "#22c55e") + "20" }}
                    >
                      <span className="text-lg">{tx.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">{tx.description}</p>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: tx.status === "settled" ? "#22c55e" : tx.status === "approved" ? "#3b82f6" : "#f59e0b" }}
                        />
                        <p className="text-xs text-gray-500 uppercase">{tx.status} · {tx.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${tx.isIncome ? "text-[#22c55e]" : "text-white"}`}>
                        {tx.isIncome ? "+" : ""}{formatCurrency(tx.amount)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {tx.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Add Expense Modal (FAB)
function AddExpenseModal({ onClose }: { onClose: () => void }) {
  const { budgetCategories, addBudgetExpense, addTransaction, setBudgetLimit } = useApp();
  const { addNotification } = useNotifications();
  const [categoryId, setCategoryId] = useState(budgetCategories[0]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("💳");
  const [budgetAmt, setBudgetAmt] = useState("");
  const [error, setError] = useState("");

  const ICONS = ["💳", "🛒", "🔌", "🔧", "🎮", "🍕", "🚗", "💊", "🐾", "📦"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const amt = parseFloat(amount);
    if (!description.trim()) return setError("Please enter a description.");
    if (!amt || amt <= 0) return setError("Please enter a valid amount.");
    if (!categoryId) return setError("Please select a category.");

    const cat = budgetCategories.find((c) => c.id === categoryId);

    // If budget not set, optionally set it
    if (cat && budgetAmt) {
      const bAmt = parseFloat(budgetAmt);
      if (bAmt > 0) setBudgetLimit(categoryId, bAmt);
    }

    addBudgetExpense(categoryId, amt);
    addTransaction({
      description: description.trim(),
      amount: amt,
      category: cat?.name ?? "Other",
      date: new Date(),
      status: "pending",
      icon,
    });

    // Check for 85%+ alert
    if (cat) {
      const newSpent = cat.spent + amt;
      const pct = cat.budgeted > 0 ? (newSpent / cat.budgeted) * 100 : 0;
      if (pct >= 85) {
        addNotification(
          `⚠️ Critical: ${cat.name} budget is at ${Math.round(pct)}% — consider reducing spending!`
        );
      } else {
        addNotification(`Expense "${description}" of ${formatCurrency(amt)} added to ${cat?.name}.`);
      }
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-[#1a1a1a] rounded-2xl w-full max-w-md overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 bg-[#3a3a3a] rounded-full" />
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#2a2a2a] flex-shrink-0">
          <h2 className="text-white font-bold text-lg">Add Expense</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto flex-1">
          <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
            {/* Icon picker */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Icon</label>
              <div className="flex flex-wrap gap-2">
                {ICONS.map((ic) => (
                  <button
                    key={ic} type="button" onClick={() => setIcon(ic)}
                    className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all ${
                      icon === ic ? "bg-[#22c55e]/20 border border-[#22c55e]/40" : "bg-[#0f0f0f] border border-[#2a2a2a]"
                    }`}
                  >
                    {ic}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Description</label>
              <input
                type="text" value={description} onChange={(e) => setDescription(e.target.value)}
                placeholder="What did you spend on?"
                className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl pl-8 pr-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Category</label>
              <select
                value={categoryId} onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#22c55e]/50"
              >
                {budgetCategories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                Set Budget Limit (optional)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number" step="0.01" value={budgetAmt} onChange={(e) => setBudgetAmt(e.target.value)}
                  placeholder="e.g. 500"
                  className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl pl-8 pr-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
                />
              </div>
            </div>
            {error && (
              <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">{error}</p>
            )}
            <button
              type="submit"
              className="w-full bg-[#22c55e] text-black font-bold py-4 rounded-full hover:bg-[#16a34a] active:scale-[0.98] transition-all"
            >
              Add Expense
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function BudgetsScreen() {
  const { budgetCategories, totalBudgeted, totalSpent, transactions } = useApp();
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const [showViewAll, setShowViewAll] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);

  const overallPct = totalBudgeted > 0 ? Math.round((totalSpent / totalBudgeted) * 100) : 0;

  const criticalCats = budgetCategories.filter((c) => {
    const pct = c.budgeted > 0 ? (c.spent / c.budgeted) * 100 : 0;
    return pct >= 85 && !dismissedAlerts.includes(c.id);
  });

  const recentActivity = [...transactions]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 5);

  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-20">
        {/* Total budget card */}
        <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Monthly Budget</p>
              <p className="text-3xl font-black text-white">{formatCurrency(totalBudgeted)}</p>
              <p className="text-sm text-gray-500 mt-0.5">Spent: {formatCurrency(totalSpent)}</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-white">{overallPct}%</span>
              <p className="text-xs text-gray-500">utilized</p>
            </div>
          </div>
          <div className="h-2 bg-[#2a2a2a] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                overallPct >= 90 ? "bg-red-500" : overallPct >= 75 ? "bg-yellow-500" : "bg-[#22c55e]"
              }`}
              style={{ width: `${Math.min(overallPct, 100)}%` }}
            />
          </div>
        </div>

        {/* Critical alerts */}
        {criticalCats.map((cat) => {
          const pct = Math.round((cat.spent / cat.budgeted) * 100);
          return (
            <div key={cat.id} className="bg-red-500/10 border border-red-500/20 rounded-2xl p-3 flex items-start gap-3">
              <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="flex-1">
                <p className="text-red-400 text-sm font-bold">{cat.name} Overload</p>
                <p className="text-red-400/70 text-xs">{pct}% of budget used — at risk of overspending</p>
              </div>
              <button
                onClick={() => setDismissedAlerts((p) => [...p, cat.id])}
                className="text-red-400/60 hover:text-red-400 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          );
        })}

        {/* Category bars */}
        <div className="space-y-3">
          {budgetCategories.map((cat) => {
            const pct = cat.budgeted > 0 ? Math.min(Math.round((cat.spent / cat.budgeted) * 100), 100) : 0;
            const isAtRisk = pct >= 85;
            const barColor = isAtRisk ? "#ef4444" : cat.color;
            return (
              <div key={cat.id} className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-medium text-sm">{cat.name}</span>
                  <div className="text-right">
                    <span className={`text-sm font-bold ${isAtRisk ? "text-red-400" : "text-white"}`}>
                      {pct}%
                    </span>
                    {isAtRisk && (
                      <span className="ml-2 text-[10px] text-red-400 border border-red-400/20 bg-red-400/10 px-1.5 py-0.5 rounded">
                        AT-RISK
                      </span>
                    )}
                  </div>
                </div>
                <div className="h-2 bg-[#2a2a2a] rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, backgroundColor: barColor }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{formatCurrency(cat.spent)} spent</span>
                  <span>{formatCurrency(cat.budgeted)} budget</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-bold text-sm">Recent Activity</h3>
            <button
              onClick={() => setShowViewAll(true)}
              className="text-[#22c55e] text-xs font-bold tracking-wider"
            >
              VIEW ALL
            </button>
          </div>
          {recentActivity.length === 0 ? (
            <p className="text-gray-600 text-sm text-center py-4">No activity yet. Add an expense!</p>
          ) : (
            <div className="space-y-3">
              {recentActivity.map((tx) => {
                const cat = budgetCategories.find((c) => c.name === tx.category);
                return (
                  <div key={tx.id} className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                      style={{ backgroundColor: (cat?.color ?? "#22c55e") + "20" }}
                    >
                      {tx.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{tx.description}</p>
                      <div className="flex items-center gap-1">
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: tx.status === "settled" ? "#22c55e" : "#f59e0b" }}
                        />
                        <p className="text-xs text-gray-500 uppercase">{tx.status}</p>
                      </div>
                    </div>
                    <p className="text-white text-sm font-bold">{formatCurrency(tx.amount)}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setShowAddExpense(true)}
        className="absolute bottom-20 right-4 w-14 h-14 bg-[#22c55e] text-black rounded-full flex items-center justify-center shadow-lg hover:bg-[#16a34a] active:scale-[0.95] transition-all text-2xl font-light z-40"
        aria-label="Add expense"
      >
        +
      </button>

      {showViewAll && <ViewAllSheet onClose={() => setShowViewAll(false)} />}
      {showAddExpense && <AddExpenseModal onClose={() => setShowAddExpense(false)} />}
    </>
  );
}
