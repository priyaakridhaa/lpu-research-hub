import json
import random
from typing import Dict, Any, List
import google.generativeai as genai
from app.config import get_settings

settings = get_settings()

if settings.ai_provider == "gemini" and settings.gemini_api_key:
    genai.configure(api_key=settings.gemini_api_key)


class AIService:
    @staticmethod
    def get_llm_response(prompt: str, system_instruction: str = "") -> str:
        """Call the LLM provider, falling back to simulated output if errors occur or mock is enabled."""
        if settings.ai_provider == "gemini" and settings.gemini_api_key:
            try:
                model = genai.GenerativeModel(
                    model_name="gemini-1.5-flash",
                    generation_config={"temperature": settings.ai_temperature},
                    system_instruction=system_instruction
                )
                response = model.generate_content(prompt)
                return response.text
            except Exception as e:
                print(f"Gemini API Error, falling back to mock: {e}")
        
        # Simple simulated response dispatcher (fallback)
        return AIService._dispatch_mock_response(prompt, system_instruction)

    @staticmethod
    def _dispatch_mock_response(prompt: str, system_instruction: str) -> str:
        # Default mock parser
        lower_prompt = prompt.lower()
        if "roadmap" in lower_prompt:
            tech = "Technology"
            for word in ["rag", "blockchain", "nlp", "cybersecurity", "devops", "cloud", "react", "fastapi"]:
                if word in lower_prompt:
                    tech = word.upper()
            return json.dumps(AIService._get_simulated_roadmap(tech))
        elif "viva" in lower_prompt:
            return json.dumps(AIService._get_simulated_viva_questions())
        elif "gap" in lower_prompt:
            return json.dumps(AIService._get_simulated_gaps())
        elif "recommendation" in lower_prompt or "semester" in lower_prompt:
            return json.dumps(AIService._get_simulated_recommendations("General", "Intermediate"))
        
        return "Simulated AI Response: The LLM API key is missing. Please configure it in your backend .env file to enable live AI responses."

    @staticmethod
    def _get_simulated_roadmap(tech: str) -> List[Dict[str, Any]]:
        steps = {
            "RAG": [
                {"week": 1, "title": "Python & Basic Embeddings", "desc": "Setup environment, learn chunking, and calculate cosine similarity."},
                {"week": 2, "title": "Vector Databases", "desc": "Work with Chroma or pgvector to insert and query chunk embeddings."},
                {"week": 3, "title": "LlamaIndex & LangChain", "desc": "Integrate data loaders, prompt templates, and query engines."},
                {"week": 4, "title": "Advanced RAG Techniques", "desc": "Implement sentence window retrieval, parent-child chunking, and re-ranking."},
                {"week": 5, "title": "Agentic RAG & Evaluation", "desc": "Build routing agents and evaluate the pipeline using Ragas."}
            ],
            "BLOCKCHAIN": [
                {"week": 1, "title": "Blockchain Fundamentals", "desc": "Understand hashes, cryptography, and peer-to-peer ledger concepts."},
                {"week": 2, "title": "Solidity Smart Contracts", "desc": "Write basic contracts, handle variables, mapping, and events."},
                {"week": 3, "title": "DApp Development", "desc": "Connect frontend with smart contracts using Web3.js or Ethers.js."},
                {"week": 4, "title": "Security & Auditing", "desc": "Audit smart contracts for reentrancy and overflow vulnerability."},
                {"week": 5, "title": "Layer-2 & Scaling", "desc": "Learn about Arbitrum, Optimism, and deploying to testnets."}
            ],
            "DEVOPS": [
                {"week": 1, "title": "Linux & Bash scripting", "desc": "Master file operations, user management, and cron jobs."},
                {"week": 2, "title": "Git & Collaborative Workflows", "desc": "Master branching, merging, and PR management in teams."},
                {"week": 3, "title": "Docker Containerization", "desc": "Write Dockerfiles, build images, and manage multi-container apps with Compose."},
                {"week": 4, "title": "CI/CD Pipelines", "desc": "Write workflow YAML scripts using GitHub Actions or GitLab CI."},
                {"week": 5, "title": "Kubernetes Orchestration", "desc": "Learn Pods, Deployments, Services, and ingress controller configs."}
            ]
        }
        return steps.get(tech.upper(), [
            {"week": 1, "title": f"Intro to {tech}", "desc": f"Understand basic concepts, design guidelines, and setup compiler environment."},
            {"week": 2, "title": "Intermediate Architectures", "desc": "Structure variables, folders, libraries, and simple API requests."},
            {"week": 3, "title": "Advanced Design Patterns", "desc": "Apply design patterns, decouple states, and implement security controls."},
            {"week": 4, "title": "Testing & QA", "desc": "Write unit tests, evaluate performance bottlenecks, and resolve exceptions."},
            {"week": 5, "title": "Deployment & Logging", "desc": "Publish container images and setup monitoring dashboards."}
        ])

    @staticmethod
    def _get_simulated_viva_questions() -> List[Dict[str, str]]:
        return [
            {
                "question": "What is the primary architectural bottleneck in this project, and how did you resolve it?",
                "answer": "The main bottleneck lies in fetching external data sequentially. It was resolved by utilizing async/await routines (like Python asyncio or JavaScript Promise.all) to fetch database records concurrently."
            },
            {
                "question": "Why did you select this specific database layer instead of a NoSQL database?",
                "answer": "The project requires highly relational data integrity (Users, Roles, Submissions). A SQL database (SQLite/PostgreSQL) enforces schemas and foreign keys, reducing data corruption risk."
            },
            {
                "question": "How do you handle security and prevent SQL injection or Cross-Site Scripting (XSS)?",
                "answer": "FastAPI uses Pydantic to validate and sanitize requests automatically. Next.js escapes strings inside JSX elements by default, which blocks inline script insertion."
            }
        ]

    @staticmethod
    def _get_simulated_gaps() -> Dict[str, Any]:
        return {
            "topic": "Mitigating Hallucinations in Multi-Modal LLMs",
            "gaps": [
                "1. Heavy compute requirements of post-hoc correction.",
                "2. Static checks fail to identify complex relational anomalies between bounding box elements.",
                "3. Scarcity of real-time correction frameworks inside the decoding loop."
            ],
            "proposed_directions": [
                "Develop lightweight, localized edge models to check token alignment prior to decoding completion.",
                "Utilize quantized Graph Neural Networks to represent image layout context."
            ]
        }

    @staticmethod
    def _get_simulated_recommendations(domain: str, difficulty: str) -> Dict[str, Any]:
        return {
            "recommended_projects": [
                {
                    "title": f"Autonomous {domain} Agent Workflow",
                    "description": "An intelligent coordinator executing multi-step tasks autonomously.",
                    "difficulty": difficulty,
                    "tech_stack": "Next.js, FastAPI, LlamaIndex, Gemini",
                    "completion_time": "6 Weeks"
                },
                {
                    "title": f"Decentralized {domain} Analytics Dashboard",
                    "description": "Secure, real-time analytics aggregation with public transparency log.",
                    "difficulty": difficulty,
                    "tech_stack": "React, Tailwind, Express, SQLite",
                    "completion_time": "4 Weeks"
                }
            ],
            "recommended_topics": [
                {
                    "title": f"Self-Healing Code Compilation using {domain} Feedback Loops",
                    "problem": "Software build pipelines break on minor syntax version discrepancies, forcing manual developer intervention.",
                    "gap": "Current automated repairs require full model context runs, which are slow and expensive for long files."
                }
            ],
            "tools_to_learn": ["Docker", "Vector Indexes", "LangChain Prompt Chains", "Framer Motion"],
            "completion_time_range": "4 to 8 Weeks"
        }

    # API Accessible methods
    @classmethod
    def generate_recommendations(cls, profile: Dict[str, Any]) -> Dict[str, Any]:
        interested_domain = profile.get("interested_domain", "AI")
        preferred_diff = profile.get("preferred_difficulty", "Intermediate")
        
        prompt = f"Generate personalized project and research recommendations for a student in semester {profile.get('semester', 6)} with skills {profile.get('skills', '')} interested in {interested_domain} at {preferred_diff} difficulty."
        system = "You are a professional academic counselor. Return output in JSON format with keys: 'recommended_projects', 'recommended_topics', 'tools_to_learn', 'completion_time_range'."
        
        response_text = cls.get_llm_response(prompt, system)
        try:
            return json.loads(response_text)
        except Exception:
            return cls._get_simulated_recommendations(interested_domain, preferred_diff)

    @classmethod
    def generate_project_idea(cls, domain: str, difficulty: str) -> Dict[str, Any]:
        prompt = f"Generate an innovative project idea in {domain} domain at {difficulty} difficulty."
        system = "Return a JSON object with keys: 'title', 'description', 'abstract', 'tech_stack', 'learning_outcomes'."
        
        response_text = cls.get_llm_response(prompt, system)
        try:
            return json.loads(response_text)
        except Exception:
            return {
                "title": f"Smart {domain} Tracker",
                "description": f"A mobile-friendly system to monitor real-time trends in {domain}.",
                "abstract": "Allows quick classification and analysis of incoming telemetry data directly in the browser.",
                "tech_stack": "React, FastAPI, SQLite",
                "learning_outcomes": "Master backend integration, database storage, and charts rendering."
            }

    @classmethod
    def find_research_gaps(cls, topic: str) -> Dict[str, Any]:
        prompt = f"Find research gaps for the topic: {topic}."
        system = "Return a JSON object with keys: 'topic', 'gaps' (list), 'proposed_directions' (list)."
        
        response_text = cls.get_llm_response(prompt, system)
        try:
            return json.loads(response_text)
        except Exception:
            return cls._get_simulated_gaps()

    @classmethod
    def generate_viva_questions(cls, project_title: str, description: str) -> List[Dict[str, str]]:
        prompt = f"Generate viva questions and model answers for project: {project_title}. Desc: {description}"
        system = "Return a JSON array of objects. Each object has keys 'question' and 'answer'."
        
        response_text = cls.get_llm_response(prompt, system)
        try:
            return json.loads(response_text)
        except Exception:
            return cls._get_simulated_viva_questions()

    @classmethod
    def generate_learning_roadmap(cls, technology: str) -> List[Dict[str, Any]]:
        prompt = f"Generate a weekly learning roadmap for {technology}."
        system = "Return a JSON array of objects. Each object has keys: 'week' (int), 'title' (string), 'desc' (string)."
        
        response_text = cls.get_llm_response(prompt, system)
        try:
            return json.loads(response_text)
        except Exception:
            return cls._get_simulated_roadmap(technology)

    @classmethod
    def generate_literature_review(cls, topic: str) -> Dict[str, str]:
        prompt = f"Write a brief literature review for: {topic}"
        response_text = cls.get_llm_response(prompt, "You are a senior academic researcher.")
        return {"topic": topic, "literature_review": response_text}

    @classmethod
    def summarize_paper(cls, abstract: str) -> Dict[str, Any]:
        prompt = f"Summarize the following abstract into key bullet points:\n{abstract}"
        response_text = cls.get_llm_response(prompt, "Summarize clearly.")
        return {"summary": response_text}

    @classmethod
    def estimate_difficulty(cls, title: str, description: str) -> Dict[str, Any]:
        prompt = f"Estimate the development difficulty for a project named {title}: {description}."
        system = "Return JSON with keys: 'difficulty' (Beginner/Intermediate/Advanced), 'estimated_weeks' (int), 'required_skills' (list)."
        response_text = cls.get_llm_response(prompt, system)
        try:
            return json.loads(response_text)
        except Exception:
            return {
                "difficulty": "Intermediate",
                "estimated_weeks": 6,
                "required_skills": ["Python", "FastAPI", "Frontend Design"]
            }

    @classmethod
    def recommend_resume_projects(cls, resume_text: str, domain: str) -> Dict[str, Any]:
        prompt = f"Analyze this candidate profile/resume: {resume_text}. Suggest 2 project ideas in the {domain} domain that would maximize their resume value."
        system = "Return JSON with key 'projects', which is a list of objects with keys 'title', 'reason', 'tech_stack'."
        response_text = cls.get_llm_response(prompt, system)
        try:
            return json.loads(response_text)
        except Exception:
            return {
                "projects": [
                    {
                        "title": f"Custom {domain} Analytics Parser",
                        "reason": "Aligns with the user's data extraction skills and bridges their background with current industry standards.",
                        "tech_stack": "Python, Docker, SQL"
                    }
                ]
            }
