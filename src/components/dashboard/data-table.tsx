"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface DataTableColumn<T> {
  key: keyof T;
  header: string;
  width?: string;
  render?: (value: any, row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  title?: string;
  description?: string;
  columns: DataTableColumn<T>[];
  data: T[];
  onViewAll?: () => void;
  className?: string;
}

export function DataTable<T extends Record<string, any>>({
  title,
  description,
  columns,
  data,
  onViewAll,
  className,
}: DataTableProps<T>) {
  return (
    <Card className={cn("border-charcoal bg-carbon", className)}>
      {/* Header */}
      {(title || description || onViewAll) && (
        <div className="flex items-center justify-between border-b border-charcoal p-6">
          <div>
            {title && <h3 className="text-lg font-semibold text-soft-white">{title}</h3>}
            {description && <p className="text-sm text-silver">{description}</p>}
          </div>
          {onViewAll && (
            <button
              onClick={onViewAll}
              className="flex items-center gap-1 text-sm font-medium text-muted-green transition-colors hover:text-muted-green-dark"
            >
              View All
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-charcoal">
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-silver"
                  style={{ width: column.width }}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal">
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="transition-colors hover:bg-charcoal/20"
              >
                {columns.map((column) => (
                  <td key={String(column.key)} className="px-6 py-4 text-sm text-soft-white">
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {data.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-sm text-silver">No data available</p>
          </div>
        )}
      </div>
    </Card>
  );
}

// Status Badge Component for table cells
export function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "bg-charcoal text-silver",
    completed: "bg-muted-green/20 text-muted-green",
    canceled: "bg-vivid-red/20 text-vivid-red",
    processing: "bg-blue-500/20 text-blue-400",
  };

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-medium",
        colors[status.toLowerCase()] || "bg-charcoal text-silver"
      )}
    >
      {status}
    </span>
  );
}
