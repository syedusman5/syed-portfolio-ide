import { useState } from "react";
import {
  ChevronDown, ChevronRight, CircleCheck, FolderClosed, FolderOpen, GitBranch, Menu, Minus, Play,
  Search, Square, SquareTerminal, X, Bell,
} from "lucide-react";
import { portfolio } from "../data/portfolio";
import { files, type VFile } from "../files";
import { FileIcon, Logo } from "./bits";

const { meta, contact, profile } = portfolio;

/* ---------------- Title bar ---------------- */
export function TitleBar({ onMenu, onRun, onSearch }: { onMenu: () => void; onRun: () => void; onSearch: () => void }) {
  const menus = ["File", "Edit", "View", "Git", "Project", "Build", "Debug", "Test", "Tools", "Help"];
  return (
    <header className="flex h-10 shrink-0 items-center gap-1 border-b border-black/40 bg-vs-chrome px-2 text-[12.5px] select-none">
      <button onClick={onMenu} className="rounded p-1.5 text-vs-dim hover:bg-vs-hover md:hidden" aria-label="Open Solution Explorer">
        <Menu size={18} />
      </button>
      <Logo />
      <nav className="ml-2 hidden items-center lg:flex">
        {menus.map((m) => (
          <span key={m} onClick={m === "Debug" ? onRun : m === "Help" ? () => onSearch() : undefined}
                className="cursor-default rounded px-2 py-1 text-[#cccccc] hover:bg-vs-hover">{m}</span>
        ))}
      </nav>
      <button onClick={onSearch}
              className="mx-auto flex min-w-0 items-center gap-2 rounded-md border border-vs-border bg-vs-toolbar px-3 py-1 text-vs-dim hover:border-vs-dim md:w-72">
        <Search size={13} />
        <span className="truncate">{meta.solutionName}</span>
      </button>
      <div className="hidden items-center md:flex">
        <span className="ml-2 flex h-6 w-6 items-center justify-center rounded-full bg-vs-violet text-[10px] font-bold text-white">
          {profile.name[0]}
        </span>
        <span className="ml-3 flex text-vs-dim">
          <Minus size={15} className="mx-2" /><Square size={12} className="mx-2 mt-[2px]" /><X size={15} className="mx-2" />
        </span>
      </div>
    </header>
  );
}

/* ---------------- Toolbar ---------------- */
export function Toolbar({ onRun }: { onRun: () => void }) {
  return (
    <div className="flex h-9 shrink-0 items-center gap-2 border-b border-black/40 bg-vs-toolbar px-2 text-[12px]">
      <span className="hidden rounded border border-vs-border bg-vs-hover/50 px-2 py-0.5 sm:inline">Release</span>
      <span className="hidden rounded border border-vs-border bg-vs-hover/50 px-2 py-0.5 sm:inline">Any CPU</span>
      <button onClick={onRun} className="flex items-center gap-1.5 rounded px-2 py-1 hover:bg-vs-hover">
        <Play size={14} className="fill-vs-green text-vs-green" />
        <span className="font-medium">{meta.projectName}</span>
      </button>
      <a href={`mailto:${contact.email}`}
         className="ml-auto rounded bg-vs-violet px-3 py-1 font-medium text-white hover:bg-vs-purple">
        Hire me
      </a>
    </div>
  );
}

/* ---------------- Solution Explorer ---------------- */
export function SolutionExplorer({ active, onOpen }: { active: string; onOpen: (id: string) => void }) {
  const [projOpen, setProjOpen] = useState(true);
  const top = files.filter((f) => !f.folder);
  const proj = files.filter((f) => f.folder === "Projects");

  const Row = ({ f, depth }: { f: VFile; depth: number }) => (
    <button
      onClick={() => onOpen(f.id)}
      style={{ paddingLeft: depth * 14 + 8 }}
      className={`flex w-full items-center gap-1 py-[3px] pr-2 text-left ${active === f.id ? "bg-vs-select text-white outline outline-1 -outline-offset-1 outline-vs-accent/60" : "hover:bg-vs-hover/60"}`}
    >
      <FileIcon name={f.name} />
      <span className="truncate">{f.name}</span>
    </button>
  );

  return (
    <div className="flex h-full flex-col bg-vs-panel text-[13px]">
      <div className="flex h-9 shrink-0 items-center px-3 text-[11px] font-medium tracking-wide text-vs-dim uppercase">Solution Explorer</div>
      <div className="flex-1 overflow-y-auto pb-4">
        <div className="flex items-center gap-1 px-2 py-[3px] text-white">
          <span className="font-mono text-[11px] text-vs-accent">◆</span> Solution '{meta.solutionName}'
        </div>
        <div className="flex items-center gap-1 py-[3px] pl-5 font-medium">
          <ChevronDown size={14} className="text-vs-dim" />
          <FileIcon name="x.cs" /> {meta.projectName}
        </div>
        {top.filter((f) => f.id !== "contact").map((f) => <Row key={f.id} f={f} depth={2} />)}
        {proj.length > 0 && (
          <>
            <button onClick={() => setProjOpen(!projOpen)} style={{ paddingLeft: 36 }}
                    className="flex w-full items-center gap-1 py-[3px] hover:bg-vs-hover/60">
              {projOpen ? <ChevronDown size={14} className="text-vs-dim" /> : <ChevronRight size={14} className="text-vs-dim" />}
              {projOpen ? <FolderOpen size={15} className="text-[#dcb67a]" /> : <FolderClosed size={15} className="text-[#dcb67a]" />}
              <span className="ml-1">Projects</span>
              <span className="ml-auto pr-1 text-[11px] text-vs-dim">{proj.length}</span>
            </button>
            {projOpen && proj.map((f) => <Row key={f.id} f={f} depth={4} />)}
          </>
        )}
        {top.filter((f) => f.id === "contact").map((f) => <Row key={f.id} f={f} depth={2} />)}
        {contact.resumeUrl && (
          <a href={contact.resumeUrl} target="_blank" rel="noreferrer" style={{ paddingLeft: 36 }}
             className="flex items-center gap-1 py-[3px] hover:bg-vs-hover/60">
            <FileIcon name="Resume.pdf" /> Resume.pdf
          </a>
        )}
      </div>
    </div>
  );
}

/* ---------------- Editor tabs ---------------- */
export function Tabs({ tabs, active, onSelect, onClose }: {
  tabs: string[]; active: string; onSelect: (id: string) => void; onClose: (id: string) => void;
}) {
  return (
    <div className="no-scrollbar flex h-9 shrink-0 overflow-x-auto bg-vs-toolbar">
      {tabs.map((id) => {
        const f = files.find((x) => x.id === id);
        if (!f) return null;
        const on = id === active;
        return (
          <div key={id} onClick={() => onSelect(id)}
               className={`group flex shrink-0 cursor-pointer items-center gap-1 border-r border-black/30 pr-1 pl-2 text-[12.5px] ${on ? "border-t-2 border-t-vs-accent bg-vs-bg text-white" : "border-t-2 border-t-transparent text-vs-dim hover:bg-vs-hover/40"}`}>
            <FileIcon name={f.name} />
            <span>{f.name}</span>
            <button onClick={(e) => { e.stopPropagation(); onClose(id); }} aria-label={`Close ${f.name}`}
                    className={`ml-1 rounded p-0.5 hover:bg-vs-hover ${on ? "opacity-100" : "opacity-100 md:opacity-0 md:group-hover:opacity-100"}`}>
              <X size={13} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Breadcrumb ---------------- */
export function Breadcrumb({ id }: { id: string }) {
  const f = files.find((x) => x.id === id);
  if (!f) return null;
  return (
    <div className="flex h-6 shrink-0 items-center gap-1 border-b border-vs-border/50 bg-vs-bg px-3 text-[11.5px] text-vs-dim">
      <span>{meta.projectName}</span>
      {f.folder && <><ChevronRight size={12} /><span>{f.folder}</span></>}
      <ChevronRight size={12} />
      <span className="text-vs-text">{f.name}</span>
    </div>
  );
}

/* ---------------- Status bar ---------------- */
export function StatusBar({ panelOpen, onTogglePanel }: { panelOpen: boolean; onTogglePanel: () => void }) {
  return (
    <footer className="flex h-6 shrink-0 items-center gap-3 bg-vs-purple px-2 text-[11.5px] text-white select-none"
           >
      <span className="flex items-center gap-1"><CircleCheck size={13} /> Ready</span>
      <span className="hidden items-center gap-1 sm:flex"><GitBranch size={13} /> main</span>
      <button onClick={onTogglePanel} className={`flex items-center gap-1 rounded px-1.5 hover:bg-white/15 ${panelOpen ? "bg-white/15" : ""}`}>
        <SquareTerminal size={13} /> Terminal
      </button>
      <span className="ml-auto hidden md:inline">Build succeeded</span>
      {profile.openToWork && <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-vs-green" /> Available</span>}
      <Bell size={13} className="hidden sm:block" />
    </footer>
  );
}

