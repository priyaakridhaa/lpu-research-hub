"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type RoleType = "student" | "faculty" | "admin";

export interface UserType {
  id: number;
  email: string;
  full_name: string;
  role_name: RoleType;
  department?: string;
  semester?: number;
  skills?: string;
  interests?: string;
  career_goal?: string;
}

interface AuthContextProps {
  user: UserType | null;
  role: RoleType | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: any) => Promise<boolean>;
  logout: () => void;
  switchMockRole: (newRole: RoleType) => Promise<void>;
  bookmarks: { projects: number[]; research: number[] };
  toggleProjectBookmark: (id: number) => void;
  toggleResearchBookmark: (id: number) => void;
  notifications: any[];
  addNotification: (title: string, msg: string) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

// Seeds credentials defaults
const mockUsers: Record<RoleType, Partial<UserType>> = {
  student: {
    id: 1,
    email: "student@lpu.in",
    full_name: "Rahul Sharma",
    role_name: "student",
    department: "Computer Science & Engineering",
    semester: 6,
    skills: "Python, JavaScript, React, SQL, HTML/CSS",
    interests: "AI, Full-Stack Development, NLP",
    career_goal: "Machine Learning Engineer"
  },
  faculty: {
    id: 2,
    email: "faculty@lpu.in",
    full_name: "Dr. Rajesh Kumar",
    role_name: "faculty",
    department: "Computer Science & Engineering",
    skills: "Machine Learning, Research Methodology, LaTeX, Data Science",
    interests: "Generative AI, Computer Vision",
    career_goal: "Professor & Senior Researcher"
  },
  admin: {
    id: 3,
    email: "admin@lpu.in",
    full_name: "System Administrator",
    role_name: "admin",
    department: "IT Operations",
    skills: "Systems Administration, PostgreSQL, Docker",
    interests: "Platform Security, Analytics",
    career_goal: "Hub Architect"
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [role, setRole] = useState<RoleType | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookmarks, setBookmarks] = useState<{ projects: number[]; research: number[] }>({ projects: [], research: [] });
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    // Load session on startup
    const storedUser = localStorage.getItem("lpu_user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      setRole(parsed.role_name);
    } else {
      // Default to student on first load for a seamless landing experience
      const defaultStudent = mockUsers.student as UserType;
      setUser(defaultStudent);
      setRole("student");
      localStorage.setItem("lpu_user", JSON.stringify(defaultStudent));
    }
    
    // Load local bookmarks mock fallback
    const storedBookmarks = localStorage.getItem("lpu_bookmarks");
    if (storedBookmarks) {
      setBookmarks(JSON.parse(storedBookmarks));
    } else {
      // Seed initial bookmarked project
      const initial = { projects: [1], research: [] };
      setBookmarks(initial);
      localStorage.setItem("lpu_bookmarks", JSON.stringify(initial));
    }

    // Seed mock alerts
    setNotifications([
      { id: 1, title: "Welcome to LPU Research Hub!", message: "Explore the 20 technical domains and use AI recommendation engine to start.", read: false, date: "Just now" }
    ]);
    
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data);
        setRole(data.role_name);
        localStorage.setItem("lpu_user", JSON.stringify(data));
        setLoading(false);
        return true;
      }
    } catch (e) {
      console.warn("Backend unavailable, logging in with mock credentials fallback.");
    }

    // Mock Login Matcher
    let matchRole: RoleType | null = null;
    if (email.includes("student")) matchRole = "student";
    else if (email.includes("faculty")) matchRole = "faculty";
    else if (email.includes("admin")) matchRole = "admin";
    
    if (matchRole && password === "password") {
      const mockUserData = mockUsers[matchRole] as UserType;
      setUser(mockUserData);
      setRole(matchRole);
      localStorage.setItem("lpu_user", JSON.stringify(mockUserData));
      setLoading(false);
      return true;
    }
    setLoading(false);
    return false;
  };

  const signup = async (userData: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data);
        setRole(data.role_name);
        localStorage.setItem("lpu_user", JSON.stringify(data));
        setLoading(false);
        return true;
      }
    } catch (e) {
      console.warn("Backend unavailable during signup, using client state save.");
    }
    
    // Client-only mock signup success
    const newMockUser = {
      id: Math.floor(Math.random() * 1000) + 10,
      email: userData.email,
      full_name: userData.full_name,
      role_name: userData.role_name as RoleType,
      department: userData.department,
      semester: userData.semester,
      skills: userData.skills,
      interests: userData.interests,
      career_goal: userData.career_goal
    };
    setUser(newMockUser);
    setRole(newMockUser.role_name);
    localStorage.setItem("lpu_user", JSON.stringify(newMockUser));
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    setRole(null);
    localStorage.removeItem("lpu_user");
  };

  const switchMockRole = async (newRole: RoleType) => {
    setLoading(true);
    const mockData = mockUsers[newRole] as UserType;
    
    // Attempt profile fetch from backend if active
    try {
      const response = await fetch(`http://localhost:8000/api/auth/profile/${mockData.id}`);
      if (response.ok) {
        const data = await response.json();
        setUser(data);
        setRole(data.role_name);
        localStorage.setItem("lpu_user", JSON.stringify(data));
        setLoading(false);
        return;
      }
    } catch (e) {
      // Backend offline fallback
    }

    setUser(mockData);
    setRole(newRole);
    localStorage.setItem("lpu_user", JSON.stringify(mockData));
    setLoading(false);
  };

  const toggleProjectBookmark = (id: number) => {
    let updated: number[];
    if (bookmarks.projects.includes(id)) {
      updated = bookmarks.projects.filter(pId => pId !== id);
    } else {
      updated = [...bookmarks.projects, id];
    }
    const newB = { ...bookmarks, projects: updated };
    setBookmarks(newB);
    localStorage.setItem("lpu_bookmarks", JSON.stringify(newB));
    
    // Sync to backend asynchronously if user session exists
    if (user) {
      fetch(`http://localhost:8000/api/projects/${id}/bookmark?user_id=${user.id}`, { method: "POST" })
        .catch(() => {});
    }
  };

  const toggleResearchBookmark = (id: number) => {
    let updated: number[];
    if (bookmarks.research.includes(id)) {
      updated = bookmarks.research.filter(tId => tId !== id);
    } else {
      updated = [...bookmarks.research, id];
    }
    const newB = { ...bookmarks, research: updated };
    setBookmarks(newB);
    localStorage.setItem("lpu_bookmarks", JSON.stringify(newB));
    
    // Sync to backend asynchronously
    if (user) {
      fetch(`http://localhost:8000/api/research/${id}/bookmark?user_id=${user.id}`, { method: "POST" })
        .catch(() => {});
    }
  };

  const addNotification = (title: string, msg: string) => {
    setNotifications(prev => [
      { id: Date.now(), title, message: msg, read: false, date: "Just now" },
      ...prev
    ]);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loading,
        login,
        signup,
        logout,
        switchMockRole,
        bookmarks,
        toggleProjectBookmark,
        toggleResearchBookmark,
        notifications,
        addNotification
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
