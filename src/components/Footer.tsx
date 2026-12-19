import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="foot">
      <p className="foot-line">
        Write to me at <a href={profile.email}>gdestasio922@gmail.com</a>
      </p>
      <div className="foot-row">
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram</a>
        <a href={profile.cv} download>CV (PDF)</a>
        <Link to="/privacy">Privacy</Link>
      </div>
      <p className="foot-note">
        Banknotes are engraved with lines of ink, so the photos here are too, live in your browser. Each section takes the
        colour of a euro note. Backtests are simulations, not investment advice.
      </p>
    </footer>
  );
}
