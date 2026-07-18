# Codebase Walkthrough - LPU Research & Project Hub

The complete full-stack codebase has been successfully structured and created inside `C:\Users\User\.gemini\antigravity\scratch\lpu-research-hub`.

---

## File Index & Map

Below is a summary of all files implemented to build the portal:

### 1. Configuration & Dependencies
- [requirements.txt](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/requirements.txt): Backend packages list (FastAPI, SQLAlchemy, Gemini SDK).
- [package.json](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/package.json): Frontend package dependencies (Next.js 15, React 19, Tailwind 3.x, Framer Motion, Lucide icons).
- [tsconfig.json](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/tsconfig.json): TypeScript compiler parameters.
- [postcss.config.js](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/postcss.config.js): Styles compilation processing rules.
- [tailwind.config.js](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/tailwind.config.js): Custom variables for dark/light themes and glassmorphism.
- [schema.sql](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/schema.sql): PostgreSQL tables schema for Supabase migrations.
- [README.md](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/README.md): Operations manual with build/start instructions.

### 2. Backend Orchestration (FastAPI)
- [main.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/main.py): Server entrypoint with automatic SQLite schema generation and database seeding.
- [config.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/config.py): Base Settings loading (switching between local SQLite and Supabase PostgreSQL based on env).
- [database.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/database.py): Engine creation, DB sessions, and dependency injections.
- [database_seed.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/database_seed.py): Seeds all 20 technical domains, student/faculty accounts, mock bookmarks, submissions, roadmaps, and comments.
- [models/models.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/models/models.py): SQLAlchemy declarative models.
- [schemas/schemas.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/schemas/schemas.py): Pydantic request/response validation schemas.
- [services/ai_service.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/services/ai_service.py): AI handler operating in Dual Mode (live Gemini API calls vs. high-fidelity simulated local templates).
- [api/auth.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/api/auth.py): Signup, login, and student profile endpoints.
- [api/domains.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/api/domains.py): Domain query lists and slug lookups.
- [api/projects.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/api/projects.py): Search, detail retrieval, bookmark toggles, and student submissions.
- [api/research.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/api/research.py): Research gap summaries and discussion threads.
- [api/ai_tools.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/api/ai_tools.py): Playground endpoints connecting the 8 generator tools.
- [api/dashboard.py](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/backend/app/api/dashboard.py): Aggregate statistics for role dashboards.

### 3. Frontend Application Shell (Next.js)
- [globals.css](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/globals.css): CSS imports and glassmorphic overlay classes.
- [layout.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/layout.tsx): Grid frame mounting sidebar, navbar, and toast wrappers.
- [page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/page.tsx): landing homepage with search, metrics, and categories.
- [context/auth-context.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/context/auth-context.tsx): Role state manager with **One-Click Mock Switcher**.
- [context/ui-context.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/context/ui-context.tsx): Dark/light mode switcher and toasts orchestrator.
- [components/navbar.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/components/navbar.tsx): Sleek header bar with user status and mock role switches.
- [components/sidebar.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/components/sidebar.tsx): Collapsible navigation bar listing active panels.
- [components/glass-card.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/components/glass-card.tsx): UI cards with mouse hover borders.
- [components/sparkle-ai.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/components/sparkle-ai.tsx): Glow badges representing AI features.
- [components/timeline.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/components/timeline.tsx): Week-by-week interactive timeline with progress checkboxes.
- [components/chart-view.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/components/chart-view.tsx): Pure-SVG interactive bar and donut graphs.
- [components/toast-overlay.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/components/toast-overlay.tsx): Slide-up notifications.

### 4. Frontend Workspace Pages
- [domains/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/domains/page.tsx): Domain index presenting all 20 streams.
- [domains/[slug]/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/domains/[slug]/page.tsx): Domain detailed overview, projects grid, and research gaps tabs.
- [project/[id]/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/project/[id]/page.tsx): Project detail page including timeline checklist, teams collaboration, and submissions console.
- [research/[id]/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/research/[id]/page.tsx): Academic paper gap proposal outlines with citations.
- [search/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/search/page.tsx): Advanced filter console.
- [recommend/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/recommend/page.tsx): Step-by-step AI recommendation profile matcher questionnaire.
- [ai-tools/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/ai-tools/page.tsx): AI playground console grouping all 8 generator tools.
- [resources/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/resources/page.tsx): Shared code assets, guides, and manuals directory.
- [dashboard/student/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/dashboard/student/page.tsx): Student workspace panel tracking saved items.
- [dashboard/faculty/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/dashboard/faculty/page.tsx): Faculty upload form and submission review panels.
- [dashboard/admin/page.tsx](file:///C:/Users/User/.gemini/antigravity/scratch/lpu-research-hub/frontend/src/app/dashboard/admin/page.tsx): Admin analytics system chart consoles.

---

## Verification Progress

1. **Python Virtual Environment**: Created successfully.
2. **Pip Packages Installation**: Triggered and currently executing in the background.
3. **NPM Node Modules Installation**: Triggered via `npm.cmd` bypass and executing in the background.
