export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "Mobile & IoT"
  | "Systems & C"
  | "Web3 & Automation";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  date?: string;
  featured?: boolean;
  image?: string;
  metrics: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  access?: "internal" | "public";
  confidentialNote?: string;
  overview: string;
  architecture: string[];
  challenges: string;
}

export type ArchiveCategory = "All" | "App & API" | "Dashboards" | "Web UI";

export interface ArchiveProject {
  id: string;
  title: string;
  category: Exclude<ArchiveCategory, "All">;
  date?: string;
  badges: string[];
  context: string;
  summary: string;
  image: string;
  liveUrl: string;
  repoUrl?: string;
  tags?: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  program: string;
  institution: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issued?: string;
  credentialUrl?: string;
}
