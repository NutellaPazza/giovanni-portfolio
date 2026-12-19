import type { Venture } from "../types";

export const ventures: Venture[] = [
  {
    name: "Vantedge",
    role: "Co-founder, Head of DCM",
    when: "Since May 2026",
    line: "A finance and research organisation run entirely by students.",
    body: "More than 50 of us across Europe and APAC, split into M&A, DCM, ECM and equity research. I run debt capital markets and wrote its report on the autumn 2026 bond sell-off.",
    rosette: { folds: 50, cut: "woven", meaning: "50 folds, for more than 50 members" },
    link: { label: "vantedgeorg.com", href: "https://vantedgeorg.com/" },
  },
  {
    name: "Vault Capital",
    role: "Project lead",
    when: "TEF Ignition, March to May 2026",
    line: "Startup investing that doesn't need a big cheque.",
    body: "Small investors pool money through an SPV and get into rounds that are usually closed to them, with a board where they can resell. We took it through a six-week accelerator.",
    rosette: { folds: 6, cut: "petals", meaning: "6 folds, one for each week in the accelerator" },
  },
  {
    name: "AI Campus Navigator",
    role: "Team of five",
    when: "INNOVA/TE hackathon, 2025",
    line: "AI agents that answer the questions a university website makes you hunt for.",
    body: "We surveyed Bocconi student groups, designed the agents and worked out how universities would pay for them, all in 24 hours.",
    rosette: { folds: 24, cut: "shell", meaning: "24 folds, one for each hour we had" },
    link: { label: "How we did it", href: "/projects/ai-campus-navigator-innovate" },
  },
];
