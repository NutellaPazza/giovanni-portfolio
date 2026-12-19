import { useEffect, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";
import { certificates, schools } from "../data/education";
import { roles } from "../data/roles";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const month = (date: string) => Number(date.slice(4)) * 12 + MONTHS.indexOf(date.slice(0, 3));
const name = (m: number) => `${MONTHS[m % 12]} ${Math.floor(m / 12)}`;
const SHORT: Record<string, string> = { "bocconi-quant-finance": "BSQF" };

export function Experience() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  const today = new Date();
  const now = today.getFullYear() * 12 + today.getMonth();
  const first = month(schools[0].start);
  const months = Array.from({ length: now - first + 1 }, (_, i) => first + i);
  const lanes = [
    { id: "education", label: "Bocconi", from: first, to: now, open: true },
    ...[...roles]
      .sort((a, b) => month(a.start) - month(b.start))
      .map((role) => ({
        id: role.id,
        label: SHORT[role.id] ?? role.organisation,
        from: month(role.start),
        to: role.end ? month(role.end) : now,
        open: !role.end,
      })),
  ];

  return (
    <div className="page">
      <header className="page-head">
        <h1>Experience</h1>
        <p>What I've been doing since I started at Bocconi in September 2025, month by month.</p>
      </header>

      <div className="months" style={{ "--lanes": lanes.length, "--months": months.length } as CSSProperties}>
        {months.map((m, i) => (
          <span key={m} className="month" style={{ gridRow: i + 1 }}>
            {i === 0 || m % 12 === 0 ? name(m) : MONTHS[m % 12]}
          </span>
        ))}
        {lanes.map((lane, i) => (
          <a
            key={lane.id}
            href={`#${lane.id}`}
            className="lane"
            data-open={lane.open}
            style={{ gridColumn: i + 2, gridRow: `${lane.from - first + 1} / ${lane.to - first + 2}` }}
          >
            <span>{lane.label}</span>
            <span className="sr-only">
              , {name(lane.from)} to {lane.open ? "now" : name(lane.to)}
            </span>
          </a>
        ))}
      </div>

      <div className="roles">
        {roles.map((role) => (
          <section key={role.id} id={role.id}>
            <p className="meta">
              {role.start} to {role.end ?? "now"}
            </p>
            <div>
              <h2>{role.organisation}</h2>
              <p className="role-title">{role.role}</p>
              <p className="meta">{role.place}</p>
            </div>
            <div>
              <p>{role.line}</p>
              {role.did.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {role.links?.map((link) => (
                <Link key={link.href} className="inline" to={link.href}>
                  {link.label}
                </Link>
              ))}
              {role.image && <img {...role.image} loading="lazy" />}
            </div>
          </section>
        ))}
      </div>

      <div className="roles" id="education">
        <h2 className="roles-title">Education</h2>
        {schools.map((school) => (
          <section key={school.name}>
            <p className="meta">{school.when}</p>
            <div>
              <h3>{school.name}</h3>
              <p className="role-title">{school.what}</p>
              <p className="meta">{school.place}</p>
            </div>
            <div>
              {school.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </section>
        ))}
        <section>
          <p />
          <h3>Certificates</h3>
          <p>{certificates.join(", ")}</p>
        </section>
      </div>
    </div>
  );
}
