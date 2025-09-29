"use client"

import { useQuery } from "@tanstack/react-query"
import { getInstrument } from "@/lib/api"
import { cn } from "@/lib/utils"

export function PriceHeader({ symbol }: { symbol: string }) {
  const { data } = useQuery({ queryKey: ["instrument", symbol], queryFn: () => getInstrument(symbol) })
  if (!data) return null
  return (
    <div className="flex items-end justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-balance">
          {data.name} ({data.symbol})
        </h1>
        <p className="text-sm text-muted-foreground">
          {data.type}
          {data.sector ? ` • ${data.sector}` : ""}
        </p>
      </div>
      <div className="text-right">
        <div className="text-2xl font-mono">${data.price.toFixed(2)}</div>
        <div className={cn("text-sm", data.changePct >= 0 ? "text-green-600" : "text-red-600")}>
          {data.changePct >= 0 ? "+" : ""}
          {data.changePct.toFixed(2)}%
        </div>
      </div>
    </div>
  )
}
