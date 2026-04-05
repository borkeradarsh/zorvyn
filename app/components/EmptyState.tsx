"use client";

import { SearchX } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export default function EmptyState({
  title = "No results found",
  description = "Try adjusting your filters or search query.",
  action,
}: EmptyStateProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 2rem",
        textAlign: "center",
        gap: "1rem",
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: "var(--radius-lg)",
          background: "var(--surface-container-high)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--on-surface-variant)",
        }}
      >
        <SearchX size={28} />
      </div>
      <h3 style={{ fontSize: "1.125rem", fontWeight: 600 }}>{title}</h3>
      <p
        style={{
          fontSize: "0.875rem",
          color: "var(--on-surface-variant)",
          maxWidth: 320,
          lineHeight: 1.6,
        }}
      >
        {description}
      </p>
      {action && <div style={{ marginTop: "0.5rem" }}>{action}</div>}
    </div>
  );
}
