"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/app/context/AppContext";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
  Shield,
  Eye,
  Menu,
  X,
  Activity,
} from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { href: "/insights", label: "Insights", icon: Lightbulb },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { role, setRole } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
        style={{
          display: "none",
          position: "fixed",
          top: "1rem",
          right: "1rem",
          zIndex: 60,
          width: 40,
          height: 40,
          alignItems: "center",
          justifyContent: "center",
          background: "var(--surface-container)",
          borderRadius: "var(--radius-sm)",
          color: "var(--on-surface)",
          border: "none",
          cursor: "pointer",
        }}
        className="mobile-menu-btn"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="sidebar-overlay-el"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 40,
            background: "rgba(6, 14, 32, 0.7)",
            backdropFilter: "blur(4px)",
          }}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar-el ${mobileOpen ? "sidebar-open-el" : ""}`}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          width: 240,
          background: "linear-gradient(180deg, #0d1529 0%, #0a1020 50%, #0e1630 100%)",
          display: "flex",
          flexDirection: "column",
          zIndex: 50,
          transition: "transform 300ms ease",
          overflow: "hidden",
          borderRight: "1px solid rgba(128, 131, 255, 0.06)",
        }}
      >
        {/* Ambient glow */}
        <div
          style={{
            position: "absolute",
            top: -40,
            left: -40,
            width: 180,
            height: 180,
            background: "radial-gradient(circle, rgba(128, 131, 255, 0.08) 0%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Logo */}
        <div
          style={{
            padding: "1.25rem 1.25rem 1rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "0.75rem" }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a78bfa 100%)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 20px rgba(99, 102, 241, 0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                flexShrink: 0,
              }}
            >
              <Activity size={18} strokeWidth={2.5} />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "var(--on-surface)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                }}
              >
                Zorvyn
              </span>
              <span
                style={{
                  fontSize: "0.625rem",
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "var(--primary)",
                  opacity: 0.7,
                  lineHeight: 1,
                }}
              >
                Finance
              </span>
            </div>
          </div>
        </div>

        {/* Section label */}
        <div
          style={{
            padding: "0 1.25rem",
            marginTop: "0.5rem",
            marginBottom: "0.375rem",
            fontSize: "0.625rem",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--outline)",
            position: "relative",
            zIndex: 1,
          }}
        >
          Menu
        </div>

        {/* Navigation */}
        <nav
          style={{
            flex: 1,
            padding: "0.25rem 0.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.125rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.625rem 0.75rem",
                  borderRadius: 10,
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                  color: isActive ? "var(--primary)" : "var(--on-surface-variant)",
                  background: isActive ? "rgba(128, 131, 255, 0.1)" : "transparent",
                  textDecoration: "none",
                  position: "relative",
                  transition: "all 280ms cubic-bezier(0.4, 0, 0.2, 1)",
                  transform: "translateX(0)",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  const iconEl = el.querySelector("[data-icon-wrap]") as HTMLElement;
                  const shimmer = el.querySelector("[data-shimmer]") as HTMLElement;
                  if (!isActive) {
                    el.style.transform = "translateX(4px)";
                    el.style.background = "rgba(128, 131, 255, 0.08)";
                    el.style.color = "var(--on-surface)";
                    el.style.boxShadow = "0 0 20px rgba(128, 131, 255, 0.06)";
                  }
                  if (iconEl) {
                    iconEl.style.transform = "scale(1.12)";
                    iconEl.style.background = isActive
                      ? "rgba(128, 131, 255, 0.22)"
                      : "rgba(128, 131, 255, 0.14)";
                    iconEl.style.boxShadow = "0 0 16px rgba(128, 131, 255, 0.2)";
                  }
                  if (shimmer) {
                    shimmer.style.transform = "translateX(200px)";
                    shimmer.style.opacity = "1";
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  const iconEl = el.querySelector("[data-icon-wrap]") as HTMLElement;
                  const shimmer = el.querySelector("[data-shimmer]") as HTMLElement;
                  if (!isActive) {
                    el.style.transform = "translateX(0)";
                    el.style.background = "transparent";
                    el.style.color = "var(--on-surface-variant)";
                    el.style.boxShadow = "none";
                  }
                  if (iconEl) {
                    iconEl.style.transform = "scale(1)";
                    iconEl.style.background = isActive
                      ? "rgba(128, 131, 255, 0.15)"
                      : "rgba(255, 255, 255, 0.03)";
                    iconEl.style.boxShadow = isActive
                      ? "0 0 12px rgba(128, 131, 255, 0.12)"
                      : "none";
                  }
                  if (shimmer) {
                    shimmer.style.transform = "translateX(-40px)";
                    shimmer.style.opacity = "0";
                  }
                }}
              >
                {/* Shimmer sweep */}
                <div
                  data-shimmer=""
                  style={{
                    position: "absolute",
                    left: -40,
                    top: 0,
                    width: 40,
                    height: "100%",
                    background: "linear-gradient(90deg, transparent, rgba(192, 193, 255, 0.06), transparent)",
                    transform: "translateX(-40px)",
                    opacity: 0,
                    transition: "transform 500ms ease, opacity 300ms ease",
                    pointerEvents: "none",
                    zIndex: 0,
                  }}
                />

                {/* Active bar */}
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 3,
                      height: 20,
                      borderRadius: "0 3px 3px 0",
                      background: "linear-gradient(180deg, #8083ff, #6366f1)",
                      boxShadow: "0 0 8px rgba(128, 131, 255, 0.5)",
                    }}
                  />
                )}

                {/* Icon container */}
                <div
                  data-icon-wrap=""
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: isActive
                      ? "rgba(128, 131, 255, 0.15)"
                      : "rgba(255, 255, 255, 0.03)",
                    boxShadow: isActive ? "0 0 12px rgba(128, 131, 255, 0.12)" : "none",
                    flexShrink: 0,
                    transition: "all 280ms cubic-bezier(0.4, 0, 0.2, 1)",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <Icon size={16} strokeWidth={isActive ? 2.2 : 1.8} />
                </div>

                {/* Label */}
                <span style={{ flex: 1, position: "relative", zIndex: 1 }}>{item.label}</span>

                {/* Active dot */}
                {isActive && (
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "var(--primary-container)",
                      boxShadow: "0 0 6px rgba(128, 131, 255, 0.6)",
                      flexShrink: 0,
                      position: "relative",
                      zIndex: 1,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Gradient divider */}
        <div
          style={{
            margin: "0.25rem 1.25rem",
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(128, 131, 255, 0.12), transparent)",
            position: "relative",
            zIndex: 1,
          }}
        />

        {/* Footer */}
        <div style={{ padding: "0.75rem", position: "relative", zIndex: 1 }}>
          {/* Role label */}
          <div
            style={{
              fontSize: "0.625rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "var(--outline)",
              paddingLeft: "0.375rem",
              marginBottom: "0.375rem",
            }}
          >
            Switch Role
          </div>

          {/* Role toggle */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "0.25rem",
              background: "rgba(255, 255, 255, 0.03)",
              borderRadius: 10,
              padding: "0.25rem",
              border: "1px solid rgba(128, 131, 255, 0.06)",
            }}
          >
            <button
              onClick={() => setRole("viewer")}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.375rem",
                padding: "0.5rem 0.25rem",
                borderRadius: 8,
                fontSize: "0.75rem",
                fontWeight: 500,
                border: "none",
                cursor: "pointer",
                transition: "all 200ms ease",
                color: role === "viewer" ? "var(--secondary)" : "var(--on-surface-variant)",
                background: role === "viewer" ? "rgba(78, 222, 163, 0.12)" : "transparent",
                boxShadow: role === "viewer" ? "0 2px 8px rgba(0,0,0,0.2)" : "none",
              }}
            >
              <Eye size={13} strokeWidth={role === "viewer" ? 2.2 : 1.6} />
              <span>Viewer</span>
            </button>
            <button
              onClick={() => setRole("admin")}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.375rem",
                padding: "0.5rem 0.25rem",
                borderRadius: 8,
                fontSize: "0.75rem",
                fontWeight: 500,
                border: "none",
                cursor: "pointer",
                transition: "all 200ms ease",
                color: role === "admin" ? "var(--primary)" : "var(--on-surface-variant)",
                background: role === "admin" ? "rgba(128, 131, 255, 0.15)" : "transparent",
                boxShadow: role === "admin" ? "0 2px 8px rgba(0,0,0,0.2)" : "none",
              }}
            >
              <Shield size={13} strokeWidth={role === "admin" ? 2.2 : 1.6} />
              <span>Admin</span>
            </button>
          </div>

          {/* Current role indicator */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "0.5rem",
              marginTop: "0.625rem",
              padding: "0.5rem 0.75rem",
              borderRadius: 8,
              background: "rgba(255, 255, 255, 0.02)",
              fontSize: "0.6875rem",
              color: "var(--on-surface-variant)",
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                flexShrink: 0,
                background: role === "admin" ? "var(--primary-container)" : "var(--secondary)",
                boxShadow:
                  role === "admin"
                    ? "0 0 6px rgba(128, 131, 255, 0.5)"
                    : "0 0 6px rgba(78, 222, 163, 0.5)",
              }}
            />
            <span>
              Logged in as <strong>{role === "admin" ? "Admin" : "Viewer"}</strong>
            </span>
          </div>
        </div>
      </aside>

      {/* Bottom nav -- mobile */}
      <nav className="bottom-nav-el">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.25rem",
                padding: "0.375rem 1rem",
                fontSize: "0.625rem",
                fontWeight: 500,
                color: isActive ? "var(--primary)" : "var(--on-surface-variant)",
                textDecoration: "none",
                position: "relative",
                transition: "color 200ms ease",
              }}
            >
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    top: -6,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 20,
                    height: 2,
                    borderRadius: 1,
                    background: "var(--primary-container)",
                    boxShadow: "0 0 8px rgba(128, 131, 255, 0.5)",
                  }}
                />
              )}
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <style jsx global>{`
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: flex !important;
          }
          .sidebar-el {
            transform: translateX(-100%);
          }
          .sidebar-open-el {
            transform: translateX(0) !important;
          }
          .bottom-nav-el {
            display: flex !important;
          }
        }
        .bottom-nav-el {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 50;
          background: linear-gradient(180deg, #0d1529, #0a1020);
          border-top: 1px solid rgba(128, 131, 255, 0.06);
          padding: 0.375rem 0 0.5rem;
          justify-content: space-around;
          backdrop-filter: blur(12px);
        }
      `}</style>
    </>
  );
}
