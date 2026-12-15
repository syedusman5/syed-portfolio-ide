import { portfolio } from "../data/portfolio";

const ext: Record<string, { label: string; cls: string }> = {
  cs: { label: "C#", cls: "text-[#b392f0]" },
  json: { label: "{}", cls: "text-[#e5c07b]" },
  log: { label: "≡", cls: "text-[#89d185]" },
  md: { label: "M↓", cls: "text-[#61afef]" },
  http: { label: "⇄", cls: "text-[#4ec9b0]" },
  pdf: { label: "PDF", cls: "text-[#f48771]" },
};

export function FileIcon({ name }: { name: string }) {
  const e = ext[name.split(".").pop() ?? ""] ?? { label: "•", cls: "text-vs-dim" };
  return (
    <span className={`inline-flex w-6 shrink-0 justify-center font-mono text-[10px] font-bold ${e.cls}`}>{e.label}</span>
  );
}

export function Logo({ size = 22 }: { size?: number }) {
  const { logoImage, logoText } = portfolio.meta;
  if (logoImage) return <img src={logoImage} alt="" width={size} height={size} className="rounded-[5px]" />;
  return (
    <span
      style={{ width: size, height: size }}
      className="inline-flex shrink-0 items-center justify-center rounded-[5px] bg-vs-violet font-mono text-[10px] font-bold text-white"
    >
      {logoText}
    </span>
  );
}

export function initials() {
  const { initials, name } = portfolio.profile;
  return initials || name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

export function Avatar({ className = "" }: { className?: string }) {
  const { avatar, name } = portfolio.profile;
  if (avatar) return <img src={avatar} alt={name} className={`object-cover ${className}`} />;
  return (
    <div className={`flex items-center justify-center bg-gradient-to-br from-vs-violet to-[#2d1b4e] font-mono font-bold text-white ${className}`}>
      {initials()}
    </div>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-vs-border bg-vs-toolbar px-2 py-0.5 font-mono text-[11px] text-vs-text">
      {children}
    </span>
  );
}

/** Short fake commit hash derived from a string, stable across renders */
export function hashOf(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}
