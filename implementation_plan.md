# Implementation Plan - LPU Research & Project Hub

This document details the architecture, design, and file structure of the **LPU Research & Project Hub**, a modern, full-stack, AI-powered web application for students and faculty.

## Project Vision & Aesthetics
The application is designed to emulate the premium, minimalist, and developer-focused user experience of platforms like **Vercel, Linear, and Notion**. 
- **Design Language**: Glassmorphism with deep backdrop blurs, crisp subtle borders, sleek dark mode (and seamless light mode transition), vibrant gradients, and customized typography.
- **Micro-interactions**: Hover effects, glowing gradient indicators, animated skeleton loaders, slide-out details panels, collapsible timelines, and dynamic visual progress tracking.
- **Dual Mode (Offline/Production)**: To ensure immediate out-of-the-box functionality, the application will operate in a **Dual Mode**:
  1. *Local / Offline Mode*: Runs using a local SQLite database (`lpu_research_hub.db`) and a high-quality simulated LLM engine that produces realistic structured responses for roadmaps, difficulty estimation, and research gaps.
  2. *Cloud / Production Mode*: Connects to Supabase (PostgreSQL, Supabase Auth, pgvector) and Gemini / OpenAI API endpoints if environment variables are provided.

---

## User Review Required

> [!IMPORTANT]
> **Dual Authentication Strategy**
> For local exploration, we are implementing a **Mock Auth Bypass Switch** in the UI header. This lets you immediately swap roles between **Student (Simulated Student Account)**, **Faculty (Dr. Rajesh Kumar)**, and **Admin (Hub Administrator)** with a single click to review all dashboards and capabilities immediately, without needing to perform manual sign-ups. Standard email/password forms will also be fully implemented and will connect to Supabase Auth if `.env` keys are supplied.

> [!TIP]
> **Seed Data Volume**
> The backend database will be initialized with a rich, realistic seed dataset covering all 20 domains, 40+ project ideas with full details (code repos, datasets, architecture descriptions), 20+ research topics, and multiple learning roadmaps, ensuring that dashboards, search filters, and analytics widgets show rich visual content immediately.

---

## Open Questions
We have resolved the initial implementation parameters. If you have any preferences on additional domains, specific seed datasets, or design adjustments, let us know! Otherwise, we will proceed with the proposed plan.

---

## Database Schema (PostgreSQL / SQLite Compatible)

We will define a highly normalized database schema. In SQLite, standard column types will map cleanly, while in PostgreSQL we will leverage appropriate types like `UUID` and `VECTOR` (for embeddings).

```mermaid
erDiagram
    users ||--o{ roles : has_role
    users ||--o{ faculty_uploads : uploads
    users ||--o{ student_bookmarks : bookmarks
    users ||--o{ recommendations : receives
    users ||--o{ submissions : submits
    users ||--o{ comments : writes
    
    domains ||--o{ projects : contains
    domains ||--o{ research_topics : contains
    
    projects ||--o{ learning_roadmaps : guides
    projects ||--o{ resources : has
    projects ||--o{ github_links : links
    projects ||--o{ datasets : uses
    projects ||--o{ submissions : reviewed
```

### Table Definitions:
1. **roles**: `id` (int), `name` (varchar: 'student', 'faculty', 'admin')
2. **users**: `id` (uuid/int), `email` (varchar), `full_name` (varchar), `role_id` (int), `department` (varchar), `semester` (int), `skills` (text - comma separated), `interests` (text), `career_goal` (text), `created_at` (timestamp)
3. **domains**: `id` (int), `name` (varchar), `slug` (varchar), `overview` (text), `skills` (text), `careers` (text), `trends` (text)
4. **projects**: `id` (int), `domain_id` (int), `title` (varchar), `description` (text), `abstract` (text), `difficulty` (varchar: 'Beginner', 'Intermediate', 'Advanced'), `skills_required` (text), `tech_stack` (text), `architecture_diagram` (text - Mermaid), `learning_outcomes` (text), `features` (text), `steps` (text), `timeline` (text), `resume_value` (text), `industry_relevance` (text), `mentor_id` (uuid/int), `created_at` (timestamp)
5. **research_topics**: `id` (int), `domain_id` (int), `title` (varchar), `problem_statement` (text), `motivation` (text), `research_gap` (text), `existing_work` (text), `proposed_solution` (text), `novelty` (text), `methodology` (text), `expected_outcomes` (text), `metrics` (text), `papers` (text), `citations` (text), `created_at` (timestamp)
6. **learning_roadmaps**: `id` (int), `project_id` (int), `tech_name` (varchar), `steps_json` (json - array of week-by-week details)
7. **resources**: `id` (int), `project_id` (int), `title` (varchar), `type` (varchar: 'pdf', 'youtube', 'doc', 'api', 'book'), `url` (varchar)
8. **github_links**: `id` (int), `project_id` (int), `repo_name` (varchar), `repo_url` (varchar), `description` (text)
9. **datasets**: `id` (int), `project_id` (int), `research_topic_id` (int), `name` (varchar), `url` (varchar), `description` (text)
10. **student_bookmarks**: `id` (int), `user_id` (uuid/int), `project_id` (int), `research_topic_id` (int), `created_at` (timestamp)
11. **recommendations**: `id` (int), `user_id` (uuid/int), `recommended_projects` (json), `recommended_topics` (json), `roadmap` (json), `created_at` (timestamp)
12. **notifications**: `id` (int), `user_id` (uuid/int), `title` (varchar), `message` (text), `read` (boolean), `created_at` (timestamp)
13. **submissions**: `id` (int), `user_id` (uuid/int), `project_id` (int), `title` (varchar), `submission_url` (varchar), `status` (varchar: 'pending', 'approved', 'rejected'), `faculty_feedback` (text), `faculty_id` (uuid/int), `created_at` (timestamp)
14. **comments**: `id` (int), `project_id` (int), `research_topic_id` (int), `user_id` (uuid/int), `content` (text), `created_at` (timestamp)
15. **teams**: `id` (int), `project_id` (int), `name` (varchar), `description` (text), `members` (json - array of user details), `created_at` (timestamp)

---

## Proposed Changes

We will create two main directories: `frontend` (Next.js) and `backend` (FastAPI) inside `C:\Users\User\.gemini\antigravity\scratch\lpu-research-hub`.

```
lpu-research-hub/
├── README.md
├── schema.sql
├── render.yaml
├── vercel.json
├── backend/
│   ├── requirements.txt
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── database_seed.py
│   │   ├── api/
│   │   │   ├── auth.py
│   │   │   ├── domains.py
│   │   │   ├── projects.py
│   │   │   ├── research.py
│   │   │   ├── ai_tools.py
│   │   │   └── dashboard.py
│   │   ├── models/
│   │   ├── schemas/
│   │   └── services/
│   │       ├── ai_service.py
│   │       └── db_service.py
│   └── Dockerfile
└── frontend/
    ├── package.json
    ├── tailwind.config.js
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx
    │   │   ├── page.tsx
    │   │   ├── login/
    │   │   ├── domains/
    │   │   │   ├── page.tsx
    │   │   │   └── [slug]/
    │   │   │       └── page.tsx
    │   │   ├── search/
    │   │   ├── project/
    │   │   │   └── [id]/
    │   │   ├── research/
    │   │   │   └── [id]/
    │   │   ├── recommend/
    │   │   ├── ai-tools/
    │   │   ├── resources/
    │   │   └── dashboard/
    │   │       ├── student/
    │   │       ├── faculty/
    │   │       └── admin/
    │   ├── components/
    │   │   ├── navbar.tsx
    │   │   ├── sidebar.tsx
    │   │   ├── glass-card.tsx
    │   │   ├── sparkle-ai.tsx
    │   │   ├── timeline.tsx
    │   │   └── chart-view.tsx
    │   ├── context/
    │   │   ├── auth-context.tsx
    │   │   └── ui-context.tsx
    │   └── utils/
```

### Backend Components

#### [NEW] [main.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/main.py)
Configures FastAPI, hooks CORS policies (allowing frontend calls), defines standard routes, and registers global error handlers.

#### [NEW] [config.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/config.py)
Loads configuration settings from `.env`, managing database strings and AI API keys (Gemini / OpenAI), with fallbacks.

#### [NEW] [database.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/database.py)
SQLAlchemy engine configuration, session management, and tables creation base setup.

#### [NEW] [database_seed.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/database_seed.py)
Extensive script to inject comprehensive seeds representing the 20 domains, multiple high-quality project lists, research ideas, datasets, and roadmap configurations.

#### [NEW] [api/](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/api)
Contains split routers for clean modular routing:
- `auth.py`: Handles credentials verification and user status lookup.
- `domains.py`: Fetches information, project grids, and research paper summaries for the 20 domains.
- `projects.py`: Details retrieval, bookmarking, and sub-resources mappings.
- `research.py`: Connects problem statements, citation logs, and novelty summaries.
- `ai_tools.py`: Houses endpoint actions for AI roadmaps, gap finder, viva cards, and difficulty scores.
- `dashboard.py`: Resolves stats, user bookmark summaries, submissions workflows, and system-wide charts values.

#### [NEW] [services/ai_service.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/services/ai_service.py)
Interfaces with Gemini / OpenAI API using LangChain/LlamaIndex paradigms, falling back to a structured generative engine that uses templated parameter bindings (semester, skills, interests) to yield beautiful mock answers that mimic real LLM responses.

---

### Frontend Components

#### [NEW] [package.json](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/package.json)
Initializes scripts and defines dependencies (Next.js 15, React 19, Tailwind CSS 3.x, Framer Motion, Lucide icons, etc.).

#### [NEW] [tailwind.config.js](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/tailwind.config.js)
Sets up custom colors, animations, glassmorphism border properties, and theme details (light/dark selector variables).

#### [NEW] [src/context/auth-context.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/context/auth-context.tsx)
Builds a global context provider holding current user status. Includes a Mock Role Picker visible in development, letting us click between **Student**, **Faculty**, and **Admin** instantly.

#### [NEW] [src/components/navbar.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/components/navbar.tsx)
High-fidelity navigation bar with backdrop blur, role selector switcher, and search entry.

#### [NEW] [src/app/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/page.tsx)
The Vercel-like Home landing page. Includes a glowing grid background, huge interactive search bar with instant recommendations, domain cards, stats tracker, and latest research updates.

#### [NEW] [src/app/domains/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/domains/page.tsx)
Multi-column grid presenting the 20 distinct domains with interactive skill tags and project counts.

#### [NEW] [src/app/domains/[slug]/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/domains/[slug]/page.tsx)
Domain page with tabs for Overview, Projects (Beginner/Intermediate/Advanced grids), Research Paper Ideas, Required Skills, and Career opportunities.

#### [NEW] [src/app/project/[id]/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/project/[id]/page.tsx)
A comprehensive project page featuring learning objectives, interactive step-by-step roadmaps, GitHub repos, datasets, architecture panels (via visual timeline/Mermaid diagram styles), and a discussion forum.

#### [NEW] [src/app/research/[id]/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/research/[id]/page.tsx)
Structured research topic page detailing problem statement, research gap, expected outcomes, evaluation metrics, and citations.

#### [NEW] [src/app/recommend/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/recommend/page.tsx)
Multi-step interactive questionnaire that submits user semester, skills, languages, goals, and difficulty preferences, returning a custom dashboard of tailored recommended projects, learning schedules, and resource kits.

#### [NEW] [src/app/ai-tools/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/ai-tools/page.tsx)
An AI Playground combining:
1. AI Project Idea Generator
2. AI Research Gap Finder
3. AI Literature Review Generator
4. AI Paper Summarizer
5. AI Project Difficulty Estimator
6. AI Learning Roadmap Generator
7. AI Viva Question Generator
8. AI Resume Project Recommender

Each tool renders a clean, glassmorphic container with input options and a streaming/interactive generated result display.

#### [NEW] [src/app/dashboard/student/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/dashboard/student/page.tsx)
Student page with bookmark trackers, learning roadmap checklist, certificates tracker, activity graph, and recently viewed logs.

#### [NEW] [src/app/dashboard/faculty/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/dashboard/faculty/page.tsx)
Faculty panel offering forms to upload project ideas, research gaps, code URLs, and review/approve student project submissions.

#### [NEW] [src/app/dashboard/admin/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/dashboard/admin/page.tsx)
Admin dashboard displaying system graphs, aggregate statistics, user tables, and quick approval toggles.

---

## Verification Plan

### Automated Verification
We will run a backend test validation and compile the Next.js application to check for TypeScript errors.
- **Backend checks**: Running the main app server and validating `/docs` OpenAPI schema generation.
- **Frontend compile**: Running `npm run build` locally inside the frontend directory.

### Manual / Browser Verification
- Launch the dev servers (FastAPI backend on port `8000`, Next.js frontend on port `3000`).
- Open the browser to review home searches, domain sliders, AI recommendation flow, roadmap checklist toggles, dashboard swaps, and theme selectors.
