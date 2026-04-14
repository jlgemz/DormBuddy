"use client";

import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useApp } from "@/contexts/AppContext";
import { useNotifications } from "@/contexts/NotificationContext";
import { formatCurrency, SplitExpense } from "@/lib/data";

// Split Now Modal
function SplitNowModal({
  expense,
  onClose,
}: {
  expense: SplitExpense | null;
  totalAmount: number;
  onClose: () => void;
}) {
  const { currentUser, registeredUsers } = useAuth();
  const { updateSplitStatus } = useApp();
  const { addNotification } = useNotifications();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const otherUsers = registeredUsers.filter((u) => u.id !== currentUser?.id);
  const filtered = otherUsers.filter(
    (u) =>
      (u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.email.toLowerCase().includes(query.toLowerCase())) &&
      !selected.includes(u.id)
  );

  const total = expense?.amount ?? 0;
  const participants = selected.length + 1; // +1 for current user
  const perPerson = participants > 0 ? total / participants : total;

  const handleAdd = (userId: string) => {
    setSelected((prev) => [...prev, userId]);
    setQuery("");
    setError("");
  };

  const handleRemove = (userId: string) => {
    setSelected((prev) => prev.filter((id) => id !== userId));
  };

  const handleConfirm = () => {
    if (selected.length === 0) {
      setError("Please add at least one registered DoBu user to split with.");
      return;
    }
    if (expense) {
      updateSplitStatus(expense.id, "confirmed");
    }
    const names = selected.map((id) => registeredUsers.find((u) => u.id === id)?.name ?? id);
    addNotification(
      `Split confirmed! ${formatCurrency(perPerson)} per person with ${names.join(", ")}.`
    );
    setConfirmed(true);
    setTimeout(() => onClose(), 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-[#1a1a1a] rounded-2xl w-full max-w-md overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 bg-[#3a3a3a] rounded-full" />
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#2a2a2a] flex-shrink-0">
          <h2 className="text-white font-bold text-lg">Split Now</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-4">
          {confirmed ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-[#22c55e]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-white font-bold text-lg">Split Confirmed!</p>
              <p className="text-gray-400 text-sm mt-1">{formatCurrency(perPerson)}/person</p>
            </div>
          ) : (
            <>
              {/* Total & per person */}
              <div className="bg-[#0f0f0f] rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-gray-500">Total Amount</p>
                    <p className="text-2xl font-black text-white">{formatCurrency(total)}</p>
                  </div>
                  {participants > 1 && (
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Per Person ({participants})</p>
                      <p className="text-xl font-bold text-[#22c55e]">{formatCurrency(perPerson)}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Search input */}
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                  Add DoBu Users to Split With
                </label>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setError(""); }}
                  placeholder="Type name or email..."
                  className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
                />
                {/* Autocomplete */}
                {query.length > 0 && (
                  <div className="mt-1 bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl overflow-hidden">
                    {filtered.length > 0 ? (
                      filtered.map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => handleAdd(u.id)}
                          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#1a1a1a] transition-colors text-left"
                        >
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-black text-xs font-bold"
                            style={{ backgroundColor: u.color }}
                          >
                            {u.initials}
                          </div>
                          <div>
                            <p className="text-white text-sm font-medium">{u.name}</p>
                            <p className="text-gray-500 text-xs">{u.email}</p>
                          </div>
                        </button>
                      ))
                    ) : (
                      <p className="px-4 py-3 text-red-400 text-sm">
                        No registered DoBu users found matching &quot;{query}&quot;.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Selected users */}
              {selected.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Splitting With</p>
                  <div className="space-y-2">
                    {/* Current user (always included) */}
                    <div className="flex items-center gap-3 bg-[#0f0f0f] rounded-xl px-3 py-2">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-black text-xs font-bold"
                        style={{ backgroundColor: currentUser?.color ?? "#22c55e" }}
                      >
                        {currentUser?.initials}
                      </div>
                      <span className="text-white text-sm flex-1">{currentUser?.name}</span>
                      <span className="text-[#22c55e] text-xs">YOU</span>
                    </div>
                    {selected.map((id) => {
                      const u = registeredUsers.find((u) => u.id === id);
                      return (
                        <div key={id} className="flex items-center gap-3 bg-[#0f0f0f] rounded-xl px-3 py-2">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-black text-xs font-bold"
                            style={{ backgroundColor: u?.color ?? "#6b7280" }}
                          >
                            {u?.initials}
                          </div>
                          <span className="text-white text-sm flex-1">{u?.name}</span>
                          <button
                            onClick={() => handleRemove(id)}
                            className="text-gray-500 hover:text-red-400 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {error && (
                <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                onClick={handleConfirm}
                className="w-full bg-[#22c55e] text-black font-bold py-4 rounded-full hover:bg-[#16a34a] active:scale-[0.98] transition-all"
              >
                Confirm Split {selected.length > 0 && `— ${formatCurrency(perPerson)}/person`}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SplitterScreen() {
  const { currentUser, registeredUsers } = useAuth();
  const { splitExpenses, addSplitExpense, updateSplitStatus } = useApp();
  const { addNotification } = useNotifications();

  const [showSplitModal, setShowSplitModal] = useState(false);
  const [activeSplitExpense, setActiveSplitExpense] = useState<SplitExpense | null>(null);

  // Add expense form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newDesc, setNewDesc] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newStrategy, setNewStrategy] = useState<"equal" | "custom" | "percentage">("equal");
  const [formError, setFormError] = useState("");

  const totalActive = splitExpenses
    .filter((e) => e.status !== "confirmed")
    .reduce((s, e) => s + e.amount, 0);

  const getUserById = (id: string) => registeredUsers.find((u) => u.id === id);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const amt = parseFloat(newAmount);
    if (!newDesc.trim()) return setFormError("Please enter a description.");
    if (!amt || amt <= 0) return setFormError("Please enter a valid amount.");

    addSplitExpense({
      description: newDesc.trim(),
      amount: amt,
      strategy: newStrategy,
      participants: [currentUser!.id],
      createdById: currentUser!.id,
      status: "awaiting",
    });
    addNotification(`New expense "${newDesc}" of ${formatCurrency(amt)} added to splitter.`);
    setNewDesc(""); setNewAmount("");
    setShowAddForm(false);
  };

  const handleRemindAll = () => {
    const pending = splitExpenses.filter((e) => e.status === "awaiting" || e.status === "pending");
    if (pending.length === 0) {
      addNotification("No pending splits to remind about.");
      return;
    }
    pending.forEach((e) => {
      addNotification(
        `Reminder: "${e.description}" of ${formatCurrency(e.amount)} is still pending settlement.`
      );
    });
  };

  const statusBadge = (status: SplitExpense["status"]) => {
    const map = {
      confirmed: "bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/20",
      awaiting: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      pending: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      lapsed: "bg-red-500/10 text-red-400 border-red-500/20",
    };
    const labels = {
      confirmed: "CONFIRMED",
      awaiting: "AWAITING",
      pending: "PENDING",
      lapsed: "LAPSED",
    };
    return (
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${map[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-6">
        {/* Active split summary */}
        <div className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Active Split Total</p>
          <p className="text-4xl font-black text-white mb-4">{formatCurrency(totalActive)}</p>
          <div className="flex gap-3">
            <button
              onClick={() => {
                const first = splitExpenses.find((e) => e.status !== "confirmed") ?? null;
                setActiveSplitExpense(first);
                setShowSplitModal(true);
              }}
              className="flex-1 bg-[#22c55e] text-black font-bold py-3 rounded-xl hover:bg-[#16a34a] active:scale-[0.98] transition-all text-sm"
            >
              Split Now
            </button>
            <button
              onClick={handleRemindAll}
              className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] text-white font-bold py-3 rounded-xl hover:border-[#3a3a3a] active:scale-[0.98] transition-all text-sm"
            >
              Remind All
            </button>
          </div>
        </div>

        {/* Overdue alert */}
        {splitExpenses.some((e) => e.status === "lapsed") && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-3 flex items-start gap-3">
            <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p className="text-red-400 text-sm">
              <span className="font-bold">Overdue split alert</span> — Some expenses have lapsed. Remind your roommates!
            </p>
          </div>
        )}

        {/* Add New Expense */}
        <div className="bg-[#111111] rounded-2xl border border-[#1e1e1e] overflow-hidden">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full flex items-center justify-between p-4"
          >
            <span className="text-white font-bold">Add New Expense</span>
            <svg
              className={`w-5 h-5 text-gray-400 transition-transform ${showAddForm ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {showAddForm && (
            <form onSubmit={handleAddExpense} className="px-4 pb-4 space-y-3 border-t border-[#2a2a2a]">
              <div className="pt-3 space-y-3">
                <input
                  type="text" value={newDesc} onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Description (e.g. Groceries)"
                  className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
                />
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                  <input
                    type="number" step="0.01" value={newAmount} onChange={(e) => setNewAmount(e.target.value)}
                    placeholder="Amount"
                    className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl pl-7 pr-3 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#22c55e]/50"
                  />
                </div>
                <select
                  value={newStrategy}
                  onChange={(e) => setNewStrategy(e.target.value as "equal" | "custom" | "percentage")}
                  className="w-full bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#22c55e]/50"
                >
                  <option value="equal">Split Equally</option>
                  <option value="percentage">Split by Percentage</option>
                  <option value="custom">Custom Split</option>
                </select>
                {formError && (
                  <p className="text-red-400 text-xs">{formError}</p>
                )}
                <button
                  type="submit"
                  className="w-full bg-[#22c55e] text-black font-bold py-3 rounded-xl hover:bg-[#16a34a] transition-colors text-sm"
                >
                  Add Expense
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Pending settlements */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Pending Settlements</h3>
          {splitExpenses.length === 0 ? (
            <div className="bg-[#111111] rounded-2xl p-6 border border-[#1e1e1e] text-center text-gray-600 text-sm">
              No expenses yet. Add one above!
            </div>
          ) : (
            <div className="space-y-3">
              {splitExpenses.map((exp) => {
                const creator = getUserById(exp.createdById);
                return (
                  <div key={exp.id} className="bg-[#111111] rounded-2xl p-4 border border-[#1e1e1e]">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0 pr-2">
                        <p className="text-white font-medium text-sm">{exp.description}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <div
                            className="w-4 h-4 rounded-full flex items-center justify-center text-black text-[8px] font-bold"
                            style={{ backgroundColor: creator?.color ?? "#22c55e" }}
                          >
                            {creator?.initials?.charAt(0)}
                          </div>
                          <p className="text-xs text-gray-500 capitalize">{exp.strategy} split</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold">{formatCurrency(exp.amount)}</p>
                        <div className="mt-1">{statusBadge(exp.status)}</div>
                      </div>
                    </div>
                    {exp.status !== "confirmed" && (
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => {
                            setActiveSplitExpense(exp);
                            setShowSplitModal(true);
                          }}
                          className="flex-1 bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20 py-2 rounded-lg text-xs font-semibold hover:bg-[#22c55e]/20 transition-colors"
                        >
                          Split Now
                        </button>
                        <button
                          onClick={() => updateSplitStatus(exp.id, "lapsed")}
                          className="px-3 bg-[#1a1a1a] border border-[#2a2a2a] text-gray-500 py-2 rounded-lg text-xs hover:text-red-400 transition-colors"
                        >
                          Mark Lapsed
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {showSplitModal && (
        <SplitNowModal
          expense={activeSplitExpense}
          totalAmount={activeSplitExpense?.amount ?? totalActive}
          onClose={() => {
            setShowSplitModal(false);
            setActiveSplitExpense(null);
          }}
        />
      )}
    </>
  );
}
