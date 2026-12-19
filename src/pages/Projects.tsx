import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export function Projects() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Projects</h1>
        <p>Three things I built because I wanted to know if an idea about markets was true.</p>
      </header>
      <ul className="rows">
        {projects.map((project) => (
          <li key={project.slug}>
            <p className="meta">
              {project.kind} <br />
              {project.year}
            </p>
            <div>
              <h2>
                <Link to={`/projects/${project.slug}`}>{project.title}</Link>
              </h2>
              <p>{project.line}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
