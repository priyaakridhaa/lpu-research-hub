"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Compass, BookOpen, Brain, Terminal, Network, Shield, Cloud, Eye, Award, Code, Smartphone, Blocks, GitBranch, Cpu, Gamepad2, Settings, Database } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { useUI } from "@/context/ui-context";

interface DomainType {
  id: number;
  name: string;
  slug: string;
  overview: string;
  required_skills: string;
}

export default function DomainsPage() {
  const { toast } = useUI();
  const [domains, setDomains] = useState<DomainType[]>([]);
  const [loading, setLoading] = useState(true);

  // Map slugs to beautiful developer icons
  const iconMap: Record<string, React.ReactNode> = {
    "artificial-intelligence": <Brain className="w-5 h-5 text-purple-400" />,
    "machine-learning": <Compass className="w-5 h-5 text-indigo-400" />,
    "deep-learning": <Cpu className="w-5 h-5 text-blue-400" />,
    "generative-ai": <Award className="w-5 h-5 text-amber-400" />,
    "agentic-ai": <Eye className="w-5 h-5 text-emerald-400" />,
    "rag": <Blocks className="w-5 h-5 text-indigo-300" />,
    "nlp": <Terminal className="w-5 h-5 text-teal-400" />,
    "computer-vision": <Eye className="w-5 h-5 text-rose-400" />,
    "data-science": <Database className="w-5 h-5 text-cyan-400" />,
    "full-stack-development": <Code className="w-5 h-5 text-emerald-400" />,
    "web-development": <Code className="w-5 h-5 text-yellow-400" />,
    "mobile-app-development": <Smartphone className="w-5 h-5 text-pink-400" />,
    "devops": <GitBranch className="w-5 h-5 text-orange-400" />,
    "cloud-computing": <Cloud className="w-5 h-5 text-sky-400" />,
    "cyber-security": <Shield className="w-5 h-5 text-red-400" />,
    "blockchain": <Blocks className="w-5 h-5 text-violet-400" />,
    "iot": <Cpu className="w-5 h-5 text-lime-400" />,
    "ar-vr": <Gamepad2 className="w-5 h-5 text-fuchsia-400" />,
    "robotics": <Settings className="w-5 h-5 text-zinc-400" />,
    "software-engineering": <BookOpen className="w-5 h-5 text-neutral-400" />,
  };

  useEffect(() => {
    const fetchDomains = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/domains");
        if (res.ok) {
          const data = await res.json();
          setDomains(data);
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Backend unavailable, loading local static domains fallback.");
      }

      // Offline seeds fallback
      const offlineDomains = [
        { id: 1, name: "Artificial Intelligence", slug: "artificial-intelligence", overview: "Focuses on creating machines capable of performing tasks that typically require human intelligence.", required_skills: "Python, Logic Programming, LISP, Search Algorithms" },
        { id: 2, name: "Machine Learning", slug: "machine-learning", overview: "Algorithms that allow computers to learn from and make predictions or decisions based on data.", required_skills: "Python, Scikit-Learn, Pandas, NumPy, Statistics" },
        { id: 3, name: "Deep Learning", slug: "deep-learning", overview: "Neural networks mimicking the structure and function of the human brain to process complex data patterns.", required_skills: "TensorFlow, PyTorch, CNNs, RNNs" },
        { id: 4, name: "Generative AI", slug: "generative-ai", overview: "Algorithms that can be used to create new content including code, images, text, and videos.", required_skills: "Prompt Engineering, LLM APIs, GANs, Diffusion Models" },
        { id: 5, name: "Agentic AI", slug: "agentic-ai", overview: "Developing autonomous AI systems (Agents) that can perceive environment, use tools, and make decisions.", required_skills: "Langchain Agents, CrewAI, AutoGen" },
        { id: 6, name: "RAG & Vector Search", slug: "rag", overview: "Retrieval-Augmented Generation: Enhancing LLM capabilities by retrieving relevant information from external data sources.", required_skills: "LlamaIndex, LangChain, Vector Databases, Embeddings" },
        { id: 7, name: "NLP", slug: "nlp", overview: "Natural Language Processing: Enabling computers to understand, interpret, and manipulate human language.", required_skills: "NLTK, Spacy, HuggingFace Transformers, BERT" },
        { id: 8, name: "Computer Vision", slug: "computer-vision", overview: "Enabling computers to derive meaningful information from digital images, videos, and visual inputs.", required_skills: "OpenCV, PIL, YOLO, Image Segmentation" },
        { id: 9, name: "Data Science", slug: "data-science", overview: "Integrating domain expertise, programming, and statistics to extract meaningful insights from data.", required_skills: "R, Python, SQL, Tableau, PowerBI" },
        { id: 10, name: "Full Stack Development", slug: "full-stack-development", overview: "Building both front-end (client) and back-end (server) of web applications.", required_skills: "React, Next.js, Node.js, Express, SQL/NoSQL" },
        { id: 11, name: "Web Development", slug: "web-development", overview: "Creating websites and web-based applications using HTML, CSS, JavaScript, and frameworks.", required_skills: "HTML5, CSS3, TailwindCSS, JavaScript" },
        { id: 12, name: "Mobile App Development", slug: "mobile-app-development", overview: "Building applications designed to run on mobile devices (iOS/Android).", required_skills: "React Native, Flutter, Swift, Kotlin" },
        { id: 13, name: "DevOps", slug: "devops", overview: "Combining development and IT operations to shorten the life cycle and provide continuous delivery.", required_skills: "Git, Docker, Kubernetes, Jenkins, GitHub Actions" },
        { id: 14, name: "Cloud Computing", slug: "cloud-computing", overview: "Delivering computing services—servers, storage, databases, and networking—over the Internet.", required_skills: "AWS, Azure, GCP, Serverless, Terraform" },
        { id: 15, name: "Cyber Security", slug: "cyber-security", overview: "Protecting systems, networks, programs, devices, and data from cyber attacks.", required_skills: "Penetration Testing, Cryptography, Wireshark, Linux" },
        { id: 16, name: "Blockchain", slug: "blockchain", overview: "Developing decentralized ledger systems and smart contracts to ensure data integrity and transparency.", required_skills: "Solidity, Ethereum, Web3.js, Cryptography" },
        { id: 17, name: "IoT", slug: "iot", overview: "Internet of Things: Connecting physical devices to the internet to collect and share data.", required_skills: "Raspberry Pi, Arduino, ESP32, MQTT" },
        { id: 18, name: "AR/VR", slug: "ar-vr", overview: "Augmented Reality and Virtual Reality: Designing immersive environments and overlays.", required_skills: "Unity3D, Unreal Engine, C#, Blender" },
        { id: 19, name: "Robotics", slug: "robotics", overview: "Designing, building, and programming autonomous robots and control systems.", required_skills: "ROS (Robot Operating System), C++, Python, Kinematics" },
        { id: 20, name: "Software Engineering", slug: "software-engineering", overview: "Applying systematic engineering principles to the design, development, and testing of software.", required_skills: "Design Patterns, Architecture, Git, Agile" }
      ];
      setDomains(offlineDomains);
      setLoading(false);
    };

    fetchDomains();
  }, []);

  return (
    <div className="space-y-8 py-6 text-left">
      <div>
        <h1 className="font-heading font-extrabold text-3xl text-foreground">Technical Domains Catalog</h1>
        <p className="text-xs text-muted-foreground mt-1">
          Explore LPU's 20 specialized technology domains. Find projects, roadmap schedules, and active research opportunities.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array(6).fill(0).map((_, idx) => (
            <div key={idx} className="w-full h-44 glass-panel rounded-2xl animate-pulse" />
          ))
        ) : (
          domains.map(d => (
            <Link key={d.slug} href={`/domains/${d.slug}`}>
              <GlassCard className="h-full flex flex-col justify-between hover:border-purple-500/35 border border-white/5 transition-all group">
                <div>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 bg-white/5 rounded-xl shrink-0 group-hover:bg-purple-500/10 transition">
                      {iconMap[d.slug] || <Compass className="w-5 h-5 text-purple-400" />}
                    </div>
                  </div>
                  <h3 className="font-bold text-sm text-foreground mt-4 group-hover:text-purple-300 transition">
                    {d.name}
                  </h3>
                  <p className="text-[11px] text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
                    {d.overview}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/5 pt-4">
                  <div className="flex flex-wrap gap-1">
                    {d.required_skills.split(",").slice(0, 3).map(skill => (
                      <span 
                        key={skill}
                        className="text-[9px] font-semibold bg-white/5 text-foreground px-2 py-0.5 rounded border border-white/5"
                      >
                        {skill.trim()}
                      </span>
                    ))}
                    {d.required_skills.split(",").length > 3 && (
                      <span className="text-[9px] font-bold text-purple-400 px-1 py-0.5">
                        +{d.required_skills.split(",").length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
