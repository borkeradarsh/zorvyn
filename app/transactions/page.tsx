"use client";

import { useState } from "react";
import { useApp } from "@/app/context/AppContext";
import Modal from "@/app/components/Modal";
import EmptyState from "@/app/components/EmptyState";
import {
  Search,
  SlidersHorizontal,
  Plus,
  ArrowUpDown,
  ArrowUpRight,
  ArrowDownRight,
  Pencil,
  Trash2,
  Download,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_LIST,
  formatCurrency,
  formatDate,
  type Transaction,
  type TransactionType,
} from "@/app/lib/data";

const ITEMS_PER_PAGE = 10;

// =============================================
// Transaction Form
// =============================================

interface TransactionFormData {
  date: string;
  description: string;
  amount: string;
  category: string;
  type: TransactionType;
}

const EMPTY_FORM: TransactionFormData = {
  date: new Date().toISOString().split("T")[0],
  description: "",
  amount: "",
  category: "other",
  type: "expense",
};

function TransactionForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial: TransactionFormData;
  onSubmit: (data: TransactionFormData) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<TransactionFormData>(initial);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description.trim() || !form.amount || parseFloat(form.amount) <= 0) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="text-xs uppercase font-medium text-muted" style={{ display: "block", marginBottom: 6 }}>
          Type
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            className={`chip ${form.type === "expense" ? "chip-active" : ""}`}
            onClick={() => setForm((p) => ({ ...p, type: "expense" }))}
          >
            Expense
          </button>
          <button
            type="button"
            className={`chip ${form.type === "income" ? "chip-active" : ""}`}
            onClick={() => setForm((p) => ({ ...p, type: "income" }))}
          >
            Income
          </button>
        </div>
      </div>

      <div>
        <label className="text-xs uppercase font-medium text-muted" style={{ display: "block", marginBottom: 6 }}>
          Description
        </label>
        <input
          className="input-field"
          placeholder="e.g. Grocery shopping"
          value={form.description}
          onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          required
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="text-xs uppercase font-medium text-muted" style={{ display: "block", marginBottom: 6 }}>
            Amount ($)
          </label>
          <input
            className="input-field"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
            required
          />
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-muted" style={{ display: "block", marginBottom: 6 }}>
            Date
          </label>
          <input
            className="input-field"
            type="date"
            value={form.date}
            onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
            required
          />
        </div>
      </div>

      <div>
        <label className="text-xs uppercase font-medium text-muted" style={{ display: "block", marginBottom: 6 }}>
          Category
        </label>
        <select
          className="select-field w-full"
          value={form.category}
          onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
        >
          {CATEGORY_LIST.map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORIES[cat].name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3 mt-2" style={{ justifyContent: "flex-end" }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          Save Transaction
        </button>
      </div>
    </form>
  );
}

// =============================================
// Export Helpers
// =============================================

function exportCSV(transactions: Transaction[]) {
  const headers = ["Date", "Description", "Category", "Type", "Amount"];
  const rows = transactions.map((t) => [
    t.date,
    `"${t.description}"`,
    CATEGORIES[t.category]?.name || t.category,
    t.type,
    t.amount.toFixed(2),
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  downloadFile(csv, "transactions.csv", "text/csv");
}

function exportJSON(transactions: Transaction[]) {
  const data = transactions.map((t) => ({
    date: t.date,
    description: t.description,
    category: CATEGORIES[t.category]?.name || t.category,
    type: t.type,
    amount: t.amount,
  }));
  downloadFile(JSON.stringify(data, null, 2), "transactions.json", "application/json");
}

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// =============================================
// Transactions Page
// =============================================

export default function TransactionsPage() {
  const {
    role,
    filteredTransactions,
    filters,
    setFilters,
    resetFilters,
    addTransaction,
    editTransaction,
    deleteTransaction,
  } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTxn, setEditingTxn] = useState<Transaction | null>(null);
  const [showExport, setShowExport] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE));
  const paginatedTxns = filteredTransactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const hasActiveFilters = filters.search || filters.category || filters.type;

  const handleAddSubmit = (data: TransactionFormData) => {
    addTransaction({
      date: data.date,
      description: data.description,
      amount: parseFloat(data.amount),
      category: data.category,
      type: data.type,
    });
    setShowAddModal(false);
  };

  const handleEditSubmit = (data: TransactionFormData) => {
    if (!editingTxn) return;
    editTransaction(editingTxn.id, {
      date: data.date,
      description: data.description,
      amount: parseFloat(data.amount),
      category: data.category,
      type: data.type,
    });
    setEditingTxn(null);
  };

  const toggleSort = (field: "date" | "amount") => {
    if (filters.sortField === field) {
      setFilters({ sortDir: filters.sortDir === "asc" ? "desc" : "asc" });
    } else {
      setFilters({ sortField: field, sortDir: "desc" });
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Transactions
          </h1>
          <p className="text-muted text-sm mt-1">
            {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex gap-3 flex-wrap">
          {/* Export */}
          <div style={{ position: "relative" }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setShowExport(!showExport)}
            >
              <Download size={14} />
              Export
            </button>
            {showExport && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  right: 0,
                  marginTop: 4,
                  background: "var(--surface-container-highest)",
                  borderRadius: "var(--radius-sm)",
                  padding: "0.25rem",
                  zIndex: 20,
                  minWidth: 120,
                  boxShadow: "var(--shadow-elevated)",
                }}
                className="animate-scale-in"
              >
                <button
                  className="btn btn-ghost btn-sm w-full"
                  style={{ justifyContent: "flex-start" }}
                  onClick={() => {
                    exportCSV(filteredTransactions);
                    setShowExport(false);
                  }}
                >
                  CSV
                </button>
                <button
                  className="btn btn-ghost btn-sm w-full"
                  style={{ justifyContent: "flex-start" }}
                  onClick={() => {
                    exportJSON(filteredTransactions);
                    setShowExport(false);
                  }}
                >
                  JSON
                </button>
              </div>
            )}
          </div>

          {/* Add Transaction (admin only) */}
          {role === "admin" && (
            <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)}>
              <Plus size={14} />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="card-static mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex items-center gap-2" style={{ flex: "1 1 200px", minWidth: 0 }}>
            <Search size={16} style={{ color: "var(--on-surface-variant)", flexShrink: 0 }} />
            <input
              className="input-field"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => {
                setFilters({ search: e.target.value });
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal size={14} style={{ color: "var(--on-surface-variant)" }} />
            <select
              className="select-field"
              value={filters.category}
              onChange={(e) => {
                setFilters({ category: e.target.value });
                setCurrentPage(1);
              }}
            >
              <option value="">All Categories</option>
              {CATEGORY_LIST.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORIES[cat].name}
                </option>
              ))}
            </select>

            <div className="flex gap-1">
              {(["", "income", "expense"] as const).map((t) => (
                <button
                  key={t || "all"}
                  className={`chip ${filters.type === t ? "chip-active" : ""}`}
                  onClick={() => {
                    setFilters({ type: t });
                    setCurrentPage(1);
                  }}
                >
                  {t === "" ? "All" : t === "income" ? "Income" : "Expense"}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  resetFilters();
                  setCurrentPage(1);
                }}
                style={{ color: "var(--tertiary-container)" }}
              >
                <X size={14} />
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      {filteredTransactions.length === 0 ? (
        <div className="card-static">
          <EmptyState
            title="No transactions found"
            description={
              hasActiveFilters
                ? "Try adjusting your filters or search query."
                : "No transactions yet. Add your first one to get started."
            }
            action={
              hasActiveFilters ? (
                <button className="btn btn-secondary btn-sm" onClick={() => { resetFilters(); setCurrentPage(1); }}>
                  Clear Filters
                </button>
              ) : role === "admin" ? (
                <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)}>
                  <Plus size={14} /> Add Transaction
                </button>
              ) : null
            }
          />
        </div>
      ) : (
        <div className="card-static" style={{ padding: 0, overflow: "hidden" }}>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>
                    <button
                      className="flex items-center gap-1"
                      onClick={() => toggleSort("date")}
                      style={{ cursor: "pointer", background: "none", border: "none", color: "inherit", fontSize: "inherit", fontWeight: "inherit", textTransform: "inherit", letterSpacing: "inherit" }}
                    >
                      Date
                      <ArrowUpDown size={12} style={{ opacity: filters.sortField === "date" ? 1 : 0.4 }} />
                    </button>
                  </th>
                  <th>Description</th>
                  <th className="sm-hidden">Category</th>
                  <th>Type</th>
                  <th>
                    <button
                      className="flex items-center gap-1"
                      onClick={() => toggleSort("amount")}
                      style={{ cursor: "pointer", background: "none", border: "none", color: "inherit", fontSize: "inherit", fontWeight: "inherit", textTransform: "inherit", letterSpacing: "inherit" }}
                    >
                      Amount
                      <ArrowUpDown size={12} style={{ opacity: filters.sortField === "amount" ? 1 : 0.4 }} />
                    </button>
                  </th>
                  {role === "admin" && <th style={{ width: 80 }}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {paginatedTxns.map((t) => (
                  <tr key={t.id}>
                    <td className="tabular-nums text-muted" style={{ whiteSpace: "nowrap" }}>
                      {formatDate(t.date)}
                    </td>
                    <td>
                      <span className="font-medium">{t.description}</span>
                    </td>
                    <td className="sm-hidden">
                      <span
                        className="badge badge-category"
                        style={{
                          borderLeft: `3px solid ${CATEGORIES[t.category]?.color || "#908fa0"}`,
                        }}
                      >
                        {CATEGORIES[t.category]?.name || t.category}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${t.type === "income" ? "badge-income" : "badge-expense"}`}>
                        {t.type === "income" ? (
                          <ArrowUpRight size={12} />
                        ) : (
                          <ArrowDownRight size={12} />
                        )}
                        {t.type}
                      </span>
                    </td>
                    <td>
                      <span
                        className="font-semibold tabular-nums"
                        style={{
                          color: t.type === "income" ? "var(--secondary)" : "var(--tertiary-container)",
                        }}
                      >
                        {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                      </span>
                    </td>
                    {role === "admin" && (
                      <td>
                        <div className="flex gap-1">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => setEditingTxn(t)}
                            aria-label="Edit"
                            title="Edit"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => {
                              if (confirm("Delete this transaction?")) {
                                deleteTransaction(t.id);
                              }
                            }}
                            aria-label="Delete"
                            title="Delete"
                            style={{ color: "var(--tertiary-container)" }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderTop: "1px solid rgba(70, 69, 84, 0.2)" }}
            >
              <span className="text-xs text-muted">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex gap-1">
                <button
                  className="btn btn-ghost btn-sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  style={{ opacity: currentPage === 1 ? 0.4 : 1 }}
                >
                  <ChevronLeft size={14} />
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let page: number;
                  if (totalPages <= 5) {
                    page = i + 1;
                  } else if (currentPage <= 3) {
                    page = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    page = totalPages - 4 + i;
                  } else {
                    page = currentPage - 2 + i;
                  }
                  return (
                    <button
                      key={page}
                      className={`btn btn-sm ${currentPage === page ? "btn-primary" : "btn-ghost"}`}
                      onClick={() => setCurrentPage(page)}
                      style={{ minWidth: 32 }}
                    >
                      {page}
                    </button>
                  );
                })}
                <button
                  className="btn btn-ghost btn-sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  style={{ opacity: currentPage === totalPages ? 0.4 : 1 }}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Add Modal */}
      <Modal open={showAddModal} onClose={() => setShowAddModal(false)} title="Add Transaction">
        <TransactionForm
          initial={EMPTY_FORM}
          onSubmit={handleAddSubmit}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={!!editingTxn}
        onClose={() => setEditingTxn(null)}
        title="Edit Transaction"
      >
        {editingTxn && (
          <TransactionForm
            initial={{
              date: editingTxn.date,
              description: editingTxn.description,
              amount: editingTxn.amount.toString(),
              category: editingTxn.category,
              type: editingTxn.type,
            }}
            onSubmit={handleEditSubmit}
            onCancel={() => setEditingTxn(null)}
          />
        )}
      </Modal>
    </div>
  );
}
