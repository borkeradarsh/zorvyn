"use client";

import { useApp } from "@/app/context/AppContext";
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  AlertCircle,
  BarChart3,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  MONTHLY_DATA,
  getTotalIncome,
  getTotalExpenses,
  getSpendingByCategory,
  formatCurrency,
  CATEGORIES,
} from "@/app/lib/data";

// =============================================
// Chart Tooltip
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

// =============================================
// Insights Page
// =============================================

export default function InsightsPage() {
  const { transactions } = useApp();

  const totalIncome = getTotalIncome(transactions);
  const totalExpenses = getTotalExpenses(transactions);
  const spendingByCategory = getSpendingByCategory(transactions);
  const topCategory = spendingByCategory[0];

  // Month-over-month comparison
  const currentMonth = MONTHLY_DATA[MONTHLY_DATA.length - 1];
  const prevMonth = MONTHLY_DATA[MONTHLY_DATA.length - 2];
  const momChange = prevMonth
    ? Math.round(((currentMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100 * 10) / 10
    : 0;

  // Average daily spend
  const daysInMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    0
  ).getDate();
  const avgDailySpend = totalExpenses / daysInMonth;

  // Spending as percentage of income
  const spendingRatio = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;

  // Generate observations
  const observations: { text: string; type: "positive" | "negative" | "neutral" }[] = [];

  if (topCategory) {
    const pct = totalExpenses > 0 ? Math.round((topCategory.value / totalExpenses) * 100) : 0;
    observations.push({
      text: `${topCategory.name} accounts for ${pct}% of your total spending at ${formatCurrency(topCategory.value)}.`,
      type: "neutral",
    });
  }

  if (momChange < 0) {
    observations.push({
      text: `Your spending decreased by ${Math.abs(momChange)}% compared to last month. Keep it up.`,
      type: "positive",
    });
  } else if (momChange > 10) {
    observations.push({
      text: `Spending increased by ${momChange}% from last month. Consider reviewing recent purchases.`,
      type: "negative",
    });
  }

  if (spendingRatio > 80) {
    observations.push({
      text: `You are spending ${Math.round(spendingRatio)}% of your income. Try to keep this below 70% for better savings.`,
      type: "negative",
    });
  } else if (spendingRatio < 60) {
    observations.push({
      text: `Great job -- you are only spending ${Math.round(spendingRatio)}% of your income.`,
      type: "positive",
    });
  }

  const incomeCategories = transactions
    .filter((t) => t.type === "income")
    .reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const topIncomeSource = Object.entries(incomeCategories).sort((a, b) => b[1] - a[1])[0];
  if (topIncomeSource) {
    observations.push({
      text: `Your primary income source is ${CATEGORIES[topIncomeSource[0]]?.name || topIncomeSource[0]} at ${formatCurrency(topIncomeSource[1])}.`,
      type: "neutral",
    });
  }

  if (avgDailySpend > 200) {
    observations.push({
      text: `Your average daily spending is ${formatCurrency(avgDailySpend)}, which is above the recommended threshold.`,
      type: "negative",
    });
  }

  // Top 5 categories as horizontal bar data
  const topCategoriesData = spendingByCategory.slice(0, 5).map((cat) => ({
    name: cat.name,
    amount: cat.value,
    fill: cat.color,
  }));

  const insightCards = [
    {
      title: "Top Spending",
      value: topCategory?.name || "N/A",
      detail: topCategory ? formatCurrency(topCategory.value) : "$0.00",
      icon: BarChart3,
      accent: "var(--primary)",
      accentBg: "rgba(128, 131, 255, 0.12)",
    },
    {
      title: "Month-over-Month",
      value: `${momChange >= 0 ? "+" : ""}${momChange}%`,
      detail: momChange < 0 ? "Less than last month" : "More than last month",
      icon: momChange < 0 ? TrendingDown : TrendingUp,
      accent: momChange < 0 ? "var(--secondary)" : "var(--tertiary-container)",
      accentBg: momChange < 0 ? "rgba(78, 222, 163, 0.12)" : "rgba(255, 81, 106, 0.12)",
    },
    {
      title: "Avg. Daily Spend",
      value: formatCurrency(avgDailySpend),
      detail: `Based on ${daysInMonth} days`,
      icon: DollarSign,
      accent: "var(--primary)",
      accentBg: "rgba(128, 131, 255, 0.12)",
    },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1
          style={{ fontSize: "1.75rem", fontWeight: 700, letterSpacing: "-0.02em" }}
        >
          Insights
        </h1>
        <p className="text-muted text-sm mt-1">
          Understand your spending patterns and financial health.
        </p>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-3 gap-5 mb-8 stagger-children">
        {insightCards.map((card) => (
          <div key={card.title} className="card">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase font-medium text-muted">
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
            <p className="text-2xl font-bold" style={{ letterSpacing: "-0.02em" }}>
              {card.value}
            </p>
            <p className="text-xs text-muted mt-1">{card.detail}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="charts-grid mb-8">
        {/* Income vs Expenses */}
        <div className="card-static">
          <h2 className="text-sm font-semibold mb-1">Income vs Expenses</h2>
          <p className="text-xs text-muted mb-4">Monthly comparison over 6 months</p>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_DATA} barGap={4}>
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
                <Legend
                  wrapperStyle={{ fontSize: 12, color: "#c7c4d7" }}
                  iconType="circle"
                  iconSize={8}
                />
                <Bar
                  dataKey="income"
                  name="Income"
                  fill="#4edea3"
                  radius={[4, 4, 0, 0]}
                  animationDuration={800}
                />
                <Bar
                  dataKey="expenses"
                  name="Expenses"
                  fill="#ff516a"
                  radius={[4, 4, 0, 0]}
                  animationDuration={800}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Categories */}
        <div className="card-static">
          <h2 className="text-sm font-semibold mb-1">Top Spending Categories</h2>
          <p className="text-xs text-muted mb-4">Ranked by total amount</p>
          <div className="flex flex-col gap-5" style={{ paddingTop: "0.5rem" }}>
            {topCategoriesData.map((cat, index) => {
              const maxAmount = topCategoriesData[0]?.amount || 1;
              const percentage = (cat.amount / maxAmount) * 100;
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs font-semibold tabular-nums"
                        style={{ color: "var(--on-surface-variant)", width: 16 }}
                      >
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium">{cat.name}</span>
                    </div>
                    <span className="text-sm font-semibold tabular-nums">
                      {formatCurrency(cat.amount)}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 4,
                      background: "var(--surface-container-high)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${percentage}%`,
                        borderRadius: 4,
                        background: cat.fill,
                        transition: "width 0.8s ease",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Observations */}
      <div className="card-static">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle size={16} style={{ color: "var(--primary)" }} />
          <h2 className="text-sm font-semibold">Financial Observations</h2>
        </div>
        <div className="flex flex-col gap-3">
          {observations.map((obs, i) => (
            <div
              key={i}
              className="flex items-start gap-3"
              style={{
                padding: "0.875rem 1rem",
                borderRadius: "var(--radius-sm)",
                background:
                  obs.type === "positive"
                    ? "rgba(78, 222, 163, 0.06)"
                    : obs.type === "negative"
                    ? "rgba(255, 81, 106, 0.06)"
                    : "var(--surface-container-high)",
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background:
                    obs.type === "positive"
                      ? "rgba(78, 222, 163, 0.15)"
                      : obs.type === "negative"
                      ? "rgba(255, 81, 106, 0.15)"
                      : "var(--surface-container-highest)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: 1,
                }}
              >
                {obs.type === "positive" ? (
                  <ArrowUpRight size={13} style={{ color: "var(--secondary)" }} />
                ) : obs.type === "negative" ? (
                  <ArrowDownRight size={13} style={{ color: "var(--tertiary-container)" }} />
                ) : (
                  <DollarSign size={13} style={{ color: "var(--on-surface-variant)" }} />
                )}
              </div>
              <p className="text-sm" style={{ lineHeight: 1.6, flex: 1 }}>
                {obs.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .charts-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }
        @media (max-width: 768px) {
          .charts-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
