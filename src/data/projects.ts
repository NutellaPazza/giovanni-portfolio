import type { Project } from "../types";

export const projects: Project[] = [
  {
    slug: "btc-5-minute-prediction",
    title: "BTC 5-minute trading system",
    year: "2026",
    kind: "Trading system",
    line: "I tested short signals on 16 years of Bitcoin data, then traded them live on Polymarket for two months.",
    rosette: { folds: 16, cut: "lace", meaning: "16 folds, one for each year of Bitcoin data" },
    sections: [
      {
        title: "The question",
        body: "Can a signal that only lasts a few minutes run a live strategy on a prediction market? I didn't want a backtest to be the proof, so trading it was part of the plan from the start.",
      },
      {
        title: "What I did",
        body: "I went through 16 years of BTC data at 1, 5 and 15 minutes and tested the signals in and out of sample. Then I traded the strategy for two months on Polymarket's 5-minute up/down markets.",
      },
      {
        title: "What happened",
        body: "About a 75% win rate and a double-digit profit over the two months.",
      },
      {
        title: "What I took from it",
        body: "Two months is a small sample, and I'm not claiming guaranteed alpha. It did teach me how much probability, discipline and live execution weigh when the whole trade lasts five minutes.",
      },
    ],
    tools: ["Python", "Backtesting", "Prediction markets", "Live trading"],
    links: [],
  },
  {
    slug: "option-pricing-calculator",
    title: "Option Pricing Calculator",
    year: "2025",
    kind: "App",
    line: "An app that prices the same option three ways, so you can see where the models disagree.",
    rosette: { folds: 11, cut: "petals", meaning: "11 folds, one for each option strategy in the app" },
    sections: [
      {
        title: "What it does",
        body: "You set an option and the app prices it with Black-Scholes, with a Monte Carlo simulation and on a binomial tree, side by side. It handles European and American options and 11 multi-leg strategies with their payoff diagrams.",
      },
      {
        title: "Under the hood",
        body: [
          "All three models share one interface, so the app and the tests can swap them freely.",
          "The Monte Carlo engine uses antithetic variates and reports confidence intervals.",
          "The Cox-Ross-Rubinstein tree checks early exercise at every node and draws the early-exercise boundary.",
          "Price and Greek heatmaps, sensitivity charts and a volatility surface show what moves the price.",
        ],
      },
    ],
    tools: ["Python", "Streamlit", "Monte Carlo", "Binomial trees"],
    links: [{ label: "Code on GitHub", href: "https://github.com/NutellaPazza/option-pricing-calculator" }],
  },
  {
    slug: "vix-strategy",
    title: "VIX futures strategy",
    year: "2026",
    kind: "Backtest",
    line: "The VIX jumps when markets panic, then falls back. I built a backtest to see if that can be traded.",
    rosette: { folds: 13, cut: "woven", meaning: "13 folds, one for each year in the backtest" },
    sections: [
      {
        title: "The data",
        body: "There is no free continuous series for VIX futures, so I built one: daily prices for 155 contracts from the CBOE archive, 2013 to 2026, joined into front-month and second-month series without back-adjustment. An automated report checks the result for gaps.",
      },
      {
        title: "Three backtests",
        body: [
          "The first used the basic logic and returned 22.5% a year, with a 32.1% drawdown. Some positions stayed open for more than 400 days, which nobody could hold in a real account.",
          "The second added a time limit to each entry tier. It earned less, cut the drawdown to 26.4% and had no losing year in 13.",
          "The third took its tiers and position sizes from a separate study of how often the VIX bounces back. It returned 16.7% a year with a 0.82 Sharpe, a 24.1% drawdown and a 76% win rate.",
        ],
      },
      {
        title: "Against the S&P 500",
        body: "Buying and holding the index had a slightly better Sharpe, 0.86, with a deeper drawdown of 33.7%. In 2022 the index lost around 19% while the strategy ended flat or slightly up. I see it as one piece of a portfolio.",
      },
      {
        title: "How far I trust it",
        body: [
          "Nine of 11 out-of-sample years were positive in a rolling walk-forward test.",
          "Reshuffling the daily returns 5,000 times gave a median drawdown of 33.5%, so anyone sizing this should expect worse than the 24.1% in the backtest.",
          "Slippage and margin are simplified, and the sample misses 2008.",
        ],
      },
    ],
    tools: ["Python", "pandas", "VIX futures", "Walk-forward", "Monte Carlo"],
    links: [{ label: "Full write-up on GitHub", href: "https://github.com/NutellaPazza/vix-futures-strategy" }],
    figures: [
      { src: "/vx2-dashboard-comparison.png", alt: "Dashboard comparing the three backtests", caption: "The three backtests side by side", width: 2544, height: 1421 },
      { src: "/vx2-dashboard-vs-sp500.png", alt: "Dashboard comparing the strategy with the S&P 500", caption: "Against S&P 500 buy and hold", width: 2429, height: 1505 },
      { src: "/vx2-dashboard-backtest-3.png", alt: "Dashboard of the third backtest", caption: "Third backtest", width: 2425, height: 1489 },
      { src: "/vx2-dashboard-backtest-2.png", alt: "Dashboard of the second backtest", caption: "Second backtest, with time limits", width: 2425, height: 1489 },
      { src: "/vx2-dashboard-backtest-1.png", alt: "Dashboard of the first backtest", caption: "First backtest, no time limit", width: 2425, height: 1489 },
    ],
  },
  {
    slug: "ai-campus-navigator-innovate",
    title: "AI Campus Navigator",
    year: "2025",
    kind: "24-hour hackathon",
    line: "AI agents that answer the questions a university website makes you hunt for.",
    rosette: { folds: 24, cut: "shell", meaning: "24 folds, one for each hour we had" },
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
      { src: "/ai-campus-navigator-cover.jpg", alt: "Cover slide of the pitch: Navigating the university website without tears", caption: "Our pitch, Team 5", width: 1584, height: 936 },
    ],
  },
];

/** Work shows what I built for markets; the hackathon lives with the ventures. */
export const work = projects.filter((project) => project.slug !== "ai-campus-navigator-innovate");
