"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search as SearchIcon, Filter, Layers, Database, Compass, Sliders } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { useUI } from "@/context/ui-context";

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const { toast } = useUI();

  const [searchQuery, setSearchQuery] = useState(q);
  const [activeTab, setActiveTab] = useState<"projects" | "research">("projects");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [domainFilter, setDomainFilter] = useState("All");
  const [projects, setProjects] = useState<any[]>([]);
  const [topics, setTopics] = useState<any[]>([]);
  const [domains, setDomains] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearchData = async () => {
      setLoading(true);
      try {
        const dRes = await fetch("http://localhost:8000/api/domains");
        if (dRes.ok) {
          const dData = await dRes.json();
          setDomains(dData);
        }

        // Fetch projects & research
        const searchQs = searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : "";
        const pRes = await fetch(`http://localhost:8000/api/projects${searchQs}`);
        const tRes = await fetch(`http://localhost:8000/api/research${searchQs}`);
        
        if (pRes.ok && tRes.ok) {
          setProjects(await pRes.json());
          setTopics(await tRes.json());
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Backend unavailable, loading local static filters.");
      }

      // Offline static fallback
      const mockProjects = [
        { id: 1, title: "Enterprise GraphRAG Knowledge Engine", description: "An advanced Retrieval-Augmented Generation system using knowledge graphs.", difficulty: "Advanced", domain_name: "RAG", tech_stack: "Neo4j, LlamaIndex, pgvector" },
        { id: 2, title: "AI-Powered Interactive Courseware Generator", description: "Create detailed learning roadmaps and textbooks outline dynamically.", difficulty: "Intermediate", domain_name: "Generative AI", tech_stack: "Next.js, Langchain, FastAPI" },
        { id: 3, title: "Minimalist Project Kanban Board", description: "A sleek project task tracker with drag-and-drop workspace lanes.", difficulty: "Beginner", domain_name: "Full Stack Development", tech_stack: "React, SQLite, FastAPI" }
      ];

      const mockTopics = [
        { id: 1, title: "Mitigating Hallucinations in Multi-Modal LLMs using Dynamic Cross-Verification", problem_statement: "Multimodal Large Language Models (MLLMs) commonly hallucinate details.", domain_name: "Generative AI" }
      ];

      setDomains([
        { id: 1, name: "Generative AI", slug: "generative-ai" },
        { id: 2, name: "RAG & Vector Search", slug: "rag" },
        { id: 3, name: "Full Stack Development", slug: "full-stack-development" }
      ]);

      // Apply local client filters
      const matchText = (text: string, term: string) => text.toLowerCase().includes(term.toLowerCase());
      const filteredP = mockProjects.filter(p => !searchQuery || matchText(p.title, searchQuery) || matchText(p.description, searchQuery) || matchText(p.tech_stack, searchQuery));
      const filteredT = mockTopics.filter(t => !searchQuery || matchText(t.title, searchQuery) || matchText(t.problem_statement, searchQuery));

      setProjects(filteredP);
      setTopics(filteredT);
      setLoading(false);
    };

    fetchSearchData();
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Query triggers automatically from useEffect dependencies
  };

  const getFilteredProjects = () => {
    return projects.filter(p => {
      const matchDiff = difficultyFilter === "All" || p.difficulty === difficultyFilter;
      const matchDom = domainFilter === "All" || p.domain_name === domainFilter;
      return matchDiff && matchDom;
    });
  };

  const getFilteredTopics = () => {
    return topics.filter(t => {
      const matchDom = domainFilter === "All" || t.domain_name === domainFilter;
      return matchDom;
    });
  };

  const filteredProjects = getFilteredProjects();
  const filteredTopics = getFilteredTopics();

  return (
    <div className="space-y-8 py-6 text-left">
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-foreground">Advanced Search Hub</h1>
        <p className="text-xs text-muted-foreground mt-1">
          Perform keywords searches, apply difficulty filters, or isolate specific domains project ideas and research papers.
        </p>
      </div>

      {/* Large search input */}
      <form onSubmit={handleSearchSubmit} className="relative w-full max-w-3xl">
        <SearchIcon className="absolute left-4 top-3 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Filter by keywords, technologies, or tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-6 py-3 rounded-xl border border-white/5 bg-slate-950/60 backdrop-blur-md focus:border-purple-500 focus:outline-none text-sm text-foreground transition"
        />
      </form>

      {/* Advanced Filters */}
      <GlassCard className="p-5 flex flex-wrap gap-6 items-center" hoverEffect={false}>
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
          <Filter className="w-4 h-4 text-purple-400" />
          <span>Filters:</span>
        </div>

        {/* Difficulty Filter */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground uppercase font-bold">Difficulty:</span>
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="px-2.5 py-1 text-xs rounded-lg border border-white/5 bg-slate-950 focus:outline-none focus:border-purple-500 text-foreground cursor-pointer"
          >
            <option value="All">All Tiers</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        {/* Domain Filter */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground uppercase font-bold">Domain:</span>
          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            className="px-2.5 py-1 text-xs rounded-lg border border-white/5 bg-slate-950 focus:outline-none focus:border-purple-500 text-foreground cursor-pointer max-w-[200px]"
          >
            <option value="All">All Domains</option>
            {domains.map(d => (
              <option key={d.id} value={d.name}>{d.name}</option>
            ))}
          </select>
        </div>
      </GlassCard>

      {/* Tab Switcher */}
      <div className="border-b border-white/5 flex gap-6 text-sm font-medium">
        <button
          onClick={() => setActiveTab("projects")}
          className={`pb-3 border-b-2 cursor-pointer transition ${
            activeTab === "projects" ? "border-purple-500 text-purple-400 font-bold" : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Project Ideas ({filteredProjects.length})
        </button>
        <button
          onClick={() => setActiveTab("research")}
          className={`pb-3 border-b-2 cursor-pointer transition ${
            activeTab === "research" ? "border-purple-500 text-purple-400 font-bold" : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Research Gaps ({filteredTopics.length})
        </button>
      </div>

      {/* Results grid */}
      <div className="space-y-6">
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(3).fill(0).map((_, idx) => (
              <div key={idx} className="w-full h-40 glass-panel rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : activeTab === "projects" ? (
          filteredProjects.length === 0 ? (
            <div className="text-center py-16 text-xs text-muted-foreground">
              No project ideas matched your active filters.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map(p => (
                <Link key={p.id} href={`/project/${p.id}`} className="block">
                  <GlassCard className="h-full flex flex-col justify-between border border-white/5 hover:border-purple-500/20">
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded font-bold uppercase">
                          {p.domain_name}
                        </span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                          p.difficulty === "Advanced" ? "bg-red-500/10 text-red-400" :
                          p.difficulty === "Intermediate" ? "bg-amber-500/10 text-amber-400" :
                          "bg-emerald-500/10 text-emerald-400"
                        }`}>
                          {p.difficulty}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-foreground mt-4 hover:text-purple-300 transition line-clamp-1">
                        {p.title}
                      </h4>
                      <p className="text-[11px] text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
                        {p.description}
                      </p>
                    </div>

                    <div className="text-[10px] font-semibold text-purple-400 mt-4">
                      Explore steps & roadmap
                    </div>
                  </GlassCard>
                </Link>
              ))}
            </div>
          )
        ) : (
          filteredTopics.length === 0 ? (
            <div className="text-center py-16 text-xs text-muted-foreground">
              No research topics matched your active filters.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTopics.map(t => (
                <Link key={t.id} href={`/research/${t.id}`} className="block">
                  <GlassCard className="p-6 border border-white/5 hover:border-purple-500/20 text-left">
                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold uppercase">
                      {t.domain_name}
                    </span>
                    <h4 className="font-bold text-sm text-foreground hover:text-purple-300 transition mt-2">
                      {t.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                      {t.problem_statement}
                    </p>
                  </GlassCard>
                </Link>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-12 text-xs text-muted-foreground">Loading Search Console...</div>}>
      <SearchContent />
    </Suspense>
  );
}
