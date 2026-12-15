import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { portfolio } from "./data/portfolio";
import { fileById, files, type Ctx } from "./files";
import { execute } from "./commands";
import { Breadcrumb, SolutionExplorer, StatusBar, Tabs, TitleBar, Toolbar } from "./components/Chrome";
import { BottomPanel, type Line } from "./components/BottomPanel";
import { FileIcon } from "./components/bits";

const { meta, profile } = portfolio;
const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;

let nextId = 0;
const welcome: Line[] = [
  { id: nextId++, node: <span className="text-vs-dim">{meta.solutionName} Terminal [Version 1.0.0] · {profile.name}</span> },
  { id: nextId++, node: <span className="text-vs-dim">Type <span className="text-syn-method">help</span> to see commands, or tap one below.</span> },
  { id: nextId++, node: "" },
];

export default function App() {
  const [tabs, setTabs] = useState<string[]>(["readme", "engineer", "experience"]);
  const [active, setActive] = useState("readme");
  const [drawer, setDrawer] = useState(false);
  const [panelOpen, setPanelOpen] = useState(isDesktop);
  const [lines, setLines] = useState<Line[]>(welcome);
  const [history, setHistory] = useState<string[]>([]);
  const [focusKey, setFocusKey] = useState(0);
  const [palette, setPalette] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<string[]>([]);

  const openFile = useCallback((id: string) => {
    if (!fileById(id)) return;
    setTabs((t) => (t.includes(id) ? t : [...t, id]));
    setActive(id);
    setDrawer(false);
    editorRef.current?.scrollTo({ top: 0 });
  }, []);

  const closeTab = (id: string) => {
    setTabs((t) => {
      const next = t.filter((x) => x !== id);
      if (id === active) setActive(next[next.length - 1] ?? "");
      return next;
    });
  };

  const runCommand = useCallback((cmd: string) => {
    setPanelOpen(true);
    setFocusKey((k) => k + 1);
    if (cmd.startsWith("__suggest ")) {
      setLines((l) => [...l, { id: nextId++, node: <span className="text-vs-dim">{cmd.slice(10)}</span> }]);
      return;
    }
    const echo: Line = {
      id: nextId++,
      node: <span><span className="text-vs-green">PS {meta.promptPath}&gt;</span> {cmd}</span>,
    };
    const ctx: Ctx = { openFile, runCommand: () => {} };
    const h = cmd.trim() ? [...historyRef.current, cmd] : historyRef.current;
    historyRef.current = h;
    setHistory(h);
    const result = execute(cmd, ctx, h);
    if (result === "clear") setLines([]);
    else {
      const out: Line[] = [echo, ...result.map((node) => ({ id: nextId++, node })), { id: nextId++, node: "" }];
      setLines((l) => [...l, ...out]);
    }
  }, [openFile]);

  const ctx = useMemo<Ctx>(() => ({ openFile, runCommand }), [openFile, runCommand]);

  // Keyboard shortcuts: Ctrl+` terminal, Ctrl+P quick open, F5 run
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "`") { e.preventDefault(); setPanelOpen((p) => !p); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") { e.preventDefault(); setPalette(true); }
      else if (e.key === "F5") { e.preventDefault(); runCommand("dotnet run"); }
      else if (e.key === "Escape") { setPalette(false); setDrawer(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [runCommand]);

  const activeFile = fileById(active);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-vs-bg text-vs-text">
      <TitleBar onMenu={() => setDrawer(true)} onRun={() => runCommand("dotnet run")} onSearch={() => setPalette(true)} />
      <Toolbar onRun={() => runCommand("dotnet run")} />

      <div className="flex min-h-0 flex-1">
        <main className="flex min-w-0 flex-1 flex-col">
          <Tabs tabs={tabs} active={active} onSelect={setActive} onClose={closeTab} />
          {activeFile && <Breadcrumb id={active} />}
          <div ref={editorRef} className="min-h-0 flex-1 overflow-y-auto bg-vs-bg">
            {activeFile ? <div key={active}>{activeFile.render(ctx)}</div> : <EmptyEditor onOpen={openFile} />}
          </div>
          {panelOpen && (
            <BottomPanel lines={lines} history={history} onRun={runCommand} onClose={() => setPanelOpen(false)} focusKey={focusKey} />
          )}
        </main>

        {/* Desktop: docked on the right like Visual Studio */}
        <aside className="hidden w-64 shrink-0 border-l border-black/40 md:block">
          <SolutionExplorer active={active} onOpen={openFile} />
        </aside>
      </div>

      <StatusBar panelOpen={panelOpen} onTogglePanel={() => setPanelOpen((p) => !p)} />

      {/* Mobile: slide-in drawer */}
      {drawer && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setDrawer(false)}>
          <div className="absolute inset-0 bg-black/60" />
          <div className="slide-in absolute inset-y-0 left-0 w-[80%] max-w-xs border-r border-vs-border shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setDrawer(false)} className="absolute top-2 right-2 z-10 rounded p-1 text-vs-dim hover:bg-vs-hover" aria-label="Close">
              <X size={16} />
            </button>
            <SolutionExplorer active={active} onOpen={openFile} />
          </div>
        </div>
      )}

      {palette && <QuickOpen onClose={() => setPalette(false)} onOpen={openFile} />}
    </div>
  );
}

function EmptyEditor({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-vs-dim">
      <p>No file open.</p>
      <button onClick={() => onOpen("readme")} className="rounded border border-vs-border px-3 py-1.5 hover:border-vs-accent hover:text-white">
        Open README.md
      </button>
    </div>
  );
}

function QuickOpen({ onClose, onOpen }: { onClose: () => void; onOpen: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const results = files.filter((f) => `${f.folder ?? ""}/${f.name} ${f.aliases.join(" ")}`.toLowerCase().includes(q.toLowerCase()));
  const pick = (id?: string) => { if (id) { onOpen(id); onClose(); } };
  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-black/40 px-3 pt-16" onClick={onClose}>
      <div className="fade-in h-fit w-full max-w-lg overflow-hidden rounded-lg border border-vs-border bg-vs-panel shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-vs-border px-3">
          <Search size={15} className="text-vs-dim" />
          <input autoFocus value={q} placeholder="Go to file…" spellCheck={false}
                 onChange={(e) => { setQ(e.target.value); setSel(0); }}
                 onKeyDown={(e) => {
                   if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
                   if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
                   if (e.key === "Enter") pick(results[sel]?.id);
                 }}
                 className="h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-vs-dim" />
        </div>
        <ul className="max-h-80 overflow-y-auto py-1">
          {results.map((f, i) => (
            <li key={f.id}>
              <button onMouseEnter={() => setSel(i)} onClick={() => pick(f.id)}
                      className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-[13px] ${i === sel ? "bg-vs-select text-white" : ""}`}>
                <FileIcon name={f.name} /> {f.name}
                {f.folder && <span className="ml-auto text-xs text-vs-dim">{f.folder}</span>}
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="px-3 py-2 text-sm text-vs-dim">No matching files</li>}
        </ul>
      </div>
    </div>
  );
}
