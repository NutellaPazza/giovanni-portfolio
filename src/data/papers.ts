import type { Paper } from "../types";

export const papers: Paper[] = [
  {
    slug: "who-will-buy-the-debt",
    title: "Who Will Buy the Debt? The Global Bond Sell-Off and the New Price of Capital",
    publisher: "Vantedge",
    published: "October 2026",
    authors: ["Giovanni De Stasio"],
    line: "Borrowers still find money. They pay more for it, and for shorter.",
    figure: { value: "5.27%", meaning: "US 10-year yield on 6 October 2026, up 48 basis points in five weeks" },
    rosette: { folds: 48, cut: "woven", meaning: "48 folds, one for each basis point" },
    body: [
      "Between 1 September and 6 October 2026 the US 10-year Treasury yield rose 48 basis points to 5.27%, and long-dated yields jumped in the UK and the euro area too. This report follows that sell-off.",
      "It starts with an energy shock that hit while growth was still strong. The Fed and the ECB both raised rates, and a wave of government and corporate bonds arrived just as central banks had stopped adding demand for long maturities.",
      "Most of the damage landed in benchmark rates. Investment-grade spreads barely moved; the stress showed up in CCC credit and in what France pays over Germany. The Paramount Skydance financing is the clearest case: strong demand for the short bonds, weak demand for the long ones.",
      "For issuers, the report argues that waiting is also a decision. It suggests funding maturities early and in stages, and choosing the tenor that fits the business over the one with the lowest coupon.",
    ],
    links: [
      { label: "Open the report (PDF)", href: "https://vantedgeorg.com/static/reports/giovanni-dcm-credit-flow-oct2026.pdf" },
      { label: "Vantedge research", href: "https://vantedgeorg.com/research" },
    ],
  },
  {
    slug: "hormuz-shock-market-transmission",
    title: "The 2026 Hormuz Shock and Its Market Transmission",
    publisher: "Bocconi Students for Quantitative Finance",
    published: "July 2026",
    authors: ["Greta Colia", "Giovanni De Stasio", "Attilio Sferlazza"],
    line: "How one strait moved oil, gas, inflation and the ECB.",
    figure: { value: "$118", meaning: "a barrel of Brent by the end of the first quarter of 2026, from $61" },
    rosette: { folds: 20, cut: "lace", meaning: "20 folds, one for each million barrels of crude a day" },
    body: [
      "About 20 million barrels of crude a day pass through the Strait of Hormuz, which is also a major route for LNG. The paper follows the February 2026 escalation from there into Brent, European gas, inflation expectations and central banks.",
      "Brent went from $61 to $118 a barrel by the end of the first quarter. QatarEnergy declared force majeure, and Europe competed with Asia for LNG cargoes just as it needed to refill its storage.",
      "Shell and TotalEnergies can make money from that volatility. Chemicals, fertilisers, airlines and leveraged real estate take the hit.",
      "It ends with a portfolio for each of three scenarios (escalation, contained conflict, de-escalation) and the signals to watch: traffic through the strait, TTF and JKM spreads, EU storage, OVX and iTraxx Crossover.",
    ],
    links: [
      { label: "Read the paper (PDF)", href: "/hormuz-shock-market-transmission.pdf" },
      { label: "On the BSQF site", href: "https://www.bocconistudentsquantitativefinance.com/research-papers/the-2026-hormuz-shock-and-its-market-transmission" },
    ],
  },
  {
    slug: "macro-financial-assessment-global-regime",
    title: "Macro-Financial Assessment of the Global Regime",
    publisher: "Bocconi Students for Quantitative Finance",
    published: "February 2026",
    authors: ["Carlo Iannazzo", "Matteo Comi", "Paolo Bosco", "Leonardo Lallo", "Giovanni De Stasio"],
    line: "US debt, fragile consumers, and why gold keeps coming up.",
    figure: { value: "Au", meaning: "gold, the paper's shield against monetary debasement" },
    rosette: { folds: 5, cut: "petals", meaning: "5 folds, one for each author" },
    body: [
      "Five of us wrote this between late 2025 and early 2026, trying to name the forces behind the current regime.",
      "It covers US debt that can't be sustained, the weakness hidden in consumer credit and a K-shaped economy, gold as protection against monetary debasement, and what global fragmentation does to markets.",
      "We don't read market corrections as proof the thesis is wrong. They can clear out speculative excess and leave stronger fundamentals behind.",
      "For a portfolio, the paper puts resilience and real diversification ahead of chasing cyclical beta.",
    ],
    links: [
      { label: "Read the paper (PDF)", href: "/macro-financial-assessment-global-regime.pdf" },
      { label: "On the BSQF site", href: "https://www.bocconistudentsquantitativefinance.com/research-papers/macro-financial-assessment" },
    ],
  },
];
