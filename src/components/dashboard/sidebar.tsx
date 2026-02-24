"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  LucideIcon,
  LogOut,
  Target,
  ListTodo,
  Calendar,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

// Navigation items for e-commerce dashboard
const ecommerceNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard/demo", icon: LayoutDashboard },
  { label: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  { label: "Products", href: "/dashboard/products", icon: Package },
  { label: "Customers", href: "/dashboard/customers", icon: Users },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

// Navigation items for TeamPulse
const teampulseNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Goals", href: "/goals", icon: Target },
  { label: "Plans", href: "/plans", icon: Calendar },
  { label: "Tasks", href: "/tasks", icon: ListTodo },
  { label: "Team", href: "/team", icon: Users },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];

interface DashboardSidebarProps {
  variant?: "ecommerce" | "teampulse";
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
  onLogout?: () => void;
}

export function DashboardSidebar({
  variant = "teampulse",
  user,
  onLogout,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const navItems = variant === "ecommerce" ? ecommerceNavItems : teampulseNavItems;

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-charcoal bg-carbon">
      <div className="flex h-full flex-col">
        {/* Logo/Branding */}
        <div className="border-b border-charcoal p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted-green">
              <Target className="h-6 w-6 text-carbon" />
            </div>
            <span className="text-xl font-semibold text-soft-white">
              {variant === "ecommerce" ? "Store" : "TeamPulse"}
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-muted-green/10 text-muted-green"
                    : "text-silver hover:bg-charcoal/30 hover:text-soft-white"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User Profile & Logout */}
        {user && (
          <div className="border-t border-charcoal p-4">
            <div className="mb-3 flex items-center gap-3 rounded-lg bg-charcoal/30 p-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={user.image || undefined} alt={user.name || "User"} />
                <AvatarFallback className="bg-muted-green text-carbon">
                  {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium text-soft-white">{user.name}</p>
                <p className="truncate text-xs text-silver">{user.email}</p>
              </div>
            </div>
            {onLogout && (
              <button
                onClick={onLogout}
                className="flex w-full items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-silver transition-colors hover:bg-vivid-red/10 hover:text-vivid-red"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
