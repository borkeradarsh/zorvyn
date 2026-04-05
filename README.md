# Zorvyn -- Finance Dashboard

A modern, responsive finance dashboard built to help users track and understand their financial activity. Dark-themed UI with animated charts, role-based access control, and full transaction management.

## Live Preview

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| UI Library | React 19 |
| Styling | Tailwind CSS 4 + CSS Custom Properties |
| Charts | Recharts |
| Icons | Lucide React |
| State | React Context + localStorage |

## Features

### Dashboard Overview
- Summary cards with trend indicators (Total Balance, Income, Expenses, Savings Rate)
- Balance trend area chart (6-month history)
- Spending breakdown donut chart by category
- Recent transactions quick view

### Transactions
- Full transaction table with date, description, category, amount, and type
- Search by description or category
- Filter by category and type (income/expense)
- Sort by date or amount (ascending/descending)
- Pagination (10 items per page)
- Add and edit transactions via modal forms (admin role)
- Delete transactions with confirmation (admin role)
- Export filtered data as CSV or JSON
- Empty state handling when no results match

### Insights
- Insight cards: highest spending category, month-over-month change, average daily spend
- Income vs Expenses bar chart (monthly comparison)
- Top 5 spending categories with progress bars
- Auto-generated financial observations based on spending patterns

### Role-Based UI
Two roles available via sidebar toggle:
- **Viewer**: Read-only access to all data and charts
- **Admin**: Can add, edit, and delete transactions

No backend authentication required. Roles are simulated on the frontend and persisted in localStorage.

### Data Persistence
Transactions and role selection are stored in `localStorage`. Changes survive page refreshes.

### Responsive Design
- Desktop: Fixed sidebar (240px) with main content area
- Tablet: Sidebar collapses, cards reflow to 2-column grid
- Mobile: Bottom navigation bar, single-column layout, horizontal scroll on tables

## Design System

The color palette and typography follow the "Indigo Slate Ledger" design system, generated using Google Stitch:

- **Primary**: Indigo (#8083ff / #c0c1ff) -- accents, buttons, active states
- **Secondary**: Emerald (#4edea3) -- income, positive values
- **Tertiary**: Rose (#ff516a) -- expenses, negative values, destructive actions
- **Surfaces**: Deep slate tones (#0b1326 base, #171f33 cards, #222a3d elevated)
- **Typography**: Inter (Google Fonts), tabular-nums for financial data
- **Spacing**: 12px rounded corners, tonal surface hierarchy instead of borders

## Project Structure

```
app/
  page.tsx              # Dashboard overview
  layout.tsx            # Root layout with AppProvider
  globals.css           # Design tokens + utility classes
  components/
    DashboardShell.tsx   # Layout shell (sidebar + content)
    Sidebar.tsx          # Navigation + role switcher
    Modal.tsx            # Reusable modal component
    EmptyState.tsx       # No-data state component
  context/
    AppContext.tsx        # State management (role, transactions, filters)
  lib/
    data.ts              # Mock data, types, helper functions
  transactions/
    page.tsx             # Transactions page
  insights/
    page.tsx             # Insights page
```

## State Management Approach

State is managed through a single React Context (`AppContext`) that provides:

- `role` -- current user role (admin/viewer)
- `transactions` -- the full transaction list
- `filters` -- search query, category filter, type filter, sort field and direction
- `filteredTransactions` -- derived state computed from transactions + filters
- Mutation functions: `addTransaction`, `editTransaction`, `deleteTransaction`

This approach was chosen over Redux or Zustand because:
1. The state tree is shallow and contained
2. React Context with `useCallback` avoids unnecessary re-renders
3. No external dependency needed for this scale of application
4. localStorage sync is straightforward with `useEffect`

## Assumptions Made

- Mock data represents a single user's financial activity over ~1 month
- Monthly chart data is static (represents historical trend, not computed from transactions)
- Currency is USD throughout
- Categories are predefined with fixed color assignments
- Role switching is instant with no authentication flow
