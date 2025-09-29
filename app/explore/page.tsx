"use client"

import { useSearchParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { searchInstruments } from "@/lib/api"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ExplorePage() {
  const sp = useSearchParams()
  const q = sp.get("q") ?? ""
  const { data } = useQuery({ queryKey: ["search", q], queryFn: () => searchInstruments(q), enabled: !!q })
  const { watchlist, toggleWatchlist } = useAppStore()

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Explore</h1>
      {!q ? <p className="text-sm text-muted-foreground">Search above to find instruments.</p> : null}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {data?.map((i) => {
          const inW = watchlist.includes(i.symbol)
          return (
            <div key={i.symbol} className="border rounded-md p-3">
              <div className="flex items-center justify-between">
                <Link href={`/instrument/${i.symbol}`} className="font-medium hover:underline">
                  {i.symbol} – {i.name}
                </Link>
                <Button size="sm" variant={inW ? "secondary" : "outline"} onClick={() => toggleWatchlist(i.symbol)}>
                  {inW ? "Remove" : "Watch"}
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
