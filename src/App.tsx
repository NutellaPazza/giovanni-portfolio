import { Analytics } from "@vercel/analytics/react";
import { useEffect, useLayoutEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { DollarTrail } from "./components/DollarTrail";
import { Footer } from "./components/Footer";
import { Intro, shouldShowIntro } from "./components/Intro";
import { Navbar } from "./components/Navbar";
import { About } from "./pages/About";
import { Experience } from "./pages/Experience";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { PaperDetail } from "./pages/PaperDetail";
import { Privacy } from "./pages/Privacy";
import { Research } from "./pages/Research";
import { Ventures } from "./pages/Ventures";
import { Work } from "./pages/Work";
import { WorkDetail } from "./pages/WorkDetail";

declare global {
  interface Window {
    /** Defined in index.html: which euro note a path is printed like. */
    noteFor: (path: string) => string;
  }
}

const TITLES: Record<string, string> = {
  projects: "Work",
  research: "Research",
  ventures: "Ventures",
  experiences: "Experience",
  about: "About",
  privacy: "Privacy",
};

/** Addresses shared before December 2026 (GitHub, LinkedIn, the CV) still land somewhere. */
const MOVED: Record<string, string> = {
  "who-will-buy-the-debt": "/research/who-will-buy-the-debt",
  "hormuz-shock-market-transmission": "/research/hormuz-shock-market-transmission",
  "macro-financial-assessment-global-regime": "/research/macro-financial-assessment-global-regime",
  "vix-research": "/projects/vix-strategy",
};

function OldPaper() {
  const { slug = "" } = useParams();
  return <Navigate replace to={MOVED[slug] ?? "/research"} />;
}

function Project() {
  const { slug = "" } = useParams();
  return MOVED[slug] ? <Navigate replace to={MOVED[slug]} /> : <WorkDetail />;
}

function OldRole() {
  const { slug } = useParams();
  return <Navigate replace to={`/experiences#${slug}`} />;
}

export default function App() {
  const [intro, setIntro] = useState(shouldShowIntro);
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const section = TITLES[pathname.split("/")[1]];
    document.documentElement.dataset.note = window.noteFor(pathname);
    document.title = section ? `${section} · Giovanni De Stasio` : "Giovanni De Stasio";
  }, [pathname]);

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      {intro && <Intro onDone={() => setIntro(false)} />}
      <DollarTrail />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" key={pathname} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Work />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/projects/research/:slug" element={<OldPaper />} />
          <Route path="/research" element={<Research />} />
          <Route path="/research/:slug" element={<PaperDetail />} />
          <Route path="/ventures" element={<Ventures />} />
          <Route path="/experiences" element={<Experience />} />
          <Route path="/experiences/:slug" element={<OldRole />} />
          <Route path="/education" element={<Navigate replace to="/experiences#education" />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
