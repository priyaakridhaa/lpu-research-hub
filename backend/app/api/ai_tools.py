from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List, Dict, Any
from app.services.ai_service import AIService
from app.schemas.schemas import AIRecommendationInput

router = APIRouter(prefix="/ai", tags=["AI Copilot Tools"])


@router.post("/recommend")
def ai_recommend(input_data: AIRecommendationInput):
    """Recommend projects, roadmaps, and tools based on student profile choices."""
    profile = input_data.model_dump()
    return AIService.generate_recommendations(profile)


@router.get("/project-idea")
def ai_project_idea(
    domain: str = Query("Generative AI"), 
    difficulty: str = Query("Intermediate")
):
    """Generate a dynamic project proposal with abstract and learning objectives."""
    return AIService.generate_project_idea(domain, difficulty)


@router.get("/research-gaps")
def ai_research_gaps(topic: str = Query(...)):
    """Analyze a research area and return structural academic gaps."""
    return AIService.find_research_gaps(topic)


@router.get("/viva-questions")
def ai_viva_questions(
    title: str = Query(...), 
    description: str = Query("No description provided.")
):
    """Simulate an academic viva interview panel questions for a project."""
    return AIService.generate_viva_questions(title, description)


@router.get("/roadmap")
def ai_roadmap(technology: str = Query(...)):
    """Assemble a customized week-by-week technical scheduling roadmap."""
    return AIService.generate_learning_roadmap(technology)


@router.post("/lit-review")
def ai_lit_review(payload: Dict[str, str]):
    """Write an academic literature review statement."""
    topic = payload.get("topic")
    if not topic:
        raise HTTPException(status_code=400, detail="Missing 'topic' in request body.")
    return AIService.generate_literature_review(topic)


@router.post("/summarize")
def ai_summarize_paper(payload: Dict[str, str]):
    """Compress a paper abstract into a bullet list summary."""
    abstract = payload.get("abstract")
    if not abstract:
        raise HTTPException(status_code=400, detail="Missing 'abstract' in request body.")
    return AIService.summarize_paper(abstract)


@router.post("/estimate-difficulty")
def ai_estimate_diff(payload: Dict[str, str]):
    """Estimate implementation difficulty and time based on project title and description."""
    title = payload.get("title", "")
    description = payload.get("description", "")
    if not title:
        raise HTTPException(status_code=400, detail="Missing 'title' in request body.")
    return AIService.estimate_difficulty(title, description)


@router.post("/resume-recommender")
def ai_resume_rec(payload: Dict[str, str]):
    """Evaluate raw resume text and recommend high-impact projects to boost CV relevance."""
    resume_text = payload.get("resume_text", "")
    domain = payload.get("domain", "Full Stack Development")
    if not resume_text:
        raise HTTPException(status_code=400, detail="Missing 'resume_text' in request body.")
    return AIService.recommend_resume_projects(resume_text, domain)
