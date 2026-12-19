import { Link } from "react-router-dom";
import { papers } from "../data/papers";

export function Research() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Research</h1>
        <p>Papers I wrote, alone or with other Bocconi students. The big number is the one to remember.</p>
      </header>
      <ul className="papers">
        {papers.map((paper) => (
          <li key={paper.slug}>
            <p className="paper-figure">
              <strong>{paper.figure.value}</strong>
              <span>{paper.figure.meaning}</span>
            </p>
            <div>
              <h2>
                <Link to={`/research/${paper.slug}`}>{paper.title}</Link>
              </h2>
              <p>{paper.line}</p>
              <p className="meta">
                {paper.publisher}, {paper.published}. {paper.authors.length > 1 ? `With ${paper.authors.filter((a) => a !== "Giovanni De Stasio").join(", ")}.` : "Written alone."}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
