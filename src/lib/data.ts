// ─── Types ──────────────────────────────────────────────────────────────────

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  initials: string;
  color: string;
};

export type Notification = {
  id: string;
  message: string;
  timestamp: Date;
  read: boolean;
};

export type PaymentRequest = {
  id: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  description: string;
  createdAt: Date;
  status: "pending" | "settled";
};

export type SplitExpense = {
  id: string;
  description: string;
  amount: number;
  strategy: "equal" | "custom" | "percentage";
  participants: string[]; // user IDs
  createdById: string;
  createdAt: Date;
  status: "pending" | "confirmed" | "awaiting" | "lapsed";
};

export type BudgetCategory = {
  id: string;
  name: string;
  budgeted: number;
  spent: number;
  color: string;
};

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: Date;
  status: "settled" | "pending" | "approved";
  icon: string;
  isIncome?: boolean;
};

export type Bill = {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  assignedTo: string;
  status: "overdue" | "upcoming" | "draft";
};

export type RoommateActivity = {
  id: string;
  userId: string;
  description: string;
  detail: string;
  amount: number;
  timeAgo: string;
  isPositive?: boolean;
};

// ─── Demo Accounts (pre-seeded) ──────────────────────────────────────────────

export const DEMO_USERS: User[] = [
  {
    id: "user_jane",
    name: "Jane Smith",
    email: "jane@dobu.app",
    password: "password123",
    initials: "JS",
    color: "#22c55e",
  },
  {
    id: "user_marcus",
    name: "Marcus Lee",
    email: "marcus@dobu.app",
    password: "password123",
    initials: "ML",
    color: "#3b82f6",
  },
  {
    id: "user_alex",
    name: "Alex Chen",
    email: "alex@dobu.app",
    password: "password123",
    initials: "AC",
    color: "#a855f7",
  },
];

// ─── Initial/empty app state (all $0) ────────────────────────────────────────

export const INITIAL_BUDGET_CATEGORIES: BudgetCategory[] = [
  { id: "cat_groceries", name: "Groceries", budgeted: 0, spent: 0, color: "#22c55e" },
  { id: "cat_utilities", name: "Utilities", budgeted: 0, spent: 0, color: "#ef4444" },
  { id: "cat_maintenance", name: "Maintenance", budgeted: 0, spent: 0, color: "#3b82f6" },
  { id: "cat_entertainment", name: "Entertainment", budgeted: 0, spent: 0, color: "#f59e0b" },
];

export const INITIAL_BILLS: Bill[] = [];
export const INITIAL_TRANSACTIONS: Transaction[] = [];
export const INITIAL_SPLIT_EXPENSES: SplitExpense[] = [];
export const INITIAL_PAYMENT_REQUESTS: PaymentRequest[] = [];
export const INITIAL_ROOMMATE_ACTIVITY: RoommateActivity[] = [];

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}
