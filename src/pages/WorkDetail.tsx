import { useParams } from "react-router-dom";
import { Links, Sections } from "../components/Article";
import { Gallery } from "../components/Gallery";
import { Rosette } from "../components/Rosette";
import { projects } from "../data/projects";
import { NotFound } from "./NotFound";

export function WorkDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFound />;

  return (
    <article className="page piece">
      <header className="piece-head" data-spin>
        <div>
          <p className="meta">
            {project.kind}, {project.year}
          </p>
          <h1>{project.title}</h1>
          <p className="piece-line">{project.line}</p>
          <Links links={project.links} />
        </div>
        <figure>
          <Rosette data={project.rosette} />
          <figcaption>{project.rosette.meaning}</figcaption>
        </figure>
      </header>
      <Sections sections={project.sections} />
      {project.figures && <Gallery figures={project.figures} />}
      <p className="tools">Built with {project.tools.join(", ")}.</p>
    </article>
  );
}
