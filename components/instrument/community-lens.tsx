"use client"

import { useQuery } from "@tanstack/react-query"
import { getCommunitySummary } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function CommunityLens({ symbol }: { symbol: string }) {
  const { data } = useQuery({
    queryKey: ["community-summary", symbol, "30d"],
    queryFn: () => getCommunitySummary(symbol, "30d"),
  })
  if (!data) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle>Community Lens (30d)</CardTitle>
      </CardHeader>
      <CardContent className="text-sm">
        <div className="flex flex-wrap gap-4">
          <div>
            <div className="text-muted-foreground">Coverage</div>
            <div className="font-medium">{data.coveragePct}%</div>
          </div>
          <div>
            <div className="text-muted-foreground">Sentiment</div>
            <div className="font-medium">
              +{data.counts.pos} / {data.counts.neu} / -{data.counts.neg}
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <div className="text-muted-foreground">Pros</div>
            <ul className="list-disc list-inside">
              {data.pros.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-muted-foreground">Cons</div>
            <ul className="list-disc list-inside">
              {data.cons.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-muted-foreground">Nuances</div>
            <ul className="list-disc list-inside">
              {data.nuances.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
        {data.topTerms?.length ? (
          <div className="mt-4">
            <div className="text-muted-foreground mb-2">Top terms</div>
            <div className="flex flex-wrap gap-2">
              {data.topTerms.map((t, i) => (
                <Badge key={i} variant="secondary">
                  {t.term} · {t.count}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
