import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import get_settings
from app.database import init_db
from app.database_seed import seed_database
from app.api import auth, domains, projects, research, ai_tools, dashboard

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Central hub for LPU student projects and research recommendations."
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix="/api")
app.include_router(domains.router, prefix="/api")
app.include_router(projects.router, prefix="/api")
app.include_router(research.router, prefix="/api")
app.include_router(ai_tools.router, prefix="/api")
app.include_router(dashboard.router, prefix="/api")


@app.on_event("startup")
def startup_event():
    print("Initializing Database tables...")
    init_db()
    try:
        # Simple auto-seed trigger: if no domains exist, seed the DB
        from app.database import SessionLocal
        from app.models.models import Domain
        db = SessionLocal()
        domain_count = db.query(Domain).count()
        db.close()
        if domain_count == 0:
            print("No domains detected, auto-seeding sample database records...")
            seed_database()
        else:
            print("Database already populated. Skipping seed workflow.")
    except Exception as e:
        print(f"Error checking database setup: {e}")


@app.get("/")
def read_root():
    return {
        "status": "online",
        "app_name": settings.app_name,
        "version": settings.app_version
    }


if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
