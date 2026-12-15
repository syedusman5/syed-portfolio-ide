import type { ReactNode } from "react";
import { portfolio } from "./data/portfolio";
import { files, findFile, type Ctx } from "./files";
import { hashOf } from "./components/bits";

const { profile, contact, skills, experience, projects, meta } = portfolio;

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-syn-prop underline underline-offset-2 hover:text-white">
    {children}
  </a>
);
const Dim = ({ children }: { children: ReactNode }) => <span className="text-vs-dim">{children}</span>;
const Ok = ({ children }: { children: ReactNode }) => <span className="text-vs-green">{children}</span>;
const Err = ({ children }: { children: ReactNode }) => <span className="text-[#f48771]">{children}</span>;

export type Result = ReactNode[] | "clear";

interface Command {
  desc: string;
  usage?: string;
  run: (args: string[], ctx: Ctx, history: string[]) => Result;
}

const openUrl = (url?: string) => url && window.open(url, url.startsWith("http") ? "_blank" : "_self");

export const commands: Record<string, Command> = {
  help: {
    desc: "List available commands",
    run: () => [
      <Dim>Available commands:</Dim>,
      ...Object.entries(commands)
        .filter(([, c]) => c.desc)
        .map(([name, c]) => (
          <span>
            <span className="inline-block w-28 text-syn-method">{c.usage ?? name}</span>
            <Dim>{c.desc}</Dim>
          </span>
        )),
      <Dim>Tip: ↑/↓ for history, Tab to autocomplete.</Dim>,
    ],
  },
  whoami: {
    desc: "Who is this?",
    run: () => [
      <span className="font-bold text-white">{profile.name} — {profile.title}</span>,
      profile.tagline,
      <Dim>{profile.location} · {profile.timezone}{profile.openToWork ? " · open to work" : ""}</Dim>,
    ],
  },
  about: {
    desc: "Short summary",
    run: (_a, ctx) => {
      ctx.openFile("engineer");
      return profile.summary;
    },
  },
  skills: {
    desc: "Tech stack by category",
    run: () =>
      skills.map((g) => (
        <span>
          <span className="inline-block w-28 text-vs-accent">{g.group}</span>
          {g.items.join(", ")}
        </span>
      )),
  },
  experience: {
    desc: "Work history (git log)",
    run: () =>
      experience.map((e, i) => (
        <span>
          <span className="text-syn-hash">{hashOf(e.company + e.role + e.start)}</span>
          {i === 0 && <span className="text-syn-type"> (HEAD -&gt; main)</span>} {e.role} @ {e.company} <Dim>({e.start} – {e.end})</Dim>
        </span>
      )),
  },
  projects: {
    desc: "List projects",
    run: () =>
      projects.length
        ? [
            ...projects.map((p) => (
              <span>
                <span className="inline-block w-36 text-syn-method">{p.slug}</span>
                {p.name} <Dim>[{p.stack.slice(0, 3).join(", ")}]</Dim>
              </span>
            )),
            <Dim>Run `open &lt;name&gt;` to view one.</Dim>,
          ]
        : [<Dim>No projects yet. Stay tuned.</Dim>],
  },
  open: {
    desc: "Open a file or project",
    usage: "open <file>",
    run: (args, ctx) => {
      const f = findFile(args.join(" "));
      if (!f) return [<Err>File not found: {args.join(" ") || "(empty)"}</Err>, <Dim>Try `ls`.</Dim>];
      ctx.openFile(f.id);
      return [<Ok>Opened {f.folder ? `${f.folder}/` : ""}{f.name}</Ok>];
    },
  },
  ls: {
    desc: "List solution files",
    run: () => files.map((f) => <span className={f.folder ? "text-syn-type" : ""}>{f.folder ? `${f.folder}/` : ""}{f.name}</span>),
  },
  contact: {
    desc: "How to reach me",
    run: () => [
      <span>email&nbsp;&nbsp;&nbsp;&nbsp;<A href={`mailto:${contact.email}`}>{contact.email}</A></span>,
      contact.github && <span>github&nbsp;&nbsp;&nbsp;<A href={contact.github}>{contact.github}</A></span>,
      contact.linkedin && <span>linkedin&nbsp;<A href={contact.linkedin}>{contact.linkedin}</A></span>,
      contact.resumeUrl && <span>resume&nbsp;&nbsp;&nbsp;<A href={contact.resumeUrl}>download</A></span>,
    ].filter(Boolean) as ReactNode[],
  },
  resume: {
    desc: "Open my resume",
    run: () => {
      if (!contact.resumeUrl) return [<Dim>Resume coming soon. Use `contact` meanwhile.</Dim>];
      openUrl(contact.resumeUrl);
      return [<Ok>Opening resume…</Ok>];
    },
  },
  "dotnet run": {
    desc: "",
    run: () => [
      <Dim>Building {meta.projectName}…</Dim>,
      <Ok>Build succeeded. 0 Warning(s) 0 Error(s)</Ok>,
      <span><span className="text-vs-green">info</span>: Now listening on: <span className="text-syn-prop">https://{profile.name.toLowerCase()}.dev</span></span>,
      <span><span className="text-vs-green">info</span>: Application started. Ready for interviews.</span>,
    ],
  },
  sudo: {
    desc: "",
    run: (args) => {
      if (args.join(" ") === "hire-me") {
        setTimeout(() => openUrl(`mailto:${contact.email}?subject=${encodeURIComponent("Let's talk")}`), 600);
        return [<Ok>[sudo] permission granted. Opening mail client…</Ok>];
      }
      return [<Err>{profile.name.toLowerCase()} is not in the sudoers file. Try `sudo hire-me`.</Err>];
    },
  },
  history: { desc: "Show command history", run: (_a, _c, h) => h.map((c, i) => <span><Dim>{String(i + 1).padStart(3)}</Dim>  {c}</span>) },
  date: { desc: "", run: () => [new Date().toString()] },
  echo: { desc: "", run: (args) => [args.join(" ")] },
  clear: { desc: "Clear the terminal", run: () => "clear" },
  cls: { desc: "", run: () => "clear" },
};

/** Aliases that map to another command */
const alias: Record<string, string> = { cat: "open", code: "open", exp: "experience", hire: "contact", email: "contact", "?": "help" };

export function execute(input: string, ctx: Ctx, history: string[]): Result {
  const raw = input.trim();
  if (!raw) return [];
  if (commands[raw.toLowerCase()]) return commands[raw.toLowerCase()].run([], ctx, history);
  const [head, ...args] = raw.split(/\s+/);
  const name = alias[head.toLowerCase()] ?? head.toLowerCase();
  const cmd = commands[name];
  if (!cmd) {
    const f = findFile(raw);
    if (f) return commands.open.run([raw], ctx, history);
    return [<Err>'{head}' is not recognized as a command. Type `help`.</Err>];
  }
  return cmd.run(args, ctx, history);
}

export function complete(partial: string) {
  const p = partial.toLowerCase();
  const pool = [...Object.keys(commands), ...files.flatMap((f) => [`open ${f.aliases[0]}`])];
  return pool.filter((c) => c.startsWith(p));
}
