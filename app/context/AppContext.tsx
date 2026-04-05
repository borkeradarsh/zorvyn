"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import {
  DEFAULT_TRANSACTIONS,
  type Transaction,
  type TransactionType,
  type Role,
  generateId,
} from "@/app/lib/data";

// =============================================
// Filter State
// =============================================

export interface Filters {
  search: string;
  category: string;
  type: "" | TransactionType;
  sortField: "date" | "amount";
  sortDir: "asc" | "desc";
}

const DEFAULT_FILTERS: Filters = {
  search: "",
  category: "",
  type: "",
  sortField: "date",
  sortDir: "desc",
};

// =============================================
// Context Shape
// =============================================

interface AppContextValue {
  role: Role;
  setRole: (role: Role) => void;
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, "id">) => void;
  editTransaction: (id: string, t: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  filters: Filters;
  setFilters: (f: Partial<Filters>) => void;
  resetFilters: () => void;
  filteredTransactions: Transaction[];
}

const AppContext = createContext<AppContextValue | null>(null);

// =============================================
// Storage Helpers
// =============================================

const STORAGE_KEY_TXN = "zorvyn_transactions";
const STORAGE_KEY_ROLE = "zorvyn_role";

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // silently fail if storage is full
  }
}

// =============================================
// Provider
// =============================================

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>("viewer");
  const [transactions, setTransactions] = useState<Transaction[]>(DEFAULT_TRANSACTIONS);
  const [filters, setFiltersState] = useState<Filters>(DEFAULT_FILTERS);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    setTransactions(loadFromStorage(STORAGE_KEY_TXN, DEFAULT_TRANSACTIONS));
    setRoleState(loadFromStorage(STORAGE_KEY_ROLE, "viewer"));
    setHydrated(true);
  }, []);

  // Persist transactions
  useEffect(() => {
    if (hydrated) saveToStorage(STORAGE_KEY_TXN, transactions);
  }, [transactions, hydrated]);

  // Persist role
  useEffect(() => {
    if (hydrated) saveToStorage(STORAGE_KEY_ROLE, role);
  }, [role, hydrated]);

  const setRole = useCallback((r: Role) => setRoleState(r), []);

  const addTransaction = useCallback((t: Omit<Transaction, "id">) => {
    setTransactions((prev) => [{ ...t, id: generateId() }, ...prev]);
  }, []);

  const editTransaction = useCallback((id: string, updates: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setFilters = useCallback((f: Partial<Filters>) => {
    setFiltersState((prev) => ({ ...prev, ...f }));
  }, []);

  const resetFilters = useCallback(() => {
    setFiltersState(DEFAULT_FILTERS);
  }, []);

  // Derived: filtered + sorted transactions
  const filteredTransactions = (() => {
    let result = [...transactions];

    // Search filter
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (filters.category) {
      result = result.filter((t) => t.category === filters.category);
    }

    // Type filter
    if (filters.type) {
      result = result.filter((t) => t.type === filters.type);
    }

    // Sort
    result.sort((a, b) => {
      const dir = filters.sortDir === "asc" ? 1 : -1;
      if (filters.sortField === "date") {
        return (a.date > b.date ? 1 : -1) * dir;
      }
      return (a.amount - b.amount) * dir;
    });

    return result;
  })();

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        transactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        filters,
        setFilters,
        resetFilters,
        filteredTransactions,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// =============================================
// Hook
// =============================================

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
