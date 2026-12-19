export type School = { name: string; what: string; place: string; when: string; start: string; notes: string[] };

export const schools: School[] = [
  {
    name: "Bocconi University",
    what: "BSc in International Economics and Finance",
    place: "Milan",
    when: "2025 to 2028",
    start: "Sep 2025",
    notes: [
      "Computer Science 30L/30, Mathematics for Economics 30/30, Microeconomics 29/30.",
    ],
  },
  {
    name: "Liceo Scientifico Luigi Garofano",
    what: "Scientific high school",
    place: "Capua",
    when: "2021 to 2025",
    start: "Sep 2021",
    notes: [
      "I finished at 17, two years ahead of the Italian average.",
      "First place in the Math Olympiad, twice. Summer programmes at the universities of Limerick and Greenwich.",
    ],
  },
];

export const certificates = ["Bloomberg Finance Fundamentals", "Akuna Capital Options 101"];
