import type { ReactNode } from "react";

type P = { children: ReactNode };

export const Kw = ({ children }: P) => <span className="text-syn-keyword">{children}</span>;
export const Ty = ({ children }: P) => <span className="text-syn-type">{children}</span>;
export const Str = ({ children }: P) => <span className="text-syn-string">{children}</span>;
export const Cm = ({ children }: P) => <span className="text-syn-comment italic">{children}</span>;
export const Num = ({ children }: P) => <span className="text-syn-number">{children}</span>;
export const Prop = ({ children }: P) => <span className="text-syn-prop">{children}</span>;
export const Fn = ({ children }: P) => <span className="text-syn-method">{children}</span>;

/** A string literal that is also a clickable link */
export function StrLink({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel="noreferrer"
      className="text-syn-string underline decoration-dotted underline-offset-4 hover:text-white"
    >
      {children}
    </a>
  );
}

/** Editor surface with line numbers. Each array item is one line. */
export function Code({ lines }: { lines: ReactNode[] }) {
  return (
    <div className="fade-in py-3 font-mono text-[12.5px] leading-6 sm:text-[13px]">
      {lines.map((line, i) => (
        <div key={i} className="flex hover:bg-white/[0.03]">
          <span className="w-9 shrink-0 select-none pr-3 text-right text-vs-line sm:w-12 sm:pr-5">{i + 1}</span>
          <span className="min-w-0 whitespace-pre-wrap break-words pr-4">{line ?? ""}</span>
        </div>
      ))}
    </div>
  );
}
