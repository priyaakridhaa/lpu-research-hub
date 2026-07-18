from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.models import ResearchTopic, Domain, Bookmark, Comment, User, Dataset
from app.schemas.schemas import ResearchTopicResponse, ResearchTopicDetailResponse, ResearchTopicCreate, CommentCreate, CommentResponse

router = APIRouter(prefix="/research", tags=["Research"])


@router.get("", response_model=List[ResearchTopicResponse])
def get_research_topics(
    domain_id: Optional[int] = None,
    domain_slug: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(ResearchTopic).filter(ResearchTopic.approved == True)

    if domain_id:
        query = query.filter(ResearchTopic.domain_id == domain_id)
    elif domain_slug:
        domain = db.query(Domain).filter(Domain.slug == domain_slug).first()
        if domain:
            query = query.filter(ResearchTopic.domain_id == domain.id)

    if search:
        search_filter = f"%{search}%"
        query = query.filter(
            (ResearchTopic.title.ilike(search_filter)) | 
            (ResearchTopic.problem_statement.ilike(search_filter)) | 
            (ResearchTopic.proposed_solution.ilike(search_filter))
        )

    topics = query.all()
    for t in topics:
        t.domain_name = t.domain.name
    return topics


@router.post("", response_model=ResearchTopicResponse, status_code=status.HTTP_201_CREATED)
def create_research_topic(topic_in: ResearchTopicCreate, db: Session = Depends(get_db)):
    domain = db.query(Domain).filter(Domain.id == topic_in.domain_id).first()
    if not domain:
        raise HTTPException(status_code=404, detail="Domain not found.")

    new_topic = ResearchTopic(**topic_in.model_dump())
    db.add(new_topic)
    db.commit()
    db.refresh(new_topic)

    new_topic.domain_name = domain.name
    return new_topic


@router.get("/{id}", response_model=ResearchTopicDetailResponse)
def get_research_topic_by_id(id: int, db: Session = Depends(get_db)):
    topic = db.query(ResearchTopic).filter(ResearchTopic.id == id).first()
    if not topic:
        raise HTTPException(status_code=404, detail="Research topic not found.")

    comments = []
    for c in topic.comments:
        user = db.query(User).filter(User.id == c.user_id).first()
        user_name = user.full_name if user else "Unknown User"
        comments.append({
            "id": c.id,
            "user_id": c.user_id,
            "user_name": user_name,
            "research_topic_id": c.research_topic_id,
            "content": c.content,
            "created_at": c.created_at
        })

    topic.domain_name = topic.domain.name
    topic.comments_list = comments
    return topic


@router.post("/{id}/bookmark")
def toggle_bookmark(id: int, user_id: int = Query(...), db: Session = Depends(get_db)):
    bookmark = db.query(Bookmark).filter(
        Bookmark.user_id == user_id, 
        Bookmark.research_topic_id == id
    ).first()

    if bookmark:
        db.delete(bookmark)
        db.commit()
        return {"status": "unbookmarked"}
    else:
        new_bookmark = Bookmark(user_id=user_id, research_topic_id=id)
        db.add(new_bookmark)
        db.commit()
        return {"status": "bookmarked"}


@router.post("/{id}/comments", response_model=CommentResponse)
def add_comment(id: int, comment_in: CommentCreate, user_id: int = Query(...), db: Session = Depends(get_db)):
    topic = db.query(ResearchTopic).filter(ResearchTopic.id == id).first()
    if not topic:
        raise HTTPException(status_code=404, detail="Research topic not found.")

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")

    comment = Comment(
        research_topic_id=id,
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
