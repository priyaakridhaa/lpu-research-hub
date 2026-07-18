"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { useUI } from "@/context/ui-context";
import { ArrowLeft, Star, FileText, Globe, CheckCircle2, MessageSquare } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { SparklesAIBadge } from "@/components/sparkle-ai";

interface ResearchDetailType {
  id: number;
  title: string;
  problem_statement: string;
  motivation: string;
  research_gap: string;
  existing_work: string;
  proposed_solution: string;
  novelty: string;
  methodology: string;
  expected_outcomes: string;
  metrics: string;
  papers: string;
  citations: string;
  domain_name: string;
  datasets: any[];
}

export default function ResearchTopicDetailPage() {
  const params = useParams();
  const { user, bookmarks, toggleResearchBookmark } = useAuth();
  const { toast } = useUI();
  const id = parseInt(params.id as string);

  const [topic, setTopic] = useState<ResearchDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState<any[]>([]);
  const [commentText, setCommentText] = useState("");

  const isBookmarked = bookmarks.research.includes(id);

  useEffect(() => {
    const fetchResearchDetails = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/research/${id}`);
        if (res.ok) {
          const data = await res.json();
          setTopic(data);
          setComments(data.comments || []);
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Backend offline, loading mock research detail values.");
      }

      // Offline static fallback
      const mockResearchDetail: ResearchDetailType = {
        id: id,
        title: "Mitigating Hallucinations in Multi-Modal LLMs using Dynamic Cross-Verification",
        problem_statement: "Multimodal Large Language Models (MLLMs) commonly hallucinate details, claiming objects exist in images that are not present. This limits their reliability in sensitive fields.",
        motivation: "Reliable visual Q&A is essential for autonomous applications. Solving hallucinations prevents critical mistakes in medical, legal, and remote sensing reports.",
        research_gap: "Current post-hoc hallucination detection techniques either require querying another large MLLM (which is highly compute-expensive) or rely on static checks that fail to catch contextual relationships between objects.",
        existing_work: "Algorithms like Woodpecker and LLaVA-RLHF attempt to align outputs, but they suffer from high latency and fail on complex, dense scenes.",
        proposed_solution: "We propose a lightweight, dynamic cross-verification framework. It extracts key statements, converts them into visual bounding box queries, runs a tiny, specialized object tracker, and alerts the generation layer of mismatches in real-time.",
        novelty: "Injects object-level physical verification directly into the decoding loop without needing full LLM regeneration, achieving a 3x speedup over current methods.",
        methodology: "1. Intercept MLLM output logits. 2. Parse nouns and locations. 3. Execute regional verification queries using a mobile-friendly YOLO model. 4. Adjust logit probabilities if object confidence is low. 5. Generate verified final text.",
        expected_outcomes: "Reduction in hallucination rates by 40% on MS-COCO metrics while maintaining processing speed under 200ms overhead.",
        metrics: "CHAIR (Caption Hallucination Assessment), BLEU, METEOR, Inference latency",
        papers: "1. Woodpecker: Hallucination Correction (2023)\n2. LLaVA: Large Multimodal Instruction (2023)",
        citations: "https://arxiv.org/abs/2311.14234, https://github.com/microsoft/LLaVA",
        domain_name: "Generative AI",
        datasets: [
          { id: 1, name: "MS-COCO Visual QA Dataset", url: "https://cocodataset.org/#download", description: "Standard benchmark dataset containing 330k+ images annotated with object descriptions and labels." }
        ]
      };

      setTopic(mockResearchDetail);
      setComments([
        { id: 1, user_name: "Dr. Rajesh Kumar", content: "I suggest testing this on the LLaVA-1.5 checkpoint. Let's schedule a meeting in the lab on Monday.", created_at: new Date().toISOString() }
      ]);
      setLoading(false);
    };

    fetchResearchDetails();
  }, [id]);

  const handleBookmarkToggle = () => {
    toggleResearchBookmark(id);
    toast(
      isBookmarked ? "Bookmark Removed" : "Bookmark Saved!",
      isBookmarked ? "Removed from your research bookmarks." : "Added to your research folder.",
      "success"
    );
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      user_name: user?.full_name || "Rahul Sharma",
      content: commentText,
      created_at: new Date().toISOString()
    };

    setComments(prev => [...prev, newComment]);
    setCommentText("");
    toast("Comment Posted", "Your response has been added to the discussion board.", "success");

    if (user) {
      fetch(`http://localhost:8000/api/research/${id}/comments?user_id=${user.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: commentText })
      }).catch(() => {});
    }
  };

  if (loading || !topic) {
    return (
      <div className="space-y-6 py-6 text-left animate-pulse">
        <div className="w-24 h-5 bg-white/5 rounded" />
        <div className="w-full h-80 bg-white/5 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6 text-left">
      {/* Back button & Bookmarks */}
      <div className="flex justify-between items-center">
        <Link 
          href="/domains" 
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Topics</span>
        </Link>

        <button
          onClick={handleBookmarkToggle}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition ${
            isBookmarked 
              ? "bg-purple-500/10 border-purple-500/35 text-purple-400" 
              : "bg-white/5 border-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
          }`}
        >
          <Star className={`w-3.5 h-3.5 ${isBookmarked ? "fill-purple-400 text-purple-400" : ""}`} />
          <span>{isBookmarked ? "Bookmarked" : "Bookmark Topic"}</span>
        </button>
      </div>

      {/* Title Header banner */}
      <section className="p-8 rounded-3xl bg-gradient-to-tr from-purple-950/15 via-indigo-950/5 to-transparent border border-white/5 relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2">
          <SparklesAIBadge text="Open Research Gap" />
          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded font-semibold uppercase">
            {topic.domain_name}
          </span>
        </div>
        <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-foreground mt-4 leading-snug">
          {topic.title}
        </h1>
        <p className="text-[11px] text-muted-foreground mt-3 max-w-4xl leading-relaxed">{topic.problem_statement}</p>
      </section>

      {/* Grid containing Research sections */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Motivation & Gaps */}
          <div className="grid sm:grid-cols-2 gap-6">
            <GlassCard className="p-5 space-y-2" hoverEffect={false}>
              <h4 className="font-bold text-xs text-foreground">Motivation</h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{topic.motivation}</p>
            </GlassCard>
            <GlassCard className="p-5 space-y-2 border-red-500/10" hoverEffect={false}>
              <h4 className="font-bold text-xs text-red-400">Identified Research Gaps</h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{topic.research_gap}</p>
            </GlassCard>
          </div>

          {/* Existing Work & proposed solution */}
          <GlassCard className="p-6 space-y-3" hoverEffect={false}>
            <h3 className="font-bold text-sm text-foreground">Existing Literature limitations</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{topic.existing_work}</p>
          </GlassCard>

          <GlassCard className="p-6 space-y-3 border-purple-500/10" hoverEffect={false}>
            <h3 className="font-bold text-sm text-purple-400">Proposed Solution & Novelty</h3>
            <p className="text-xs text-muted-foreground leading-relaxed font-medium text-foreground">{topic.proposed_solution}</p>
            <div className="bg-purple-500/5 p-3 rounded-lg border border-purple-500/10 text-[11px] text-purple-300 leading-relaxed mt-2">
              <span className="font-bold">Core Innovation:</span> {topic.novelty}
            </div>
          </GlassCard>

          {/* Methodology */}
          <GlassCard className="p-6 space-y-3" hoverEffect={false}>
            <h3 className="font-bold text-sm text-foreground">Methodology Roadmap</h3>
            <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line">{topic.methodology}</p>
          </GlassCard>
        </div>

        {/* Sidebar parameters (evaluation metrics, papers, datasets) */}
        <div className="space-y-6">
          {/* Evaluation Metrics */}
          <GlassCard className="p-6 space-y-4" hoverEffect={false}>
            <h3 className="font-bold text-sm text-foreground">Evaluation Metrics</h3>
            <div className="flex flex-wrap gap-1.5">
              {topic.metrics.split(",").map(m => (
                <span key={m} className="text-[10px] font-semibold bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                  {m.trim()}
                </span>
              ))}
            </div>
          </GlassCard>

          {/* Datasets */}
          {topic.datasets?.length > 0 && (
            <GlassCard className="p-6 space-y-4" hoverEffect={false}>
              <h3 className="font-bold text-sm text-foreground">Benchmark Datasets</h3>
              <div className="space-y-2">
                {topic.datasets.map(d => (
                  <a 
                    key={d.id} 
                    href={d.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex flex-col p-2.5 rounded-lg border border-white/5 bg-white/2 hover:bg-white/5 transition text-left"
                  >
                    <span className="text-xs font-semibold text-purple-400">{d.name}</span>
                    <span className="text-[9.5px] text-muted-foreground mt-1 line-clamp-2 leading-relaxed">{d.description}</span>
                  </a>
                ))}
              </div>
            </GlassCard>
          )}

          {/* Citation & Papers links */}
          <GlassCard className="p-6 space-y-4" hoverEffect={false}>
            <h3 className="font-bold text-sm text-foreground">Key Literature & Citations</h3>
            
            <div className="space-y-3">
              {topic.papers.split("\n").map((paper, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2 rounded-lg border border-white/5 bg-white/2 text-left">
                  <FileText className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span className="text-[10.5px] text-muted-foreground font-medium leading-relaxed">{paper}</span>
                </div>
              ))}

              {topic.citations.split(",").map((url, idx) => (
                <a 
                  key={idx} 
                  href={url.trim()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2 rounded-lg border border-white/5 bg-white/2 hover:bg-white/5 transition text-xs text-foreground font-semibold"
                >
                  <Globe className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="truncate">{url.trim()}</span>
                </a>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Discussion board */}
      <section className="max-w-4xl border-t border-white/5 pt-8 text-left space-y-6">
        <h3 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-purple-400" />
          <span>Research Discussion Panel</span>
        </h3>

        <div className="space-y-4 max-w-2xl">
          <div className="max-h-60 overflow-y-auto space-y-3 p-1">
            {comments.length === 0 ? (
              <div className="text-center py-6 text-xs text-muted-foreground">
                No discussion threads started yet.
              </div>
            ) : (
              comments.map(c => (
                <div key={c.id} className="p-3.5 rounded-xl border border-white/5 bg-white/2">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-bold text-foreground">{c.user_name}</span>
                    <span className="text-[9px] text-muted-foreground">{new Date(c.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1.5 leading-relaxed">{c.content}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAddComment} className="flex gap-2">
            <input
              type="text"
              placeholder="Ask a question or offer literature input..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              required
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 focus:border-purple-500 focus:outline-none text-foreground"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition cursor-pointer"
            >
              Post
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
