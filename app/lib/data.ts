// =============================================
// Types
// =============================================

export type TransactionType = "income" | "expense";
export type Role = "admin" | "viewer";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: TransactionType;
}

export interface CategoryInfo {
  name: string;
  color: string;
  icon: string;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}

// =============================================
// Categories
// =============================================

export const CATEGORIES: Record<string, CategoryInfo> = {
  housing: { name: "Housing", color: "#8083ff", icon: "Home" },
  food: { name: "Food & Dining", color: "#4edea3", icon: "UtensilsCrossed" },
  transport: { name: "Transport", color: "#f59e0b", icon: "Car" },
  entertainment: { name: "Entertainment", color: "#ff516a", icon: "Gamepad2" },
  shopping: { name: "Shopping", color: "#c084fc", icon: "ShoppingBag" },
  utilities: { name: "Utilities", color: "#22d3ee", icon: "Zap" },
  health: { name: "Health", color: "#fb7185", icon: "Heart" },
  salary: { name: "Salary", color: "#4edea3", icon: "Briefcase" },
  freelance: { name: "Freelance", color: "#34d399", icon: "Laptop" },
  investment: { name: "Investment", color: "#a78bfa", icon: "TrendingUp" },
  other: { name: "Other", color: "#908fa0", icon: "MoreHorizontal" },
};

export const CATEGORY_LIST = Object.keys(CATEGORIES);

// =============================================
// Mock Transactions
// =============================================

export const DEFAULT_TRANSACTIONS: Transaction[] = [
  { id: "t001", date: "2026-04-05", description: "Monthly Salary", amount: 4500, category: "salary", type: "income" },
  { id: "t002", date: "2026-04-04", description: "Apartment Rent", amount: 1850, category: "housing", type: "expense" },
  { id: "t003", date: "2026-04-04", description: "Grocery Store", amount: 125.50, category: "food", type: "expense" },
  { id: "t004", date: "2026-04-03", description: "Netflix Subscription", amount: 15.99, category: "entertainment", type: "expense" },
  { id: "t005", date: "2026-04-03", description: "Gas Station", amount: 48.00, category: "transport", type: "expense" },
  { id: "t006", date: "2026-04-02", description: "Freelance Project", amount: 850, category: "freelance", type: "income" },
  { id: "t007", date: "2026-04-02", description: "Electric Bill", amount: 95.20, category: "utilities", type: "expense" },
  { id: "t008", date: "2026-04-01", description: "Restaurant Dinner", amount: 67.80, category: "food", type: "expense" },
  { id: "t009", date: "2026-04-01", description: "Amazon Purchase", amount: 234.99, category: "shopping", type: "expense" },
  { id: "t010", date: "2026-03-31", description: "Gym Membership", amount: 49.99, category: "health", type: "expense" },
  { id: "t011", date: "2026-03-30", description: "Investment Dividend", amount: 320, category: "investment", type: "income" },
  { id: "t012", date: "2026-03-29", description: "Uber Ride", amount: 22.50, category: "transport", type: "expense" },
  { id: "t013", date: "2026-03-28", description: "Coffee Shop", amount: 6.75, category: "food", type: "expense" },
  { id: "t014", date: "2026-03-27", description: "Internet Bill", amount: 79.99, category: "utilities", type: "expense" },
  { id: "t015", date: "2026-03-27", description: "Side Hustle Payment", amount: 400, category: "freelance", type: "income" },
  { id: "t016", date: "2026-03-26", description: "Movie Tickets", amount: 32.00, category: "entertainment", type: "expense" },
  { id: "t017", date: "2026-03-25", description: "Pharmacy", amount: 28.50, category: "health", type: "expense" },
  { id: "t018", date: "2026-03-24", description: "Clothing Store", amount: 189.99, category: "shopping", type: "expense" },
  { id: "t019", date: "2026-03-23", description: "Parking Fee", amount: 15.00, category: "transport", type: "expense" },
  { id: "t020", date: "2026-03-22", description: "Grocery Store", amount: 98.30, category: "food", type: "expense" },
  { id: "t021", date: "2026-03-21", description: "Spotify Premium", amount: 9.99, category: "entertainment", type: "expense" },
  { id: "t022", date: "2026-03-20", description: "Monthly Salary", amount: 4500, category: "salary", type: "income" },
  { id: "t023", date: "2026-03-19", description: "Water Bill", amount: 45.00, category: "utilities", type: "expense" },
  { id: "t024", date: "2026-03-18", description: "Book Purchase", amount: 24.99, category: "shopping", type: "expense" },
  { id: "t025", date: "2026-03-17", description: "Fast Food", amount: 18.50, category: "food", type: "expense" },
  { id: "t026", date: "2026-03-16", description: "Doctor Visit", amount: 120.00, category: "health", type: "expense" },
  { id: "t027", date: "2026-03-15", description: "Freelance Design Work", amount: 650, category: "freelance", type: "income" },
  { id: "t028", date: "2026-03-14", description: "Home Insurance", amount: 180.00, category: "housing", type: "expense" },
  { id: "t029", date: "2026-03-13", description: "Takeout Dinner", amount: 42.30, category: "food", type: "expense" },
  { id: "t030", date: "2026-03-12", description: "Bus Pass", amount: 65.00, category: "transport", type: "expense" },
  { id: "t031", date: "2026-03-11", description: "Stock Dividend", amount: 175, category: "investment", type: "income" },
  { id: "t032", date: "2026-03-10", description: "Gaming Subscription", amount: 14.99, category: "entertainment", type: "expense" },
];

// =============================================
// Monthly Summary Data (for charts)
// =============================================

export const MONTHLY_DATA: MonthlyData[] = [
  { month: "Nov", income: 5200, expenses: 4100, balance: 18412 },
  { month: "Dec", income: 6800, expenses: 5500, balance: 19712 },
  { month: "Jan", income: 5450, expenses: 4200, balance: 20962 },
  { month: "Feb", income: 5950, expenses: 4800, balance: 22112 },
  { month: "Mar", income: 6570, expenses: 5280, balance: 23402 },
  { month: "Apr", income: 5350, expenses: 3170, balance: 24562 },
];

// =============================================
// Helper Functions
// =============================================

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
}

export function getTotalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getTotalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getSpendingByCategory(
  transactions: Transaction[]
): { name: string; value: number; color: string }[] {
  const expenses = transactions.filter((t) => t.type === "expense");
  const grouped: Record<string, number> = {};

  for (const t of expenses) {
    grouped[t.category] = (grouped[t.category] || 0) + t.amount;
  }

  return Object.entries(grouped)
    .map(([cat, value]) => ({
      name: CATEGORIES[cat]?.name || cat,
      value: Math.round(value * 100) / 100,
      color: CATEGORIES[cat]?.color || "#908fa0",
    }))
    .sort((a, b) => b.value - a.value);
}

export function generateId(): string {
  return "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
