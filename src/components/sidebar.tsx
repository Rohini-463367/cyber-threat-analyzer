"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  ShieldAlert, 
  Activity, 
  BarChart3, 
  Search, 
  Settings, 
  Info, 
  UserCircle,
  LayoutDashboard,
  Bell
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Intelligence Feed", href: "/feed", icon: Search },
  { name: "Threat Trends", href: "/trends", icon: BarChart3 },
  { name: "Activity Logs", href: "/logs", icon: Activity },
  { name: "Alerts", href: "/alerts", icon: Bell },
  { name: "Overview", href: "/overview", icon: Info },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col bg-card/40 border-r border-white/5 backdrop-blur-xl">
      <div className="flex h-20 items-center px-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg border border-primary/30 neon-border animate-pulse-neon">
            <ShieldAlert className="h-6 w-6 text-secondary" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-none">THREAT</h1>
            <p className="text-[10px] font-medium text-secondary tracking-[0.2em] uppercase">Analyzer v2.0</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all group relative overflow-hidden",
                isActive 
                  ? "bg-primary/20 text-secondary border border-primary/20" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5 transition-colors", isActive ? "text-secondary" : "group-hover:text-secondary")} />
              {item.name}
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary shadow-[0_0_10px_#7DF9FF]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
          <UserCircle className="h-10 w-10 text-muted-foreground" />
          <div className="overflow-hidden">
            <p className="text-xs font-semibold truncate">Analyst_808</p>
            <p className="text-[10px] text-muted-foreground">Admin Status</p>
          </div>
        </div>
      </div>
    </div>
  );
}
