import { Links } from "../components/Article";
import type { Entry, Shelf } from "../types";

function EntryRow({ entry, as: Name }: { entry: Entry; as: "h2" | "h3" }) {
  return (
    <li id={entry.id}>
      <div>
        <Name>{entry.name}</Name>
        <p className="entry-role">{entry.role}</p>
        {entry.when && <p className="meta">{entry.when}</p>}
      </div>
      {entry.line && (
        <div className="entry-text">
          <p className="entry-line">{entry.line}</p>
          {entry.body?.map((text) => <p key={text}>{text}</p>)}
          {entry.links && <Links links={entry.links} />}
          {entry.figure && (
            <span className="inked">
              <img src={entry.figure.src} alt={entry.figure.alt} width={entry.figure.width} height={entry.figure.height} loading="lazy" />
            </span>
          )}
        </div>
      )}
    </li>
  );
}

/** Work, Ventures, Competitions and Education: the same page with different entries. */
export function Entries({ shelf }: { shelf: Shelf }) {
  const grouped = shelf.groups.length > 1;
  return (
    <div className="page">
      <header className="page-head">
        <h1>{shelf.title}</h1>
        <p>{shelf.intro}</p>
      </header>
      {shelf.groups.map((group) => (
        <section key={group.title} className="group">
          {grouped && <h2 className="group-title">{group.title}</h2>}
          <ul className="entries">
            {group.entries.map((entry) => (
              <EntryRow key={entry.id} entry={entry} as={grouped ? "h3" : "h2"} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
