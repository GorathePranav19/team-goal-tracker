# Dashboard Demo - Quick Start

This demo showcases the reusable dashboard components built with the specified design system.

## Installation

First, install all dependencies:

```bash
npm install
# or
pnpm install
# or
yarn install
```

## Running the Demo

Start the development server:

```bash
npm run dev
```

Then open your browser and navigate to:

```
http://localhost:3000/demo
```

## What's Included

### Components Created

1. **KPI Card** (`src/components/dashboard/kpi-card.tsx`)
   - Displays key metrics with icons
   - Shows trend indicators (↑/↓) with percentage changes
   - Color-coded positive (green) and negative (red) values

2. **Charts** (`src/components/dashboard/charts.tsx`)
   - **RevenueChart**: Area chart with gradient fill
   - **ProfitLossChart**: Bar chart comparing income vs expenses
   - **PerformanceLineChart**: Generic line chart component

3. **Data Table** (`src/components/dashboard/data-table.tsx`)
   - Generic table with configurable columns
   - Status badges with color coding
   - Empty state handling

4. **Sidebar Navigation** (`src/components/dashboard/sidebar.tsx`)
   - Fixed sidebar with navigation menu
   - Supports both e-commerce and TeamPulse variants
   - User profile section with avatar
   - Logout functionality

5. **Header** (`src/components/dashboard/header.tsx`)
   - Global search bar
   - Date range picker dropdown
   - Notification bell with badge count

### Design System Colors

The components use the following color palette defined in `tailwind.config.ts`:

- **Carbon Black** (`#0A0A0A`) - Primary background
- **Charcoal** (`#59595B`) - Borders and secondary elements
- **Vivid Red** (`#D91808`) - Alerts and negative indicators
- **Muted Green** (`#7D9253`) - Success and positive indicators
- **Soft White** (`#F0F0F0`) - Primary text
- **Silver** (`#CACACA`) - Secondary text

### Typography

- **Font**: Inter / Public Sans
- **Weights**: Semi-Bold (600), Medium (500), Regular (400)

## Demo Page Structure

The demo page (`src/app/(dashboard)/demo/page.tsx`) includes:

1. **KPI Grid** - 4 cards showing key metrics
2. **Revenue Chart** - Monthly revenue trend
3. **Profit/Loss Chart** - Income vs expenses comparison
4. **Customer Growth Chart** - Line chart showing customer acquisition
5. **Recent Orders Table** - Sample order data with status badges

## Customization

### Using Components in Your Project

All components are highly reusable. Here are some examples:

#### KPI Card
```tsx
<KPICard
  title="Total Revenue"
  value="$72,458"
  icon={DollarSign}
  change={12.5}
  description="vs last month"
/>
```

#### Charts
```tsx
<RevenueChart data={revenueData} />

<ProfitLossChart data={profitLossData} />

<PerformanceLineChart
  data={performanceData}
  title="Customer Acquisition"
  color="#7D9253"
/>
```

#### Data Table
```tsx
<DataTable
  title="Recent Orders"
  description="Latest customer orders"
  columns={orderColumns}
  data={orders}
  onViewAll={() => console.log("View all")}
/>
```

#### Sidebar
```tsx
<DashboardSidebar
  variant="ecommerce" // or "teampulse"
  user={mockUser}
  onLogout={() => console.log("Logout")}
/>
```

#### Header
```tsx
<DashboardHeader
  onSearch={(query) => console.log("Search:", query)}
  onDateRangeChange={(range) => console.log("Date range:", range)}
  notificationCount={3}
/>
```

## Technologies Used

- **Next.js 14** - App Router with React Server Components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library

## Next Steps

1. Install dependencies with `npm install`
2. Run the dev server with `npm run dev`
3. Visit `http://localhost:3000/demo` to see the dashboard
4. Customize components to fit your needs
5. Integrate with your backend API for real data

## Notes

- The demo uses mock data for demonstration purposes
- All components are client components ("use client") for interactivity
- The sidebar is fixed and the main content has `ml-64` to account for its width
- Color classes like `text-soft-white`, `bg-carbon`, etc. are defined in the Tailwind config
