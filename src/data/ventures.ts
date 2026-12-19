import type { Project, Shelf } from "../types";

export const ventures: Shelf = {
  title: "Ventures",
  intro: "Things I started or pitched with other people.",
  groups: [
    {
      title: "Startups",
      entries: [
        {
          id: "vantedge",
          name: "Vantedge",
          role: "Co-founder and Head of DCM",
          when: "Since May 2026",
          line: "A finance and research organisation run entirely by students.",
          body: [
            "More than 50 of us across Europe and APAC, split into M&A, DCM, ECM and equity research. I helped set up the teams and how they work together.",
            "I run the debt capital markets research and wrote its report on the autumn 2026 bond sell-off.",
          ],
          links: [
            { label: "vantedgeorg.com", href: "https://vantedgeorg.com/" },
            { label: "My DCM report", href: "/research/who-will-buy-the-debt" },
          ],
        },
        {
          id: "vault-capital",
          name: "Vault Capital",
          role: "Project lead, TEF Ignition accelerator",
          when: "March to May 2026",
          line: "Startup investing that doesn't need a big cheque.",
          body: [
            "Small investors pool money through an SPV and get into rounds that are usually closed to them, with a board where they can resell.",
            "I led the project through the six-week accelerator and built the pitch deck. I also mapped the platform itself, from vaults and wallet to the resale board, the admin panel and a sandbox demo.",
          ],
        },
      ],
    },
    {
      title: "Hackathons",
      entries: [
        {
          id: "ai-campus-navigator",
          name: "AI Campus Navigator",
          role: "Team of five",
          when: "INNOVA/TE 24h Hackathon, Bocconi, 2025",
          line: "AI agents that answer the questions a university website makes you hunt for.",
          body: ["We surveyed Bocconi student groups, designed the agents and worked out how universities would pay for them, all in 24 hours."],
          links: [{ label: "How we did it", href: "/ventures/ai-campus-navigator" }],
        },
      ],
    },
  ],
};

export const hackathon: Project = {
  slug: "ai-campus-navigator",
  title: "AI Campus Navigator",
  year: "2025",
  kind: "24-hour hackathon",
  line: "AI agents that answer the questions a university website makes you hunt for.",
  sections: [
    {
      title: "The problem",
      body: "University websites are big, scattered and hard to search. At the first INNOVA/TE 24h Hackathon at Bocconi we asked several student groups about it, and the survey confirmed it wasn't only us.",
    },
    {
      title: "The idea",
      body: "Agents that sit on top of a university's site and documents. They answer students directly, pass on what they can't answer, and the knowledge base improves from each exchange. Universities would pay for the licence and students would use it for free.",
    },
    {
      title: "My part",
      body: "I worked on checking the problem, the concept, the business model and how the agents should behave, using the Datapizza framework.",
    },
  ],
  tools: ["AI agents", "Datapizza", "User research"],
  links: [],
  figures: [
    { src: "/ai-campus-navigator-cover.jpg", alt: "Cover slide of the pitch: Navigating the university website without tears", caption: "Our pitch, Team 5", width: 1584, height: 936, inked: true },
  ],
};
