import { ArrowRight, Braces, FileText, FolderGit2, GitCommitHorizontal, Mail, MapPin, Send, Terminal } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { Avatar } from "../components/bits";
import type { Ctx } from "../files";

export default function Readme({ ctx }: { ctx: Ctx }) {
  const { profile, stats, projects, contact } = portfolio;

  const actions = [
    { icon: Braces, title: "Engineer.cs", desc: "Who I am, as a C# record", file: "engineer" },
    { icon: GitCommitHorizontal, title: "Experience.log", desc: "Career history as git log", file: "experience" },
    { icon: FolderGit2, title: `Projects (${projects.length})`, desc: "Things I've built and shipped", file: projects[0] ? `project:${projects[0].slug}` : "readme" },
    { icon: Send, title: "Contact.http", desc: "Send a request to hire me", file: "contact" },
  ];

  return (
    <div className="fade-in mx-auto max-w-4xl px-5 py-8 sm:px-10 sm:py-12">
      {/* Hero */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="relative w-fit">
          <Avatar className="h-24 w-24 rounded-2xl text-3xl ring-1 ring-vs-border sm:h-28 sm:w-28" />
          {profile.openToWork && (
            <span className="absolute -right-2 -bottom-2 rounded-full border-2 border-vs-bg bg-vs-green px-2 py-0.5 text-[10px] font-semibold text-black">
              OPEN
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className="font-mono text-xs text-syn-comment">// README.md — welcome</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{profile.name}</h1>
          <p className="mt-1 font-mono text-sm text-vs-accent sm:text-base">{profile.title}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-vs-dim">
            <span className="inline-flex items-center gap-1"><MapPin size={13} /> {profile.location}</span>
            <span>{profile.timezone}</span>
            {profile.openToWork && <span className="text-vs-green">● Available for hire</span>}
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-vs-text">{profile.tagline}</p>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-vs-border bg-vs-panel px-4 py-3">
            <div className="font-mono text-xl font-bold text-white">{s.value}</div>
            <div className="mt-0.5 text-xs text-vs-dim">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Get started */}
      <h2 className="mt-10 mb-3 text-sm font-medium text-vs-dim">Get started</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {actions.map((a) => (
          <button
            key={a.title}
            onClick={() => ctx.openFile(a.file)}
            className="group flex items-center gap-3 rounded-lg border border-transparent bg-vs-panel px-4 py-3 text-left transition hover:border-vs-accent/50 hover:bg-vs-toolbar"
          >
            <a.icon size={20} className="shrink-0 text-vs-accent" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-white">{a.title}</span>
              <span className="block truncate text-xs text-vs-dim">{a.desc}</span>
            </span>
            <ArrowRight size={16} className="text-vs-dim transition group-hover:translate-x-0.5 group-hover:text-white" />
          </button>
        ))}
      </div>

      {/* Terminal hint */}
      <button
        onClick={() => ctx.runCommand("help")}
        className="mt-6 flex w-full items-center gap-3 rounded-lg border border-dashed border-vs-border px-4 py-3 text-left font-mono text-xs text-vs-dim hover:border-vs-accent/60 hover:text-white"
      >
        <Terminal size={16} className="text-vs-green" />
        <span>Prefer the terminal? Type <span className="text-syn-method">help</span> below, or tap here.</span>
      </button>

      {/* Footer links */}
      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-1.5 text-vs-dim hover:text-white"><Mail size={15} /> {contact.email}</a>
        {contact.resumeUrl && (
          <a href={contact.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-vs-dim hover:text-white"><FileText size={15} /> Resume</a>
        )}
      </div>
    </div>
  );
}
