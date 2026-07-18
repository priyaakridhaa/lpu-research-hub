"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { useUI } from "@/context/ui-context";
import { 
  ArrowLeft, Star, Github, Database, FileText, CheckCircle2, 
  Send, Users, MessageSquare, BookOpen, UserPlus, Check, Sparkles
} from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { Timeline, RoadmapStep } from "@/components/timeline";
import { SparklesAIBadge } from "@/components/sparkle-ai";

interface ProjectDetailType {
  id: number;
  title: string;
  description: string;
  abstract: string;
  difficulty: string;
  skills_required: string;
  tech_stack: string;
  architecture_diagram: string;
  learning_outcomes: string;
  features: string;
  steps: string;
  timeline: string;
  resume_value: string;
  industry_relevance: string;
  mentor_name: string;
  resources: any[];
  github_links: any[];
  datasets: any[];
  roadmaps: any[];
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, bookmarks, toggleProjectBookmark, addNotification } = useAuth();
  const { toast } = useUI();
  const id = parseInt(params.id as string);

  const [project, setProject] = useState<ProjectDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [completedWeeks, setCompletedWeeks] = useState<number[]>([]);
  const [comments, setComments] = useState<any[]>([]);
  const [commentText, setCommentText] = useState("");
  const [teams, setTeams] = useState<any[]>([]);
  const [teamName, setTeamName] = useState("");
  const [submittingLink, setSubmittingLink] = useState(false);
  const [submissionUrl, setSubmissionUrl] = useState("");

  const isBookmarked = bookmarks.projects.includes(id);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/projects/${id}`);
        if (res.ok) {
          const data = await res.json();
          setProject(data);
          setComments(data.comments || []);
          setTeams(data.teams || []);
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Backend offline, loading mock project detail values.");
      }

      // Fallback detail object (seeded values fallback)
      const mockProjectDetail: ProjectDetailType = {
        id: id,
        title: "Enterprise GraphRAG Knowledge Engine",
        description: "An advanced Retrieval-Augmented Generation system using knowledge graphs to resolve complex queries across multi-structured documents.",
        abstract: "Traditional vector RAG struggles with global queries ('summarize the main differences between X and Y') and multi-hop reasoning. This project addresses this limitation by building a knowledge graph from text documents using LLMs, storing it in a Graph database, combining graph traversal with vector similarity, and feeding the context to an LLM to generate precise, grounded answers.",
        difficulty: "Advanced",
        skills_required: "Python, Graph Databases, Neo4j, LlamaIndex, Vector Search",
        tech_stack: "Next.js, FastAPI, LlamaIndex, Neo4j, pgvector, Gemini API",
        architecture_diagram: "graph TD\n    A[Document Ingestion] --> B[LLM Entity & Relation Extraction]\n    B --> C[Neo4j Graph Database]\n    A --> D[Chunk Embeddings]\n    D --> E[pgvector DB]\n    F[User Query] --> G[Hybrid Searcher]\n    C --> G\n    E --> G\n    G --> H[LLM Context Aggregator]\n    H --> I[Response Generator]",
        learning_outcomes: "1. Understand Entity-Relationship extraction using LLMs.\n2. Master hybrid search strategies combining Cypher queries and vector similarity.\n3. Deploy high-performance local vector stores and Neo4j graph instances.",
        features: "Automated ingestion of PDFs and Markdown files. Live interactive Graph Visualizer showing document networks. Hybrid Vector + Cypher query panel.",
        steps: "Ingest text inputs, extract triples, dump to Neo4j, calculate embeddings, save in pgvector, retrieve hybrid matches.",
        timeline: "8 Weeks",
        resume_value: "Demonstrates advanced mastery of RAG architectures, knowledge engineering, graph data modeling, and production-ready vector databases.",
        industry_relevance: "Highly sought after by enterprises looking to build intelligent Q&A chatbots over complex PDF manuals, policies, and operational logs.",
        mentor_name: "Dr. Rajesh Kumar",
        resources: [
          { id: 1, title: "Neo4j AuraDB Setup Guide", type: "doc", url: "https://neo4j.com" },
          { id: 2, title: "GraphRAG Paper PDF", type: "pdf", url: "https://arxiv.org" }
        ],
        github_links: [
          { id: 1, repo_name: "run-llama/llama_index", repo_url: "https://github.com/run-llama/llama_index" }
        ],
        datasets: [
          { id: 1, name: "Wikipedia Concept Links Dataset", url: "https://huggingface.co" }
        ],
        roadmaps: [
          {
            id: 1,
            tech_name: "GraphRAG System Integration",
            steps_json: [
              {"week": 1, "title": "Python & Basic Embeddings", "desc": "Setup virtual environment, learn text chunking strategies, and compute sentence embeddings."},
              {"week": 2, "title": "Vector Databases (pgvector/Chroma)", "desc": "Spin up a vector store, ingest text chunks, and perform semantic searches."},
              {"week": 3, "title": "Graph DB Basics & Neo4j", "desc": "Install Neo4j, understand Cypher query language, create nodes and edges."},
              {"week": 4, "title": "LLM Entity Extraction", "desc": "Write custom LangChain/LlamaIndex schemas to parse documents and load graphs."},
              {"week": 5, "title": "Hybrid Retrieval Logic", "desc": "Design python classes to combine vector index matches with graph traversal path queries."},
              {"week": 6, "title": "LLM Generation & Evaluation", "desc": "Integrate context into prompt templates, generate responses, and evaluate using Ragas."},
              {"week": 7, "title": "FastAPI Web Server", "desc": "Construct endpoints for document upload, query stream, and network graph visualizations."},
              {"week": 8, "title": "Next.js UI & Launch", "desc": "Create a Notion-like chat console and integrate a beautiful D3/Force-directed graph canvas."}
            ]
          }
        ]
      };

      setProject(mockProjectDetail);
      setComments([
        { id: 1, user_name: "Rahul Sharma", content: "I've initialized the Neo4j instance. Should we use Cosine or Euclidean distance in pgvector?", created_at: new Date().toISOString() }
      ]);
      setTeams([
        { id: 1, name: "LPU GraphRAG Researchers", description: "Team investigating enterprise knowledge base searches.", members: [{"name": "Rahul Sharma", "role": "Lead Architect"}] }
      ]);
      setLoading(false);
    };

    fetchProjectDetails();
  }, [id]);

  const handleBookmarkToggle = () => {
    toggleProjectBookmark(id);
    toast(
      isBookmarked ? "Bookmark Removed" : "Bookmark Saved!",
      isBookmarked ? "Removed from your bookmarks lists." : "Added to your student saved items.",
      "success"
    );
  };

  const handleStepComplete = (week: number) => {
    let updated: number[];
    if (completedWeeks.includes(week)) {
      updated = completedWeeks.filter(w => w !== week);
    } else {
      updated = [...completedWeeks, week];
    }
    setCompletedWeeks(updated);
    toast(
      "Roadmap Updated",
      `Week ${week} status changed.`,
      "info"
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
    
    // Asynchronously call backend
    if (user) {
      fetch(`http://localhost:8000/api/projects/${id}/comments?user_id=${user.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: commentText })
      }).catch(() => {});
    }
  };

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim()) return;

    const newTeam = {
      id: Date.now(),
      name: teamName,
      description: `Collaborative study cluster for ${project?.title}`,
      members: [{"name": user?.full_name || "Rahul Sharma", "role": "Founder"}]
    };

    setTeams(prev => [...prev, newTeam]);
    setTeamName("");
    toast("Team Formed!", "Other students can now view and request to join this cluster.", "success");

    if (user) {
      fetch(`http://localhost:8000/api/projects/${id}/teams`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_id: id,
          name: teamName,
          description: `Collaborative study cluster`,
          members: [{"name": user.full_name, "role": "Founder"}]
        })
      }).catch(() => {});
    }
  };

  const handleSubmitProjectLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submissionUrl.trim()) return;

    setSubmittingLink(true);
    
    // Simulate API call
    try {
      if (user) {
        await fetch(`http://localhost:8000/api/projects/${id}/submissions?user_id=${user.id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project_id: id,
            title: "Project Submission Release",
            submission_url: submissionUrl
          })
        });
      }
    } catch (e) {}

    addNotification(
      "Project Submitted!",
      `Your submission for project '${project?.title}' has been successfully logged. Status: PENDING review.`
    );
    
    toast("Submission Sent!", "Faculty mentor has been notified. Check approval status on your dashboard.", "success");
    setSubmissionUrl("");
    setSubmittingLink(false);
  };

  if (loading || !project) {
    return (
      <div className="space-y-6 py-6 text-left animate-pulse">
        <div className="w-24 h-5 bg-white/5 rounded" />
        <div className="w-full h-80 bg-white/5 rounded-2xl" />
      </div>
    );
  }

  const roadmap = project.roadmaps?.[0];

  return (
    <div className="space-y-8 py-6 text-left">
      {/* Back navigation & Bookmarks */}
      <div className="flex justify-between items-center">
        <Link 
          href="/domains" 
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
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
          <span>{isBookmarked ? "Bookmarked" : "Bookmark Idea"}</span>
        </button>
      </div>

      {/* Main details banner */}
      <section className="p-8 rounded-3xl bg-gradient-to-tr from-purple-950/15 via-indigo-950/5 to-transparent border border-white/5 relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-wrap items-center gap-3">
          <SparklesAIBadge text="Verified Project Guideline" />
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
            project.difficulty === "Advanced" ? "bg-red-500/10 text-red-400" :
            project.difficulty === "Intermediate" ? "bg-amber-500/10 text-amber-400" :
            "bg-emerald-500/10 text-emerald-400"
          }`}>
            {project.difficulty}
          </span>
          <span className="text-[10px] bg-white/5 text-muted-foreground px-2 py-0.5 rounded border border-white/5">
            Duration: {project.timeline}
          </span>
        </div>

        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground mt-4">{project.title}</h1>
        <p className="text-xs text-muted-foreground mt-3 max-w-4xl leading-relaxed">{project.description}</p>
        
        {project.mentor_name && (
          <p className="text-[10px] font-semibold text-purple-400 uppercase tracking-wider mt-4">
            Faculty Recommendation: {project.mentor_name}
          </p>
        )}
      </section>

      {/* Abstract, Architecture, Outcomes */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Abstract */}
          <GlassCard className="p-6 space-y-3" hoverEffect={false}>
            <h3 className="font-bold text-sm text-foreground">Project Abstract</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{project.abstract}</p>
          </GlassCard>

          {/* Architecture Diagram */}
          {project.architecture_diagram && (
            <GlassCard className="p-6 space-y-4" hoverEffect={false}>
              <h3 className="font-bold text-sm text-foreground">System Architecture Layout</h3>
              <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 overflow-x-auto text-[11px] font-mono text-purple-300">
                <pre>{project.architecture_diagram}</pre>
              </div>
            </GlassCard>
          )}

          {/* Resume & Relevance */}
          <div className="grid sm:grid-cols-2 gap-6">
            <GlassCard className="p-5 space-y-2" hoverEffect={false}>
              <h4 className="font-bold text-xs text-foreground">Resume Value</h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{project.resume_value}</p>
            </GlassCard>
            <GlassCard className="p-5 space-y-2" hoverEffect={false}>
              <h4 className="font-bold text-xs text-foreground">Industry Relevance</h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{project.industry_relevance}</p>
            </GlassCard>
          </div>
        </div>

        {/* Resources Sidebar Panel */}
        <div className="space-y-6">
          <GlassCard className="p-6 space-y-4" hoverEffect={false}>
            <h3 className="font-bold text-sm text-foreground">Required Skillset</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.skills_required.split(",").map(skill => (
                <span key={skill} className="text-[10px] font-semibold bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                  {skill.trim()}
                </span>
              ))}
            </div>
          </GlassCard>

          {/* Github / Datasets / Docs links */}
          <GlassCard className="p-6 space-y-4" hoverEffect={false}>
            <h3 className="font-bold text-sm text-foreground">Project Assets</h3>
            
            <div className="space-y-3">
              {project.github_links?.map(git => (
                <a 
                  key={git.id} 
                  href={git.repo_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-white/2 hover:bg-white/5 transition text-xs text-foreground font-semibold"
                >
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-purple-400" />
                    <span>{git.repo_name.split("/")[1] || git.repo_name}</span>
                  </div>
                  <span className="text-[9px] text-purple-400 uppercase">Code Repository</span>
                </a>
              ))}

              {project.datasets?.map(data => (
                <a 
                  key={data.id} 
                  href={data.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-white/2 hover:bg-white/5 transition text-xs text-foreground font-semibold"
                >
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-indigo-400" />
                    <span>{data.name}</span>
                  </div>
                  <span className="text-[9px] text-indigo-400 uppercase">Dataset Link</span>
                </a>
              ))}

              {project.resources?.map(res => (
                <a 
                  key={res.id} 
                  href={res.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-white/2 hover:bg-white/5 transition text-xs text-foreground font-semibold"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-400" />
                    <span>{res.title}</span>
                  </div>
                  <span className="text-[9px] text-emerald-400 uppercase font-medium">{res.type}</span>
                </a>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Learning Roadmap interactive checklist */}
      {roadmap && (
        <section className="space-y-6">
          <div className="border-b border-white/5 pb-3">
            <h3 className="font-heading font-bold text-lg text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Learning Roadmap: {roadmap.tech_name}</span>
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              Mark tasks completed as you progress. Completed: {completedWeeks.length} / {roadmap.steps_json.length} modules.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Timeline 
                steps={roadmap.steps_json as RoadmapStep[]} 
                completedWeeks={completedWeeks}
                onStepComplete={handleStepComplete}
              />
            </div>
            
            {/* Submit Project form Card */}
            <div className="space-y-4">
              <GlassCard className="p-6 border border-white/5 hover:border-purple-500/20 text-left">
                <h4 className="font-bold text-xs text-foreground">Submit Completed Project</h4>
                <p className="text-[10px] text-muted-foreground mt-1.5 leading-relaxed">
                  Ready to deploy? Enter your deployed URL or repository link to submit your work for faculty verification.
                </p>

                <form onSubmit={handleSubmitProjectLink} className="space-y-3 mt-4">
                  <input
                    type="url"
                    placeholder="https://github.com/your-username/repo"
                    value={submissionUrl}
                    onChange={(e) => setSubmissionUrl(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 focus:border-purple-500 focus:outline-none text-foreground"
                  />
                  <button
                    type="submit"
                    disabled={submittingLink}
                    className="w-full py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submittingLink ? "Submitting..." : "Send Submission"}</span>
                  </button>
                </form>
              </GlassCard>
            </div>
          </div>
        </section>
      )}

      {/* Collaboration and Discussion Threads */}
      <section className="grid md:grid-cols-2 gap-8 border-t border-white/5 pt-8">
        {/* Teams Collaboration */}
        <div className="space-y-6">
          <h3 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-400" />
            <span>Collaboration Teams</span>
          </h3>

          <div className="space-y-4">
            {teams.length === 0 ? (
              <div className="text-center py-6 border border-dashed border-white/10 rounded-xl text-xs text-muted-foreground">
                No active collaboration teams. Start a team to work together!
              </div>
            ) : (
              teams.map(t => (
                <div key={t.id} className="p-4 rounded-xl border border-white/5 bg-white/2 flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-xs text-foreground">{t.name}</h5>
                    <p className="text-[10px] text-muted-foreground mt-1">{t.description}</p>
                    <div className="flex items-center gap-1.5 mt-2.5">
                      {t.members.map((m: any, idx: number) => (
                        <span key={idx} className="text-[9px] bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded">
                          {m.name} ({m.role})
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => toast("Join Requested", "A notification request was sent to the team owner.", "info")}
                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-[10px] font-bold rounded-lg border border-white/5 text-foreground cursor-pointer transition shrink-0"
                  >
                    Join Team
                  </button>
                </div>
              ))
            )}

            <form onSubmit={handleCreateTeam} className="flex gap-2 mt-4">
              <input
                type="text"
                placeholder="Team Name (e.g. Code Gladiators)"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                required
                className="flex-1 px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 focus:border-purple-500 focus:outline-none text-foreground"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition cursor-pointer"
              >
                Create Team
              </button>
            </form>
          </div>
        </div>

        {/* Discussion comments section */}
        <div className="space-y-6 text-left">
          <h3 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-purple-400" />
            <span>Discussion Board</span>
          </h3>

          <div className="space-y-4">
            <div className="max-h-60 overflow-y-auto space-y-3 p-1">
              {comments.length === 0 ? (
                <div className="text-center py-6 text-xs text-muted-foreground">
                  No comments yet. Ask a question about the project setup!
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
                placeholder="Write a message..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                required
                className="flex-1 px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 focus:border-purple-500 focus:outline-none text-foreground"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
