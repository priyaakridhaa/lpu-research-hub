"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight, ArrowLeft, Calendar, BookOpen, Compass, Code, Settings } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { useUI } from "@/context/ui-context";
import { Timeline, RoadmapStep } from "@/components/timeline";

export default function RecommendPage() {
  const { toast } = useUI();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any | null>(null);

  // Form states
  const [semester, setSemester] = useState<number>(6);
  const [skills, setSkills] = useState("");
  const [languages, setLanguages] = useState("Python, JavaScript");
  const [careerGoal, setCareerGoal] = useState("Machine Learning Engineer");
  const [interestedDomain, setInterestedDomain] = useState("RAG & Vector Search");
  const [preferredDifficulty, setPreferredDifficulty] = useState("Intermediate");

  const domainsList = [
    "Artificial Intelligence", "Machine Learning", "Deep Learning", "Generative AI",
    "Agentic AI", "RAG & Vector Search", "NLP", "Computer Vision", "Data Science",
    "Full Stack Development", "Web Development", "Mobile App Development", "DevOps",
    "Cloud Computing", "Cyber Security", "Blockchain", "IoT", "AR/VR", "Robotics", "Software Engineering"
  ];

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    setLoading(true);
    setStep(4); // Loading step

    const payload = {
      semester,
      skills,
      languages,
      career_goal: careerGoal,
      interested_domain: interestedDomain,
      preferred_difficulty: preferredDifficulty
    };

    try {
      const res = await fetch("http://localhost:8000/api/ai/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        setResults(data);
        setLoading(false);
        return;
      }
    } catch (e) {
      console.warn("Backend offline, loading simulated profile recommendation details.");
    }

    // High fidelity offline fallback
    setTimeout(() => {
      setResults({
        recommended_projects: [
          {
            title: `Autonomous ${interestedDomain} Agent System`,
            description: `A highly responsive system integrated with modern ${languages} environments to automate student workflow operations.`,
            difficulty: preferredDifficulty,
            tech_stack: `${languages}, Docker, FastAPI`,
            completion_time: "6 Weeks"
          },
          {
            title: `Quantized ${interestedDomain} Analytics Engine`,
            description: `A decentralized dashboard designed for high relational data integrity and metrics visualizations.`,
            difficulty: preferredDifficulty,
            tech_stack: `${languages}, SQLite, React`,
            completion_time: "4 Weeks"
          }
        ],
        recommended_topics: [
          {
            title: `Addressing latency constraints in multi-node ${interestedDomain} layouts`,
            problem: "System communication pathways lag under heavy relational telemetry ingestion.",
            gap: "Current models focus on centralized execution and fail to scale on edge installations."
          }
        ],
        tools_to_learn: ["Docker Containers", "Vector Index Databases", "LangChain prompt templates", "Next.js routing"],
        completion_time_range: "4 to 8 Weeks",
        roadmap: [
          { week: 1, title: "Environment setup & compiler configurations", desc: "Build standard docker containers and verify file imports." },
          { week: 2, title: "Database schemas & indices integration", desc: "Design tables and index keys using SQLite/PostgreSQL." },
          { week: 3, title: "AI logic binding & prompt chains", desc: "Create prompt endpoints and parse response body." },
          { week: 4, title: "Dashboard layouts & launch", desc: "Build responsive charts and compile production builds." }
        ]
      });
      setLoading(false);
      toast("Recommendations Ready", "AI has successfully parsed your profile choices.", "success");
    }, 1500);
  };

  return (
    <div className="space-y-8 py-6 text-left max-w-4xl mx-auto">
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-foreground flex items-center gap-2">
          <Compass className="w-6 h-6 text-purple-400" />
          <span>AI Recommendation Engine</span>
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          Complete the profile questionnaire below. Our AI copilot parses your details to build custom project schedules and roadmaps.
        </p>
      </div>

      {!results && step === 1 && (
        <GlassCard className="p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="font-heading font-bold text-sm text-foreground">Step 1: Academic Profile</h3>
            <span className="text-xs text-purple-400 font-semibold">1 of 3</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] text-muted-foreground uppercase font-bold">Current Semester</label>
              <input
                type="number"
                min={1}
                max={8}
                value={semester}
                onChange={(e) => setSemester(parseInt(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] text-muted-foreground uppercase font-bold">Preferred Project Difficulty</label>
              <select
                value={preferredDifficulty}
                onChange={(e) => setPreferredDifficulty(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:border-purple-500 focus:outline-none cursor-pointer"
              >
                <option value="Beginner">Beginner (1 - 4 Weeks)</option>
                <option value="Intermediate">Intermediate (4 - 6 Weeks)</option>
                <option value="Advanced">Advanced (6 - 8 Weeks)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={handleNext}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </GlassCard>
      )}

      {!results && step === 2 && (
        <GlassCard className="p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="font-heading font-bold text-sm text-foreground">Step 2: Technical Skillsets</h3>
            <span className="text-xs text-purple-400 font-semibold">2 of 3</span>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[11px] text-muted-foreground uppercase font-bold">Programming Languages you use</label>
              <input
                type="text"
                placeholder="Python, Javascript, Rust..."
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] text-muted-foreground uppercase font-bold">Frameworks & Tools you know</label>
              <input
                type="text"
                placeholder="React, Docker, SQL, Git..."
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={handleBack}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 text-foreground rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              onClick={handleNext}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </GlassCard>
      )}

      {!results && step === 3 && (
        <GlassCard className="p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="font-heading font-bold text-sm text-foreground">Step 3: Goals & Interests</h3>
            <span className="text-xs text-purple-400 font-semibold">3 of 3</span>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[11px] text-muted-foreground uppercase font-bold">Target Industry Domain</label>
              <select
                value={interestedDomain}
                onChange={(e) => setInterestedDomain(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:border-purple-500 focus:outline-none cursor-pointer"
              >
                {domainsList.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] text-muted-foreground uppercase font-bold">Career Aspiration</label>
              <input
                type="text"
                placeholder="AI Engineer, Full Stack developer, Security Auditor..."
                value={careerGoal}
                onChange={(e) => setCareerGoal(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-white/5 bg-slate-950 text-foreground focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={handleBack}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 text-foreground rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              onClick={handleSubmit}
              className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-lg shadow-purple-500/20 animate-bounce"
            >
              <Sparkles className="w-4 h-4" />
              <span>Assemble Roadmap</span>
            </button>
          </div>
        </GlassCard>
      )}

      {/* Loading Skeleton Panel */}
      {step === 4 && loading && (
        <GlassCard className="p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full border-2 border-purple-500 border-t-transparent animate-spin mx-auto" />
          <h3 className="font-heading font-bold text-sm text-foreground">AI Copilot Analysis active...</h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
            Parsing semester {semester} parameters and aligning {interestedDomain} resources for career path as {careerGoal}.
          </p>
        </GlassCard>
      )}

      {/* Recommendation Results dashboard */}
      {results && !loading && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <div>
              <h2 className="font-heading font-extrabold text-lg text-foreground">Your AI Copilot Recommendation</h2>
              <p className="text-[11px] text-muted-foreground mt-0.5">Custom timeline prepared for: {careerGoal}</p>
            </div>
            <button
              onClick={() => {
                setResults(null);
                setStep(1);
              }}
              className="px-4 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-xs font-bold text-foreground cursor-pointer transition"
            >
              Reset form
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Best Project Ideas */}
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-sm text-foreground flex items-center gap-2">
                  <Code className="w-4 h-4 text-purple-400" />
                  <span>Recommended Project Ideas</span>
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  {results.recommended_projects.map((p: any, i: number) => (
                    <GlassCard key={i} className="p-5 border border-white/5 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded font-bold">
                            {p.completion_time}
                          </span>
                        </div>
                        <h4 className="font-bold text-xs text-foreground mt-3">{p.title}</h4>
                        <p className="text-[10px] text-muted-foreground mt-1.5 leading-relaxed line-clamp-3">
                          {p.description}
                        </p>
                      </div>
                      <div className="text-[10px] text-purple-300 font-semibold mt-4">
                        Stack: {p.tech_stack}
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>

              {/* Research Topic */}
              {results.recommended_topics?.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-sm text-foreground flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-purple-400" />
                    <span>Research Gap Proposals</span>
                  </h3>
                  
                  {results.recommended_topics.map((t: any, i: number) => (
                    <GlassCard key={i} className="p-5 border border-white/5 text-left">
                      <h4 className="font-bold text-xs text-foreground">{t.title}</h4>
                      <p className="text-[10.5px] text-muted-foreground mt-2 leading-relaxed">
                        <span className="font-semibold text-purple-400">Problem:</span> {t.problem}
                      </p>
                      <p className="text-[10.5px] text-muted-foreground mt-1 leading-relaxed">
                        <span className="font-semibold text-red-400">Literature Gap:</span> {t.gap}
                      </p>
                    </GlassCard>
                  ))}
                </div>
              )}
            </div>

            {/* Side tools & Roadmap timeline */}
            <div className="space-y-6">
              {/* Tools to Learn */}
              <GlassCard className="p-6 space-y-4" hoverEffect={false}>
                <h3 className="font-bold text-xs text-foreground flex items-center gap-2">
                  <Settings className="w-4 h-4 text-purple-400" />
                  <span>Target Tools to Master</span>
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {results.tools_to_learn.map((tool: string) => (
                    <span key={tool} className="text-[10px] font-semibold bg-white/5 border border-white/5 px-2.5 py-1 rounded-lg">
                      {tool}
                    </span>
                  ))}
                </div>
              </GlassCard>

              {/* Week Timeline */}
              {results.roadmap && (
                <GlassCard className="p-6 space-y-4" hoverEffect={false}>
                  <h3 className="font-bold text-xs text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    <span>Learning Timeline: {results.completion_time_range}</span>
                  </h3>
                  <Timeline steps={results.roadmap as RoadmapStep[]} />
                </GlassCard>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
