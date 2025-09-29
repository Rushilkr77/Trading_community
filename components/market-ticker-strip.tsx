"use client"

import { useQuery } from "@tanstack/react-query"
import { getMarketOverview } from "@/lib/api"
import { cn } from "@/lib/utils"

export function MarketTickerStrip() {
  const { data } = useQuery({ queryKey: ["market-overview"], queryFn: getMarketOverview })
  const ticker = data?.ticker ?? []
  return (
    <div className="overflow-x-auto border rounded-md">
      <div className="flex gap-6 px-4 py-2 min-w-max">
        {ticker.map((t) => (
          <div key={t.symbol} className="flex items-center gap-2">
            <span className="font-mono">{t.symbol}</span>
            <span className="text-muted-foreground">${t.price.toFixed(2)}</span>
            <span className={cn("font-medium", t.changePct >= 0 ? "text-green-600" : "text-red-600")}>
              {t.changePct >= 0 ? "+" : ""}
              {t.changePct.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
