"use client"

import { useQuery } from "@tanstack/react-query"
import { getFundamentals } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GlossaryChip } from "./glossary-chip"

export function FundamentalsGrid({ symbol }: { symbol: string }) {
  const { data } = useQuery({ queryKey: ["fundamentals", symbol], queryFn: () => getFundamentals(symbol) })
  if (!data) return null
  const f = data
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fundamentals</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">P/E </span>
            <GlossaryChip slug="pe" /> <div className="font-mono">{f.pe}</div>
          </div>
          <div>
            <span className="text-muted-foreground">EPS </span>
            <GlossaryChip slug="eps" /> <div className="font-mono">{f.eps}</div>
          </div>
          <div>
            <span className="text-muted-foreground">ROE </span>
            <GlossaryChip slug="roe" /> <div className="font-mono">{f.roe}%</div>
          </div>
          <div>
            <span className="text-muted-foreground">Beta </span>
            <GlossaryChip slug="beta" /> <div className="font-mono">{f.beta}</div>
          </div>
          {f.expenseRatio !== undefined && (
            <div>
              <span className="text-muted-foreground">Expense Ratio </span>
              <GlossaryChip slug="expense-ratio" /> <div className="font-mono">{f.expenseRatio}%</div>
            </div>
          )}
          {f.marketCap !== undefined && (
            <div>
              <span className="text-muted-foreground">Market Cap</span>
              <div className="font-mono">${(f.marketCap / 1000).toFixed(0)}B</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
