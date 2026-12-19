import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import { Link } from "react-router-dom";
import { Rosette } from "../components/Rosette";
import { ventures } from "../data/ventures";

export function Ventures() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Ventures</h1>
        <p>Things I started or pitched with other people.</p>
      </header>
      <div className="ventures">
        {ventures.map((venture) => (
          <section key={venture.name} data-spin>
            <Rosette data={venture.rosette} />
            <h2>{venture.name}</h2>
            <div>
              <p className="venture-line">{venture.line}</p>
              <p>{venture.body}</p>
              <p className="meta">
                {venture.role}. {venture.when}.
              </p>
              {venture.link &&
                (venture.link.href.startsWith("/") ? (
                  <Link className="button" to={venture.link.href}>
                    {venture.link.label}
                  </Link>
                ) : (
                  <a className="button" href={venture.link.href} target="_blank" rel="noreferrer">
                    {venture.link.label} <ArrowTopRightIcon aria-hidden="true" />
                  </a>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
