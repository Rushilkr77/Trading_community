import { PriceHeader } from "@/components/instrument/price-header"
import { FundamentalsGrid } from "@/components/instrument/fundamentals-grid"
import { CommunityLens } from "@/components/instrument/community-lens"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CommunityTab } from "@/components/instrument/community-tab"

export default function InstrumentPage({ params }: { params: { symbol: string } }) {
  const { symbol } = params
  return (
    <div className="space-y-6">
      <PriceHeader symbol={symbol} />
      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="chart">Chart</TabsTrigger>
          <TabsTrigger value="fundamentals">Fundamentals</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <FundamentalsGrid symbol={symbol} />
          <CommunityLens symbol={symbol} />
        </TabsContent>

        <TabsContent value="chart" className="space-y-4">
          <div className="border rounded-md p-6 h-64 flex items-center justify-center text-sm text-muted-foreground">
            {"[Placeholder chart with range selector]"}
          </div>
        </TabsContent>

        <TabsContent value="fundamentals" className="space-y-4">
          <FundamentalsGrid symbol={symbol} />
        </TabsContent>

        <TabsContent value="community" className="space-y-4">
          <CommunityTab symbol={symbol} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
