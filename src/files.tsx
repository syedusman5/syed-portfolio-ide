import type { ReactNode } from "react";
import { portfolio } from "./data/portfolio";
import Readme from "./views/Readme";
import { ContactHttp, EngineerCs, SkillsJson } from "./views/CodeViews";
import ExperienceLog from "./views/ExperienceLog";
import ProjectView from "./views/ProjectView";

export interface Ctx {
  openFile: (id: string) => void;
  runCommand: (cmd: string) => void;
}

export interface VFile {
  id: string;
  name: string;
  folder?: "Projects";
  /** Short words used by the terminal: `open skills` */
  aliases: string[];
  render: (ctx: Ctx) => ReactNode;
}

/** All "files" in the solution. Projects are generated from portfolio.projects. */
export const files: VFile[] = [
  { id: "readme", name: "README.md", aliases: ["readme", "home", "start"], render: (ctx) => <Readme ctx={ctx} /> },
  { id: "engineer", name: "Engineer.cs", aliases: ["engineer", "about", "profile"], render: () => <EngineerCs /> },
  { id: "skills", name: "Skills.json", aliases: ["skills", "stack"], render: () => <SkillsJson /> },
  { id: "experience", name: "Experience.log", aliases: ["experience", "exp", "log", "career"], render: () => <ExperienceLog /> },
  ...portfolio.projects.map<VFile>((p) => ({
    id: `project:${p.slug}`,
    name: `${p.slug}.md`,
    folder: "Projects",
    aliases: [p.slug],
    render: () => <ProjectView p={p} />,
  })),
  { id: "contact", name: "Contact.http", aliases: ["contact", "hire"], render: () => <ContactHttp /> },
];

export const fileById = (id: string) => files.find((f) => f.id === id);

export function findFile(query: string) {
  const q = query.toLowerCase().trim();
  return files.find((f) => f.name.toLowerCase() === q || f.aliases.includes(q) || f.name.toLowerCase().startsWith(q));
}
