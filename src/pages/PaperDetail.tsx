import { useParams } from "react-router-dom";
import { Links } from "../components/Article";
import { papers } from "../data/papers";
import { NotFound } from "./NotFound";

export function PaperDetail() {
  const { slug } = useParams();
  const paper = papers.find((item) => item.slug === slug);
  if (!paper) return <NotFound />;

  return (
    <article className="page piece">
      <header className="piece-head">
        <p className="meta">
          {paper.publisher}, {paper.published}
        </p>
        <h1 className="piece-title--long">{paper.title}</h1>
        <p className="piece-line">{paper.line}</p>
        <Links links={paper.links} />
      </header>
      <div className="reading">
        {paper.body.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p className="meta">By {paper.authors.join(", ")}.</p>
      </div>
    </article>
  );
}
