import { Link } from "react-router-dom";
import { Rosette } from "../components/Rosette";
import { work } from "../data/projects";

export function Work() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Work</h1>
        <p>Three things I built because I wanted to know if an idea about markets was true.</p>
      </header>
      <ul className="works">
        {work.map((project) => (
          <li key={project.slug} data-spin>
            <Rosette data={project.rosette} />
            <div>
              <p className="meta">
                {project.kind}, {project.year}
              </p>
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
