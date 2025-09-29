import { MarketTickerStrip } from "@/components/market-ticker-strip"
import { TopMovers } from "@/components/top-movers"

export default function HomePage() {
  return (
    <div className="space-y-6">
      <MarketTickerStrip />
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Top Movers</h2>
        <TopMovers />
      </section>
    </div>
  )
}
