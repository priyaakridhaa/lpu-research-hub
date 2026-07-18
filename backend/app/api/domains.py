from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.models import Domain, Project, ResearchTopic
from app.schemas.schemas import DomainResponse, DomainDetailResponse

router = APIRouter(prefix="/domains", tags=["Domains"])


@router.get("", response_model=List[DomainResponse])
def get_domains(db: Session = Depends(get_db)):
    """List all 20 technical domains."""
    return db.query(Domain).all()


@router.get("/{slug}", response_model=DomainDetailResponse)
def get_domain_by_slug(slug: str, db: Session = Depends(get_db)):
    """Retrieve full details of a specific domain by slug, including projects and research papers."""
    domain = db.query(Domain).filter(Domain.slug == slug).first()
    if not domain:
        raise HTTPException(
            status_code=404,
            detail=f"Domain with slug '{slug}' not found."
        )
    
    # Pre-bind related fields so SQLAlchemy serialization works cleanly
    projects = db.query(Project).filter(Project.domain_id == domain.id, Project.approved == True).all()
    for p in projects:
        p.domain_name = domain.name
        
    topics = db.query(ResearchTopic).filter(ResearchTopic.domain_id == domain.id, ResearchTopic.approved == True).all()
    for t in topics:
        t.domain_name = domain.name

    domain.projects = projects
    domain.research_topics = topics
    return domain
