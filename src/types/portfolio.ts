export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'Full Stack' | 'Machine Learning' | 'Data Analytics' | 'AI & Cloud';
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  isUpcoming?: boolean;
  featured: boolean;
  features: string[];
  challenges: string[];
  learnings: string[];
  metrics?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export interface Internship {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
  badge?: string;
}

export interface Education {
  institution: string;
  degree: string;
  stream: string;
  period: string;
  cgpa?: string;
  percentage?: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  documentUrl?: string;
  badgeColor: string;
  skillsCovered: string[];
}

export interface Achievement {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  imageUrl?: string;
}

export interface GithubRepo {
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedPrompts?: string[];
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  icon: string;
  description: string;
}
