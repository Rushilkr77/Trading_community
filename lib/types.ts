export type Instrument = {
  symbol: string
  name: string
  type: "Stock" | "ETF" | "MF"
  price: number
  changePct: number
  sector?: string
}

export type Fundamentals = {
  symbol: string
  pe: number
  eps: number
  roe: number
  xirr?: number
  beta: number
  expenseRatio?: number
  marketCap?: number
}

export type Review = {
  id: string
  symbol: string
  text: string
  sentiment: "pos" | "neu" | "neg"
  facet: "fees" | "performance" | "execution" | "service"
  source: "in-app" | "external"
  createdAt: string
  helpful: number
}

export type ReviewSummary = {
  symbol: string
  window: "7d" | "30d" | "90d"
  coveragePct: number
  counts: { pos: number; neu: number; neg: number }
  facets: { name: "fees" | "performance" | "execution" | "service"; pos: number; neg: number }[]
  pros: string[]
  cons: string[]
  nuances: string[]
  topTerms?: { term: string; count: number; lastSeen: string }[]
}

export type GlossaryTerm = {
  slug: string
  label: string
  shortDef: string
  longDef: string
  example?: string
  related?: string[]
}

export type Holding = {
  symbol: string
  qty: number
  avgPrice: number
  value: number
  pnl: number
}
