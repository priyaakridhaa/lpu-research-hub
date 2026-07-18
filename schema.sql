-- -------------------------------------------------------------
-- LPU Research & Project Hub Database Schema (PostgreSQL)
-- -------------------------------------------------------------

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable pgvector if not already enabled
CREATE EXTENSION IF NOT EXISTS "vector";

-- Drop tables if they exist (clean setup)
DROP TABLE IF EXISTS comments CASCADE;
DROP TABLE IF EXISTS teams CASCADE;
DROP TABLE IF EXISTS submissions CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS recommendations CASCADE;
DROP TABLE IF EXISTS bookmarks CASCADE;
DROP TABLE IF EXISTS datasets CASCADE;
DROP TABLE IF EXISTS github_links CASCADE;
DROP TABLE IF EXISTS resources CASCADE;
DROP TABLE IF EXISTS learning_roadmaps CASCADE;
DROP TABLE IF EXISTS research_topics CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS domains CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS roles CASCADE;

-- 1. Roles table
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

-- 2. Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role_id INTEGER REFERENCES roles(id) ON DELETE RESTRICT,
    department VARCHAR(100),
    semester INTEGER,
    skills TEXT,
    interests TEXT,
    career_goal TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Domains table (20 Specialized Streams)
CREATE TABLE domains (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    overview TEXT NOT NULL,
    required_skills TEXT,
    careers TEXT,
    trends TEXT
);

-- 4. Projects table
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    domain_id INTEGER REFERENCES domains(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    abstract TEXT NOT NULL,
    difficulty VARCHAR(50) NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
    skills_required TEXT,
    tech_stack TEXT,
    architecture_diagram TEXT,
    learning_outcomes TEXT,
    features TEXT,
    steps TEXT,
    timeline VARCHAR(100) DEFAULT '6 Weeks',
    resume_value TEXT,
    industry_relevance TEXT,
    mentor_name VARCHAR(100),
    approved BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Research Topics table
CREATE TABLE research_topics (
    id SERIAL PRIMARY KEY,
    domain_id INTEGER REFERENCES domains(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(200) NOT NULL,
    problem_statement TEXT NOT NULL,
    motivation TEXT,
    research_gap TEXT,
    existing_work TEXT,
    proposed_solution TEXT,
    novelty TEXT,
    methodology TEXT,
    expected_outcomes TEXT,
    metrics TEXT,
    papers TEXT,
    citations TEXT,
    approved BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Learning Roadmaps table
CREATE TABLE learning_roadmaps (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    tech_name VARCHAR(100) NOT NULL,
    steps_json JSONB NOT NULL
);

-- 7. Resources table
CREATE TABLE resources (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(200) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('pdf', 'youtube', 'doc', 'api', 'book')),
    url VARCHAR(500) NOT NULL
);

-- 8. GitHub Links table
CREATE TABLE github_links (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    repo_name VARCHAR(200) NOT NULL,
    repo_url VARCHAR(500) NOT NULL,
    description TEXT
);

-- 9. Datasets table
CREATE TABLE datasets (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    research_topic_id INTEGER REFERENCES research_topics(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    url VARCHAR(500) NOT NULL,
    description TEXT,
    CONSTRAINT check_reference CHECK (project_id IS NOT NULL OR research_topic_id IS NOT NULL)
);

-- 10. Bookmarks table
CREATE TABLE bookmarks (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    research_topic_id INTEGER REFERENCES research_topics(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT check_bookmark_target CHECK (project_id IS NOT NULL OR research_topic_id IS NOT NULL),
    UNIQUE(user_id, project_id, research_topic_id)
);

-- 11. Recommendations table (cached user profiles matching)
CREATE TABLE recommendations (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    recommended_projects JSONB,
    recommended_topics JSONB,
    roadmap JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 12. Notifications table
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 13. Submissions table (student project releases uploads)
CREATE TABLE submissions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(200) NOT NULL,
    submission_url VARCHAR(500) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    faculty_feedback TEXT,
    faculty_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 14. Teams table
CREATE TABLE teams (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    members JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 15. Comments table
CREATE TABLE comments (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    research_topic_id INTEGER REFERENCES research_topics(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT check_comment_target CHECK (project_id IS NOT NULL OR research_topic_id IS NOT NULL)
);

-- Index optimization definitions for fast relational search
CREATE INDEX idx_projects_domain ON projects(domain_id);
CREATE INDEX idx_research_topics_domain ON research_topics(domain_id);
CREATE INDEX idx_bookmarks_user ON bookmarks(user_id);
CREATE INDEX idx_notifications_user ON notifications(user_id, read);
CREATE INDEX idx_submissions_user ON submissions(user_id);
CREATE INDEX idx_submissions_status ON submissions(status);
