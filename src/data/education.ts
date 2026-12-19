import type { Shelf } from "../types";

export const education: Shelf = {
  title: "Education",
  intro: "What I study, and what I do on campus when I'm not in class.",
  groups: [
    {
      title: "Studies",
      entries: [
        {
          id: "bocconi",
          name: "Bocconi University",
          role: "BSc in International Economics and Finance",
          when: "2025 to 2028, Milan",
          line: "Economics, finance, maths and computer science.",
          body: ["Computer Science 30L/30, Mathematics for Economics 30/30, Microeconomics 29/30."],
        },
        {
          id: "liceo",
          name: "Liceo Scientifico Luigi Garofano",
          role: "Scientific high school",
          when: "2021 to 2025, Capua",
          line: "I finished at 17, two years ahead of the Italian average.",
          body: ["Summer programmes at the universities of Limerick and Greenwich."],
        },
      ],
    },
    {
      title: "On campus",
      entries: [
        {
          id: "bsqf",
          name: "Bocconi Students for Quantitative Finance",
          role: "Capital markets and quantitative analyst",
          when: "Since September 2025",
          line: "I have co-written two of the association's papers, and I take part in its trading simulations and strategy sessions.",
          links: [
            { label: "The Hormuz paper", href: "/research/hormuz-shock-market-transmission" },
            { label: "The macro paper", href: "/research/macro-financial-assessment-global-regime" },
          ],
        },
        {
          id: "ey",
          name: "EY",
          role: "Campus ambassador at Bocconi",
          when: "Since October 2025",
          line: "I represent EY to Bocconi students and take part in its consulting training and events.",
        },
      ],
    },
    {
      title: "Certificates",
      entries: [
        { id: "bloomberg", name: "Bloomberg Finance Fundamentals", role: "Bloomberg", when: "", line: "" },
        { id: "akuna", name: "Options 101", role: "Akuna Capital", when: "", line: "" },
      ],
    },
  ],
};
