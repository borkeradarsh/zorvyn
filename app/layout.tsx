import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/app/context/AppContext";
import DashboardShell from "@/app/components/DashboardShell";

export const metadata: Metadata = {
  title: "Zorvyn - Finance Dashboard",
  description:
    "Track your financial activity, explore transactions, and understand spending patterns with Zorvyn.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b1326" />
      </head>
      <body>
        <AppProvider>
          <DashboardShell>{children}</DashboardShell>
        </AppProvider>
      </body>
    </html>
  );
}
