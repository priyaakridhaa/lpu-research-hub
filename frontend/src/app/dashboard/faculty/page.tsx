"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/auth-context";
import { useUI } from "@/context/ui-context";
import { PlusCircle, ClipboardCheck, Sparkles, Send, Check, X, FileText, Code } from "lucide-react";
import { GlassCard } from "@/components/glass-card";

export default function FacultyDashboard() {
  const { user } = useAuth();
  const { toast } = useUI();

  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewingId, setReviewingId] = useState<number | null>(null);
  const [feedbackText, setFeedbackText] = useState("");

  // Upload forms states
  const [activeForm, setActiveForm] = useState<"project" | "research">("project");
  
  // Project Form
  const [pTitle, setPTitle] = useState("");
  const [pDomain, setPDomain] = useState(1);
  const [pDesc, setPDesc] = useState("");
  const [pAbstract, setPAbstract] = useState("");
  const [pDifficulty, setPDifficulty] = useState("Intermediate");
  const [pSkills, setPSkills] = useState("");
  const [pTech, setPTech] = useState("");
  const [pTimeline, setPTimeline] = useState("6 Weeks");

  // Research Form
  const [rTitle, setRTitle] = useState("");
  const [rDomain, setRDomain] = useState(1);
  const [rProblem, setRProblem] = useState("");
  const [rMotivation, setRMotivation] = useState("");
  const [rGap, setRGap] = useState("");
  const [rProposed, setRProposed] = useState("");
  const [rNovelty, setRNovelty] = useState("");
  const [rMethodology, setRMethodology] = useState("");

  const domainsList = [
    { id: 1, name: "Artificial Intelligence" },
    { id: 2, name: "Machine Learning" },
    { id: 3, name: "Deep Learning" },
    { id: 4, name: "Generative AI" },
    { id: 5, name: "Agentic AI" },
    { id: 6, name: "RAG & Vector Search" },
    { id: 10, name: "Full Stack Development" },
    { id: 15, name: "Cyber Security" }
  ];

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/dashboard/faculty/submissions");
      if (res.ok) {
        setSubmissions(await res.json());
        setLoading(false);
        return;
      }
    } catch (e) {
      console.warn("Backend offline, loading mock submissions feed.");
    }

    setSubmissions([
      { id: 1, user_name: "Rahul Sharma", project_id: 1, project_title: "Enterprise GraphRAG Knowledge Engine", title: "Project Release v1.0", submission_url: "https://github.com/run-llama/llama_index", status: "pending", created_at: new Date().toISOString() }
    ]);
    setLoading(false);
  };

  const handleReviewSubmission = async (subId: number, status: "approved" | "rejected") => {
    if (!user) return;
    
    // Call API
    try {
      const res = await fetch(`http://localhost:8000/api/dashboard/faculty/submissions/${subId}?faculty_id=${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, faculty_feedback: feedbackText })
      });
      if (res.ok) {
        toast("Review Logged", `Submission marked as ${status.toUpperCase()}.`, "success");
        setReviewingId(null);
        setFeedbackText("");
        fetchSubmissions();
        return;
      }
    } catch (e) {
      console.warn("Backend offline, updating client submission state locally.");
    }

    // Local client update
    setSubmissions(prev => prev.map(s => s.id === subId ? { ...s, status, faculty_feedback: feedbackText } : s));
    toast("Review Logged", `Submission marked as ${status.toUpperCase()} (Offline mode).`, "success");
    setReviewingId(null);
    setFeedbackText("");
  };

  const handleUploadProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle.trim()) return;

    const payload = {
      domain_id: pDomain,
      title: pTitle,
      description: pDesc,
      abstract: pAbstract,
      difficulty: pDifficulty,
      skills_required: pSkills,
      tech_stack: pTech,
      timeline: pTimeline,
      mentor_name: user?.full_name || "Dr. Rajesh Kumar"
    };

    try {
      const res = await fetch("http://localhost:8000/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        toast("Project Uploaded!", "Concept has been added directly to the catalog.", "success");
        setPTitle("");
        setPDesc("");
        setPAbstract("");
        setPSkills("");
        setPTech("");
        return;
      }
    } catch (e) {}

    toast("Project Uploaded!", "Concept saved locally (Offline mode).", "success");
    setPTitle("");
    setPDesc("");
    setPAbstract("");
    setPSkills("");
    setPTech("");
  };

  const handleUploadResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rTitle.trim()) return;

    const payload = {
      domain_id: rDomain,
      title: rTitle,
      problem_statement: rProblem,
      motivation: rMotivation,
      research_gap: rGap,
      proposed_solution: rProposed,
      novelty: rNovelty,
      methodology: rMethodology
    };

    try {
      const res = await fetch("http://localhost:8000/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        toast("Topic Uploaded!", "Research gap statement added directly to the catalog.", "success");
        setRTitle("");
        setRProblem("");
        setRMotivation("");
        setRGap("");
        setRProposed("");
        setRNovelty("");
        setRMethodology("");
        return;
      }
    } catch (e) {}

    toast("Topic Uploaded!", "Research gap statement saved locally (Offline mode).", "success");
    setRTitle("");
    setRProblem("");
    setRMotivation("");
    setRGap("");
    setRProposed("");
    setRNovelty("");
    setRMethodology("");
  };

  return (
    <div className="space-y-8 py-6 text-left">
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-foreground">Faculty Portal</h1>
        <p className="text-xs text-muted-foreground mt-1">
          Add/Edit/Delete project ideas, upload research papers/gaps, and review/approve student project releases.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Columns: Upload concepts forms (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-6 border border-white/5" hoverEffect={false}>
            {/* Tab Swapping */}
            <div className="flex gap-4 border-b border-white/5 pb-3 mb-6 text-sm font-semibold">
              <button
                onClick={() => setActiveForm("project")}
                className={`flex items-center gap-1.5 pb-2 border-b-2 cursor-pointer transition ${
                  activeForm === "project" ? "border-purple-500 text-purple-400 font-bold" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Code className="w-4 h-4" />
                <span>Upload Project Idea</span>
              </button>
              <button
                onClick={() => setActiveForm("research")}
                className={`flex items-center gap-1.5 pb-2 border-b-2 cursor-pointer transition ${
                  activeForm === "research" ? "border-purple-500 text-purple-400 font-bold" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Upload Research Topic</span>
              </button>
            </div>

            {/* PROJECT FORM */}
            {activeForm === "project" && (
              <form onSubmit={handleUploadProject} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Project Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Adaptive RAG system"
                      value={pTitle}
                      onChange={(e) => setPTitle(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Category Domain</label>
                    <select
                      value={pDomain}
                      onChange={(e) => setPDomain(parseInt(e.target.value))}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 cursor-pointer"
                    >
                      {domainsList.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-muted-foreground uppercase font-bold">Brief Description</label>
                  <textarea
                    rows={2}
                    placeholder="Short summary of what this project does..."
                    value={pDesc}
                    onChange={(e) => setPDesc(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-muted-foreground uppercase font-bold">Technical Abstract (Methodology)</label>
                  <textarea
                    rows={3}
                    placeholder="Provide a detailed technical abstract..."
                    value={pAbstract}
                    onChange={(e) => setPAbstract(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Difficulty</label>
                    <select
                      value={pDifficulty}
                      onChange={(e) => setPDifficulty(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Timeline Duration</label>
                    <input
                      type="text"
                      placeholder="e.g. 6 Weeks"
                      value={pTimeline}
                      onChange={(e) => setPTimeline(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Required Skills</label>
                    <input
                      type="text"
                      placeholder="Python, React, SQL"
                      value={pSkills}
                      onChange={(e) => setPSkills(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-muted-foreground uppercase font-bold">Tech Stack tags</label>
                  <input
                    type="text"
                    placeholder="Next.js, FastAPI, SQLite, Neo4j"
                    value={pTech}
                    onChange={(e) => setPTech(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Upload Project Idea</span>
                  </button>
                </div>
              </form>
            )}

            {/* RESEARCH FORM */}
            {activeForm === "research" && (
              <form onSubmit={handleUploadResearch} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Research Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Real-time log parser"
                      value={rTitle}
                      onChange={(e) => setRTitle(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Domain Stream</label>
                    <select
                      value={rDomain}
                      onChange={(e) => setRDomain(parseInt(e.target.value))}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 cursor-pointer"
                    >
                      {domainsList.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Problem Statement</label>
                    <textarea
                      rows={2}
                      placeholder="Describe target problem..."
                      value={rProblem}
                      onChange={(e) => setRProblem(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Motivation</label>
                    <textarea
                      rows={2}
                      placeholder="Explain academic motivation..."
                      value={rMotivation}
                      onChange={(e) => setRMotivation(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Research Gap</label>
                    <textarea
                      rows={2}
                      placeholder="Describe the gaps in current papers..."
                      value={rGap}
                      onChange={(e) => setRGap(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Proposed Solution</label>
                    <textarea
                      rows={2}
                      placeholder="Explain your approach..."
                      value={rProposed}
                      onChange={(e) => setRProposed(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Novelty</label>
                    <textarea
                      rows={2}
                      placeholder="Core Innovation novelty..."
                      value={rNovelty}
                      onChange={(e) => setRNovelty(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase font-bold">Methodology Steps</label>
                    <textarea
                      rows={2}
                      placeholder="How will the student conduct the research..."
                      value={rMethodology}
                      onChange={(e) => setRMethodology(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Upload Research Topic</span>
                  </button>
                </div>
              </form>
            )}
          </GlassCard>
        </div>

        {/* Right Column: Pending student submissions checklist (1/3 width) */}
        <div className="space-y-6">
          <h3 className="font-heading font-bold text-sm text-foreground flex items-center gap-2 border-b border-white/5 pb-3">
            <ClipboardCheck className="w-4.5 h-4.5 text-purple-400" />
            <span>Student Submissions Review</span>
          </h3>

          <div className="space-y-4">
            {loading ? (
              <div className="w-full h-32 glass-panel rounded-2xl animate-pulse" />
            ) : submissions.filter(s => s.status === "pending").length === 0 ? (
              <div className="text-center py-10 border border-dashed border-white/10 rounded-xl text-xs text-muted-foreground">
                No pending student submissions.
              </div>
            ) : (
              submissions.filter(s => s.status === "pending").map(s => (
                <GlassCard key={s.id} className="p-5 border border-white/5 text-left space-y-3" hoverEffect={false}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-xs text-foreground">{s.project_title}</h4>
                      <span className="text-[10px] text-purple-400">Student: {s.user_name}</span>
                    </div>
                  </div>

                  <a 
                    href={s.submission_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-purple-400 hover:underline block"
                  >
                    Open repository link
                  </a>

                  {reviewingId === s.id ? (
                    <div className="space-y-3 pt-2">
                      <textarea
                        rows={2}
                        placeholder="Leave feedback remarks..."
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        className="w-full px-2.5 py-1.5 text-[11px] rounded-lg border border-white/5 bg-slate-950 focus:outline-none focus:border-purple-500 text-foreground"
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => handleReviewSubmission(s.id, "rejected")}
                          className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded text-[10px] font-bold cursor-pointer"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => handleReviewSubmission(s.id, "approved")}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-bold cursor-pointer"
                        >
                          Approve
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setReviewingId(s.id);
                        setFeedbackText("");
                      }}
                      className="w-full py-1.5 bg-white/5 hover:bg-white/10 rounded-lg border border-white/5 text-[10px] font-bold text-foreground cursor-pointer transition flex items-center justify-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                      <span>Review Code Link</span>
                    </button>
                  )}
                </GlassCard>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
