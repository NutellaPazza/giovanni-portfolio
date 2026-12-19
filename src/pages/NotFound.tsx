import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Nothing here</h1>
        <p>This page doesn't exist, or I moved it.</p>
        <p>
          <Link className="button" to="/">
            Go to the home page
          </Link>
        </p>
      </header>
    </div>
  );
}
