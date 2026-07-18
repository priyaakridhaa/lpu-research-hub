"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Sparkles, Database, BookOpen, UserCheck, TrendingUp, Cpu, Network, Code, Shield } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { SparklesAIBadge } from "@/components/sparkle-ai";

interface ProjectType {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  domain_name: string;
}

interface ResearchType {
  id: number;
  title: string;
  problem_statement: string;
  domain_name: string;
}

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredProjects, setFeaturedProjects] = useState<ProjectType[]>([]);
  const [recentPapers, setRecentPapers] = useState<ResearchType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ingest featured assets from API or default fallback seeds
    const fetchHomeData = async () => {
      try {
        const pRes = await fetch("http://localhost:8000/api/projects");
        const rRes = await fetch("http://localhost:8000/api/research");
        if (pRes.ok && rRes.ok) {
          const pData = await pRes.json();
          const rData = await rRes.json();
          setFeaturedProjects(pData.slice(0, 3));
          setRecentPapers(rData.slice(0, 2));
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Backend unavailable, loading local mock data for homepage.");
      }

      // Offline static lists
      setFeaturedProjects([
        {
          id: 1,
          title: "Enterprise GraphRAG Knowledge Engine",
          description: "An advanced Retrieval-Augmented Generation system using knowledge graphs to resolve complex queries across multi-structured documents.",
          difficulty: "Advanced",
          domain_name: "RAG"
        },
        {
          id: 2,
          title: "AI-Powered Interactive Courseware Generator",
          description: "Create detailed learning roadmaps, textbook outlines, slides, and quizzes automatically based on student interests.",
          difficulty: "Intermediate",
          domain_name: "Generative AI"
        },
        {
          id: 3,
          title: "Minimalist Project Kanban Board with Real-time Sync",
          description: "A sleek, Linear-inspired Kanban board for developer teams with workspace channels and drag-and-drop cards.",
          difficulty: "Beginner",
          domain_name: "Full Stack Development"
        }
      ]);

      setRecentPapers([
        {
          id: 1,
          title: "Mitigating Hallucinations in Multi-Modal LLMs using Dynamic Cross-Verification",
          problem_statement: "Multimodal Large Language Models (MLLMs) commonly hallucinate details, claiming objects or attributes exist in images that are not present.",
          domain_name: "Generative AI"
        },
        {
          id: 2,
          title: "Anomalous Traffic Detection in Smart-Grid IoT Devices using Edge Graph Neural Networks",
          problem_statement: "Smart-grid installations contain thousands of IoT smart meters communicating over mesh networks.",
          domain_name: "Cyber Security"
        }
      ]);
      setLoading(false);
    };

    fetchHomeData();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const trendingTechs = ["LlamaIndex", "Next.js", "Neo4j", "FastAPI", "Solidity", "Docker", "PyTorch"];

  const stats = [
    { label: "Technical Domains", count: "20", desc: "Structured streams", icon: <Network className="w-5 h-5 text-purple-400" />, link: "/domains" },
    { label: "Industry Projects", count: "200+", desc: "Coded repositories", icon: <Code className="w-5 h-5 text-indigo-400" />, link: "/search" },
    { label: "Research Topics", count: "20+", desc: "Approved gap proposals", icon: <BookOpen className="w-5 h-5 text-emerald-400" />, link: "/search" },
    { label: "Active Cohort", count: "1,400+", desc: "Registered accounts", icon: <UserCheck className="w-5 h-5 text-blue-400" />, link: "/dashboard/student" }
  ];

  const domainCategories = [
    { name: "Generative AI", slug: "generative-ai", desc: "Large Language Models, synthetic media synthesis, and fine-tuning configurations.", icon: <Sparkles className="w-5 h-5 text-purple-400" /> },
    { name: "RAG & Vector Search", slug: "rag", desc: "Retrieval networks, vector databases, indexing methodologies.", icon: <Database className="w-5 h-5 text-indigo-400" /> },
    { name: "Full Stack Dev", slug: "full-stack-development", desc: "Modern microservices architectures, reactive UI layers, and cloud endpoints.", icon: <Code className="w-5 h-5 text-emerald-400" /> },
    { name: "Cyber Security", slug: "cyber-security", desc: "Ethical hacking networks, automated vulnerability scanners, threat detection.", icon: <Shield className="w-5 h-5 text-rose-400" /> }
  ];

  return (
    <div className="space-y-12 py-6 text-left">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-purple-950/15 via-indigo-950/5 to-transparent border border-white/5 p-8 md:p-12 lg:p-16 flex flex-col items-center text-center space-y-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent pointer-events-none" />
        
        <SparklesAIBadge text="LPU Intelligent Research System" />
        
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight max-w-4xl text-foreground leading-[1.1]">
          Discover Your Next{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-300 to-emerald-400">
            Research Topic
          </span>{" "}
          or Project Idea
        </h1>
        
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
          Explore AI, Full Stack, Cloud, Cyber Security, and hundreds of industry-ready project ideas curated for LPU students.
        </p>

        {/* Large Search Console */}
        <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl relative mt-4">
          <Search className="absolute left-4.5 top-3.5 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search keywords, tech stack, difficulty, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-28 py-3.5 rounded-xl border border-white/10 bg-slate-950/50 backdrop-blur-md focus:border-purple-500 focus:outline-none text-sm text-foreground transition"
          />
          <button
            type="submit"
            className="absolute right-2.5 top-2 px-4 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-semibold cursor-pointer transition shadow-lg shadow-purple-500/20"
          >
            Find Project
          </button>
        </form>

        {/* Trending tech tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
          <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mr-2">
            Trending:
          </span>
          {trendingTechs.map((tech) => (
            <button
              key={tech}
              onClick={() => {
                setSearchQuery(tech);
                router.push(`/search?q=${encodeURIComponent(tech)}`);
              }}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-white/5 bg-white/5 hover:bg-white/10 hover:border-purple-500/20 transition cursor-pointer text-foreground"
            >
              {tech}
            </button>
          ))}
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <Link key={s.label} href={s.link} className="block">
            <GlassCard className="p-5 flex items-center gap-4 hover:border-purple-500/20 group h-full cursor-pointer">
              <div className="p-3 bg-white/5 rounded-xl shrink-0 group-hover:bg-purple-500/10 transition">{s.icon}</div>
              <div>
                <div className="text-2xl font-extrabold text-foreground font-heading">{s.count}</div>
                <div className="text-[11px] font-medium text-foreground mt-0.5 group-hover:text-purple-300 transition">{s.label}</div>
                <div className="text-[10px] text-muted-foreground">{s.desc}</div>
              </div>
            </GlassCard>
          </Link>
        ))}
      </section>

      {/* Domain Hub quicklinks */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div>
            <h2 className="font-heading font-bold text-xl text-foreground">Explore Project Domains</h2>
            <p className="text-xs text-muted-foreground">Select a category to view learning paths and topics</p>
          </div>
          <Link href="/domains" className="text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1 transition">
            View All 20 Domains
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {domainCategories.map(d => (
            <Link key={d.slug} href={`/domains/${d.slug}`}>
              <GlassCard className="h-full flex flex-col justify-between hover:border-purple-500/30 group">
                <div>
                  <div className="p-2.5 bg-white/5 rounded-lg w-fit mb-4">{d.icon}</div>
                  <h3 className="font-bold text-sm text-foreground group-hover:text-purple-400 transition">{d.name}</h3>
                  <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">{d.desc}</p>
                </div>
                <div className="text-[10px] font-semibold text-purple-400 mt-4 flex items-center gap-1">
                  Open domain details
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Projects and Papers Feed */}
      <section className="grid lg:grid-cols-5 gap-8">
        {/* Featured Projects Column (3/5 width) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="font-heading font-bold text-lg text-foreground">Featured Project Opportunities</h3>
            <Link href="/search" className="text-xs text-purple-400 hover:text-purple-300 transition">
              Explore catalog
            </Link>
          </div>

          <div className="space-y-4">
            {loading ? (
              Array(2).fill(0).map((_, idx) => (
                <div key={idx} className="w-full h-32 glass-panel rounded-2xl animate-pulse" />
              ))
            ) : (
              featuredProjects.map(p => (
                <Link key={p.id} href={`/project/${p.id}`} className="block">
                  <GlassCard className="p-5 flex flex-col justify-between h-full border border-white/5 hover:border-purple-500/20">
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded font-semibold uppercase">
                          {p.domain_name}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          p.difficulty === "Advanced" ? "bg-red-500/10 text-red-400" :
                          p.difficulty === "Intermediate" ? "bg-amber-500/10 text-amber-400" :
                          "bg-emerald-500/10 text-emerald-400"
                        }`}>
                          {p.difficulty}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-foreground mt-3 hover:text-purple-300 transition">
                        {p.title}
                      </h4>
                      <p className="text-[11px] text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                  </GlassCard>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Recent Papers Column (2/5 width) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="font-heading font-bold text-lg text-foreground">Recent Research Topics</h3>
            <Link href="/search?tab=research" className="text-xs text-purple-400 hover:text-purple-300 transition">
              View topics
            </Link>
          </div>

          <div className="space-y-4">
            {loading ? (
              Array(2).fill(0).map((_, idx) => (
                <div key={idx} className="w-full h-32 glass-panel rounded-2xl animate-pulse" />
              ))
            ) : (
              recentPapers.map(r => (
                <Link key={r.id} href={`/research/${r.id}`} className="block">
                  <GlassCard className="p-5 border border-white/5 hover:border-purple-500/20 h-full flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-semibold uppercase">
                        {r.domain_name}
                      </span>
                      <h4 className="font-bold text-xs text-foreground mt-3 line-clamp-2 hover:text-purple-300 transition">
                        {r.title}
                      </h4>
                      <p className="text-[10px] text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
                        {r.problem_statement}
                      </p>
                    </div>
                  </GlassCard>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="p-8 rounded-3xl bg-gradient-to-r from-purple-900/15 via-indigo-900/15 to-transparent border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h3 className="font-heading font-bold text-lg text-foreground">Not sure where to start?</h3>
          <p className="text-xs text-muted-foreground max-w-xl">
            Take our 60-second questionnaire. Our AI Recommendation engine matches your skills, career goals, and semester to deliver a week-by-week learning roadmap.
          </p>
        </div>
        <Link
          href="/recommend"
          className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition shadow-lg shadow-purple-500/20 whitespace-nowrap"
        >
          Launch Profile Matcher
        </Link>
      </section>
    </div>
  );
}
