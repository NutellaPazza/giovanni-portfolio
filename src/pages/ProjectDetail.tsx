import { Links, Sections } from "../components/Article";
import { Gallery } from "../components/Gallery";
import type { Project } from "../types";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="page piece">
      <header className="piece-head">
        <p className="meta">
          {project.kind}, {project.year}
        </p>
        <h1>{project.title}</h1>
        <p className="piece-line">{project.line}</p>
        <Links links={project.links} />
      </header>
      <Sections sections={project.sections} />
      {project.figures && <Gallery figures={project.figures} />}
      <p className="tools">Built with {project.tools.join(", ")}.</p>
    </article>
  );
}
