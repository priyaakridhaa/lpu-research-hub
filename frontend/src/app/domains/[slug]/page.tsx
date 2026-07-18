"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, BookOpen, Star, Briefcase, Zap, GraduationCap, ChevronRight, FileText } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { useUI } from "@/context/ui-context";

interface ProjectType {
  id: number;
  title: string;
  description: string;
  difficulty: string;
}

interface ResearchType {
  id: number;
  title: string;
  problem_statement: string;
  papers?: string;
  citations?: string;
}

interface DomainDetailType {
  name: string;
  slug: string;
  overview: string;
  required_skills: string;
  careers: string;
  trends: string;
  projects: ProjectType[];
  research_topics: ResearchType[];
}

export default function DomainDetailPage() {
  const params = useParams();
  const { toast } = useUI();
  const slug = params.slug as string;

  const [domain, setDomain] = useState<DomainDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "projects" | "research" | "skills" | "papers">("overview");
  const [projectDifficultyFilter, setProjectDifficultyFilter] = useState<string>("All");

  useEffect(() => {
    const fetchDomainDetail = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/domains/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setDomain(data);
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Backend offline, utilizing client-side mock domain details.");
      }

      // Offline seeds fallback resolver
      const getMockDomain = (s: string): DomainDetailType => {
        const title = s.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ").replace("Rag", "RAG").replace("Nlp", "NLP").replace("Iot", "IoT").replace("Ar Vr", "AR/VR");
        
        return {
          name: title,
          slug: s,
          overview: `Comprehensive details and structured learning pathways for ${title}. This stream explores cutting edge solutions, architectural implementations, and emerging research gaps inside LPU.`,
          required_skills: "Python, Docker, SQL, Git, Linux Command Line, REST APIs",
          careers: "Software Developer, Systems Engineer, Solutions Architect, Researcher",
          trends: "Quantized model execution at edge, serverless streaming endpoints, zero-downtime deployment pipelines",
          projects: [
            { id: 1, title: `Beginner project in ${title}`, description: `A simple baseline project to set up initial libraries, run unit checks, and print console telemetry outputs.`, difficulty: "Beginner" },
            { id: 2, title: `Intermediate project in ${title}`, description: `Build full database sync capabilities, render visual dashboards, and process asynchronous body requests.`, difficulty: "Intermediate" },
            { id: 3, title: `Advanced enterprise project in ${title}`, description: `Implement distributed clustering, scale throughput using job queues, and deploy with security credentials.`, difficulty: "Advanced" }
          ],
          research_topics: [
            { id: 1, title: `Optimizing computation latency in ${title} environments`, problem_statement: "Current structures experience severe resource bottlenecks when processing large chunks of concurrent queries." }
          ]
        };
      };

      setDomain(getMockDomain(slug));
      setLoading(false);
    };

    fetchDomainDetail();
  }, [slug]);

  if (loading) {
    return (
      <div className="space-y-6 py-6 text-left">
        <div className="w-48 h-6 bg-white/5 animate-pulse rounded" />
        <div className="w-full h-80 bg-white/5 animate-pulse rounded-2xl" />
      </div>
    );
  }

  if (!domain) {
    return (
      <div className="text-center py-16 text-muted-foreground text-sm">
        Domain details not found.
      </div>
    );
  }

  const filteredProjects = projectDifficultyFilter === "All"
    ? domain.projects
    : domain.projects.filter(p => p.difficulty === projectDifficultyFilter);

  return (
    <div className="space-y-8 py-6 text-left">
      {/* Back button */}
      <div>
        <Link 
          href="/domains" 
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalog</span>
        </Link>
      </div>

      {/* Header */}
      <section className="p-8 rounded-3xl bg-gradient-to-tr from-purple-950/15 via-indigo-950/5 to-transparent border border-white/5 relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <h1 className="font-heading font-extrabold text-3xl text-foreground">{domain.name}</h1>
        <p className="text-xs text-muted-foreground mt-3 max-w-3xl leading-relaxed">{domain.overview}</p>
      </section>

      {/* Tabs Menu */}
      <div className="border-b border-white/5 flex gap-6 text-sm font-medium">
        {[
          { id: "overview", label: "Overview", icon: <Zap className="w-4 h-4" /> },
          { id: "skills", label: "Skills & Careers", icon: <Briefcase className="w-4 h-4" /> },
          { id: "projects", label: "Projects", icon: <GraduationCap className="w-4 h-4" /> },
          { id: "research", label: "Research Topics", icon: <BookOpen className="w-4 h-4" /> },
          { id: "papers", label: "Research Papers", icon: <FileText className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 pb-3 cursor-pointer border-b-2 transition ${
              activeTab === tab.id
                ? "border-purple-500 text-purple-400 font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="space-y-6">
        {/* OVERVIEW PANEL */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            <GlassCard className="p-6 text-left space-y-3" hoverEffect={false}>
              <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                <Star className="w-4 h-4 text-purple-400" />
                <span>Domain Focus Areas</span>
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {domain.overview}
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-left space-y-3" hoverEffect={false}>
              <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Latest Domain Trends</span>
              </h3>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-4 leading-relaxed">
                {domain.trends.split(",").map((t, i) => (
                  <li key={i}>{t.trim()}</li>
                ))}
              </ul>
            </GlassCard>
          </div>
        )}

        {/* SKILLS & CAREERS PANEL */}
        {activeTab === "skills" && (
          <div className="grid md:grid-cols-2 gap-6">
            <GlassCard className="p-6 text-left space-y-4" hoverEffect={false}>
              <h3 className="font-bold text-sm text-foreground">Required Skillsets</h3>
              <div className="flex flex-wrap gap-2 pt-2">
                {domain.required_skills.split(",").map((s, i) => (
                  <span 
                    key={i} 
                    className="text-xs font-semibold px-3 py-1 bg-white/5 rounded-lg border border-white/5 text-foreground"
                  >
                    {s.trim()}
                  </span>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6 text-left space-y-4" hoverEffect={false}>
              <h3 className="font-bold text-sm text-foreground">Career Opportunities</h3>
              <div className="space-y-2 pt-2">
                {domain.careers.split(",").map((c, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ChevronRight className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span>{c.trim()}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}

        {/* PROJECTS PANEL */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            {/* Filter buttons */}
            <div className="flex gap-2 text-xs font-semibold">
              {["All", "Beginner", "Intermediate", "Advanced"].map(diff => (
                <button
                  key={diff}
                  onClick={() => setProjectDifficultyFilter(diff)}
                  className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                    projectDifficultyFilter === diff
                      ? "bg-purple-500/10 border-purple-500/35 text-purple-400"
                      : "bg-white/5 border-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.length === 0 ? (
                <div className="col-span-full text-center py-10 text-xs text-muted-foreground">
                  No projects matching difficulty filter found.
                </div>
              ) : (
                filteredProjects.map(p => (
                  <Link key={p.id} href={`/project/${p.id}`} className="block">
                    <GlassCard className="h-full flex flex-col justify-between border border-white/5 hover:border-purple-500/20">
                      <div>
                        <div className="flex justify-between items-center">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            p.difficulty === "Advanced" ? "bg-red-500/10 text-red-400" :
                            p.difficulty === "Intermediate" ? "bg-amber-500/10 text-amber-400" :
                            "bg-emerald-500/10 text-emerald-400"
                          }`}>
                            {p.difficulty}
                          </span>
                        </div>
                        <h4 className="font-bold text-sm text-foreground mt-4 line-clamp-1 hover:text-purple-300 transition">
                          {p.title}
                        </h4>
                        <p className="text-[11px] text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
                          {p.description}
                        </p>
                      </div>
                      <div className="text-[10px] font-semibold text-purple-400 mt-4 flex items-center gap-1">
                        View details
                      </div>
                    </GlassCard>
                  </Link>
                ))
              )}
            </div>
          </div>
        )}

        {/* RESEARCH PAPER IDEAS PANEL */}
        {activeTab === "research" && (
          <div className="space-y-6">
            {domain.research_topics.length === 0 ? (
              <div className="text-center py-12 text-xs text-muted-foreground">
                No active research proposals for this domain.
              </div>
            ) : (
              <div className="space-y-4">
                {domain.research_topics.map(r => (
                  <Link key={r.id} href={`/research/${r.id}`} className="block">
                    <GlassCard className="p-6 border border-white/5 hover:border-purple-500/20 text-left">
                      <h4 className="font-bold text-sm text-foreground hover:text-purple-300 transition">
                        {r.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2">
                        {r.problem_statement}
                      </p>
                      <div className="text-[10px] font-semibold text-purple-400 mt-4 flex items-center gap-1">
                        View full gap analysis
                      </div>
                    </GlassCard>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* RESEARCH PAPERS PANEL */}
        {activeTab === "papers" && (
          <div className="space-y-6">
            <h3 className="font-bold text-sm text-foreground flex items-center gap-2 border-b border-white/5 pb-3">
              <FileText className="w-4.5 h-4.5 text-emerald-400" />
              <span>Available Scientific & Research Papers</span>
            </h3>
            
            {domain.research_topics.every(r => !r.papers) ? (
              <div className="text-center py-12 text-xs text-muted-foreground">
                No indexed research papers currently available for this domain.
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {domain.research_topics.map(topic => {
                  if (!topic.papers) return null;
                  const paperList = topic.papers.split("\n").filter(p => p.trim());
                  
                  return paperList.map((paper, idx) => (
                    <GlassCard key={`${topic.id}-${idx}`} className="p-5 text-left border border-white/5 flex flex-col justify-between hover:border-emerald-500/20">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded">
                            Indexed Paper
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            Topic ID: #{topic.id}
                          </span>
                        </div>
                        <h4 className="font-heading font-bold text-sm text-foreground leading-snug">
                          {paper.replace(/^\d+\.\s*/, "")}
                        </h4>
                        <p className="text-[10.5px] text-muted-foreground leading-relaxed">
                          Related Focus: <span className="text-foreground">{topic.title}</span>
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap gap-2 items-center justify-between text-[11px]">
                        <span className="text-muted-foreground">Source: IEEE / ACM / arXiv</span>
                        <div className="flex gap-3">
                          {(() => {
                            const urls = topic.citations ? topic.citations.split(",").map(c => c.trim()).filter(Boolean) : ["https://arxiv.org"];
                            return urls.map((url, uIdx) => {
                              const isGithub = url.includes("github.com");
                              const label = isGithub ? "Code Repository" : urls.length > 1 ? `Paper Source ${uIdx + 1}` : "Access Paper";
                              return (
                                <a 
                                  key={uIdx}
                                  href={url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="font-semibold text-emerald-400 hover:text-emerald-300 transition flex items-center gap-0.5"
                                >
                                  {label} &rarr;
                                </a>
                              );
                            });
                          })()}
                        </div>
                      </div>
                    </GlassCard>
                  ));
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
