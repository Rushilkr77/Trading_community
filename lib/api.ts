import { INSTRUMENTS, FUNDAMENTALS, REVIEWS, PORTFOLIO, buildSummary } from "./mocks"
import type { Instrument, Fundamentals, Review, ReviewSummary, Holding } from "./types"

function delay<T>(data: T, ms = 200): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

export async function getMarketOverview(): Promise<{
  ticker: Instrument[]
  topMovers: Instrument[]
}> {
  const ticker = INSTRUMENTS.slice(0, 8)
  const movers = [...INSTRUMENTS].sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct)).slice(0, 5)
  return delay({ ticker, topMovers: movers })
}

export async function searchInstruments(q: string): Promise<Instrument[]> {
  const k = q.trim().toLowerCase()
  if (!k) return delay([])
  const res = INSTRUMENTS.filter((i) => i.symbol.toLowerCase().includes(k) || i.name.toLowerCase().includes(k)).slice(
    0,
    20,
  )
  return delay(res)
}

export async function getInstrument(symbol: string): Promise<Instrument | undefined> {
  return delay(INSTRUMENTS.find((i) => i.symbol === symbol))
}

export async function getFundamentals(symbol: string): Promise<Fundamentals | undefined> {
  return delay(FUNDAMENTALS.find((f) => f.symbol === symbol))
}

export async function getCommunitySummary(symbol: string, window: "7d" | "30d" | "90d"): Promise<ReviewSummary> {
  return delay(buildSummary(symbol, window))
}

export async function listReviews(
  symbol: string,
  filters: Partial<{
    sentiment: "pos" | "neu" | "neg"
    recency: "7d" | "30d" | "90d"
    facet: "fees" | "performance" | "execution" | "service"
    source: "in-app" | "external"
  }>,
): Promise<Review[]> {
  const recDays = { "7d": 7, "30d": 30, "90d": 90 }
  const cutoff = filters.recency ? recDays[filters.recency] : 90
  const from = new Date()
  from.setDate(from.getDate() - cutoff)
  const out = REVIEWS.filter((r) => {
    return (
      r.symbol === symbol &&
      new Date(r.createdAt) >= from &&
      (!filters.sentiment || r.sentiment === filters.sentiment) &&
      (!filters.facet || r.facet === filters.facet) &&
      (!filters.source || r.source === filters.source)
    )
  }).slice(0, 30)
  return delay(out)
}

// Stubs to satisfy contracts
export async function postReview(): Promise<{ ok: true }> {
  return delay({ ok: true })
}
export async function getPortfolio(): Promise<Holding[]> {
  return delay(PORTFOLIO)
}

export async function getWatchlist(): Promise<string[]> {
  // In a real app this would come from server. Use empty by default.
  return delay([])
}
export async function toggleWatchlist(symbol: string): Promise<{ inWatchlist: boolean }> {
  // No-op; local state handles it
  return delay({ inWatchlist: true })
}
