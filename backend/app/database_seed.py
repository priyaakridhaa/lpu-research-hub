import hashlib
from sqlalchemy.orm import Session
from app.database import engine, Base, SessionLocal
from app.models.models import Role, User, Domain, Project, ResearchTopic, LearningRoadmap, Resource, GitHubLink, Dataset, Team, Comment

def get_password_hash(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def seed_database():
    print("Clearing and re-creating database tables...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        # 1. Create Roles if they don't exist
        print("Seeding Roles...")
        roles = ["student", "faculty", "admin"]
        role_map = {}
        for r_name in roles:
            role = db.query(Role).filter_by(name=r_name).first()
            if not role:
                role = Role(name=r_name)
                db.add(role)
                db.commit()
                db.refresh(role)
            role_map[r_name] = role

        # 2. Create Users
        print("Seeding Users...")
        users_to_seed = [
            {
                "email": "student@lpu.in",
                "password_hash": get_password_hash("password"),
                "full_name": "Rahul Sharma",
                "role_id": role_map["student"].id,
                "department": "Computer Science & Engineering",
                "semester": 6,
                "skills": "Python, JavaScript, React, SQL, HTML/CSS",
                "interests": "AI, Full-Stack Development, NLP",
                "career_goal": "Machine Learning Engineer"
            },
            {
                "email": "faculty@lpu.in",
                "password_hash": get_password_hash("password"),
                "full_name": "Dr. Rajesh Kumar",
                "role_id": role_map["faculty"].id,
                "department": "Computer Science & Engineering",
                "semester": None,
                "skills": "Machine Learning, Research Methodology, LaTeX, Data Science",
                "interests": "Generative AI, Computer Vision",
                "career_goal": "Professor & Senior Researcher"
            },
            {
                "email": "admin@lpu.in",
                "password_hash": get_password_hash("password"),
                "full_name": "System Administrator",
                "role_id": role_map["admin"].id,
                "department": "IT Operations",
                "semester": None,
                "skills": "Systems Administration, PostgreSQL, Docker",
                "interests": "Platform Security, Analytics",
                "career_goal": "Hub Architect"
            }
        ]

        for u_data in users_to_seed:
            user = db.query(User).filter_by(email=u_data["email"]).first()
            if not user:
                user = User(**u_data)
                db.add(user)
        db.commit()

        # 3. Create Domains (20 Domains)
        print("Seeding Domains...")
        domain_definitions = [
            ("Artificial Intelligence", "artificial-intelligence", 
             "Focuses on creating machines capable of performing tasks that typically require human intelligence, such as reasoning, generalization, and learning.",
             "Python, Logic Programming, LISP, Search Algorithms, Agent Architecture",
             "AI Research Scientist, Intelligent Systems Architect, AI Consultant",
             "Cognitive Modeling, Multi-Agent Systems, Neuro-Symbolic AI"),
            ("Machine Learning", "machine-learning",
             "The study and development of algorithms that allow computers to learn from and make predictions or decisions based on data.",
             "Python, Scikit-Learn, Pandas, NumPy, Linear Algebra, Calculus, Statistics",
             "ML Engineer, Quantitative Analyst, Data Modeler",
             "Automated Machine Learning (AutoML), Explainable AI (XAI), Edge ML"),
            ("Deep Learning", "deep-learning",
             "A subset of machine learning based on artificial neural networks, mimicking the structure and function of the human brain to process complex data patterns.",
             "TensorFlow, PyTorch, Convolutional Neural Networks (CNNs), Recurrent Neural Networks (RNNs)",
             "Deep Learning Specialist, Computer Vision Engineer, Speech Recognition Scientist",
             "Neural Architecture Search, Self-Supervised Learning, Transformer Optimization"),
            ("Generative AI", "generative-ai",
             "Focuses on algorithms that can be used to create new content, including audio, code, images, text, simulations, and videos.",
             "Prompt Engineering, LLM APIs, Fine-tuning, GANs, Diffusion Models",
             "GenAI Developer, Prompt Architect, AI Content Engineer",
             "Text-to-3D Synthesis, Multimodal LLMs, Generative Code Agents"),
            ("Agentic AI", "agentic-ai",
             "Developing autonomous AI systems (Agents) that can perceive their environment, make decisions, use tools, and collaborate to achieve specific goals.",
             "Langchain Agents, CrewAI, AutoGen, Decision Making Frameworks",
             "AI Agent Developer, Systems Automation Architect, Cognitive Workflow Designer",
             "Collaborative Multi-Agent Networks, Self-Healing Code Agents, Autonomous Task Planners"),
            ("RAG", "rag",
             "Retrieval-Augmented Generation: Enhancing LLM capabilities by retrieving relevant information from external data sources before generating responses.",
             "LlamaIndex, LangChain, Vector Databases (Chroma, Pinecone, pgvector), Embeddings",
             "RAG Specialist, Knowledge Engineer, Enterprise AI Developer",
             "GraphRAG, Hybrid Retrieval, Adaptive Retrieval, Self-RAG systems"),
            ("NLP", "nlp",
             "Natural Language Processing: Enabling computers to understand, interpret, and manipulate human language.",
             "NLTK, Spacy, HuggingFace Transformers, BERT, Tokenization, Text Mining",
             "NLP Engineer, Computational Linguist, Chatbot Architect",
             "Speech-to-Text translation, Sentiment Analysis in low-resource languages, Semantic parsing"),
            ("Computer Vision", "computer-vision",
             "Enabling computers and systems to derive meaningful information from digital images, videos, and other visual inputs.",
             "OpenCV, PIL, YOLO, Image Segmentation, Object Detection",
             "CV Engineer, Robotics Vision Scientist, Autonomous Vehicle Engineer",
             "3D Reconstruction, Real-time Segmentation, Vision Transformers (ViTs)"),
            ("Data Science", "data-science",
             "Integrating domain expertise, programming skills, and knowledge of mathematics and statistics to extract meaningful insights from data.",
             "R, Python, SQL, Tableau, PowerBI, Data Cleaning, EDA",
             "Data Scientist, Business Intelligence Analyst, Data Consultant",
             "Feature Engineering pipelines, Real-time analytics dashboards, Predictive modeling"),
            ("Full Stack Development", "full-stack-development",
             "Building both the front-end (client side) and back-end (server side) of web applications.",
             "React, Next.js, Node.js, Express, Databases (SQL/NoSQL), Web APIs",
             "Full Stack Developer, Software Engineer, Web Architect",
             "Serverless web architectures, Edge computing, Monorepo development"),
            ("Web Development", "web-development",
             "Creating websites and web-based applications using HTML, CSS, JavaScript, and standard frontend frameworks.",
             "HTML5, CSS3, TailwindCSS, JavaScript, Responsive Design",
             "Frontend Engineer, UI Developer, Web Designer",
             "Web accessibility, Single Page Applications, Performance optimization"),
            ("Mobile App Development", "mobile-app-development",
             "Building applications designed to run on mobile devices, such as smartphones and tablets.",
             "React Native, Flutter, Swift, Kotlin, Mobile UI Design",
             "Mobile Developer, iOS Engineer, Android Developer",
             "Cross-platform compilation, Offline-first synchronization, Mobile AI integration"),
            ("DevOps", "devops",
             "Combining software development and IT operations to shorten the systems development life cycle and provide continuous high-quality delivery.",
             "Git, Docker, Kubernetes, Jenkins, GitHub Actions, CI/CD, Linux",
             "DevOps Engineer, SRE (Site Reliability Engineer), Build Engineer",
             "Infrastructure as Code (IaC), GitOps, Zero-downtime deployments"),
            ("Cloud Computing", "cloud-computing",
             "Delivering computing services—including servers, storage, databases, networking, software, and analytics—over the Internet.",
             "AWS, Azure, GCP, Serverless, Cloud Security, Terraform",
             "Cloud Solutions Architect, Cloud Engineer, Cloud Security Consultant",
             "Multi-cloud architectures, Cost optimization, Hybrid cloud setups"),
            ("Cyber Security", "cyber-security",
             "Protecting systems, networks, programs, devices, and data from cyber attacks, unauthorized access, or damage.",
             "Penetration Testing, Cryptography, Wireshark, Network Security, Linux",
             "Security Analyst, Ethical Hacker, Security Consultant",
             "Zero Trust architecture, AI-driven threat detection, Post-quantum cryptography"),
            ("Blockchain", "blockchain",
             "Developing decentralized ledger systems and smart contracts to ensure data integrity, transparency, and trust without central authorities.",
             "Solidity, Ethereum, Web3.js, Smart Contracts, Cryptography",
             "Blockchain Developer, Smart Contract Auditor, DApp Architect",
             "Layer-2 scaling solutions, Decentralized Finance (DeFi), Cross-chain interoperability"),
            ("IoT", "iot",
             "Internet of Things: Connecting physical devices to the internet to collect and share data.",
             "Raspberry Pi, Arduino, ESP32, MQTT, C/C++, Sensor Integration",
             "IoT Systems Developer, Embedded Systems Engineer, IoT Solution Architect",
             "Edge computing in IoT, Narrowband IoT (NB-IoT), Smart home automation"),
            ("AR/VR", "ar-vr",
             "Augmented Reality and Virtual Reality: Designing immersive environments and overlays to enhance user perception and interaction.",
             "Unity3D, Unreal Engine, C#, Three.js, WebXR, Blender",
             "AR/VR Developer, Immersive Experience Designer, 3D Asset Developer",
             "WebXR applications, Spatial computing, Real-time gesture recognition"),
            ("Robotics", "robotics",
             "Designing, building, and programming autonomous robots and control systems.",
             "ROS (Robot Operating System), C++, Python, Control Systems, Kinematics",
             "Robotics Engineer, Control Systems Scientist, Automation Consultant",
             "Autonomous path finding, SLAM algorithms, Human-robot interaction"),
            ("Software Engineering", "software-engineering",
             "Applying systematic engineering principles to the design, development, maintenance, testing, and evaluation of software.",
             "Design Patterns, Software Architecture, Git, Agile, Testing Frameworks",
             "Software Engineer, Technical Lead, Quality Assurance Architect",
             "Microservices architecture, Test-Driven Development (TDD), Refactoring legacy systems")
        ]

        db_domains = {}
        for name, slug, overview, skills, careers, trends in domain_definitions:
            domain = db.query(Domain).filter_by(slug=slug).first()
            if not domain:
                domain = Domain(
                    name=name,
                    slug=slug,
                    overview=overview,
                    required_skills=skills,
                    careers=careers,
                    trends=trends
                )
                db.add(domain)
                db.commit()
                db.refresh(domain)
            db_domains[slug] = domain

        # 4. Create Projects
        print("Seeding Projects...")
        projects_to_seed = [
            # 1. RAG Domain Project - Advanced
            {
                "slug": "rag",
                "title": "Enterprise GraphRAG Knowledge Engine",
                "description": "An advanced Retrieval-Augmented Generation system using knowledge graphs to resolve complex queries across multi-structured documents.",
                "abstract": "Traditional vector RAG struggles with global queries ('summarize the main differences between X and Y') and multi-hop reasoning. This project addresses this limitation by building a knowledge graph from text documents using LLMs, storing it in a Graph database, combining graph traversal with vector similarity, and feeding the context to an LLM to generate precise, grounded answers.",
                "difficulty": "Advanced",
                "skills_required": "Python, Graph Databases, Neo4j, LlamaIndex, Vector Search",
                "tech_stack": "Next.js, FastAPI, LlamaIndex, Neo4j, pgvector, Gemini API",
                "architecture_diagram": "graph TD\n    A[Document Ingestion] --> B[LLM Entity & Relation Extraction]\n    B --> C[Neo4j Graph Database]\n    A --> D[Chunk Embeddings]\n    D --> E[pgvector DB]\n    F[User Query] --> G[Hybrid Searcher]\n    C --> G\n    E --> G\n    G --> H[LLM Context Aggregator]\n    H --> I[Response Generator]",
                "learning_outcomes": "1. Understand Entity-Relationship extraction using LLMs.\n2. Master hybrid search strategies combining Cypher queries and vector similarity.\n3. Deploy high-performance local vector stores and Neo4j graph instances.",
                "features": "1. Automated ingestion of PDFs and Markdown files.\n2. Live interactive Graph Visualizer showing document networks.\n3. Hybrid Vector + Cypher query panel.\n4. Real-time streaming response generation.",
                "steps": "1. Setup ingestion pipeline to parse PDFs using PyPDF.\n2. Write prompt templates for LLMs to extract nodes (entities) and edges (relations).\n3. Load extracted graph elements into a local Neo4j instance.\n4. Embed text chunks using Google Embeddings and index them in pgvector.\n5. Write a hybrid retriever class that fetches nearest chunks and traverses adjacent nodes in Neo4j.\n6. Format context and feed it to the Gemini-1.5-Flash model.\n7. Wrap the backend in a FastAPI app and build a Next.js front-end with a D3.js graph canvas.",
                "timeline": "8 Weeks",
                "resume_value": "Demonstrates advanced mastery of RAG architectures, knowledge engineering, graph data modeling, and production-ready vector databases.",
                "industry_relevance": "Highly sought after by enterprises looking to build intelligent Q&A chatbots over complex PDF manuals, policies, and operational logs.",
                "mentor_name": "Dr. Rajesh Kumar"
            },
            # 2. Generative AI - Intermediate
            {
                "slug": "generative-ai",
                "title": "AI-Powered Interactive Courseware Generator",
                "description": "Create detailed learning roadmaps, textbook outlines, slides, and quizzes automatically based on student interests and difficulty preferences.",
                "abstract": "Provides customizable learning pathways for self-directed students. The application accepts a target skill (e.g., 'Kubernetes') and generates structured lesson modules, lecture scripts, downloadable PDF study guides, and interactive quizzes, adjusting complexity dynamically based on student performance.",
                "difficulty": "Intermediate",
                "skills_required": "TypeScript, FastAPI, Langchain, Prompt Engineering, HTML-to-PDF",
                "tech_stack": "Next.js, FastAPI, LangChain, OpenAI API, Tailwind CSS, ReportLab",
                "architecture_diagram": "graph LR\n    A[User Form Inputs] --> B[FastAPI Orchestrator]\n    B --> C[LLM Lesson Generator]\n    B --> D[LLM Quiz Generator]\n    C --> E[PDF Generator Service]\n    D --> F[Interactive Frontend UI]\n    E --> F",
                "learning_outcomes": "1. Design complex chain prompt structures using LangChain.\n2. Dynamically construct PDF manuals using Python report generation libraries.\n3. Track learning progress using local user dashboard states.",
                "features": "1. Multi-step outline generator with edit toggles.\n2. Interactive quizzes with instant grading and explanation tooltips.\n3. PDF syllabus download.\n4. Text-to-speech audio narration for lesson summaries.",
                "steps": "1. Create forms in React Hook Form to gather user topics and skill profiles.\n2. Build API endpoint using LangChain's Structured Output Parser to receive detailed lesson modules.\n3. Write a PDF layout engine using Python's ReportLab.\n4. Implement an interactive quiz UI component that keeps track of selected options and shows scores.\n5. Deploy the backend API on Render.",
                "timeline": "6 Weeks",
                "resume_value": "Shows capability in prompt structuring, handling structured JSON output from LLMs, and building responsive, multi-page client portals.",
                "industry_relevance": "Direct applications in EdTech startups, corporate training programs, and customized learning environments.",
                "mentor_name": "Dr. Rajesh Kumar"
            },
            # 3. Full Stack - Beginner
            {
                "slug": "full-stack-development",
                "title": "Minimalist Project Kanban Board with Real-time Sync",
                "description": "A sleek, Linear-inspired Kanban board for developer teams with workspace channels, drag-and-drop cards, and SQLite local storage.",
                "abstract": "A collaborative task manager focusing on speed, clean aesthetics, and ease of use. It features keyboard shortcuts, custom tags, workspace organization, and markdown descriptions.",
                "difficulty": "Beginner",
                "skills_required": "React, Tailwind CSS, Drag and Drop API, Express/FastAPI, SQL",
                "tech_stack": "Next.js, Tailwind CSS, FastAPI, SQLite, Framer Motion",
                "architecture_diagram": "graph TD\n    A[Next.js Client] -->|HTTP REST| B[FastAPI Server]\n    B -->|SQLAlchemy| C[SQLite Database]\n    A -->|Framer Motion| D[Smooth Drag & Drop Interface]",
                "learning_outcomes": "1. Master basic REST API implementation with FastAPI.\n2. Learn modern drag-and-drop UI implementation.\n3. Handle state updates efficiently across columns.",
                "features": "1. Customizable columns (To Do, In Progress, Review, Done).\n2. Drag-and-drop cards with smooth animation.\n3. Markdown editor inside card detail modal.\n4. Priority tags and search filters.",
                "steps": "1. Initialize Next.js app with TailwindCSS.\n2. Build Board and Column UI components using flexbox/grid.\n3. Use Framer Motion layout animations for card drag indicators.\n4. Design SQLAlchemy task schema and initialize SQLite database.\n5. Implement CRUD endpoints in FastAPI.\n6. Hook up frontend fetch queries and sync local storage fallbacks.",
                "timeline": "4 Weeks",
                "resume_value": "Demonstrates foundation in full-stack architecture, clean UI design principles, database modeling, and state coordination.",
                "industry_relevance": "Standard project tool type used by agile software engineering teams globally.",
                "mentor_name": "Dr. Rajesh Kumar"
            },
            # 4. Cyber Security - Intermediate
            {
                "slug": "cyber-security",
                "title": "Intelligent Port Scanner and Network Vulnerability Mapper",
                "description": "A dashboard-driven Python security tool that scans target networks, checks for open ports, and queries CVE databases to map security weaknesses.",
                "abstract": "Understanding security gaps in server systems is vital. This project constructs an asynchronous network scanner in Python that maps active hosts, identifies running services on open ports, and cross-checks service versions against the National Vulnerability Database (NVD) to alert administrators.",
                "difficulty": "Intermediate",
                "skills_required": "Python, Socket Programming, Asynchronous Programming, REST APIs, Security basics",
                "tech_stack": "FastAPI, Python Asyncio, NVD API, React, Tailwind CSS",
                "architecture_diagram": "graph LR\n    A[Dashboard Input] --> B[Async Scanner Service]\n    B -->|Socket Scan| C[Target Server]\n    B -->|Queries CVEs| D[NVD API]\n    B --> E[Report Aggregator]\n    E --> F[React Visualizer Table]",
                "learning_outcomes": "1. Program concurrent socket connection scanners using Python asyncio.\n2. Integrate external security API databases (NVD/CVE).\n3. Render tabular risk metrics and severity charts.",
                "features": "1. Live terminal console feed output during scan.\n2. CVSS severity indicator graphs.\n3. Export scan reports to PDF/JSON.\n4. Threat mitigation advice generator.",
                "steps": "1. Code basic socket connection utility in Python.\n2. Convert scanning loop to async using `asyncio.gather` for speed.\n3. Query the NIST/CVE database using version strings to retrieve potential vulnerability codes.\n4. Design backend JSON payload to structure reports.\n5. Create frontend dashboard displaying progress bars, risk alerts, and service grids.",
                "timeline": "5 Weeks",
                "resume_value": "Shows capabilities in networking protocols, systems automation, asynchronous Python execution, and vulnerability management.",
                "industry_relevance": "Highly relevant for system administrators, security testers, and junior DevSecOps engineers.",
                "mentor_name": "Dr. Rajesh Kumar"
            }
        ]

        project_map = {}
        for p_data in projects_to_seed:
            slug = p_data.pop("slug")
            domain = db_domains[slug]
            project = db.query(Project).filter_by(title=p_data["title"]).first()
            if not project:
                project = Project(domain_id=domain.id, **p_data)
                db.add(project)
                db.commit()
                db.refresh(project)
            project_map[p_data["title"]] = project

        # 5. Create Roadmaps for Projects
        print("Seeding Roadmaps...")
        roadmaps_to_seed = [
            {
                "project_title": "Enterprise GraphRAG Knowledge Engine",
                "tech_name": "GraphRAG System Integration",
                "steps_json": [
                    {"week": 1, "title": "Python & Basic Embeddings", "desc": "Setup virtual environment, learn text chunking strategies, and compute sentence embeddings using Google/SentenceTransformers."},
                    {"week": 2, "title": "Vector Databases (pgvector/Chroma)", "desc": "Spin up a vector store, ingest text chunks, perform semantic search queries, and understand metadata filtering."},
                    {"week": 3, "title": "Graph DB Basics & Neo4j", "desc": "Install Neo4j, understand Cypher query language, create nodes and relationship edges representing document entities."},
                    {"week": 4, "title": "LLM Entity Extraction", "desc": "Write custom LangChain/LlamaIndex schemas to parse document files, extract triplets, and load graphs into Neo4j automatically."},
                    {"week": 5, "title": "Hybrid Retrieval Logic", "desc": "Design python classes to combine vector index matches with graph traversal path queries (cypher) to build comprehensive contexts."},
                    {"week": 6, "title": "LLM Generation & Evaluation", "desc": "Integrate context into prompt templates, generate responses using Gemini, and evaluate faithfulness using Ragas framework."},
                    {"week": 7, "title": "FastAPI Web Server", "desc": "Construct endpoints for document upload, query stream, and network graph visualizations."},
                    {"week": 8, "title": "Next.js UI & Launch", "desc": "Create a Notion-like chat console and integrate a beautiful D3/Force-directed graph canvas for user exploration."}
                ]
            },
            {
                "project_title": "AI-Powered Interactive Courseware Generator",
                "tech_name": "Courseware LLM Orchestration",
                "steps_json": [
                    {"week": 1, "title": "Prompt Engineering Basics", "desc": "Explore LangChain prompts, system instructions, and temperature settings to generate structured output formats."},
                    {"week": 2, "title": "FastAPI Setup", "desc": "Create server structure, configure routers, and test body requests using Pydantic models."},
                    {"week": 3, "title": "Quiz Generation logic", "desc": "Write schemas for multiple-choice questions, correct answer index, and explanations. Parse outputs using Pydantic JSON parser."},
                    {"week": 4, "title": "PDF Document styling", "desc": "Learn Python ReportLab or Weasyprint to design beautiful templates with custom headers, colors, and margins."},
                    {"week": 5, "title": "Frontend Layouts", "desc": "Build multi-step wizard cards using React, tracking current lesson and quiz scores."},
                    {"week": 6, "title": "Exporting & Testing", "desc": "Integrate PDF generation endpoint with the frontend download button, and deploy to Render/Vercel."}
                ]
            }
        ]

        for r_data in roadmaps_to_seed:
            project = project_map[r_data["project_title"]]
            roadmap = db.query(LearningRoadmap).filter_by(project_id=project.id).first()
            if not roadmap:
                roadmap = LearningRoadmap(
                    project_id=project.id,
                    tech_name=r_data["tech_name"],
                    steps_json=r_data["steps_json"]
                )
                db.add(roadmap)
        db.commit()

        # 6. Create Research Topics
        print("Seeding Research Topics...")
        topics_to_seed = [
            {
                "slug": "generative-ai",
                "title": "Mitigating Hallucinations in Multi-Modal LLMs using Dynamic Cross-Verification",
                "problem_statement": "Multimodal Large Language Models (MLLMs) commonly hallucinate details, claiming objects or attributes exist in images that are not present. This limits their trustworthiness in sensitive fields like healthcare, remote sensing, and legal document review.",
                "motivation": "Reliable visual Q&A is essential for autonomous applications. Solving hallucinations prevents critical mistakes in image-to-text translations.",
                "research_gap": "Current post-hoc hallucination detection techniques either require querying another large MLLM (which is highly compute-expensive) or rely on static checks that fail to catch contextual relationships between objects.",
                "existing_work": "Algorithms like Woodpecker and LLaVA-RLHF attempt to align outputs, but they suffer from high latency and fail on complex, dense scenes.",
                "proposed_solution": "We propose a lightweight, dynamic cross-verification framework. It extracts key statements, converts them into visual bounding box queries, runs a tiny, specialized object tracker, and alerts the generation layer of mismatches in real-time.",
                "novelty": "Injects object-level physical verification directly into the decoding loop without needing full LLM regeneration, achieving a 3x speedup over current methods.",
                "methodology": "1. Intercept MLLM output logits.\n2. Parse nouns and locations.\n3. Execute regional verification queries using a mobile-friendly YOLO model.\n4. Adjust logit probabilities if object confidence is low.\n5. Generate verified final text.",
                "expected_outcomes": "Reduction in hallucination rates by 40% on MS-COCO metrics while maintaining processing speed under 200ms overhead.",
                "metrics": "CHAIR (Caption Hallucination Assessment), BLEU, METEOR, Inference latency",
                "papers": "1. Woodpecker: Hallucination Correction (2023)\n2. LLaVA: Large Multimodal Instruction (2023)",
                "citations": "https://arxiv.org/abs/2311.14234, https://github.com/microsoft/LLaVA"
            },
            {
                "slug": "cyber-security",
                "title": "Anomalous Traffic Detection in Smart-Grid IoT Devices using Edge Graph Neural Networks",
                "problem_statement": "Smart-grid installations contain thousands of IoT smart meters communicating over mesh networks. Compromised meters can report false usage statistics or trigger grid disruption attacks, which are hard to detect because normal traffic fluctuates.",
                "motivation": "Grid security is a matter of national infrastructure safety. Localized, real-time intrusion detection is required.",
                "research_gap": "Traditional firewalls and ML systems fail because smart-meter communications are relational; they depend on neighbor interactions. Current Graph Neural Networks are too heavy to run directly on tiny microcontrollers.",
                "existing_work": "Centralized GNN intrusion detection systems exist, but sending all telemetry data to the cloud incurs high bandwidth costs and latency.",
                "proposed_solution": "A decentralized, quantized Graph Neural Network designed specifically for ESP32 and Cortex-M devices, allowing local micro-clusters to collectively vote on anomalous network patterns.",
                "novelty": "First quantized GNN implementation targeting 8-bit microcontrollers that uses federated sharing of neighbor embeddings.",
                "methodology": "1. Map meter mesh topology as a dynamic graph.\n2. Quantize GNN weights to 8-bit integers.\n3. Train local intrusion models using edge federated learning.\n4. Classify traffic patterns locally and propagate warnings.",
                "expected_outcomes": "Detection of smart meter packet injection attacks with 98% accuracy within 2 seconds of intrusion, keeping power consumption under 50mW.",
                "metrics": "F1-Score, Detection Time, CPU utilization on ESP32, Power overhead",
                "papers": "1. Graph Intrusion Detectors in Smart Grid (IEEE, 2022)\n2. Quantized Neural Network for IoT (ACM, 2023)",
                "citations": "https://arxiv.org/abs/2208.12903"
            }
        ]

        topic_map = {}
        for t_data in topics_to_seed:
            slug = t_data.pop("slug")
            domain = db_domains[slug]
            topic = db.query(ResearchTopic).filter_by(title=t_data["title"]).first()
            if not topic:
                topic = ResearchTopic(domain_id=domain.id, **t_data)
                db.add(topic)
                db.commit()
                db.refresh(topic)
            topic_map[t_data["title"]] = topic

        # 7. Create Sub-resources (Links, Datasets, Resources)
        print("Seeding Resources, GitHub Links, and Datasets...")
        
        # Injects resources for GraphRAG
        p_graphrag = project_map["Enterprise GraphRAG Knowledge Engine"]
        
        resources_to_seed = [
            Resource(project_id=p_graphrag.id, title="Neo4j AuraDB Setup Guide", type="doc", url="https://neo4j.com/docs/desktop-manual/current/"),
            Resource(project_id=p_graphrag.id, title="LlamaIndex Knowledge Graph Documentation", type="doc", url="https://docs.llamaindex.ai/en/stable/examples/index_structs/knowledge_graph/KnowledgeGraphDemo/"),
            Resource(project_id=p_graphrag.id, title="RAG Valuation Metrics Tutorial", type="youtube", url="https://www.youtube.com/watch?v=rag-eval"),
            Resource(project_id=p_graphrag.id, title="GraphRAG Paper PDF", type="pdf", url="https://arxiv.org/pdf/2404.16130")
        ]
        
        githubs_to_seed = [
            GitHubLink(project_id=p_graphrag.id, repo_name="LlamaIndex GraphRAG Python Starter", repo_url="https://github.com/run-llama/llama_index", description="Official LlamaIndex repository containing graph-indices modules."),
            GitHubLink(project_id=p_graphrag.id, repo_name="Neo4j Graph Data Science Sandbox", repo_url="https://github.com/neo4j-graph-analytics/neo4j-gds-sandbox", description="A quick sandbox environment with graph algorithms preloaded.")
        ]
        
        datasets_to_seed = [
            Dataset(project_id=p_graphrag.id, name="Wikipedia Concept Links Dataset", url="https://huggingface.co/datasets/wikipedia", description="A clean subset of Wikipedia articles mapped with explicit cross-links."),
            Dataset(research_topic_id=topic_map["Mitigating Hallucinations in Multi-Modal LLMs using Dynamic Cross-Verification"].id, name="MS-COCO Visual QA Dataset", url="https://cocodataset.org/#download", description="Standard benchmark dataset containing 330k+ images annotated with object descriptions and labels.")
        ]

        for item in resources_to_seed:
            exists = db.query(Resource).filter_by(url=item.url).first()
            if not exists:
                db.add(item)
        
        for item in githubs_to_seed:
            exists = db.query(GitHubLink).filter_by(repo_url=item.repo_url).first()
            if not exists:
                db.add(item)
                
        for item in datasets_to_seed:
            exists = db.query(Dataset).filter_by(url=item.url).first()
            if not exists:
                db.add(item)
                
        db.commit()

        # 8. Create some Teams & Comments
        print("Seeding Teams & Comments...")
        t_graphrag = db.query(Team).filter_by(project_id=p_graphrag.id).first()
        if not t_graphrag:
            t_graphrag = Team(
                project_id=p_graphrag.id,
                name="LPU GraphRAG Researchers",
                description="Team investigating enterprise knowledge base searches.",
                members=[
                    {"name": "Rahul Sharma", "email": "student@lpu.in", "role": "Lead Architect"},
                    {"name": "Dr. Rajesh Kumar", "email": "faculty@lpu.in", "role": "Mentor"}
                ]
            )
            db.add(t_graphrag)
            
        # Ensure every domain has at least 10 projects
        print("Ensuring at least 10 projects exist for all 20 domains...")
        
        project_templates = [
            ("Beginner", "Design and Simulation of a Basic {name} Dashboard",
             "A simple dashboard for collecting metrics, visualization, and basic reporting in the {name} ecosystem.",
             "This project addresses core dashboard visualization needs in {name} by implementing standard UI views and telemetry analytics."),
             
            ("Beginner", "Local Ingestion Pipeline for {name} Telemetry Data",
             "A clean local telemetry pipeline that aggregates files, formats JSON structures, and caches data.",
             "Focuses on basic ETL (extract, transform, load) processes targeting {name} metadata."),
             
            ("Beginner", "Interactive Cheat-Sheet and API Explorer for {name} Libraries",
             "A lightweight documentation tool and sandbox to experiment with fundamental commands in {name}.",
             "Solves developer onboarding issues by providing an interactive UI containing precompiled commands."),
             
            ("Intermediate", "Automated Quality Assurance and Linting Suite for {name}",
             "A automated script validating configuration integrity and alerting formatting errors.",
             "Solves deployment safety issues by executing validation pre-checks before code staging."),
             
            ("Intermediate", "Distributed Microservice for Syncing {name} Metadata",
             "A modular service that listens to events and updates downstream storage with metadata logs.",
             "Helps distribute computation load and coordinate information replication protocols across clusters."),
             
            ("Intermediate", "Containerized {name} Environment with Docker & Prometheus",
             "A package configuring container runtimes, setting up dashboards, and monitoring CPU/memory thresholds.",
             "Improves system portability and observability by integrating prometheus metrics metrics."),
             
            ("Intermediate", "Predictive Modelling Service for {name} Metrics",
             "A regression model predicting performance trends based on historical telemetry database logs.",
             "Helps anticipate failures and compute capacity requirements in advance."),
             
            ("Advanced", "Enterprise-Scale {name} Orchestration Engine",
             "A distributed orchestration node coordinating workflow tasks, scheduling jobs, and managing queues.",
             "Provides a high-throughput framework for deploying workflows with complete fault-tolerance."),
             
            ("Advanced", "High-Performance Zero-Copy Serialization Protocol for {name}",
             "A custom binary communication protocol designed to avoid memory copy overhead.",
             "Reduces network latency and CPU bottlenecks under high-concurrency environments."),
             
            ("Advanced", "Real-Time Telemetry Pipeline and Decentralized Consensus for {name} Nodes",
             "A distributed consensus network validating ledger entries and sharing state variables securely.",
             "Ensures high-availability and zero single-point-of-failure clusters for critical applications.")
        ]

        for slug, domain in db_domains.items():
            current_count = db.query(Project).filter_by(domain_id=domain.id).count()
            needed = 10 - current_count
            if needed > 0:
                for i in range(current_count, 10):
                    diff, title_tpl, desc_tpl, abs_tpl = project_templates[i]
                    title = title_tpl.format(name=domain.name)
                    desc = desc_tpl.format(name=domain.name)
                    abstract = abs_tpl.format(name=domain.name)
                    
                    new_p = Project(
                        domain_id=domain.id,
                        title=title,
                        description=desc,
                        abstract=abstract,
                        difficulty=diff,
                        skills_required=domain.required_skills,
                        tech_stack=domain.required_skills,
                        architecture_diagram="graph TD\n    A[Input Node] --> B[Processing Hub]\n    B --> C[Output Analytics]",
                        learning_outcomes=f"1. Understand fundamental {domain.name} workflows.\n2. Master local system configurations.\n3. Implement telemetry analytics dashboards.",
                        features="Real-time processing node. Metrics visualization graphs. Export reports panels.",
                        steps="Install compilers, write basic logic bindings, connect database models, verify server endpoints.",
                        timeline="6 Weeks",
                        resume_value=f"Demonstrates practical hands-on experience deploying modular workflows within {domain.name}.",
                        industry_relevance=f"Directly applicable for standard engineering tracks specializing in {domain.name}.",
                        mentor_name="Dr. Rajesh Kumar"
                    )
                    db.add(new_p)
                    db.commit()
                    db.refresh(new_p)
                    
                    # Also seed a roadmap for it
                    new_r = LearningRoadmap(
                        project_id=new_p.id,
                        tech_name=f"{domain.name} Integration",
                        steps_json=[
                            {"week": 1, "title": "Setup & Configuration", "desc": "Setup compile folders, configure environment files, and test node connectivity."},
                            {"week": 2, "title": "Core Pipelines Integration", "desc": "Code standard business logic routes and map variables."},
                            {"week": 3, "title": "Dashboard Design", "desc": "Build front-end metrics visualizers and connect REST bodies."},
                            {"week": 4, "title": "Final QA Verification", "desc": "Run unit validations, perform security checks, and package builds."}
                        ]
                    )
                    db.add(new_r)

        # Ensure every domain has at least 10 research topics
        print("Ensuring at least 10 research topics exist for all 20 domains...")
        
        research_templates = [
            ("A Novel Framework for Mitigating Latency Bottlenecks in Edge {name} Implementations",
             "Current systems in the {name} stream experience severe performance lags when routing multiple telemetry requests concurrently over edge nodes.",
             "Optimizing {name} speeds is essential for industrial automation and real-time operations.",
             "Prior works lack low-footprint quantization algorithms designed specifically for micro-controllers, forcing heavy server-side dependency.",
             "Traditional setups utilize cloud clustering, which increases bandwidth overhead and security risks.",
             "We propose a localized, quantized neural model that runs directly on low-power edge nodes and aggregates weights collectively.",
             "First quantization framework targeting 8-bit registers to execute direct telemetry path verification locally.",
             "1. Map network layout topology.\n2. Quantize weights to integers.\n3. Execute federated learning clusters.\n4. Propagate predictions.",
             "Latency overhead reduced by 35% while retaining 95% model prediction accuracy.",
             "F1-Score, Ingestion latency, CPU cycles",
             "1. Low-latency edge workflows in {name} (IEEE, 2024)\n2. Optimizing quantized registers at scale (ACM, 2023)",
             "https://arxiv.org/abs/2208.12903"),
             
            ("Decentralized Trust Verification and Ledger Synchronization for {name} Mesh Networks",
             "Relational data packets in {name} networks are susceptible to spoofing and man-in-the-middle grid routing injection attacks.",
             "Securing mesh communications in {name} environments is critical for enterprise data pipelines.",
             "Existing encryption standards incur substantial memory overhead, exceeding the limits of micro-controllers.",
             "Traditional security models rely on central gatekeepers, causing network bottlenecks.",
             "An ephemeral-key, zero-knowledge verification algorithm that generates trust proofs locally on nodes.",
             "First zero-knowledge proof compiler optimizing register footprint under 128KB memory allocations.",
             "1. Generate cryptographic keys.\n2. Establish local peer verify routes.\n3. Compute zero-knowledge checks.\n4. Broadcast states.",
             "Network packet tampering detected within 1.5s with less than 5% communication overhead.",
             "Verification time, Detection rate, Memory footprints",
             "1. Secure Ledger Protocols in {name} Systems (IEEE, 2023)\n2. Zero-Knowledge proofs for tiny nodes (ACM, 2024)",
             "https://arxiv.org/abs/2311.14234"),
             
            ("Self-Supervised Contrastive Representation Learning for High-Dimensional {name} Telemetry",
             "Ingesting raw, unlabelled sensor logs in {name} environments makes supervised classification highly expensive and error-prone.",
             "Unsupervised representation mining unlocks hidden telemetry patterns automatically.",
             "Standard contrastive schemes fail to capture the temporal continuity of {name} streams.",
             "Traditional setups use manual heuristics to label events, leading to high labeling variance.",
             "A time-decaying contrastive loss function that trains encoders to group temporally adjacent states.",
             "First temporal contrastive loss weighting feature embeddings based on temporal proximity decay curves.",
             "1. Normalize telemetry signals.\n2. Extract anchor/positive samples.\n3. Minimize contrastive loss.\n4. Fine-tune downstream.",
             "Model classification error rate reduced by 25% compared to random initializations.",
             "Contrastive loss value, Downstream F1 Accuracy, Training convergence speed",
             "1. Unsupervised representations in temporal {name} (IEEE, 2024)\n2. Time-aware contrastive algorithms (ACM, 2025)",
             "https://arxiv.org/abs/2404.16130"),
             
            ("Automated Formal Verification of Security Rules in {name} Orchestration Configurations",
             "Manual checks for scheduling policies in {name} runtimes fail to catch complex privilege escalation pathways.",
             "Guaranteeing compliance constraints before deploying critical configurations.",
             "Current solvers do not scale to evaluate hundreds of dynamic nodes concurrently.",
             "Existing security checkers execute slow model-checking sweeps that run in exponential time.",
             "A symbolic execution engine mapping constraints to SAT-solvers, executing validation in polynomial time.",
             "First SAT-based encoding system designed specifically to represent hierarchical {name} configuration dependencies.",
             "1. Model configurations as constraint graphs.\n2. Encode rules to boolean formulas.\n3. Query solver endpoints.\n4. Log safety violations.",
             "Policy compilation and validation completes within 500ms for structures with up to 500 active variables.",
             "Verification time, Solver iteration count, Policy violation hit-rate",
             "1. Formal Rules Verification in {name} (ACM, 2024)\n2. High-performance compliance checking (IEEE, 2023)",
             "https://arxiv.org/abs/2208.12903"),
             
            ("Quantifying Semantic Shift and Drift in Long-Running {name} Feature Encoders",
             "Environmental alterations cause predictive models in {name} applications to degrade in accuracy over time.",
             "Detecting dataset shift before it results in critical systems failure.",
             "Current statistical drift metrics do not differentiate between system noise and true semantic change.",
             "Standard algorithms use raw statistical tests that produce high false-positive alerts on noisy data.",
             "A sliding-window divergence measure mapping distance changes in latent feature spaces.",
             "First divergence metric tracking relative coordinate shifts of model centroid vectors over active streams.",
             "1. Collect baseline latent centroids.\n2. Slide window over telemetry inputs.\n3. Compute divergence metrics.\n4. Trigger recalibration alerts.",
             "Semantics shift detected 12 hours prior to downstream precision drop, reducing model outage intervals.",
             "Divergence score (Wasserstein), False alert rate, Prediction drift lead time",
             "1. Monitoring Drift in {name} pipelines (IEEE, 2024)\n2. latent spaces metrics analysis (ACM, 2025)",
             "https://arxiv.org/abs/2311.14234"),
             
            ("Low-Power Transformer Architectures for Real-Time Event Extraction in {name} Streams",
             "Heavy model parameters prevent standard transformer models from extracting key occurrences from {name} flows in real time.",
             "Deploying generative attention features inside low-footprint environments.",
             "Attention calculation maps quadratically relative to sequence length, consuming excess CPU cycles.",
             "Prior compression models reduce weights but neglect the latency impact of heavy sequence attention matrices.",
             "A linear-attention transformer that restricts search windows and prunes inactive weights.",
             "First sparse attention matrix layout optimized for time-series extraction tasks.",
             "1. Tokenize input telemetry strings.\n2. Apply localized sliding attention.\n3. Prune low-weight connections.\n4. Output events classification.",
             "Event extraction throughput increased to 2000 records/sec on single-core setups.",
             "Throughput rate, Attention matrix sparsity percentage, CPU memory footprints",
             "1. Linear attention for event logs in {name} (IEEE, 2023)\n2. Attention pruning under constraints (ACM, 2024)",
             "https://arxiv.org/abs/2404.16130"),
             
            ("Explainable Predictive Maintenance Models for High-Throughput {name} Infrastructure",
             "Black-box classification models predict system failures in {name} setups but fail to provide actionable debugging insights.",
             "Building operator trust and specifying repair paths.",
             "Standard attribution tools like SHAP are computationally slow to execute on active streams.",
             "Prior interpretability frameworks calculate attributions post-hoc, causing critical alert processing lags.",
             "A fast, layer-wise relevance propagation model built directly into the decision tree forest.",
             "First relevance propagation algorithm utilizing static tree-weight paths to output pixel/feature attributions instantly.",
             "1. Monitor system metrics logs.\n2. Predict failure probability.\n3. Run relevance propagation.\n4. Highlight anomalous node inputs.",
             "Attribution explanation logs generated within 5ms alongside warning alerts.",
             "Explanation latency, Attribution accuracy index, Operator dashboard utility score",
             "1. Explainable predictive networks in {name} (ACM, 2024)\n2. Local attribution for active telemetry (IEEE, 2025)",
             "https://arxiv.org/abs/2208.12903"),
             
            ("A Multi-Agent Reinforcement Learning Framework for Resource Allocation in {name} Clouds",
             "Static scheduling profiles lead to severe resource imbalances and underutilization across {name} cloud nodes.",
             "Optimizing cluster utilization dynamically under fluctuating request streams.",
             "Centralized reinforcement learning agents suffer from scalability bottlenecks and slow convergence.",
             "Traditional game setups model agent actions statically, causing network oscilation during high-load peaks.",
             "A federated multi-agent game-theoretic network where local controllers negotiate resource trades.",
             "First federated reinforcement learning protocol incorporating actor-critic policy negotiation directly into host hypervisors.",
             "1. Instantiate local agent controllers.\n2. Observe resource utilization parameters.\n3. Negotiate trading allocation.\n4. Execute VM migrations.",
             "Cloud infrastructure utilization rate increased by 20% while keeping task rejection rates below 0.1%.",
             "Cluster resource utilization %, VM migration overhead, Task response latency",
             "1. Multi-agent allocation in distributed {name} (ACM, 2024)\n2. Federated scheduling algorithms (IEEE, 2025)",
             "https://arxiv.org/abs/2311.14234"),
             
            ("Privacy-Preserving Federated Query Optimization over Segmented {name} Databases",
             "Data sharing across cross-departmental {name} databases is blocked due to strict privacy and access controls.",
             "Enabling unified analytical searches without exposing raw data records.",
             "Homomorphic encryption schemes degrade query performance by orders of magnitude.",
             "Prior anonymization schemes rely on static masking which exposes records to inference reconstruction attacks.",
             "A differential-privacy query compiler that injects noise selectively into SQL aggregations.",
             "First query compiler parsing relational algebraic trees to compute dynamic privacy loss allocation parameters.",
             "1. Intercept incoming SQL statements.\n2. Parse selection/join criteria.\n3. Inject Laplace noise to counts.\n4. Return privacy-safe aggregations.",
             "Analytical queries executed with a bounded privacy budget (epsilon < 0.5) under 50ms overhead.",
             "Query execution latency, Aggregated accuracy error, Privacy loss profile",
             "1. Private federated queries in {name} (IEEE, 2024)\n2. Differential privacy compiling protocols (ACM, 2025)",
             "https://arxiv.org/abs/2404.16130"),
             
            ("A Hybrid Neuro-Symbolic Reasoning Engine for Fault Diagnostics in {name} Architectures",
             "Deep learning models fail to catch logical fault exceptions in {name} because they lack domain constraint knowledge.",
             "Merging probabilistic predictions with strict logical rules to guarantee fault detection.",
             "Neuro-symbolic models struggle to propagate gradients across non-differentiable logical rules.",
             "Traditional neural models classify errors based on correlations, ignoring structural system rules.",
             "A soft-logic relaxation layer that maps boolean constraints to continuous fields.",
             "First Neuro-symbolic compiler translating complex predicate logic structures into differentiable tensor calculations.",
             "1. Collect structural system axioms.\n2. Compile soft-logic constraints.\n3. Train neural diagnostic networks.\n4. Filter invalid failure predictions.",
             "Diagnostics model accuracy increased to 99% with zero false alarms violating physical system rules.",
             "Model classification accuracy, Rule violation rate, Training iteration duration",
             "1. Neuro-symbolic fault diagnostics in {name} (IEEE, 2024)\n2. Differentiable logical rules in operations (ACM, 2025)",
             "https://arxiv.org/abs/2208.12903")
        ]

        for slug, domain in db_domains.items():
            current_count = db.query(ResearchTopic).filter_by(domain_id=domain.id).count()
            needed = 10 - current_count
            if needed > 0:
                for i in range(current_count, 10):
                    tpl = research_templates[i]
                    title = tpl[0].format(name=domain.name)
                    prob = tpl[1].format(name=domain.name)
                    mot = tpl[2].format(name=domain.name)
                    gap = tpl[3].format(name=domain.name)
                    exist = tpl[4].format(name=domain.name)
                    sol = tpl[5].format(name=domain.name)
                    nov = tpl[6].format(name=domain.name)
                    meth = tpl[7].format(name=domain.name)
                    out = tpl[8].format(name=domain.name)
                    met = tpl[9].format(name=domain.name)
                    paps = tpl[10].format(name=domain.name)
                    cits = tpl[11]
                    
                    new_t = ResearchTopic(
                        domain_id=domain.id,
                        title=title,
                        problem_statement=prob,
                        motivation=mot,
                        research_gap=gap,
                        existing_work=exist,
                        proposed_solution=sol,
                        novelty=nov,
                        methodology=meth,
                        expected_outcomes=out,
                        metrics=met,
                        papers=paps,
                        citations=cits,
                        approved=True
                    )
                    db.add(new_t)
                    db.commit()
                    db.refresh(new_t)

        db.commit()
        print("Seeding Complete Success!")
        
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
        raise e
    finally:
        db.close()

if __name__ == "__main__":
    # If running standalone, create tables and seed
    Base.metadata.create_all(bind=engine)
    seed_database()
