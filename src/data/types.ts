// Shapes for everything in portfolio.ts. You normally don't need to edit this file.

export interface Meta {
  /** Text shown in the purple badge (top-left) when no logo image is set */
  logoText: string;
  /** Optional image for the top-left badge, e.g. "./logo.svg" (put the file in /public) */
  logoImage?: string;
  /** Shown as the solution name in the title bar and Solution Explorer */
  solutionName: string;
  /** Shown as the project name (the "Run" button and project node) */
  projectName: string;
  /** Terminal prompt path, e.g. "C:\\gharuda" */
  promptPath: string;
}

export interface Profile {
  name: string;
  /** Optional; generated from the name when empty */
  initials?: string;
  title: string;
  tagline: string;
  location: string;
  timezone: string;
  /** Path to your photo in /public, e.g. "./avatar.jpg". Leave "" for an initials avatar */
  avatar: string;
  openToWork: boolean;
  yearsOfExperience: number;
  /** One paragraph per item */
  summary: string[];
}

export interface Contact {
  email: string;
  phone?: string;
  github?: string;
  linkedin?: string;
  website?: string;
  /** Link to a PDF, e.g. "./resume.pdf" (put it in /public) or a Google Drive link */
  resumeUrl?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Experience {
  company: string;
  role: string;
  /** Free text, e.g. "Jan 2024" */
  start: string;
  /** Free text, e.g. "Present" */
  end: string;
  location?: string;
  highlights: string[];
  tech?: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  /** Unique, lowercase, no spaces. Used as the file name and in `open <slug>` */
  slug: string;
  name: string;
  summary: string;
  status?: "live" | "in-progress" | "archived";
  role?: string;
  year?: string;
  stack: string[];
  highlights: string[];
  /** Request flow, left to right, e.g. ["Angular SPA", "ASP.NET Core API", "PostgreSQL"] */
  architecture?: string[];
  metrics?: Metric[];
  links?: ProjectLink[];
}

export interface Portfolio {
  meta: Meta;
  profile: Profile;
  contact: Contact;
  stats: Stat[];
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
}
