import { ArrowRightIcon } from "@radix-ui/react-icons";
import { Analytics } from "@vercel/analytics/react";
import { useEffect, useLayoutEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { DollarTrail } from "./components/DollarTrail";
import { Footer } from "./components/Footer";
import { Intro, shouldShowIntro } from "./components/Intro";
import { Navbar, pages } from "./components/Navbar";
import { competitions } from "./data/competitions";
import { education } from "./data/education";
import { projects } from "./data/projects";
import { hackathon, ventures } from "./data/ventures";
import { work } from "./data/work";
import { About } from "./pages/About";
import { Entries } from "./pages/Entries";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { PaperDetail } from "./pages/PaperDetail";
import { Privacy } from "./pages/Privacy";
import { Research } from "./pages/Research";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Projects } from "./pages/Projects";

/** Addresses shared before December 2026 (GitHub, LinkedIn, the CV) still land somewhere. */
const MOVED: Record<string, string> = {
  "/projects/who-will-buy-the-debt": "/research/who-will-buy-the-debt",
  "/projects/hormuz-shock-market-transmission": "/research/hormuz-shock-market-transmission",
  "/projects/macro-financial-assessment-global-regime": "/research/macro-financial-assessment-global-regime",
  "/projects/vix-research": "/projects/vix-strategy",
  "/projects/ai-campus-navigator-innovate": "/ventures/ai-campus-navigator",
  "/experiences": "/work",
  "/experiences/finanz": "/work",
  "/experiences/vantaedge": "/ventures#vantedge",
  "/experiences/tef-ignition": "/ventures#vault-capital",
  "/experiences/imc-prosperity-4": "/competitions",
  "/experiences/ey-campus-ambassador": "/education#ey",
  "/experiences/bocconi-quant-finance": "/education#bsqf",
};

function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  return project ? <ProjectDetail project={project} /> : <NotFound />;
}

export default function App() {
  const [intro, setIntro] = useState(shouldShowIntro);
  const { pathname, hash } = useLocation();
  const moved = MOVED[pathname.replace("/projects/research/", "/projects/")];
  const next = pages[pages.findIndex((page) => page.href === pathname) + 1];

  useLayoutEffect(() => {
    const section = pathname === "/privacy" ? "Privacy" : pages.find((page) => pathname.startsWith(page.href))?.label;
    document.title = section ? `${section} · Giovanni De Stasio` : "Giovanni De Stasio";
  }, [pathname]);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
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
        {moved ? (
          <Navigate replace to={moved} />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Entries shelf={work} />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/research" element={<Research />} />
            <Route path="/research/:slug" element={<PaperDetail />} />
            <Route path="/ventures" element={<Entries shelf={ventures} />} />
            <Route path="/ventures/ai-campus-navigator" element={<ProjectDetail project={hackathon} />} />
            <Route path="/competitions" element={<Entries shelf={competitions} />} />
            <Route path="/education" element={<Entries shelf={education} />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
        {next && pathname !== "/" && next !== pages[0] && (
          <Link className="next" to={next.href}>
            <span className="meta">Next</span>
            {next.label}
            <ArrowRightIcon aria-hidden="true" />
          </Link>
        )}
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
