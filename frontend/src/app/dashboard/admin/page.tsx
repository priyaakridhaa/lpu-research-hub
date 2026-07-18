"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/auth-context";
import { useUI } from "@/context/ui-context";
import { LayoutDashboard, Users, Code, BookOpen, Download, Shield, Settings, Check } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { ChartView } from "@/components/chart-view";

export default function AdminDashboard() {
  const { user } = useAuth();
  const { toast } = useUI();
  const [stats, setStats] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [usersList, setUsersList] = useState<any[]>([]);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/dashboard/admin/stats");
        if (res.ok) {
          setStats(await res.json());
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Backend offline, loading mock admin analytics.");
      }

      // Offline mock data
      setStats({
        total_users: 3,
        total_faculty: 1,
        total_students: 1,
        total_projects: 4,
        total_topics: 2,
        total_downloads: 345,
        most_viewed_domains: [
          { name: "Artificial Intelligence", views: 1420 },
          { name: "RAG & Vector Search", views: 1150 },
          { name: "Full Stack Development", views: 980 },
          { name: "Cyber Security", views: 850 },
          { name: "Blockchain", views: 620 }
        ],
        trending_technologies: [
          { name: "LlamaIndex", count: 28 },
          { name: "Next.js", count: 22 },
          { name: "Neo4j", count: 18 },
          { name: "FastAPI", count: 15 },
          { name: "Solidity", count: 10 }
        ]
      });

      setUsersList([
        { id: 1, name: "Rahul Sharma", email: "student@lpu.in", role: "student", department: "CSE" },
        { id: 2, name: "Dr. Rajesh Kumar", email: "faculty@lpu.in", role: "faculty", department: "CSE" },
        { id: 3, name: "System Admin", email: "admin@lpu.in", role: "admin", department: "IT Operations" }
      ]);
      setLoading(false);
    };

    fetchAdminStats();
  }, []);

  const handleRoleUpdate = (userId: number, newRole: string) => {
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    toast("User Role Updated", "Access credentials have been updated.", "success");
  };

  if (loading || !stats) {
    return (
      <div className="space-y-6 py-6 text-left animate-pulse">
        <div className="w-48 h-6 bg-white/5 rounded" />
        <div className="w-full h-80 bg-white/5 rounded-2xl" />
      </div>
    );
  }

  const statCards = [
    { label: "Total Members", count: stats.total_users, desc: `Faculty: ${stats.total_faculty} | Students: ${stats.total_students}`, icon: <Users className="w-5 h-5 text-purple-400" /> },
    { label: "Active Project Ideas", count: stats.total_projects, desc: "Curated student briefs", icon: <Code className="w-5 h-5 text-indigo-400" /> },
    { label: "Research Gap Topics", count: stats.total_topics, desc: "Literature gaps flagged", icon: <BookOpen className="w-5 h-5 text-emerald-400" /> },
    { label: "Resource Downloads", count: stats.total_downloads, desc: "PDFs and materials", icon: <Download className="w-5 h-5 text-blue-400" /> }
  ];

  return (
    <div className="space-y-8 py-6 text-left">
      {/* Header */}
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-foreground flex items-center gap-2">
          <LayoutDashboard className="w-6 h-6 text-purple-400" />
          <span>Admin Analytics Dashboard</span>
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          Monitor system aggregate usage charts, review student submissions, and manage member roles settings.
        </p>
      </div>

      {/* Aggregate Stats Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(s => (
          <GlassCard key={s.label} className="p-5 flex items-center gap-4" hoverEffect={false}>
            <div className="p-3 bg-white/5 rounded-xl shrink-0">{s.icon}</div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-foreground font-heading">{s.count}</div>
              <div className="text-[11px] font-semibold text-foreground mt-0.5">{s.label}</div>
              <div className="text-[10px] text-muted-foreground">{s.desc}</div>
            </div>
          </GlassCard>
        ))}
      </section>

      {/* Interactive Charts Panels */}
      <section className="grid md:grid-cols-2 gap-6">
        {/* Most Viewed Domains */}
        <GlassCard className="p-6 space-y-4" hoverEffect={false}>
          <div>
            <h4 className="font-bold text-sm text-foreground">Most Viewed Technical Domains</h4>
            <p className="text-[10px] text-muted-foreground mt-0.5">Aggregate domain clicks analysis</p>
          </div>
          <ChartView type="bar" barData={stats.most_viewed_domains} />
        </GlassCard>

        {/* Technology distribution */}
        <GlassCard className="p-6 space-y-4" hoverEffect={false}>
          <div>
            <h4 className="font-bold text-sm text-foreground">Trending Technology Tag Distributions</h4>
            <p className="text-[10px] text-muted-foreground mt-0.5">Projects distribution by framework tags</p>
          </div>
          <ChartView type="ring" ringData={stats.trending_technologies} />
        </GlassCard>
      </section>

      {/* User Management Section */}
      <section className="space-y-4">
        <h3 className="font-heading font-bold text-sm text-foreground flex items-center gap-2 border-b border-white/5 pb-3">
          <Settings className="w-4.5 h-4.5 text-purple-400" />
          <span>User Role Credentials Management</span>
        </h3>

        <GlassCard className="p-0 border border-white/5 overflow-x-auto" hoverEffect={false}>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-white/5 text-muted-foreground text-[10px] uppercase font-bold bg-white/2">
                <th className="p-4">Full Name</th>
                <th className="p-4">Email Address</th>
                <th className="p-4">Department</th>
                <th className="p-4">Active Role Privilege</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map(u => (
                <tr key={u.id} className="border-b border-white/5 hover:bg-white/1 transition">
                  <td className="p-4 font-bold text-foreground">{u.name}</td>
                  <td className="p-4 text-muted-foreground">{u.email}</td>
                  <td className="p-4 text-muted-foreground">{u.department}</td>
                  <td className="p-4">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleUpdate(u.id, e.target.value)}
                      className="px-2.5 py-1 rounded border border-white/5 bg-slate-950 text-foreground cursor-pointer focus:outline-none focus:border-purple-500"
                    >
                      <option value="student">Student</option>
                      <option value="faculty">Faculty</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </section>
    </div>
  );
}
