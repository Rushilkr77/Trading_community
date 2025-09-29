import type { Instrument, Fundamentals, Review, ReviewSummary, Holding } from "./types"

export const INSTRUMENTS: Instrument[] = [
  { symbol: "AAPL", name: "Apple Inc.", type: "Stock", price: 228.4, changePct: 0.8, sector: "Tech" },
  { symbol: "MSFT", name: "Microsoft", type: "Stock", price: 431.2, changePct: -0.4, sector: "Tech" },
  { symbol: "GOOGL", name: "Alphabet", type: "Stock", price: 164.1, changePct: 1.1, sector: "Tech" },
  { symbol: "TSLA", name: "Tesla", type: "Stock", price: 248.9, changePct: -2.1, sector: "Auto" },
  { symbol: "VOO", name: "Vanguard S&P 500 ETF", type: "ETF", price: 512.2, changePct: 0.2 },
  { symbol: "QQQ", name: "Invesco QQQ", type: "ETF", price: 452.5, changePct: 0.9 },
  { symbol: "BND", name: "Vanguard Total Bond", type: "ETF", price: 76.3, changePct: -0.1 },
  { symbol: "AMZN", name: "Amazon", type: "Stock", price: 183.9, changePct: 0.3, sector: "Consumer" },
  { symbol: "NVDA", name: "NVIDIA", type: "Stock", price: 112.4, changePct: 2.6, sector: "Tech" },
  { symbol: "FXAIX", name: "Fidelity 500 Index", type: "MF", price: 166.2, changePct: 0.1 },
]

export const FUNDAMENTALS: Fundamentals[] = INSTRUMENTS.map((i) => ({
  symbol: i.symbol,
  pe: Math.max(8, Math.round((20 + (Math.random() - 0.5) * 10) * 10) / 10),
  eps: Math.round((5 + (Math.random() - 0.5) * 3) * 100) / 100,
  roe: Math.round((12 + (Math.random() - 0.5) * 10) * 10) / 10,
  xirr: Math.round((10 + (Math.random() - 0.5) * 6) * 10) / 10,
  beta: Math.round((1 + (Math.random() - 0.5) * 0.6) * 100) / 100,
  expenseRatio: i.type !== "Stock" ? Math.round((0.15 + Math.random() * 0.2) * 100) / 100 : undefined,
  marketCap: Math.round(Math.random() * 1e6),
}))

const FACETS: Array<Review["facet"]> = ["fees", "performance", "execution", "service"]
const SENTIMENTS: Array<Review["sentiment"]> = ["pos", "neu", "neg"]
const SOURCES: Array<Review["source"]> = ["in-app", "external"]

function randomItem<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}
function daysAgo(n: number) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString()
}

export const REVIEWS: Review[] = INSTRUMENTS.flatMap((inst) => {
  const n = 12 + Math.floor(Math.random() * 10)
  return Array.from({ length: n }).map((_, idx) => ({
    id: `${inst.symbol}-${idx}`,
    symbol: inst.symbol,
    text:
      idx % 3 === 0
        ? `${inst.symbol} performance has been solid lately.`
        : idx % 3 === 1
          ? `Fees and spreads on ${inst.symbol} seem reasonable.`
          : `Execution quality for ${inst.symbol} could be better at times.`,
    sentiment: randomItem(SENTIMENTS),
    facet: randomItem(FACETS),
    source: randomItem(SOURCES),
    createdAt: daysAgo(Math.floor(Math.random() * 60)),
    helpful: Math.floor(Math.random() * 15),
  }))
})

export const PORTFOLIO: Holding[] = [
  { symbol: "AAPL", qty: 10, avgPrice: 190, value: 2284, pnl: 384 },
  { symbol: "VOO", qty: 5, avgPrice: 480, value: 2561, pnl: 161 },
]

export function buildSummary(symbol: string, window: "7d" | "30d" | "90d"): ReviewSummary {
  const cutoff = { "7d": 7, "30d": 30, "90d": 90 }[window]
  const from = new Date()
  from.setDate(from.getDate() - cutoff)
  const list = REVIEWS.filter((r) => r.symbol === symbol && new Date(r.createdAt) >= from)
  const counts = {
    pos: list.filter((r) => r.sentiment === "pos").length,
    neu: list.filter((r) => r.sentiment === "neu").length,
    neg: list.filter((r) => r.sentiment === "neg").length,
  }
  const facetsAgg = FACETS.map((name) => ({
    name,
    pos: list.filter((r) => r.facet === name && r.sentiment === "pos").length,
    neg: list.filter((r) => r.facet === name && r.sentiment === "neg").length,
  }))
  const coveragePct = Math.min(100, Math.round((list.length / 50) * 100))
  const terms = ["growth", "fees", "service", "liquidity", "spread", "execution", "dividend"]
  const topTerms = terms.map((term) => ({
    term,
    count: Math.floor(Math.random() * 20),
    lastSeen: daysAgo(Math.floor(Math.random() * 10)),
  }))
  return {
    symbol,
    window,
    coveragePct,
    counts,
    facets: facetsAgg,
    pros: ["Strong fundamentals", "Solid execution"],
    cons: ["Occasional volatility", "Fees could be lower"],
    nuances: ["Liquidity varies by session"],
    topTerms,
  }
}
