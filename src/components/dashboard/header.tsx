"use client";

import { useState } from "react";
import { Search, Bell, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DashboardHeaderProps {
  onSearch?: (query: string) => void;
  onDateRangeChange?: (range: string) => void;
  notificationCount?: number;
}

export function DashboardHeader({
  onSearch,
  onDateRangeChange,
  notificationCount = 0,
}: DashboardHeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-charcoal bg-carbon/95 backdrop-blur supports-[backdrop-filter]:bg-carbon/80">
      <div className="flex h-16 items-center gap-4 px-6">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-silver" />
            <Input
              type="search"
              placeholder="Search orders, customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border-charcoal bg-charcoal/30 pl-10 text-soft-white placeholder:text-silver focus:border-muted-green"
            />
          </div>
        </form>

        <div className="flex items-center gap-3">
          {/* Date Range Picker */}
          <Select onValueChange={onDateRangeChange} defaultValue="7days">
            <SelectTrigger className="w-[160px] border-charcoal bg-charcoal/30 text-soft-white">
              <Calendar className="mr-2 h-4 w-4 text-silver" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="border-charcoal bg-carbon">
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>

          {/* Notification Bell */}
          <Button
            variant="ghost"
            size="icon"
            className="relative text-silver hover:bg-charcoal/30 hover:text-soft-white"
          >
            <Bell className="h-5 w-5" />
            {notificationCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-vivid-red text-[10px] font-semibold text-soft-white">
                {notificationCount > 9 ? "9+" : notificationCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
