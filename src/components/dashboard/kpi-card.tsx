import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: {
    value: number;
    trend: "up" | "down";
  };
  description?: string;
  className?: string;
}

export function KPICard({ title, value, icon: Icon, change, description, className }: KPICardProps) {
  const isPositive = change?.trend === "up";
  const changeColor = isPositive ? "text-muted-green" : "text-vivid-red";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-charcoal bg-carbon p-6 transition-all hover:border-charcoal-light",
        className
      )}
    >
      {/* Icon */}
      <div className="mb-4 flex items-center justify-between">
        <div className="rounded-lg bg-charcoal/30 p-3">
          <Icon className="h-6 w-6 text-soft-white" />
        </div>
        {change && (
          <div className={cn("flex items-center gap-1 text-sm font-semibold", changeColor)}>
            <span>{isPositive ? "↑" : "↓"}</span>
            <span>{Math.abs(change.value)}%</span>
          </div>
        )}
      </div>

      {/* Title */}
      <h3 className="mb-2 text-sm font-medium text-silver">{title}</h3>

      {/* Value */}
      <p className="mb-1 text-3xl font-semibold text-soft-white">{value}</p>

      {/* Description */}
      {description && <p className="text-xs text-silver/70">{description}</p>}
    </div>
  );
}
