import { portfolio } from "../data/portfolio";
import { Chip, hashOf } from "../components/bits";

/** Experience.log — career history rendered as `git log --graph` */
export default function ExperienceLog() {
  const { experience, meta } = portfolio;
  return (
    <div className="fade-in px-4 py-5 font-mono text-[12.5px] sm:px-10 sm:text-[13px]">
      <p className="mb-5 text-vs-dim">
        <span className="text-vs-green">PS {meta.promptPath}&gt;</span> git log --graph --decorate career
      </p>

      <ol className="relative">
        {experience.map((e, i) => (
          <li key={e.company + e.start} className="relative pb-8 pl-7 last:pb-2">
            {i < experience.length - 1 && <span className="absolute top-3 bottom-0 left-[5px] w-px bg-vs-violet" />}
            <span className="absolute top-1.5 left-0 h-[11px] w-[11px] rounded-full border-2 border-vs-accent bg-vs-bg" />

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-syn-hash">commit {hashOf(e.company + e.role + e.start)}</span>
              {i === 0 && (
                <span className="text-syn-type">
                  (<span className="font-bold">HEAD -&gt; main</span>)
                </span>
              )}
            </div>
            <div className="mt-1 text-vs-dim">
              Date:&nbsp;&nbsp;&nbsp;{e.start} — {e.end}
              {e.location && <span className="hidden sm:inline">&nbsp;&nbsp;·&nbsp;&nbsp;{e.location}</span>}
            </div>

            <div className="mt-3 rounded-lg border border-vs-border bg-vs-panel p-4">
              <div className="font-sans text-base font-semibold text-white">
                {e.role} <span className="font-normal text-vs-dim">@</span> <span className="text-vs-accent">{e.company}</span>
              </div>
              <ul className="mt-2 space-y-1.5 font-sans text-sm leading-relaxed text-vs-text">
                {e.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-vs-green">+</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              {e.tech && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {e.tech.map((t) => <Chip key={t}>{t}</Chip>)}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
