# LPU Research & Project Hub

A centralized, AI-powered academic portal where students and faculty can discover project concepts, learning paths, datasets, codebases, and research gap proposals across LPU's 20 technical streams.

The interface features glassmorphism, responsive dashboard timelines, interactive SVG analytics charts, and real-time client bookmarks, mimicking modern interfaces like Vercel, Linear, and Notion.

---

## Technical Architecture

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.
- **Backend**: FastAPI (Python 3.10+), SQLAlchemy (ORM).
- **Database**: PostgreSQL (Supabase compatibility) / local SQLite fallback.
- **AI Integrations**: Google Generative AI (Gemini) SDK / simulated offline fallbacks.

---

## Dual Execution Modes

To facilitate immediate out-of-the-box evaluation without external service signups:
1. **Local Offline Fallback (Default)**: The application automatically operates using a local SQLite file (`lpu_research_hub.db`) and a simulated AI prompt-completion engine that models roadmaps, viva responses, and recommendation matrices dynamically in Python.
2. **Cloud Production Mode**: To switch to cloud production, append your Supabase database URL, Supabase Auth keys, and Google Gemini API keys to the `.env` variables list.

---

## Getting Started

### 1. Launch the Backend API

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install Python requirements:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the main server application:
   ```bash
   python -m app.main
   ```
   *The server runs at [http://localhost:8000](http://localhost:8000). On first startup, the server automatically instantiates the local SQLite database tables and seeds them with all 20 domains, test accounts, and detailed projects/topics.*

### 2. Launch the Next.js Frontend

1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the local Next.js dev server:
   ```bash
   npm run dev
   ```
   *Open [http://localhost:3000](http://localhost:3000) in your browser.*

---

## Development Highlights

### One-Click Mock Role Switching
In the header next to the notifications bell, click the **Mode Switcher Dropdown**. This dev utility swaps your active session instantly between:
- **Student Mode**: Rahul Sharma (CSE, Semester 6, ML target)
- **Faculty Mode**: Dr. Rajesh Kumar (CSE Professor)
- **Admin Mode**: Platform Auditor

Swapping roles dynamically updates the sidebar panels, enabling you to inspect the **Student Submit Interface**, **Faculty Review Panel** (where you approve code repositories with feedback), and **Admin Analytics charts** instantly, without logging out or register multiple accounts.

### Production Env Configuration
To transition to Supabase and Gemini API integrations, create a `.env` file in the `backend` folder:
```env
DATABASE_URL=postgresql://postgres.your-uuid:your-password@aws-0-us-west-1.pooler.supabase.com:6543/postgres
GEMINI_API_KEY=AIzaSyYourKeyHere
AI_PROVIDER=gemini
```
Create a corresponding `.env.local` file in the `frontend` folder:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```
Run `schema.sql` inside your Supabase SQL editor to create the tables.
