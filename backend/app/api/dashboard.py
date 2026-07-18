from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from app.database import get_db
from app.models.models import User, Role, Project, ResearchTopic, Bookmark, Submission, Notification, Domain
from app.schemas.schemas import BookmarkResponse, SubmissionResponse, NotificationResponse, AdminStatsResponse, SubmissionUpdate

router = APIRouter(prefix="/dashboard", tags=["Dashboards"])


@router.get("/student/{user_id}")
def get_student_dashboard(user_id: int, db: Session = Depends(get_db)):
    """Fetch student dashboard aggregates, including bookmarked items and submissions."""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Student user not found.")

    # Fetch bookmarks
    bookmarks = db.query(Bookmark).filter(Bookmark.user_id == user_id).all()
    bookmarked_projects = []
    bookmarked_research = []

    for b in bookmarks:
        if b.project_id:
            project = db.query(Project).filter(Project.id == b.project_id).first()
            if project:
                bookmarked_projects.append({
                    "id": project.id,
                    "title": project.title,
                    "difficulty": project.difficulty,
                    "domain_name": project.domain.name
                })
        elif b.research_topic_id:
            topic = db.query(ResearchTopic).filter(ResearchTopic.id == b.research_topic_id).first()
            if topic:
                bookmarked_research.append({
                    "id": topic.id,
                    "title": topic.title,
                    "domain_name": topic.domain.name
                })

    # Fetch submissions
    submissions = db.query(Submission).filter(Submission.user_id == user_id).all()
    submissions_list = []
    for s in submissions:
        project = db.query(Project).filter(Project.id == s.project_id).first()
        submissions_list.append({
            "id": s.id,
            "project_id": s.project_id,
            "project_title": project.title if project else "Unknown Project",
            "title": s.title,
            "submission_url": s.submission_url,
            "status": s.status,
            "faculty_feedback": s.faculty_feedback,
            "created_at": s.created_at
        })

    # Core activity timeline (simulated milestones for user onboarding)
    activity_timeline = [
        {"id": 1, "type": "auth", "label": "Account created successfully", "date": user.created_at.strftime("%Y-%m-%d")},
        {"id": 2, "type": "profile", "label": "Completed profile details", "date": user.created_at.strftime("%Y-%m-%d")}
    ]
    if submissions_list:
        activity_timeline.append({
            "id": 3,
            "type": "submit",
            "label": f"Submitted project: {submissions_list[-1]['project_title']}",
            "date": submissions_list[-1]['created_at'].strftime("%Y-%m-%d")
        })

    return {
        "bookmarked_projects": bookmarked_projects,
        "bookmarked_research": bookmarked_research,
        "submissions": submissions_list,
        "activity_timeline": activity_timeline,
        "profile_completeness": 85 if user.skills and user.interests else 50
    }


@router.get("/faculty/submissions", response_model=List[SubmissionResponse])
def get_faculty_submissions(db: Session = Depends(get_db)):
    """Retrieve all pending and reviewed student project submissions for faculty approval."""
    subs = db.query(Submission).all()
    results = []
    for s in subs:
        student = db.query(User).filter(User.id == s.user_id).first()
        project = db.query(Project).filter(Project.id == s.project_id).first()
        results.append({
            "id": s.id,
            "user_id": s.user_id,
            "user_name": student.full_name if student else "Student",
            "project_id": s.project_id,
            "project_title": project.title if project else "Project",
            "title": s.title,
            "submission_url": s.submission_url,
            "status": s.status,
            "faculty_feedback": s.faculty_feedback,
            "faculty_id": s.faculty_id,
            "created_at": s.created_at
        })
    return results


@router.put("/faculty/submissions/{sub_id}", response_model=SubmissionResponse)
def review_submission(
    sub_id: int, 
    review: SubmissionUpdate, 
    faculty_id: int = Query(...), 
    db: Session = Depends(get_db)
):
    """Approve or reject a submission and supply text feedback."""
    submission = db.query(Submission).filter(Submission.id == sub_id).first()
    if not submission:
        raise HTTPException(status_code=404, detail="Submission not found.")

    submission.status = review.status
    submission.faculty_feedback = review.faculty_feedback
    submission.faculty_id = faculty_id

    # Create automated student notification
    project = db.query(Project).filter(Project.id == submission.project_id).first()
    title = f"Project Submission {review.status.capitalize()}"
    msg = f"Your submission for project '{project.title if project else ''}' has been reviewed by your faculty mentor. Status: {review.status.upper()}."
    
    notification = Notification(
        user_id=submission.user_id,
        title=title,
        message=msg
    )
    db.add(notification)
    db.commit()
    db.refresh(submission)

    student = db.query(User).filter(User.id == submission.user_id).first()
    return {
        "id": submission.id,
        "user_id": submission.user_id,
        "user_name": student.full_name if student else "Student",
        "project_id": submission.project_id,
        "project_title": project.title if project else "Project",
        "title": submission.title,
        "submission_url": submission.submission_url,
        "status": submission.status,
        "faculty_feedback": submission.faculty_feedback,
        "faculty_id": submission.faculty_id,
        "created_at": submission.created_at
    }


@router.get("/admin/stats", response_model=AdminStatsResponse)
def get_admin_stats(db: Session = Depends(get_db)):
    """Aggregate stats for admin overview metrics and visualization structures."""
    total_users = db.query(User).count()
    
    role_student = db.query(Role).filter(Role.name == "student").first()
    role_faculty = db.query(Role).filter(Role.name == "faculty").first()
    
    total_students = db.query(User).filter(User.role_id == role_student.id).count() if role_student else 0
    total_faculty = db.query(User).filter(User.role_id == role_faculty.id).count() if role_faculty else 0
    
    total_projects = db.query(Project).count()
    total_topics = db.query(ResearchTopic).count()
    
    # Static mockup charts representations (Vercel styling needs)
    most_viewed_domains = [
        {"name": "Artificial Intelligence", "views": 1420},
        {"name": "RAG", "views": 1150},
        {"name": "Full Stack Development", "views": 980},
        {"name": "Cyber Security", "views": 850},
        {"name": "Blockchain", "views": 620}
    ]

    trending_technologies = [
        {"name": "LlamaIndex", "count": 28},
        {"name": "Next.js", "count": 22},
        {"name": "Neo4j", "count": 18},
        {"name": "FastAPI", "count": 15},
        {"name": "Solidity", "count": 10}
    ]

    return {
        "total_users": total_users,
        "total_faculty": total_faculty,
        "total_students": total_students,
        "total_projects": total_projects,
        "total_topics": total_topics,
        "total_downloads": 345,  # Simulated download metrics counter
        "most_viewed_domains": most_viewed_domains,
        "trending_technologies": trending_technologies
    }


@router.get("/notifications/{user_id}", response_model=List[NotificationResponse])
def get_notifications(user_id: int, db: Session = Depends(get_db)):
    """Fetch notifications list for student alerts."""
    return db.query(Notification).filter(Notification.user_id == user_id).order_by(Notification.created_at.desc()).all()


@router.put("/notifications/{notif_id}/read")
def read_notification(notif_id: int, db: Session = Depends(get_db)):
    notif = db.query(Notification).filter(Notification.id == notif_id).first()
    if notif:
        notif.read = True
        db.commit()
    return {"status": "ok"}
