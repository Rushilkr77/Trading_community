import type { GlossaryTerm } from "./types"

export const GLOSSARY: GlossaryTerm[] = [
  {
    slug: "pe",
    label: "P/E",
    shortDef: "Price divided by earnings per share.",
    longDef:
      "The price-to-earnings ratio compares a company’s share price to its earnings per share (EPS), indicating valuation.",
    example: "If price is 100 and EPS is 5, P/E = 20.",
    related: ["eps", "roe"],
  },
  {
    slug: "eps",
    label: "EPS",
    shortDef: "Earnings per share.",
    longDef: "EPS is calculated as net income divided by the number of outstanding shares.",
    example: "Net income $10M / 5M shares = EPS $2.",
    related: ["pe", "roe"],
  },
  {
    slug: "roe",
    label: "ROE",
    shortDef: "Return on equity.",
    longDef: "Measures profitability relative to shareholders’ equity.",
    example: "Net income $2M / equity $20M = 10% ROE.",
    related: ["eps"],
  },
  {
    slug: "xirr",
    label: "XIRR",
    shortDef: "Annualized return with irregular cash flows.",
    longDef: "Extended IRR accounts for exact dates and amounts of cash flows.",
    related: ["performance"],
  },
  {
    slug: "beta",
    label: "Beta",
    shortDef: "Volatility vs. the market.",
    longDef: "Beta above 1 indicates higher volatility than the market; below 1 indicates lower volatility.",
    related: ["risk"],
  },
  {
    slug: "expense-ratio",
    label: "Expense Ratio",
    shortDef: "Annual fund operating cost.",
    longDef: "The expense ratio is the percentage of assets used for fund expenses.",
    related: ["fees"],
  },
]

export function findGlossary(slug: string) {
  return GLOSSARY.find((t) => t.slug === slug)
}
