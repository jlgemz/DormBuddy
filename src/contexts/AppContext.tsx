"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import {
  PaymentRequest,
  SplitExpense,
  BudgetCategory,
  Transaction,
  Bill,
  RoommateActivity,
  INITIAL_BUDGET_CATEGORIES,
  generateId,
} from "@/lib/data";

type AppContextType = {
  // Balances
  owedToYou: number;
  youOwe: number;
  houseBalance: number;

  // Payments
  paymentRequests: PaymentRequest[];
  addPaymentRequest: (req: Omit<PaymentRequest, "id" | "createdAt">) => void;

  // Splits
  splitExpenses: SplitExpense[];
  addSplitExpense: (exp: Omit<SplitExpense, "id" | "createdAt">) => void;
  updateSplitStatus: (id: string, status: SplitExpense["status"]) => void;

  // Budgets
  budgetCategories: BudgetCategory[];
  totalBudgeted: number;
  totalSpent: number;
  addBudgetExpense: (categoryId: string, amount: number) => void;
  setBudgetLimit: (categoryId: string, budgeted: number) => void;

  // Transactions / History
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, "id">) => void;

  // Bills
  bills: Bill[];
  addBill: (bill: Omit<Bill, "id">) => void;

  // Roommate Activity
  roommateActivity: RoommateActivity[];
  addRoommateActivity: (activity: Omit<RoommateActivity, "id">) => void;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [paymentRequests, setPaymentRequests] = useState<PaymentRequest[]>([]);
  const [splitExpenses, setSplitExpenses] = useState<SplitExpense[]>([]);
  const [budgetCategories, setBudgetCategories] = useState<BudgetCategory[]>([
    ...INITIAL_BUDGET_CATEGORIES,
  ]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [roommateActivity, setRoommateActivity] = useState<RoommateActivity[]>([]);

  // Derived balances
  const owedToYou = paymentRequests
    .filter((r) => r.status === "pending")
    .reduce((sum, r) => {
      // amounts where others owe current user (handled at component level by filtering fromUserId)
      return sum + r.amount;
    }, 0);

  const youOwe = 0; // Will be computed in components based on currentUser

  const houseBalance =
    budgetCategories.reduce((sum, c) => sum + c.budgeted, 0) +
    paymentRequests.reduce((s, r) => s + r.amount, 0);

  // Payment Requests
  const addPaymentRequest = useCallback((req: Omit<PaymentRequest, "id" | "createdAt">) => {
    const newReq: PaymentRequest = { ...req, id: generateId(), createdAt: new Date() };
    setPaymentRequests((prev) => [newReq, ...prev]);
  }, []);

  // Splits
  const addSplitExpense = useCallback((exp: Omit<SplitExpense, "id" | "createdAt">) => {
    const newExp: SplitExpense = { ...exp, id: generateId(), createdAt: new Date() };
    setSplitExpenses((prev) => [newExp, ...prev]);
  }, []);

  const updateSplitStatus = useCallback((id: string, status: SplitExpense["status"]) => {
    setSplitExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  }, []);

  // Budgets
  const addBudgetExpense = useCallback((categoryId: string, amount: number) => {
    setBudgetCategories((prev) =>
      prev.map((c) => (c.id === categoryId ? { ...c, spent: c.spent + amount } : c))
    );
  }, []);

  const setBudgetLimit = useCallback((categoryId: string, budgeted: number) => {
    setBudgetCategories((prev) =>
      prev.map((c) => (c.id === categoryId ? { ...c, budgeted } : c))
    );
  }, []);

  // Transactions
  const addTransaction = useCallback((tx: Omit<Transaction, "id">) => {
    const newTx: Transaction = { ...tx, id: generateId() };
    setTransactions((prev) => [newTx, ...prev]);
  }, []);

  // Bills
  const addBill = useCallback((bill: Omit<Bill, "id">) => {
    const newBill: Bill = { ...bill, id: generateId() };
    setBills((prev) => [newBill, ...prev]);
  }, []);

  // Roommate Activity
  const addRoommateActivity = useCallback((activity: Omit<RoommateActivity, "id">) => {
    const newActivity: RoommateActivity = { ...activity, id: generateId() };
    setRoommateActivity((prev) => [newActivity, ...prev]);
  }, []);

  const totalBudgeted = budgetCategories.reduce((s, c) => s + c.budgeted, 0);
  const totalSpent = budgetCategories.reduce((s, c) => s + c.spent, 0);

  return (
    <AppContext.Provider
      value={{
        owedToYou,
        youOwe,
        houseBalance,
        paymentRequests,
        addPaymentRequest,
        splitExpenses,
        addSplitExpense,
        updateSplitStatus,
        budgetCategories,
        totalBudgeted,
        totalSpent,
        addBudgetExpense,
        setBudgetLimit,
        transactions,
        addTransaction,
        bills,
        addBill,
        roommateActivity,
        addRoommateActivity,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
