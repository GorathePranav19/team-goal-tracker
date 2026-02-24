"use client";

import {
  Package,
  TrendingUp,
  Users,
} from "lucide-react";
import { KPICard } from "@/components/dashboard/kpi-card";
import {
  RevenueChart,
  ProfitLossChart,
  PerformanceLineChart,
} from "@/components/dashboard/charts";
import { DataTable } from "@/components/dashboard/data-table";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardHeader } from "@/components/dashboard/header";

// Mock data for TeamPulse charts
const goalsProgressData = [
  { date: "Jan", value: 45 },
  { date: "Feb", value: 52 },
  { date: "Mar", value: 58 },
  { date: "Apr", value: 61 },
  { date: "May", value: 68 },
  { date: "Jun", value: 75 },
  { date: "Jul", value: 82 },
  { date: "Aug", value: 88 },
];

const taskCompletionData = [
  { month: "Jan", income: 45, expenses: 12 },
  { month: "Feb", income: 52, expenses: 15 },
  { month: "Mar", income: 48, expenses: 10 },
  { month: "Apr", income: 61, expenses: 14 },
  { month: "May", income: 55, expenses: 11 },
  { month: "Jun", income: 67, expenses: 18 },
];

const teamVelocityData = [
  { date: "Jan", value: 24 },
  { date: "Feb", value: 28 },
  { date: "Mar", value: 26 },
  { date: "Apr", value: 31 },
  { date: "May", value: 29 },
  { date: "Jun", value: 34 },
];

// Mock data for recent tasks
const recentTasks = [
  {
    id: "TASK-001",
    customer: "Complete Q1 Product Roadmap",
    amount: "Engineering Team",
    status: "completed" as const,
    date: "2026-02-18",
  },
  {
    id: "TASK-002",
    customer: "Design System Audit",
    amount: "Design Team",
    status: "pending" as const,
    date: "2026-02-17",
  },
  {
    id: "TASK-003",
    customer: "Customer Feedback Analysis",
    amount: "Product Team",
    status: "completed" as const,
    date: "2026-02-17",
  },
  {
    id: "TASK-004",
    customer: "Sprint Planning Meeting",
    amount: "All Teams",
    status: "processing" as const,
    date: "2026-02-16",
  },
  {
    id: "TASK-005",
    customer: "Update API Documentation",
    amount: "Engineering Team",
    status: "pending" as const,
    date: "2026-02-15",
  },
];

const taskColumns = [
  {
    key: "id" as const,
    header: "Task ID",
    render: (_value: string, task: typeof recentTasks[0]) => (
      <span className="font-medium text-soft-white">{task.id}</span>
    ),
  },
  {
    key: "customer" as const,
    header: "Task Name",
  },
  {
    key: "amount" as const,
    header: "Assigned To",
    render: (_value: string, task: typeof recentTasks[0]) => (
      <span className="text-silver">{task.amount}</span>
    ),
  },
  {
    key: "date" as const,
    header: "Due Date",
  },
  {
    key: "status" as const,
    header: "Status",
  },
];

// Mock user data
const mockUser = {
  name: "Alex Johnson",
  email: "alex@example.com",
  image: null,
};

export default function DemoPage() {
  return (
    <div className="flex min-h-screen bg-[#0A0A0A]">
      {/* Sidebar */}
      <DashboardSidebar
        variant="teampulse"
        user={mockUser}
        onLogout={() => console.log("Logout clicked")}
      />

      {/* Main Content */}
      <div className="ml-64 flex-1">
        {/* Header */}
        <DashboardHeader
          onSearch={(query) => console.log("Search:", query)}
          onDateRangeChange={(range) => console.log("Date range:", range)}
          notificationCount={3}
        />

        {/* Page Content */}
        <main className="p-6 space-y-6">
          {/* Page Title */}
          <div>
            <h1 className="text-3xl font-semibold text-soft-white">TeamPulse Dashboard</h1>
            <p className="mt-1 text-silver">
              Track your team&apos;s goals, tasks, and performance.
            </p>
          </div>

          {/* KPI Cards Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <KPICard
              title="Active Goals"
              value="24"
              icon={TrendingUp}
              change={{ value: 12.5, trend: "up" }}
              description="vs last quarter"
            />
            <KPICard
              title="Tasks Completed"
              value="348"
              icon={Package}
              change={{ value: 8.2, trend: "up" }}
              description="this month"
            />
            <KPICard
              title="Team Velocity"
              value="34"
              icon={TrendingUp}
              change={{ value: 9.7, trend: "up" }}
              description="points per week"
            />
            <KPICard
              title="Team Members"
              value="18"
              icon={Users}
              change={{ value: 5.8, trend: "up" }}
              description="active members"
            />
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Goals Progress Chart */}
            <div className="rounded-lg border border-charcoal bg-carbon p-6">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-soft-white">Goals Progress</h2>
                <p className="text-sm text-silver">Overall completion rate over time</p>
              </div>
              <RevenueChart data={goalsProgressData} />
            </div>

            {/* Task Completion Chart */}
            <div className="rounded-lg border border-charcoal bg-carbon p-6">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-soft-white">Task Overview</h2>
                <p className="text-sm text-silver">Completed vs In Progress</p>
              </div>
              <ProfitLossChart data={taskCompletionData} />
            </div>
          </div>

          {/* Team Velocity Chart - Full Width */}
          <div className="rounded-lg border border-charcoal bg-carbon p-6">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-soft-white">Team Velocity</h2>
              <p className="text-sm text-silver">Story points completed per sprint</p>
            </div>
            <PerformanceLineChart
              data={teamVelocityData}
              title="Sprint Performance"
              color="#7D9253"
            />
          </div>

          {/* Recent Tasks Table */}
          <div className="rounded-lg border border-charcoal bg-carbon">
            <DataTable
              title="Recent Tasks"
              description="Latest team activities and assignments"
              columns={taskColumns}
              data={recentTasks}
              onViewAll={() => console.log("View all tasks clicked")}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
