from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.models import Project, Domain, Bookmark, Comment, Submission, Team, User, LearningRoadmap, Resource, GitHubLink, Dataset
from app.schemas.schemas import ProjectResponse, ProjectDetailResponse, ProjectCreate, CommentCreate, CommentResponse, SubmissionCreate, SubmissionResponse, TeamCreate, TeamResponse

router = APIRouter(prefix="/projects", tags=["Projects"])


@router.get("", response_model=List[ProjectResponse])
def get_projects(
    domain_id: Optional[int] = None,
    domain_slug: Optional[str] = None,
    difficulty: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Project).filter(Project.approved == True)

    if domain_id:
        query = query.filter(Project.domain_id == domain_id)
    elif domain_slug:
        domain = db.query(Domain).filter(Domain.slug == domain_slug).first()
        if domain:
            query = query.filter(Project.domain_id == domain.id)

    if difficulty:
        query = query.filter(Project.difficulty == difficulty)

    if search:
        search_filter = f"%{search}%"
        query = query.filter(
            (Project.title.ilike(search_filter)) | 
            (Project.description.ilike(search_filter)) | 
            (Project.tech_stack.ilike(search_filter)) |
            (Project.skills_required.ilike(search_filter))
        )

    projects = query.all()
    for p in projects:
        p.domain_name = p.domain.name
    return projects


@router.post("", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
def create_project(project_in: ProjectCreate, db: Session = Depends(get_db)):
    domain = db.query(Domain).filter(Domain.id == project_in.domain_id).first()
    if not domain:
        raise HTTPException(status_code=404, detail="Domain not found.")

    new_project = Project(**project_in.model_dump())
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    
    # Auto-generate a dummy 4-week learning roadmap for new projects to ensure visual completeness
    dummy_roadmap = LearningRoadmap(
        project_id=new_project.id,
        tech_name=new_project.title,
        steps_json=[
            {"week": 1, "title": "Environment Setup", "desc": f"Configure editor, compilers, and verify initial code imports for {new_project.title}."},
            {"week": 2, "title": "Core Modules Integration", "desc": "Develop essential logic schemas and hook components."},
            {"week": 3, "title": "Interface Design", "desc": "Build forms, cards, navigation flows, and response visualizations."},
            {"week": 4, "title": "Final Testing & Build", "desc": "Write test validations, run audits, and compile production assets."}
        ]
    )
    db.add(dummy_roadmap)
    db.commit()

    new_project.domain_name = domain.name
    return new_project


@router.get("/{id}", response_model=ProjectDetailResponse)
def get_project_by_id(id: int, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")

    # Flatten comments user names
    comments = []
    for c in project.comments:
        user = db.query(User).filter(User.id == c.user_id).first()
        user_name = user.full_name if user else "Unknown User"
        comments.append({
            "id": c.id,
            "user_id": c.user_id,
            "user_name": user_name,
            "project_id": c.project_id,
            "content": c.content,
            "created_at": c.created_at
        })

    project.domain_name = project.domain.name
    project.comments_list = comments
    
    # Standard relation serializations are handled by SQLAlchemy relationship bindings
    return project


@router.post("/{id}/bookmark")
def toggle_bookmark(id: int, user_id: int = Query(...), db: Session = Depends(get_db)):
    bookmark = db.query(Bookmark).filter(
        Bookmark.user_id == user_id, 
        Bookmark.project_id == id
    ).first()

    if bookmark:
        db.delete(bookmark)
        db.commit()
        return {"status": "unbookmarked"}
    else:
        new_bookmark = Bookmark(user_id=user_id, project_id=id)
        db.add(new_bookmark)
        db.commit()
        return {"status": "bookmarked"}


@router.post("/{id}/comments", response_model=CommentResponse)
def add_comment(id: int, comment_in: CommentCreate, user_id: int = Query(...), db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")

    comment = Comment(
        project_id=id,
        user_id=user_id,
        content=comment_in.content
    )
    db.add(comment)
    db.commit()
    db.refresh(comment)

    return {
        "id": comment.id,
        "user_id": comment.user_id,
        "user_name": user.full_name,
        "project_id": comment.project_id,
        "research_topic_id": comment.research_topic_id,
        "content": comment.content,
        "created_at": comment.created_at
    }


@router.post("/{id}/submissions", response_model=SubmissionResponse)
def submit_project(id: int, submission_in: SubmissionCreate, user_id: int = Query(...), db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")

    submission = Submission(
        user_id=user_id,
        project_id=id,
        title=submission_in.title,
        submission_url=submission_in.submission_url,
        status="pending"
    )
    db.add(submission)
    db.commit()
    db.refresh(submission)

    return {
        "id": submission.id,
        "user_id": submission.user_id,
        "user_name": user.full_name,
        "project_id": submission.project_id,
        "project_title": project.title,
        "title": submission.title,
        "submission_url": submission.submission_url,
        "status": submission.status,
        "created_at": submission.created_at
    }


@router.post("/{id}/teams", response_model=TeamResponse)
def create_team(id: int, team_in: TeamCreate, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")

    new_team = Team(
        project_id=id,
        name=team_in.name,
        description=team_in.description,
        members=team_in.members
    )
    db.add(new_team)
    db.commit()
    db.refresh(new_team)
    return new_team
