import { Link } from "react-router-dom";
import { papers } from "../data/papers";

export function Research() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Research</h1>
        <p>Papers I wrote about markets, alone or with other Bocconi students.</p>
      </header>
      <ul className="rows rows--papers">
        {papers.map((paper) => (
          <li key={paper.slug}>
            <p className="meta">
              {paper.published} <br />
              {paper.publisher}
            </p>
            <div>
              <h2>
                <Link to={`/research/${paper.slug}`}>{paper.title}</Link>
              </h2>
              <p>{paper.line}</p>
              <p className="meta">
                {paper.authors.length > 1 ? `With ${paper.authors.filter((a) => a !== "Giovanni De Stasio").join(", ")}` : "Written alone"}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
