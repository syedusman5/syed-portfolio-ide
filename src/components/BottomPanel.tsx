import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, CircleCheck, X } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { complete } from "../commands";

export interface Line {
  id: number;
  node: ReactNode;
}

const { meta, profile } = portfolio;
const QUICK = ["help", "whoami", "skills", "experience", "projects", "contact"];

type Tab = "terminal" | "output" | "errors";

export function BottomPanel({ lines, history, onRun, onClose, focusKey }: {
  lines: Line[]; history: string[]; onRun: (cmd: string) => void; onClose: () => void; focusKey: number;
}) {
  const [tab, setTab] = useState<Tab>("terminal");
  const [value, setValue] = useState("");
  const [hIdx, setHIdx] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines, tab]);

  useEffect(() => {
    if (focusKey > 0) {
      setTab("terminal");
      if (window.matchMedia("(min-width: 768px)").matches) inputRef.current?.focus();
    }
  }, [focusKey]);

  const submit = (cmd: string) => {
    onRun(cmd);
    setValue("");
    setHIdx(null);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit(value);
    else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = hIdx === null ? history.length - 1 : Math.max(0, hIdx - 1);
      setHIdx(i);
      setValue(history[i]);
    } else if (e.key === "ArrowDown" && hIdx !== null) {
      e.preventDefault();
      const i = hIdx + 1;
      if (i >= history.length) { setHIdx(null); setValue(""); } else { setHIdx(i); setValue(history[i]); }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const m = complete(value);
      if (m.length === 1) setValue(m[0] + " ");
      else if (m.length > 1) onRun(`__suggest ${m.join("  ")}`);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      onRun("clear");
    }
  };

  const tabs: [Tab, string][] = [["terminal", "Terminal"], ["output", "Output"], ["errors", "Error List"]];

  return (
    <section className="flex h-[42%] min-h-[220px] shrink-0 flex-col border-t border-vs-border bg-[#181818] md:h-64">
      <div className="flex h-8 shrink-0 items-center gap-1 px-2 text-[12px]">
        {tabs.map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)}
                  className={`px-2 py-1 ${tab === k ? "border-b border-vs-accent text-white" : "text-vs-dim hover:text-white"}`}>
            {label}{k === "errors" && <span className="ml-1 hidden sm:inline">(0)</span>}
          </button>
        ))}
        <button onClick={onClose} className="ml-auto rounded p-1 text-vs-dim hover:bg-vs-hover" aria-label="Close panel">
          <ChevronDown size={15} className="md:hidden" /><X size={14} className="hidden md:block" />
        </button>
      </div>

      {tab === "terminal" && (
        <>
          <div ref={scrollRef} onClick={() => inputRef.current?.focus()}
               className="flex-1 overflow-y-auto px-3 pb-2 font-mono text-[12px] leading-[1.65] sm:text-[12.5px]">
            {lines.map((l) => <div key={l.id} className="break-words whitespace-pre-wrap">{l.node}</div>)}
            <div className="flex items-center">
              <span className="shrink-0 text-vs-green">PS {meta.promptPath}&gt;&nbsp;</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKey}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                enterKeyHint="send"
                aria-label="Terminal input"
                className="min-w-0 flex-1 bg-transparent text-vs-text caret-vs-text outline-none"
              />
            </div>
          </div>
          {/* Quick commands — handy on phones */}
          <div className="no-scrollbar flex shrink-0 gap-1.5 overflow-x-auto border-t border-vs-border/60 px-2 py-1.5">
            {QUICK.map((c) => (
              <button key={c} onClick={() => submit(c)}
                      className="shrink-0 rounded-full border border-vs-border bg-vs-toolbar px-2.5 py-0.5 font-mono text-[11px] text-vs-dim hover:border-vs-accent hover:text-white">
                {c}
              </button>
            ))}
          </div>
        </>
      )}

      {tab === "output" && (
        <div className="flex-1 overflow-y-auto px-3 font-mono text-[12px] leading-[1.7] text-vs-dim">
          <div>Show output from: Build</div>
          <div>Build started: Project: {meta.projectName}, Configuration: Release Any CPU</div>
          <div>{meta.projectName} -&gt; https://{profile.name.toLowerCase()}.dev</div>
          <div className="text-vs-green">========== Build: 1 succeeded, 0 failed, 0 up-to-date, 0 skipped ==========</div>
          <div className="text-vs-green">========== Deploy: 1 succeeded (Vercel) ==========</div>
        </div>
      )}

      {tab === "errors" && (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 text-sm text-vs-dim">
          <CircleCheck size={28} className="text-vs-green" />
          0 errors · 0 warnings · ready to ship
        </div>
      )}
    </section>
  );
}
