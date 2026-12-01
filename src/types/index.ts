export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Cloud"
  | "DevOps"
  | "Tools"
  | "Languages";

export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
}

export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  location?: string;
  achievements: string[];
  technologies: string[];
  impact: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  challenges: string[];
  clientValue: string;
  category: string;
  platforms: string[];
  githubUrl?: string;
  liveUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  image: string;
  gallery?: string[];
  featured?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  location?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
}

export interface AchievementStat {
  label: string;
  value: number;
  suffix?: string;
  description: string;
}

export interface SocialLink {
  name: string;
  href: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceCity {
  slug: string;
  name: string;
  state: string;
  region: string;
  aliases: string[];
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  market: string;
  approach: string;
  industries: string[];
  faqs: FaqItem[];
  nearby: string[];
  geo: { lat: number; lng: number };
}
