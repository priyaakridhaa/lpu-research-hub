from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Any
from datetime import datetime


# Role Schemas
class RoleBase(BaseModel):
    name: str


class RoleResponse(RoleBase):
    id: int

    class Config:
        from_attributes = True


# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    department: Optional[str] = None
    semester: Optional[int] = None
    skills: Optional[str] = None
    interests: Optional[str] = None
    career_goal: Optional[str] = None


class UserCreate(UserBase):
    password: str
    role_name: str = "student"  # 'student', 'faculty', 'admin'


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(UserBase):
    id: int
    role_name: str
    created_at: datetime

    class Config:
        from_attributes = True


# Resource Schemas
class ResourceBase(BaseModel):
    title: str
    type: str  # 'pdf', 'youtube', 'doc', 'api', 'book'
    url: str


class ResourceResponse(ResourceBase):
    id: int
    project_id: int

    class Config:
        from_attributes = True


# GitHubLink Schemas
class GitHubLinkBase(BaseModel):
    repo_name: str
    repo_url: str
    description: Optional[str] = None


class GitHubLinkResponse(GitHubLinkBase):
    id: int
    project_id: int

    class Config:
        from_attributes = True


# Dataset Schemas
class DatasetBase(BaseModel):
    name: str
    url: str
    description: Optional[str] = None


class DatasetResponse(DatasetBase):
    id: int
    project_id: Optional[int] = None
    research_topic_id: Optional[int] = None

    class Config:
        from_attributes = True


# Roadmap Schemas
class LearningRoadmapResponse(BaseModel):
    id: int
    project_id: int
    tech_name: str
    steps_json: List[Any]

    class Config:
        from_attributes = True


# Comment Schemas
class CommentBase(BaseModel):
    content: str


class CommentCreate(CommentBase):
    project_id: Optional[int] = None
    research_topic_id: Optional[int] = None


class CommentResponse(CommentBase):
    id: int
    user_id: int
    user_name: str
    project_id: Optional[int] = None
    research_topic_id: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True


# Submission Schemas
class SubmissionCreate(BaseModel):
    project_id: int
    title: str
    submission_url: str


class SubmissionUpdate(BaseModel):
    status: str  # 'approved', 'rejected'
    faculty_feedback: Optional[str] = None


class SubmissionResponse(BaseModel):
    id: int
    user_id: int
    user_name: str
    project_id: int
    project_title: str
    title: str
    submission_url: str
    status: str
    faculty_feedback: Optional[str] = None
    faculty_id: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True


# Team Schemas
class TeamCreate(BaseModel):
    project_id: int
    name: str
    description: Optional[str] = None
    members: List[Any]


class TeamResponse(TeamCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# Project Schemas
class ProjectBase(BaseModel):
    title: str
    description: str
    abstract: str
    difficulty: str  # 'Beginner', 'Intermediate', 'Advanced'
    skills_required: Optional[str] = None
    tech_stack: Optional[str] = None
    architecture_diagram: Optional[str] = None
    learning_outcomes: Optional[str] = None
    features: Optional[str] = None
    steps: Optional[str] = None
    timeline: Optional[str] = None
    resume_value: Optional[str] = None
    industry_relevance: Optional[str] = None
    mentor_name: Optional[str] = None


class ProjectCreate(ProjectBase):
    domain_id: int


class ProjectResponse(ProjectBase):
    id: int
    domain_id: int
    domain_name: str
    created_at: datetime

    class Config:
        from_attributes = True


class ProjectDetailResponse(ProjectResponse):
    resources: List[ResourceResponse] = []
    github_links: List[GitHubLinkResponse] = []
    datasets: List[DatasetResponse] = []
    roadmaps: List[LearningRoadmapResponse] = []
    comments: List[CommentResponse] = []
    teams: List[TeamResponse] = []

    class Config:
        from_attributes = True


# ResearchTopic Schemas
class ResearchTopicBase(BaseModel):
    title: str
    problem_statement: str
    motivation: Optional[str] = None
    research_gap: Optional[str] = None
    existing_work: Optional[str] = None
    proposed_solution: Optional[str] = None
    novelty: Optional[str] = None
    methodology: Optional[str] = None
    expected_outcomes: Optional[str] = None
    metrics: Optional[str] = None
    papers: Optional[str] = None
    citations: Optional[str] = None


class ResearchTopicCreate(ResearchTopicBase):
    domain_id: int


class ResearchTopicResponse(ResearchTopicBase):
    id: int
    domain_id: int
    domain_name: str
    created_at: datetime

    class Config:
        from_attributes = True


class ResearchTopicDetailResponse(ResearchTopicResponse):
    datasets: List[DatasetResponse] = []
    comments: List[CommentResponse] = []

    class Config:
        from_attributes = True


# Domain Schemas
class DomainBase(BaseModel):
    name: str
    slug: str
    overview: str
    required_skills: Optional[str] = None
    careers: Optional[str] = None
    trends: Optional[str] = None


class DomainResponse(DomainBase):
    id: int

    class Config:
        from_attributes = True


class DomainDetailResponse(DomainResponse):
    projects: List[ProjectResponse] = []
    research_topics: List[ResearchTopicResponse] = []

    class Config:
        from_attributes = True


# Bookmark Schemas
class BookmarkCreate(BaseModel):
    project_id: Optional[int] = None
    research_topic_id: Optional[int] = None


class BookmarkResponse(BaseModel):
    id: int
    user_id: int
    project_id: Optional[int] = None
    research_topic_id: Optional[int] = None
    project_title: Optional[str] = None
    research_title: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


# Recommendation Schemas
class RecommendationResponse(BaseModel):
    id: int
    user_id: int
    recommended_projects: Optional[Any] = None
    recommended_topics: Optional[Any] = None
    roadmap: Optional[Any] = None
    created_at: datetime

    class Config:
        from_attributes = True


# Notification Schemas
class NotificationResponse(BaseModel):
    id: int
    user_id: int
    title: str
    message: str
    read: bool
    created_at: datetime

    class Config:
        from_attributes = True


# Dashboard Statistics Schemas
class AdminStatsResponse(BaseModel):
    total_users: int
    total_faculty: int
    total_students: int
    total_projects: int
    total_topics: int
    total_downloads: int
    most_viewed_domains: List[Any]
    trending_technologies: List[Any]


# AI Recommendation Input Schema
class AIRecommendationInput(BaseModel):
    semester: int
    skills: str
    languages: str
    career_goal: str
    interested_domain: str
    preferred_difficulty: str
