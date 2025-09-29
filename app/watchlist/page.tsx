"use client"

import { useAppStore } from "@/lib/store"
import Link from "next/link"

export default function WatchlistPage() {
  const { watchlist } = useAppStore()
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Watchlist</h1>
      {watchlist.length === 0 ? (
        <p className="text-sm text-muted-foreground">No symbols watched yet. Use Explore to add.</p>
      ) : (
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {watchlist.map((s) => (
            <li key={s} className="border rounded-md p-3">
              <Link href={`/instrument/${s}`} className="hover:underline font-medium">
                {s}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
