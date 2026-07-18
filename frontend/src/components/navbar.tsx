"use client";

import React, { useState } from "react";
import { useAuth, RoleType } from "@/context/auth-context";
import { useUI } from "@/context/ui-context";
import { Sun, Moon, Bell, ChevronDown, Check, User as UserIcon, Shield, GraduationCap, Menu } from "lucide-react";
import Link from "next/link";

export const Navbar: React.FC = () => {
  const { user, role, switchMockRole, notifications } = useAuth();
  const { darkMode, toggleDarkMode, toggleSidebar, toast } = useUI();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const rolesList: { name: RoleType; label: string; desc: string; icon: React.ReactNode }[] = [
    { name: "student", label: "Student Mode", desc: "Rahul Sharma (CSE)", icon: <GraduationCap className="w-4 h-4 text-primary" /> },
    { name: "faculty", label: "Faculty Mode", desc: "Dr. Rajesh Kumar", icon: <UserIcon className="w-4 h-4 text-emerald-400" /> },
    { name: "admin", label: "Admin Mode", desc: "System Manager", icon: <Shield className="w-4 h-4 text-blue-400" /> }
  ];

  const handleRoleChange = async (newRole: RoleType) => {
    await switchMockRole(newRole);
    setRoleMenuOpen(false);
    toast(
      "Role Swapped!",
      `Successfully loaded profile settings for ${newRole.toUpperCase()}.`,
      "info"
    );
  };

  const getRoleBadge = (r: RoleType) => {
    switch (r) {
      case "admin": return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
      case "faculty": return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      default: return "bg-primary/10 text-primary border border-primary/20";
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar} className="md:hidden p-2 hover:bg-white/5 rounded-lg text-foreground">
          <Menu className="w-5 h-5" />
        </button>
        <Link href="/" className="flex items-center gap-3 select-none">
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-[#ee7e05] to-[#fdbb74] flex items-center justify-center shadow-lg shadow-orange-500/20 shrink-0">
            <span className="font-heading font-black text-xs text-black">LPU</span>
          </div>
          <div className="flex flex-col text-left leading-none">
            <span className="font-heading font-black text-sm tracking-wide text-foreground">
              LPU <span className="text-[#ee7e05]">RESEARCH</span>
            </span>
            <span className="text-[9px] font-sans font-bold tracking-widest text-muted-foreground uppercase mt-0.5">
              & PROJECT PORTAL
            </span>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {/* Mock Role Picker Dropdown (Vercel Style) */}
        <div className="relative">
          <button
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 transition text-sm font-medium text-foreground cursor-pointer"
          >
            {role && rolesList.find(r => r.name === role)?.icon}
            <span className="capitalize hidden sm:inline">{role || "Choose Role"}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </button>

          {roleMenuOpen && (
            <div className="absolute right-0 mt-2 w-64 glass-panel border border-white/10 rounded-xl shadow-2xl p-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-2 border-b border-white/5 text-[11px] font-semibold text-muted-foreground">
                SIMULATE ROLE IN ONE-CLICK
              </div>
              <div className="space-y-0.5 mt-1">
                {rolesList.map(r => (
                  <button
                    key={r.name}
                    onClick={() => handleRoleChange(r.name)}
                    className={`w-full flex items-center justify-between p-2 rounded-lg text-left text-sm transition cursor-pointer hover:bg-white/5`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5">{r.icon}</div>
                      <div>
                        <div className="font-medium text-foreground">{r.label}</div>
                        <div className="text-[11px] text-muted-foreground">{r.desc}</div>
                      </div>
                    </div>
                    {role === r.name && <Check className="w-4 h-4 text-primary shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 border border-white/5 bg-white/5 hover:bg-white/10 rounded-lg text-foreground transition cursor-pointer"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>

        {/* Alerts / Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 border border-white/5 bg-white/5 hover:bg-white/10 rounded-lg text-foreground transition relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {notifications.some(n => !n.read) && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full animate-pulse" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 glass-panel border border-white/10 rounded-xl shadow-2xl p-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-2 border-b border-white/5 flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground">Notifications</span>
                <span className="text-[10px] text-primary font-medium">LPU Hub Logs</span>
              </div>
              <div className="max-h-64 overflow-y-auto mt-1 p-1 space-y-1">
                {notifications.length === 0 ? (
                  <div className="text-center py-6 text-xs text-muted-foreground">
                    No new alerts.
                  </div>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} className="p-2.5 hover:bg-white/5 rounded-lg transition text-left">
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-medium text-foreground">{n.title}</span>
                        <span className="text-[9px] text-muted-foreground shrink-0">{n.date}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Session Profile Indicator */}
        {user && (
          <div className="flex items-center gap-2 border-l border-white/10 pl-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#ee7e05] to-orange-500 flex items-center justify-center font-bold text-sm text-black">
              {user.full_name[0]}
            </div>
            <div className="hidden lg:block text-left">
              <div className="text-xs font-semibold text-foreground">{user.full_name}</div>
              <div className={`text-[10px] px-1 py-0.2 rounded font-medium inline-block text-center mt-0.5 capitalize ${getRoleBadge(user.role_name)}`}>
                {user.role_name}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
