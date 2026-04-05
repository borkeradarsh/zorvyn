"use client";

import { useApp } from "@/app/context/AppContext";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  MONTHLY_DATA,
  getTotalIncome,
  getTotalExpenses,
  getSpendingByCategory,
  formatCurrency,
  formatShortDate,
  CATEGORIES,
} from "@/app/lib/data";

// =============================================
// Custom Tooltip for Charts
// =============================================

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "var(--surface-container-highest)",
        padding: "0.75rem 1rem",
        borderRadius: "var(--radius-sm)",
        boxShadow: "var(--shadow-elevated)",
        fontSize: "0.8125rem",
      }}
    >
      <p style={{ color: "var(--on-surface-variant)", marginBottom: "0.25rem" }}>
        {label}
      </p>
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color, fontWeight: 600 }}>
          {entry.name}: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

function PieTooltip({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div
      style={{
        background: "var(--surface-container-highest)",
        padding: "0.75rem 1rem",
        borderRadius: "var(--radius-sm)",
        boxShadow: "var(--shadow-elevated)",
        fontSize: "0.8125rem",
      }}
    >
      <p style={{ fontWeight: 600 }}>{item.name}</p>
      <p style={{ color: item.payload.color }}>{formatCurrency(item.value)}</p>
    </div>
  );
}

// =============================================
// Dashboard Page
// =============================================

export default function DashboardPage() {
  const { transactions } = useApp();

  const totalIncome = getTotalIncome(transactions);
  const totalExpenses = getTotalExpenses(transactions);
  const totalBalance = MONTHLY_DATA[MONTHLY_DATA.length - 1].balance;
  const savingsRate =
    totalIncome > 0
      ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100 * 10) / 10
      : 0;

  const spendingData = getSpendingByCategory(transactions);

  const recentTransactions = [...transactions]
    .sort((a, b) => (a.date > b.date ? -1 : 1))
    .slice(0, 5);

  const summaryCards = [
    {
      title: "Total Balance",
      value: formatCurrency(totalBalance),
      icon: Wallet,
      trend: "+4.9%",
      trendUp: true,
      accent: "var(--primary)",
      accentBg: "rgba(128, 131, 255, 0.12)",
    },
    {
      title: "Monthly Income",
      value: formatCurrency(totalIncome),
      icon: TrendingUp,
      trend: "+12.3%",
      trendUp: true,
      accent: "var(--secondary)",
      accentBg: "rgba(78, 222, 163, 0.12)",
    },
    {
      title: "Monthly Expenses",
      value: formatCurrency(totalExpenses),
      icon: TrendingDown,
      trend: "-5.2%",
      trendUp: false,
      accent: "var(--tertiary-container)",
      accentBg: "rgba(255, 81, 106, 0.12)",
    },
    {
      title: "Savings Rate",
      value: `${savingsRate}%`,
      icon: PiggyBank,
      trend: "+2.1%",
      trendUp: true,
      accent: "var(--primary)",
      accentBg: "rgba(128, 131, 255, 0.12)",
    },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
          Dashboard
        </h1>
        <p className="text-muted text-sm mt-1">
          Your financial overview at a glance.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-5 mb-8 stagger-children">
        {summaryCards.map((card) => (
          <div key={card.title} className="card" style={{ position: "relative", overflow: "hidden" }}>
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: 80,
                height: 80,
                background: card.accentBg,
                borderRadius: "0 0 0 100%",
                opacity: 0.6,
              }}
            />
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-xs uppercase font-medium"
                style={{ color: "var(--on-surface-variant)" }}
              >
                {card.title}
              </span>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "var(--radius-sm)",
                  background: card.accentBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: card.accent,
                }}
              >
                <card.icon size={18} />
              </div>
            </div>
            <p
              className="text-2xl font-bold tabular-nums"
              style={{ letterSpacing: "-0.02em" }}
            >
              {card.value}
            </p>
            <div className="flex items-center gap-1 mt-2">
              {card.trendUp ? (
                <ArrowUpRight size={14} style={{ color: "var(--secondary)" }} />
              ) : (
                <ArrowDownRight size={14} style={{ color: "var(--tertiary-container)" }} />
              )}
              <span
                className="text-xs font-medium"
                style={{
                  color: card.trendUp
                    ? "var(--secondary)"
                    : "var(--tertiary-container)",
                }}
              >
                {card.trend}
              </span>
              <span
                className="text-xs"
                style={{ color: "var(--on-surface-variant)" }}
              >
                vs last month
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.25rem",
          marginBottom: "1.25rem",
        }}
        className="charts-row"
      >
        {/* Balance Trend */}
        <div className="card-static">
          <h2
            className="text-sm font-semibold mb-1"
            style={{ color: "var(--on-surface)" }}
          >
            Balance Trend
          </h2>
          <p className="text-xs text-muted mb-4">Last 6 months</p>
          <div style={{ width: "100%", height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_DATA}>
                <defs>
                  <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8083ff" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#8083ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#c7c4d7", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#c7c4d7", fontSize: 12 }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#8083ff"
                  strokeWidth={2.5}
                  fill="url(#balanceGradient)"
                  name="Balance"
                  animationDuration={800}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Spending Breakdown */}
        <div className="card-static">
          <h2
            className="text-sm font-semibold mb-1"
            style={{ color: "var(--on-surface)" }}
          >
            Spending Breakdown
          </h2>
          <p className="text-xs text-muted mb-4">By category</p>
          <div className="flex items-center" style={{ gap: "1.5rem" }}>
            <div style={{ width: 200, height: 200, flexShrink: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip content={<PieTooltip />} />
                  <Pie
                    data={spendingData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    animationDuration={800}
                    stroke="none"
                  >
                    {spendingData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-2" style={{ flex: 1, minWidth: 0 }}>
              {spendingData.slice(0, 6).map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: item.color,
                      flexShrink: 0,
                    }}
                  />
                  <span className="text-xs truncate" style={{ flex: 1 }}>
                    {item.name}
                  </span>
                  <span className="text-xs font-medium tabular-nums">
                    {formatCurrency(item.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card-static">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold" style={{ color: "var(--on-surface)" }}>
              Recent Transactions
            </h2>
            <p className="text-xs text-muted mt-1">Last 5 transactions</p>
          </div>
          <a href="/transactions" className="btn btn-ghost btn-sm text-primary">
            View All
          </a>
        </div>

        <div className="flex flex-col" style={{ gap: 0 }}>
          {recentTransactions.map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-4 py-3"
              style={{
                borderBottom: "1px solid rgba(70, 69, 84, 0.2)",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "var(--radius-sm)",
                  background:
                    t.type === "income"
                      ? "rgba(78, 222, 163, 0.12)"
                      : "rgba(255, 81, 106, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {t.type === "income" ? (
                  <ArrowUpRight size={18} style={{ color: "var(--secondary)" }} />
                ) : (
                  <ArrowDownRight
                    size={18}
                    style={{ color: "var(--tertiary-container)" }}
                  />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p className="text-sm font-medium truncate">{t.description}</p>
                <p className="text-xs text-muted">
                  {formatShortDate(t.date)} &middot;{" "}
                  {CATEGORIES[t.category]?.name || t.category}
                </p>
              </div>
              <p
                className="text-sm font-semibold tabular-nums"
                style={{
                  color:
                    t.type === "income"
                      ? "var(--secondary)"
                      : "var(--tertiary-container)",
                }}
              >
                {t.type === "income" ? "+" : "-"}
                {formatCurrency(t.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .charts-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
