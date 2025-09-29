"use client"

import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getMarketOverview } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function TopMovers() {
  const { data } = useQuery({ queryKey: ["market-overview"], queryFn: getMarketOverview })
  const movers = data?.topMovers ?? []
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {movers.map((m) => (
        <Card key={m.symbol}>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">
              <Link href={`/instrument/${m.symbol}`} className="hover:underline">
                {m.symbol}
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <div className="text-pretty">{m.name}</div>
            <div className="mt-2 flex items-center gap-2">
              <span className="font-mono">${m.price.toFixed(2)}</span>
              <span className={cn(m.changePct >= 0 ? "text-green-600" : "text-red-600")}>
                {m.changePct >= 0 ? "+" : ""}
                {m.changePct.toFixed(2)}%
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
