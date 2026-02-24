"use client";

import { Card } from "@/components/ui/card";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface RevenueChartProps {
  data: Array<{
    date: string;
    value: number;
  }>;
  height?: number;
}

export function RevenueChart({ data, height = 350 }: RevenueChartProps) {
  return (
    <Card className="border-charcoal bg-carbon p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-soft-white">Revenue Over Time</h3>
        <p className="text-sm text-silver">Daily revenue for the selected period</p>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7D9253" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7D9253" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#59595B" opacity={0.3} />
          <XAxis dataKey="date" stroke="#CACACA" fontSize={12} tickLine={false} />
          <YAxis stroke="#CACACA" fontSize={12} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1A1A1A",
              border: "1px solid #59595B",
              borderRadius: "8px",
              color: "#F0F0F0",
            }}
            formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#7D9253"
            strokeWidth={2}
            fill="url(#revenueGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}

interface ProfitLossChartProps {
  data: Array<{
    month: string;
    income: number;
    expenses: number;
  }>;
  height?: number;
}

export function ProfitLossChart({ data, height = 350 }: ProfitLossChartProps) {
  return (
    <Card className="border-charcoal bg-carbon p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-soft-white">Profit & Loss Report</h3>
        <p className="text-sm text-silver">Income vs Expenses comparison</p>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#59595B" opacity={0.3} />
          <XAxis dataKey="month" stroke="#CACACA" fontSize={12} tickLine={false} />
          <YAxis stroke="#CACACA" fontSize={12} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1A1A1A",
              border: "1px solid #59595B",
              borderRadius: "8px",
              color: "#F0F0F0",
            }}
            formatter={(value: number) => `$${value.toLocaleString()}`}
          />
          <Bar dataKey="income" fill="#7D9253" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" fill="#D91808" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

interface PerformanceLineChartProps {
  data: Array<{
    date: string;
    value: number;
  }>;
  height?: number;
  color?: string;
  title?: string;
  description?: string;
}

export function PerformanceLineChart({
  data,
  height = 300,
  color = "#7D9253",
  title = "Performance",
  description,
}: PerformanceLineChartProps) {
  return (
    <Card className="border-charcoal bg-carbon p-6">
      {(title || description) && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-soft-white">{title}</h3>
          {description && <p className="text-sm text-silver">{description}</p>}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#59595B" opacity={0.3} />
          <XAxis dataKey="date" stroke="#CACACA" fontSize={12} tickLine={false} />
          <YAxis stroke="#CACACA" fontSize={12} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1A1A1A",
              border: "1px solid #59595B",
              borderRadius: "8px",
              color: "#F0F0F0",
            }}
          />
          <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
