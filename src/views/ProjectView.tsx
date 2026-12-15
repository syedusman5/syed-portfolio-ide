import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "../data/types";
import { Chip } from "../components/bits";

const statusStyle: Record<NonNullable<Project["status"]>, string> = {
  live: "bg-vs-green/15 text-vs-green",
  "in-progress": "bg-syn-hash/15 text-syn-hash",
  archived: "bg-white/10 text-vs-dim",
};

/** Projects/<slug>.md — markdown preview style */
export default function ProjectView({ p }: { p: Project }) {
  return (
    <article className="fade-in mx-auto max-w-3xl px-5 py-8 sm:px-10">
      <p className="font-mono text-xs text-syn-comment"># Projects/{p.slug}.md</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">{p.name}</h1>
        {p.status && <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusStyle[p.status]}`}>{p.status}</span>}
      </div>
      {(p.role || p.year) && (
        <p className="mt-1 text-sm text-vs-dim">{[p.role, p.year].filter(Boolean).join(" · ")}</p>
      )}
      <p className="mt-4 text-base leading-relaxed text-vs-text">{p.summary}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>

      {p.metrics && p.metrics.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {p.metrics.map((m) => (
            <div key={m.label} className="rounded-lg border border-vs-border bg-vs-panel px-4 py-3">
              <div className="font-mono text-lg font-bold text-white">{m.value}</div>
              <div className="text-xs text-vs-dim">{m.label}</div>
            </div>
          ))}
        </div>
      )}

      {p.architecture && p.architecture.length > 0 && (
        <>
          <h2 className="mt-8 mb-3 border-b border-vs-border pb-1 text-lg font-semibold text-white">## Architecture</h2>
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            {p.architecture.map((node, i) => (
              <div key={node} className="flex flex-col items-center gap-2 sm:flex-row">
                <div className="w-full rounded-md border border-vs-accent/40 bg-vs-violet/15 px-3 py-2 text-center font-mono text-xs text-white sm:w-auto">
                  {node}
                </div>
                {i < p.architecture!.length - 1 && <ArrowRight size={16} className="rotate-90 text-vs-dim sm:rotate-0" />}
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className="mt-8 mb-3 border-b border-vs-border pb-1 text-lg font-semibold text-white">## Highlights</h2>
      <ul className="space-y-2 text-sm leading-relaxed">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-2"><span className="text-vs-accent">-</span>{h}</li>
        ))}
      </ul>

      {p.links && p.links.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {p.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-1.5 rounded-md border border-vs-border bg-vs-toolbar px-3 py-1.5 text-sm hover:border-vs-accent hover:text-white">
              {l.label} <ExternalLink size={13} />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
