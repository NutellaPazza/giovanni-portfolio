import { Sections } from "../components/Article";
import { profile } from "../data/profile";

const sections = [
  {
    title: "What is collected",
    body: [
      "I count visits with Vercel Web Analytics. For each page view it can store the time, the page, the site you came from, your approximate location, and your device, browser and operating system.",
      "It sets no cookies. Visitors are told apart by a code computed from the request, which Vercel discards after 24 hours. I only see totals, never who you are.",
    ],
  },
  {
    title: "Hosting",
    body: "The site runs on Vercel, a US company. Like any web host, it receives your IP address in order to send you the pages.",
  },
  {
    title: "In your browser",
    body: "A note that you have already seen the intro is kept until you close the tab. It never leaves your device. The fonts are served from this site.",
  },
  {
    title: "Why, and for how long",
    body: "I rely on legitimate interest: keeping the site online and knowing which pages get read. If you email me, I use your address to reply and for nothing else.",
  },
  {
    title: "Your rights",
    body: "You can ask me what data I hold about you, have it corrected or deleted, or object to its use. You can also complain to the Italian data protection authority, the Garante per la protezione dei dati personali.",
  },
];

export function Privacy() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Privacy</h1>
        <p>
          This site is run by me, Giovanni De Stasio. For anything about your data, <a href={profile.email}>write to me</a>.
        </p>
      </header>
      <Sections sections={sections} />
      <p className="meta">Updated December 2026.</p>
    </div>
  );
}
