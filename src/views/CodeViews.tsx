import type { ReactNode } from "react";
import { portfolio } from "../data/portfolio";
import { Cm, Code, Fn, Kw, Num, Prop, Str, StrLink, Ty } from "../components/syntax";

const { profile, contact, skills, meta } = portfolio;
const ns = meta.solutionName;
const cls = profile.name.replace(/[^A-Za-z0-9]/g, "") || "Engineer";

/** Engineer.cs — the profile as a C# record */
export function EngineerCs() {
  const L: ReactNode[] = [
    <><Kw>using</Kw> {ns}.Abstractions;</>,
    "",
    <><Kw>namespace</Kw> {ns};</>,
    "",
    <Cm>/// &lt;summary&gt;</Cm>,
    ...profile.summary.map((s) => <Cm>/// {s}</Cm>),
    <Cm>/// &lt;/summary&gt;</Cm>,
    <><Kw>public sealed record</Kw> <Ty>{cls}</Ty> : <Ty>IBackendEngineer</Ty></>,
    "{",
    <>    <Kw>public string</Kw> <Prop>Name</Prop>     =&gt; <Str>"{profile.name}"</Str>;</>,
    <>    <Kw>public string</Kw> <Prop>Role</Prop>     =&gt; <Str>"{profile.title}"</Str>;</>,
    <>    <Kw>public string</Kw> <Prop>Location</Prop> =&gt; <Str>"{profile.location}"</Str>;</>,
    <>    <Kw>public string</Kw> <Prop>TimeZone</Prop> =&gt; <Str>"{profile.timezone}"</Str>;</>,
    <>    <Kw>public double</Kw> <Prop>Experience</Prop> =&gt; <Num>{profile.yearsOfExperience}</Num>; <Cm>// years</Cm></>,
    <>    <Kw>public bool</Kw>   <Prop>OpenToWork</Prop> =&gt; <Kw>{String(profile.openToWork)}</Kw>;</>,
    "",
    <>    <Kw>public</Kw> <Ty>IReadOnlyList</Ty>&lt;<Kw>string</Kw>&gt; <Prop>Stack</Prop> =&gt;</>,
    <>    [</>,
    ...skills.slice(0, 2).flatMap((g) => g.items).map((s, i, a) => <>        <Str>"{s}"</Str>{i < a.length - 1 ? "," : ""}</>),
    <>    ];</>,
    "",
    <>    <Kw>public</Kw> <Ty>Task</Ty>&lt;<Ty>Offer</Ty>&gt; <Fn>HireAsync</Fn>(<Ty>Company</Ty> company, <Ty>CancellationToken</Ty> ct = <Kw>default</Kw>)</>,
    <>        =&gt; company.<Fn>SendAsync</Fn>(<StrLink href={`mailto:${contact.email}`}>"{contact.email}"</StrLink>, ct);</>,
    "}",
  ];
  return <Code lines={L} />;
}

/** Skills.json */
export function SkillsJson() {
  const L: ReactNode[] = ["{", <>  <Prop>"$schema"</Prop>: <Str>"https://syedusman.dev/skills.schema.json"</Str>,</>];
  skills.forEach((g, gi) => {
    L.push(<>  <Prop>"{g.group.toLowerCase()}"</Prop>: [</>);
    g.items.forEach((it, i) => L.push(<>    <Str>"{it}"</Str>{i < g.items.length - 1 ? "," : ""}</>));
    L.push(`  ]${gi < skills.length - 1 ? "," : ""}`);
  });
  L.push("}");
  return (
    <div>
      <Code lines={L} />
      <div className="border-t border-vs-border px-4 py-5 sm:px-12">
        <p className="mb-3 font-mono text-xs text-syn-comment">// preview</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((g) => (
            <div key={g.group} className="rounded-lg border border-vs-border bg-vs-panel p-4">
              <div className="mb-2 text-xs font-medium tracking-wide text-vs-accent uppercase">{g.group}</div>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <span key={s} className="rounded bg-vs-toolbar px-2 py-1 font-mono text-[11px] text-vs-text">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Contact.http — VS REST client style */
export function ContactHttp() {
  const links = [
    ["email", contact.email, `mailto:${contact.email}`],
    ["github", contact.github, contact.github],
    ["linkedin", contact.linkedin, contact.linkedin],
    ["website", contact.website, contact.website],
    ["phone", contact.phone, contact.phone ? `tel:${contact.phone}` : ""],
    ["resume", contact.resumeUrl, contact.resumeUrl],
  ].filter(([, v]) => v) as [string, string, string][];

  const L: ReactNode[] = [
    <Cm>### Hire {profile.name}</Cm>,
    <a href={`mailto:${contact.email}?subject=${encodeURIComponent("Opportunity for " + profile.name)}`} className="font-sans text-[11px] text-vs-dim hover:text-vs-accent">
      ▷ Send request
    </a>,
    <><Kw>POST</Kw> <Str>https://api.{profile.name.toLowerCase()}.dev/v1/hire</Str> <Ty>HTTP/1.1</Ty></>,
    <><Prop>Content-Type</Prop>: application/json</>,
    "",
    "{",
    ...links.map(([k, v, href], i) => (
      <>  <Prop>"{k}"</Prop>: <StrLink href={href}>"{v.replace(/^https?:\/\/(www\.)?/, "")}"</StrLink>{i < links.length - 1 ? "," : ""}</>
    )),
    "}",
    "",
    <Cm>### Response</Cm>,
    <><Ty>HTTP/1.1</Ty> <Num>200</Num> <span className="text-vs-green">OK</span></>,
    <><Prop>X-Response-Time</Prop>: <Num>usually &lt; 24h</Num></>,
  ];
  return <Code lines={L} />;
}
