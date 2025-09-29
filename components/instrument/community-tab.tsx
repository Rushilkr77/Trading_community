"use client"

import Link from "next/link"
import { useAppStore } from "@/lib/store"
import { CommunityLens } from "@/components/instrument/community-lens"
import { CommunityReviews } from "@/components/instrument/community-reviews"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function CommunityTab({ symbol }: { symbol: string }) {
  const { enableCommunity } = useAppStore()
  if (!enableCommunity) {
    return (
      <Card>
        <CardContent className="p-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-muted-foreground">
              Community features are disabled. Enable them in Settings to view opinions and reviews.
            </p>
            <Button asChild size="sm" variant="outline">
              <Link href="/settings">Open Settings</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <CommunityLens symbol={symbol} />
      <CommunityReviews symbol={symbol} />
      <p className="text-xs text-muted-foreground">
        Community content reflects user opinions and is for informational purposes only. It is not investment advice.
      </p>
    </div>
  )
}
