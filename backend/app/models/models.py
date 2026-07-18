from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.database import Base


class Role(Base):
    __tablename__ = "roles"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), unique=True, nullable=False)  # 'student', 'faculty', 'admin'

    users = relationship("User", back_populates="role")


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(100), unique=True, index=True, nullable=False)
    password_hash = Column(String(100), nullable=False)
    full_name = Column(String(100), nullable=False)
    role_id = Column(Integer, ForeignKey("roles.id"), nullable=False)
    
    # Student profile details
    department = Column(String(100), nullable=True)
    semester = Column(Integer, nullable=True)
    skills = Column(Text, nullable=True)  # Comma-separated or JSON
    interests = Column(Text, nullable=True)  # Comma-separated or JSON
    career_goal = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)

    role = relationship("Role", back_populates="users")
    bookmarks = relationship("Bookmark", back_populates="user", cascade="all, delete-orphan")
    submissions = relationship("Submission", back_populates="user", cascade="all, delete-orphan", foreign_keys="[Submission.user_id]")
    comments = relationship("Comment", back_populates="user", cascade="all, delete-orphan")
    notifications = relationship("Notification", back_populates="user", cascade="all, delete-orphan")
    recommendations = relationship("Recommendation", back_populates="user", cascade="all, delete-orphan")


class Domain(Base):
    __tablename__ = "domains"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, index=True, nullable=False)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    overview = Column(Text, nullable=False)
    required_skills = Column(Text, nullable=True)  # Comma separated
    careers = Column(Text, nullable=True)  # Comma separated
    trends = Column(Text, nullable=True)  # Comma separated

    projects = relationship("Project", back_populates="domain", cascade="all, delete-orphan")
    research_topics = relationship("ResearchTopic", back_populates="domain", cascade="all, delete-orphan")


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    domain_id = Column(Integer, ForeignKey("domains.id"), nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    abstract = Column(Text, nullable=False)
    difficulty = Column(String(50), nullable=False)  # 'Beginner', 'Intermediate', 'Advanced'
    skills_required = Column(Text, nullable=True)  # Comma separated
    tech_stack = Column(Text, nullable=True)  # Comma separated
    architecture_diagram = Column(Text, nullable=True)  # Mermaid diagram string
    learning_outcomes = Column(Text, nullable=True)
    features = Column(Text, nullable=True)  # JSON or bullet-separated
    steps = Column(Text, nullable=True)  # HTML or details text
    timeline = Column(String(100), nullable=True)  # e.g., '6 Weeks'
    resume_value = Column(Text, nullable=True)
    industry_relevance = Column(Text, nullable=True)
    mentor_name = Column(String(100), nullable=True)
    approved = Column(Boolean, default=True)  # Faculty uploads need admin/auto approval
    created_at = Column(DateTime, default=datetime.utcnow)

    domain = relationship("Domain", back_populates="projects")
    roadmaps = relationship("LearningRoadmap", back_populates="project", cascade="all, delete-orphan")
    resources = relationship("Resource", back_populates="project", cascade="all, delete-orphan")
    github_links = relationship("GitHubLink", back_populates="project", cascade="all, delete-orphan")
    datasets = relationship("Dataset", back_populates="project", cascade="all, delete-orphan")
    submissions = relationship("Submission", back_populates="project", cascade="all, delete-orphan")
    teams = relationship("Team", back_populates="project", cascade="all, delete-orphan")
    comments = relationship("Comment", back_populates="project", cascade="all, delete-orphan")
    bookmarks = relationship("Bookmark", back_populates="project", cascade="all, delete-orphan")


class ResearchTopic(Base):
    __tablename__ = "research_topics"

    id = Column(Integer, primary_key=True, index=True)
    domain_id = Column(Integer, ForeignKey("domains.id"), nullable=False)
    title = Column(String(200), nullable=False)
    problem_statement = Column(Text, nullable=False)
    motivation = Column(Text, nullable=True)
    research_gap = Column(Text, nullable=True)
    existing_work = Column(Text, nullable=True)
    proposed_solution = Column(Text, nullable=True)
    novelty = Column(Text, nullable=True)
    methodology = Column(Text, nullable=True)
    expected_outcomes = Column(Text, nullable=True)
    metrics = Column(Text, nullable=True)  # Evaluation metrics
    papers = Column(Text, nullable=True)  # Related recent papers
    citations = Column(Text, nullable=True)  # Citation links
    approved = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    domain = relationship("Domain", back_populates="research_topics")
    datasets = relationship("Dataset", back_populates="research_topic", cascade="all, delete-orphan")
    comments = relationship("Comment", back_populates="research_topic", cascade="all, delete-orphan")
    bookmarks = relationship("Bookmark", back_populates="research_topic", cascade="all, delete-orphan")


class LearningRoadmap(Base):
    __tablename__ = "learning_roadmaps"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=False)
    tech_name = Column(String(100), nullable=False)
    steps_json = Column(JSON, nullable=False)  # JSON Array of weekly modules

    project = relationship("Project", back_populates="roadmaps")


class Resource(Base):
    __tablename__ = "resources"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=False)
    title = Column(String(200), nullable=False)
    type = Column(String(50), nullable=False)  # 'pdf', 'youtube', 'doc', 'api', 'book'
    url = Column(String(500), nullable=False)

    project = relationship("Project", back_populates="resources")


class GitHubLink(Base):
    __tablename__ = "github_links"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=False)
    repo_name = Column(String(200), nullable=False)
    repo_url = Column(String(500), nullable=False)
    description = Column(Text, nullable=True)

    project = relationship("Project", back_populates="github_links")


class Dataset(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=True)
    research_topic_id = Column(Integer, ForeignKey("research_topics.id"), nullable=True)
    name = Column(String(200), nullable=False)
    url = Column(String(500), nullable=False)
    description = Column(Text, nullable=True)

    project = relationship("Project", back_populates="datasets")
    research_topic = relationship("ResearchTopic", back_populates="datasets")


class Bookmark(Base):
    __tablename__ = "bookmarks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=True)
    research_topic_id = Column(Integer, ForeignKey("research_topics.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="bookmarks")
    project = relationship("Project", back_populates="bookmarks")
    research_topic = relationship("ResearchTopic", back_populates="bookmarks")


class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    recommended_projects = Column(JSON, nullable=True)
    recommended_topics = Column(JSON, nullable=True)
    roadmap = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="recommendations")


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="notifications")


class Submission(Base):
    __tablename__ = "submissions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=False)
    title = Column(String(200), nullable=False)
    submission_url = Column(String(500), nullable=False)
    status = Column(String(50), default="pending")  # 'pending', 'approved', 'rejected'
    faculty_feedback = Column(Text, nullable=True)
    faculty_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="submissions", foreign_keys=[user_id])
    project = relationship("Project", back_populates="submissions")


class Team(Base):
    __tablename__ = "teams"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=False)
    name = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    members = Column(JSON, nullable=False)  # JSON Array of user objects
    created_at = Column(DateTime, default=datetime.utcnow)

    project = relationship("Project", back_populates="teams")


class Comment(Base):
    __tablename__ = "comments"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=True)
    research_topic_id = Column(Integer, ForeignKey("research_topics.id"), nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="comments")
    project = relationship("Project", back_populates="comments")
    research_topic = relationship("ResearchTopic", back_populates="comments")
