"use client";

import React, { useState } from "react";
import { BookOpen, Search, Filter, Github, Database, FileText, Video, ExternalLink } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { useUI } from "@/context/ui-context";

interface ResourceItem {
  title: string;
  type: "pdf" | "youtube" | "doc" | "api" | "book" | "github" | "dataset";
  url: string;
  category: string;
  description: string;
}

export default function ResourcesPage() {
  const { toast } = useUI();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTypeFilter, setActiveTypeFilter] = useState("All");

  const resourcesList: ResourceItem[] = [
    {
      title: "Neo4j AuraDB Setup Guide",
      type: "doc",
      url: "https://neo4j.com/docs/",
      category: "RAG & Databases",
      description: "Official guide to cloud hosting graph nodes and configuring query schemas."
    },
    {
      title: "Wikipedia Concept Links Dataset",
      type: "dataset",
      url: "https://huggingface.co/datasets",
      category: "NLP Datasets",
      description: "Clean text chunks mapping semantic links between major definitions."
    },
    {
      title: "HuggingFace Transformers Crash Course",
      type: "youtube",
      url: "https://youtube.com",
      category: "Deep Learning",
      description: "Video walking through tokenizer pipelines and model logit intercepting."
    },
    {
      title: "LlamaIndex Knowledge Graph Demo",
      type: "github",
      url: "https://github.com/run-llama/llama_index",
      category: "RAG & Vector Search",
      description: "Code starter repository building query index layers over documents."
    },
    {
      title: "Solidity Blockchain Security Manual",
      type: "pdf",
      url: "https://arxiv.org",
      category: "Blockchain",
      description: "Academic compilation detailing smart contract reentrancy vulnerabilities."
    },
    {
      title: "PostgreSQL pgvector Extension Docs",
      type: "doc",
      url: "https://github.com/pgvector/pgvector",
      category: "Databases",
      description: "Installation and syntax references for local vector similarity queries."
    }
  ];

  const getIcon = (type: ResourceItem["type"]) => {
    switch (type) {
      case "github": return <Github className="w-4 h-4 text-purple-400" />;
      case "dataset": return <Database className="w-4 h-4 text-indigo-400" />;
      case "youtube": return <Video className="w-4 h-4 text-rose-400" />;
      case "pdf": return <FileText className="w-4 h-4 text-amber-400" />;
      default: return <BookOpen className="w-4 h-4 text-emerald-400" />;
    }
  };

  const filteredResources = resourcesList.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = activeTypeFilter === "All" || item.type === activeTypeFilter.toLowerCase();
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8 py-6 text-left">
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-foreground">Resources Directory</h1>
        <p className="text-xs text-muted-foreground mt-1">
          Access shared code bases, reference textbooks, tutorials, datasets, and API integrations approved by LPU mentors.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <form onSubmit={(e) => e.preventDefault()} className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-2.5 w-4.5 h-4.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search resource name or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-lg border border-white/5 bg-slate-950/60 focus:outline-none focus:border-purple-500 text-foreground transition"
          />
        </form>

        <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
          {["All", "Github", "Dataset", "Youtube", "PDF", "Doc"].map(type => (
            <button
              key={type}
              onClick={() => setActiveTypeFilter(type)}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                activeTypeFilter === type
                  ? "bg-purple-500/10 border-purple-500/35 text-purple-400"
                  : "bg-white/5 border-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.length === 0 ? (
          <div className="col-span-full text-center py-16 text-xs text-muted-foreground">
            No matching resources found.
          </div>
        ) : (
          filteredResources.map((item, idx) => (
            <a 
              key={idx} 
              href={item.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block group"
              onClick={() => toast("Redirecting", `Opening resource URL: ${item.title}`, "info")}
            >
              <GlassCard className="h-full flex flex-col justify-between border border-white/5 hover:border-purple-500/25">
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] uppercase font-bold text-purple-400 bg-purple-500/5 px-2 py-0.5 border border-purple-500/10 rounded">
                      {item.category}
                    </span>
                    <div className="p-1.5 bg-white/5 rounded">{getIcon(item.type)}</div>
                  </div>
                  
                  <h4 className="font-bold text-sm text-foreground mt-4 group-hover:text-purple-300 transition flex items-center gap-1.5">
                    <span>{item.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-40 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </h4>
                  
                  <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                <span className="text-[9.5px] font-semibold text-purple-400 mt-4 uppercase">
                  Launch Asset Link
                </span>
              </GlassCard>
            </a>
          ))
        )}
      </div>
    </div>
  );
}
