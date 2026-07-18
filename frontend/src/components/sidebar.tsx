"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { useUI } from "@/context/ui-context";
import { 
  Home, Grid, Cpu, Compass, BookOpen, 
  User, ClipboardCheck, LayoutDashboard, 
  LogOut, Database, ChevronLeft, ChevronRight 
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { sidebarCollapsed, toggleSidebar } = useUI();

  const links = [
    { name: "Home", href: "/", icon: <Home className="w-4 h-4" />, roles: ["student", "faculty", "admin"] },
    { name: "Technical Domains", href: "/domains", icon: <Grid className="w-4 h-4" />, roles: ["student", "faculty", "admin"] },
    { name: "AI Recommendations", href: "/recommend", icon: <Compass className="w-4 h-4" />, roles: ["student", "faculty", "admin"] },
    { name: "AI Copilot Lab", href: "/ai-tools", icon: <Cpu className="w-4 h-4" />, roles: ["student", "faculty", "admin"] },
    { name: "Resources Directory", href: "/resources", icon: <BookOpen className="w-4 h-4" />, roles: ["student", "faculty", "admin"] }
  ];

  const dashboardLinks = [
    { name: "Student Panel", href: "/dashboard/student", icon: <User className="w-4 h-4" />, role: "student" },
    { name: "Faculty Portal", href: "/dashboard/faculty", icon: <ClipboardCheck className="w-4 h-4" />, role: "faculty" },
    { name: "Admin Dashboard", href: "/dashboard/admin", icon: <LayoutDashboard className="w-4 h-4" />, role: "admin" }
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const getDashboardIcon = () => {
    if (!user) return null;
    const currentDash = dashboardLinks.find(d => d.role === user.role_name);
    if (!currentDash) return null;
    
    return (
      <Link
        href={currentDash.href}
        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
          isActive(currentDash.href)
            ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
            : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
        }`}
      >
        <span className="shrink-0">{currentDash.icon}</span>
        {!sidebarCollapsed && <span>Active Dashboard</span>}
      </Link>
    );
  };

  return (
    <aside
      className={`hidden md:flex flex-col border-r border-white/5 bg-background transition-all duration-300 relative ${
        sidebarCollapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Collapse button */}
      <button
        onClick={toggleSidebar}
        className="absolute top-4 -right-3 w-6 h-6 rounded-full border border-white/5 bg-background flex items-center justify-center hover:bg-white/5 text-foreground cursor-pointer z-50 shadow-md"
      >
        {sidebarCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {/* Main navigation links */}
      <div className="flex-1 py-6 px-3 space-y-7 overflow-y-auto">
        <div className="space-y-1">
          {!sidebarCollapsed && (
            <div className="px-3 text-[10px] font-semibold text-muted-foreground tracking-wider mb-2">
              DISCOVER IDEAS
            </div>
          )}
          {links.map(link => (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                isActive(link.href)
                  ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              }`}
            >
              <span className="shrink-0">{link.icon}</span>
              {!sidebarCollapsed && <span>{link.name}</span>}
            </Link>
          ))}
        </div>

        {/* Dashboard shortcut dynamic link */}
        {user && (
          <div className="space-y-1 border-t border-white/5 pt-4">
            {!sidebarCollapsed && (
              <div className="px-3 text-[10px] font-semibold text-muted-foreground tracking-wider mb-2">
                MY CONTROL CENTER
              </div>
            )}
            {getDashboardIcon()}
            {user.role_name === "admin" && !sidebarCollapsed && (
              <div className="mt-2 space-y-1">
                {dashboardLinks.filter(d => d.role !== "admin").map(d => (
                  <Link
                    key={d.name}
                    href={d.href}
                    className="flex items-center gap-3 px-3 py-1.5 rounded-lg text-[12px] text-muted-foreground hover:bg-white/5 hover:text-foreground transition"
                  >
                    <span className="shrink-0">{d.icon}</span>
                    <span>{d.name} (Admin view)</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Logout button */}
      <div className="p-4 border-t border-white/5">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400/80 hover:bg-red-500/5 hover:text-red-400 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!sidebarCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};
