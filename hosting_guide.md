# LPU Research & Project Hub Deployment Guide

This guide details the step-by-step process of deploying the **LPU Research Hub** web application to production. Since the project uses a standard decoupled full-stack architecture (FastAPI backend and Next.js frontend), we will deploy them to optimized cloud hosting platforms.

---

## Architecture Overview

```mermaid
graph TD
    A[User Browser] -->|Interacts| B[Next.js Frontend on Vercel]
    B -->|API Requests| C[FastAPI Backend on Render / Railway]
    C -->|Reads/Writes| D[PostgreSQL DB on Supabase / Neon]
```

- **Frontend**: Hosted on [Vercel](https://vercel.com) (optimized for Next.js React Server Components and fast CDN delivery).
- **Backend**: Hosted on [Render](https://render.com) or [Railway](https://railway.app) (designed for hosting Python ASGI servers).
- **Database**: Cloud-hosted [Supabase](https://supabase.com) or [Neon PostgreSQL](https://neon.tech) (replacing the local SQLite file).

---

## Phase 1: Spin Up the Cloud Database

Our FastAPI backend uses **SQLAlchemy** and has built-in support to auto-detect and configure PostgreSQL:

1. **Sign Up**: Create a free account on [Supabase](https://supabase.com) or [Neon](https://neon.tech).
2. **Create Project**: Click **New Project** and select a server region close to your target audience.
3. **Retrieve Database Connection String**:
   - Go to **Project Settings** -> **Database** (or Connection Strings).
   - Copy the URI matching this format:
     ```
     postgresql://postgres:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
     ```
     > [!IMPORTANT]
     > If using Supabase, make sure to use the **Transaction connection string** (port `6543` with pooler enabled) for stable serverless connections.

---

## Phase 2: Deploy the FastAPI Backend

We will host the Python FastAPI server on **Render**:

1. **Push Backend to GitHub**:
   - Make sure your project has a clean repository structure.
   - Ensure the `backend/requirements.txt` is present at the root of the backend folder.
2. **Create Web Service on Render**:
   - Go to [Render Settings Dashboard](https://dashboard.render.com) and click **New** -> **Web Service**.
   - Connect your GitHub repository.
3. **Configure Service Settings**:
   - **Root Directory**: `backend`
   - **Runtime**: `Python`
   - **Build Command**: `python -m pip install -r requirements.txt`
   - **Start Command**: `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. **Define Environment Variables**:
   Under the **Environment** tab, click **Add Environment Variable**:
   
   | Key | Value | Description |
   | :--- | :--- | :--- |
   | `DATABASE_URL` | `postgresql://...` | The connection string you copied from Supabase |
   | `CORS_ORIGINS` | `https://your-frontend.vercel.app` | Allow requests only from your hosted Vercel website |
   | `GEMINI_API_KEY` | *(Optional)* | Your Gemini API Key for running live AI tools |

5. **Deploy**: Click **Create Web Service**. 
   - Render will build the image, run migrations, and spin up the server.
   - Copy your service URL (e.g., `https://lpu-research-backend.onrender.com`).
   - *Note: On startup, the backend will auto-detect the empty PostgreSQL database and run the `database_seed.py` routine automatically!*

---

## Phase 3: Deploy the Next.js Frontend

We will host the Next.js React application on **Vercel**:

1. **Push Frontend to GitHub**:
   - Ensure `frontend/package.json` is at the root of the frontend folder.
2. **Create Project on Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New** -> **Project**.
   - Import your GitHub repository.
3. **Configure Build Settings**:
   - **Framework Preset**: `Next.js`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
4. **Define Environment Variables**:
   Under the **Environment Variables** panel, add the API reference:
   
   | Key | Value | Description |
   | :--- | :--- | :--- |
   | `NEXT_PUBLIC_API_URL` | `https://lpu-research-backend.onrender.com` | Point this to your Render backend URL (no trailing slash) |

5. **Deploy**: Click **Deploy**.
   - Vercel will optimize your images, compile TypeScript modules, prerender pages, and assign a production domain link (e.g., `https://lpu-research-hub.vercel.app`).

---

## Phase 4: Verification Checklist

Once both sites are deployed, perform these checks:
- [ ] Visit `https://your-backend.onrender.com/docs` to verify that the FastAPI Swagger page loads successfully and the database query endpoints respond.
- [ ] Visit `https://your-frontend.vercel.app` to confirm that the styled landing page fetches the seeded data (20 domains, 200 projects, 200 research topics).
- [ ] Navigate to the **AI Recommendation Wizard** and test profile matching or launch the **AI Copilot Lab** tool modules.
