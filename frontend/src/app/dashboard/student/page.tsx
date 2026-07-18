"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/auth-context";
import { useUI } from "@/context/ui-context";
import { BookOpen, Star, FileText, CheckCircle2, Circle, GraduationCap, Compass, Send } from "lucide-react";
import { GlassCard } from "@/components/glass-card";

export default function StudentDashboard() {
  const { user } = useAuth();
  const { toast } = useUI();
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      if (!user) return;
      try {
        const res = await fetch(`http://localhost:8000/api/dashboard/student/${user.id}`);
        if (res.ok) {
          const result = await res.json();
          setData(result);
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Backend offline, loading mock student dashboard statistics.");
      }

      // Offline mock data
      setData({
        bookmarked_projects: [
          { id: 1, title: "Enterprise GraphRAG Knowledge Engine", difficulty: "Advanced", domain_name: "RAG" }
        ],
        bookmarked_research: [
          { id: 1, title: "Mitigating Hallucinations in Multi-Modal LLMs using Dynamic Cross-Verification", domain_name: "Generative AI" }
        ],
        submissions: [
          { id: 1, project_title: "Minimalist Project Kanban Board", title: "Project Release 1.0", submission_url: "https://github.com", status: "approved", faculty_feedback: "Sleek keyboard controls. Good code structure.", created_at: new Date().toISOString() }
        ],
        activity_timeline: [
          { id: 1, type: "auth", label: "Account created successfully", date: "2026-07-18" },
          { id: 2, type: "profile", label: "Completed CSE profile metrics", date: "2026-07-18" },
          { id: 3, type: "submit", label: "Submitted project: Minimalist Project Kanban Board", date: "2026-07-18" }
        ],
        profile_completeness: 85
      });
      setLoading(false);
    };

    fetchDashboard();
  }, [user]);

  if (loading || !data) {
    return (
      <div className="space-y-6 py-6 text-left animate-pulse">
        <div className="w-48 h-6 bg-white/5 rounded" />
        <div className="w-full h-80 bg-white/5 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6 text-left">
      {/* Header and profile progress */}
      <section className="p-8 rounded-3xl bg-gradient-to-tr from-purple-950/15 via-indigo-950/5 to-transparent border border-white/5 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute -right-24 -top-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div>
          <h1 className="font-heading font-extrabold text-2xl text-foreground">Student Workspace</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Hi {user?.full_name}, track your bookmarks, verify project submissions, and log roadmap progression here.
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-muted-foreground">Profile Completeness</span>
            <span className="text-purple-400">{data.profile_completeness}%</span>
          </div>
          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-500" 
              style={{ width: `${data.profile_completeness}%` }}
            />
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Column: Bookmarks and Submissions (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Bookmarks */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-foreground flex items-center gap-2">
              <Star className="w-4 h-4 text-purple-400" />
              <span>Bookmarked Projects</span>
            </h3>

            {data.bookmarked_projects.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-white/10 rounded-xl text-xs text-muted-foreground">
                No bookmarked projects. Explore domains to save ideas!
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {data.bookmarked_projects.map((p: any) => (
                  <Link key={p.id} href={`/project/${p.id}`} className="block">
                    <GlassCard className="p-4 border border-white/5 hover:border-purple-500/20 text-left h-full flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded font-bold uppercase w-fit">
                          {p.domain_name}
                        </span>
                        <h4 className="font-bold text-xs text-foreground mt-3 line-clamp-1 hover:text-purple-300 transition">
                          {p.title}
                        </h4>
                      </div>
                      <span className="text-[10px] text-muted-foreground mt-4 block">Difficulty: {p.difficulty}</span>
                    </GlassCard>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Research Bookmarks */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-foreground flex items-center gap-2">
              <Star className="w-4 h-4 text-emerald-400" />
              <span>Bookmarked Research Gaps</span>
            </h3>

            {data.bookmarked_research.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-white/10 rounded-xl text-xs text-muted-foreground">
                No bookmarked topics.
              </div>
            ) : (
              <div className="space-y-3">
                {data.bookmarked_research.map((r: any) => (
                  <Link key={r.id} href={`/research/${r.id}`} className="block">
                    <GlassCard className="p-4 border border-white/5 hover:border-emerald-500/20 text-left">
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase">
                        {r.domain_name}
                      </span>
                      <h4 className="font-bold text-xs text-foreground mt-2 line-clamp-1 hover:text-purple-300 transition">
                        {r.title}
                      </h4>
                    </GlassCard>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Submissions List */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-foreground flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-purple-400" />
              <span>Project Review Submissions</span>
            </h3>

            {data.submissions.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-white/10 rounded-xl text-xs text-muted-foreground">
                No submissions logged yet. Submit completed links from project detail pages.
              </div>
            ) : (
              <div className="space-y-4">
                {data.submissions.map((s: any) => (
                  <GlassCard key={s.id} className="p-5 border border-white/5 text-left space-y-3" hoverEffect={false}>
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-xs text-foreground">{s.project_title}</h4>
                        <span className="text-[10px] text-muted-foreground">Rel: {s.title}</span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        s.status === "approved" ? "bg-emerald-500/10 text-emerald-400" :
                        s.status === "rejected" ? "bg-rose-500/10 text-rose-400" :
                        "bg-amber-500/10 text-amber-400"
                      }`}>
                        {s.status}
                      </span>
                    </div>

                    <a 
                      href={s.submission_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[10.5px] font-medium text-purple-400 hover:underline block"
                    >
                      Repository Link: {s.submission_url}
                    </a>

                    {s.faculty_feedback && (
                      <div className="p-3 bg-white/2 rounded-lg border border-white/5 text-[10.5px] text-muted-foreground leading-relaxed">
                        <span className="font-bold text-foreground block mb-0.5">Faculty Feedback:</span>
                        {s.faculty_feedback}
                      </div>
                    )}
                  </GlassCard>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Column: Activity and Actions (1/3 width) */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <GlassCard className="p-6 space-y-4" hoverEffect={false}>
            <h3 className="font-bold text-xs text-foreground">Quick Shortcuts</h3>
            <div className="space-y-2">
              <Link 
                href="/recommend" 
                className="w-full flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-white/2 hover:bg-white/5 transition text-xs font-semibold text-foreground"
              >
                <span>Launch Profile Matcher</span>
                <Compass className="w-4 h-4 text-purple-400" />
              </Link>
              <Link 
                href="/ai-tools" 
                className="w-full flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-white/2 hover:bg-white/5 transition text-xs font-semibold text-foreground"
              >
                <span>Launch AI Copilot Lab</span>
                <BookOpen className="w-4 h-4 text-indigo-400" />
              </Link>
            </div>
          </GlassCard>

          {/* Activity Timeline */}
          <GlassCard className="p-6 space-y-4" hoverEffect={false}>
            <h3 className="font-bold text-xs text-foreground">Activity Log</h3>
            <div className="space-y-4 border-l border-white/5 pl-4 ml-1 relative">
              {data.activity_timeline.map((act: any) => (
                <div key={act.id} className="relative text-left">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-purple-500 border-2 border-background" />
                  <div className="text-[11px] font-semibold text-foreground">{act.label}</div>
                  <div className="text-[9.5px] text-muted-foreground mt-0.5">{act.date}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
