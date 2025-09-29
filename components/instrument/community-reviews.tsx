"use client"

import { useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { listReviews } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

type SentimentAll = "all" | "pos" | "neu" | "neg"
type RecencyAll = "7d" | "30d" | "90d"
type FacetAll = "all" | "fees" | "performance" | "execution" | "service"
type SourceAll = "all" | "in-app" | "external"

export function CommunityReviews({ symbol }: { symbol: string }) {
  const [sentiment, setSentiment] = useState<SentimentAll>("all")
  const [recency, setRecency] = useState<RecencyAll>("30d")
  const [facet, setFacet] = useState<FacetAll>("all")
  const [source, setSource] = useState<SourceAll>("all")

  const filters = useMemo(
    () => ({
      sentiment: sentiment === "all" ? undefined : sentiment,
      recency,
      facet: facet === "all" ? undefined : facet,
      source: source === "all" ? undefined : source,
    }),
    [sentiment, recency, facet, source],
  )

  const { data, isLoading } = useQuery({
    queryKey: ["reviews", symbol, filters],
    queryFn: () => listReviews(symbol, filters),
  })

  return (
    <Card>
      <CardHeader className="space-y-3">
        <CardTitle className="text-base">Community Reviews</CardTitle>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Sentiment</span>
            <ToggleGroup
              type="single"
              value={sentiment}
              onValueChange={(v) => v && setSentiment(v as SentimentAll)}
              className="justify-start"
            >
              <ToggleGroupItem value="all">All</ToggleGroupItem>
              <ToggleGroupItem value="pos" aria-label="Positive">
                + Pos
              </ToggleGroupItem>
              <ToggleGroupItem value="neu" aria-label="Neutral">
                = Neu
              </ToggleGroupItem>
              <ToggleGroupItem value="neg" aria-label="Negative">
                - Neg
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Recency</span>
            <Select value={recency} onValueChange={(v) => setRecency(v as RecencyAll)}>
              <SelectTrigger>
                <SelectValue placeholder="30d" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Facet</span>
            <Select value={facet} onValueChange={(v) => setFacet(v as FacetAll)}>
              <SelectTrigger>
                <SelectValue placeholder="Facet" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All facets</SelectItem>
                <SelectItem value="fees">Fees</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
                <SelectItem value="execution">Execution</SelectItem>
                <SelectItem value="service">Service</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Source</span>
            <Select value={source} onValueChange={(v) => setSource(v as SourceAll)}>
              <SelectTrigger>
                <SelectValue placeholder="Source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All sources</SelectItem>
                <SelectItem value="in-app">In-app</SelectItem>
                <SelectItem value="external">External</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading reviews…</p>
        ) : !data || data.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reviews match your filters.</p>
        ) : (
          <ul className="space-y-2">
            {data.map((r) => (
              <li key={r.id} className="border rounded-md p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className={cn(
                        r.sentiment === "pos"
                          ? "text-green-700 dark:text-green-300"
                          : r.sentiment === "neg"
                            ? "text-red-700 dark:text-red-300"
                            : "",
                      )}
                    >
                      {r.sentiment.toUpperCase()}
                    </Badge>
                    <Badge variant="outline">{r.facet}</Badge>
                    <Badge variant="outline">{r.source}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="mt-2 text-sm">{r.text}</p>
                <div className="mt-2 text-xs text-muted-foreground">Helpful: {r.helpful}</div>
              </li>
            ))}
          </ul>
        )}
        <p className="text-xs text-muted-foreground">
          Opinions only, not advice. Please do your own research before making investment decisions.
        </p>
      </CardContent>
    </Card>
  )
}
