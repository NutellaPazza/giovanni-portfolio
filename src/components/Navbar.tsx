import { Cross2Icon, EnvelopeClosedIcon, GitHubLogoIcon, HamburgerMenuIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../data/profile";

export const pages = [
  { label: "Work", href: "/work" },
  { label: "Projects", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "Ventures", href: "/ventures" },
  { label: "Competitions", href: "/competitions" },
  { label: "Education", href: "/education" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="top">
      <Link className="top-name" to="/">
        Giovanni De Stasio
      </Link>
      <nav id="pages" className="top-pages" data-open={open} aria-label="Pages">
        {pages.map((page) => (
          <NavLink key={page.href} to={page.href}>
            {page.label}
          </NavLink>
        ))}
      </nav>
      <div className="top-links">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedInLogoIcon aria-hidden="true" />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <GitHubLogoIcon aria-hidden="true" />
        </a>
        <a href={profile.email} aria-label="Email">
          <EnvelopeClosedIcon aria-hidden="true" />
        </a>
        <a className="top-cv" href={profile.cv} download>
          CV
        </a>
        <button type="button" className="top-menu" aria-expanded={open} aria-controls="pages" onClick={() => setOpen((v) => !v)}>
          {open ? <Cross2Icon aria-hidden="true" /> : <HamburgerMenuIcon aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
    </header>
  );
}
