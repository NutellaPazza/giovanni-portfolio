import type { Shelf } from "../types";

export const competitions: Shelf = {
  title: "Competitions",
  intro: "Trading challenges, and maths before that.",
  groups: [
    {
      title: "Trading",
      entries: [
        {
          id: "imc-prosperity-4",
          name: "IMC Prosperity 4",
          role: "Finalist, competing solo",
          when: "April to May 2026",
          line: "IMC's global trading challenge: five rounds, part manual and part algorithmic, 18,803 teams. I entered alone and reached the final round.",
          body: [
            "I wrote and kept reworking my own logic for market making, inventory, risk and option-style pricing, against a simulated order book.",
          ],
          figure: { src: "/imc-prosperity-4-finalist.jpg", alt: "IMC Prosperity 4 finalist card for the team NutellaPazza", width: 1200, height: 630, inked: true },
        },
        {
          id: "bsqf-trading",
          name: "Live trading competition",
          role: "With Bocconi Students for Quantitative Finance",
          when: "Bocconi University",
          line: "Trading live, on top of the association's simulations and strategy sessions.",
        },
      ],
    },
    {
      title: "Maths",
      entries: [
        {
          id: "math-olympiad",
          name: "Math Olympiad",
          role: "First place, twice",
          when: "In high school, 2021 to 2025",
          line: "I came first two times while I was at the Liceo Scientifico Luigi Garofano in Capua.",
        },
      ],
    },
  ],
};
