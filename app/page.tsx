import { MarketOverview } from "@/components/market-overview"
import { CandlestickChart } from "@/components/candlestick-chart"
import { MarketStats } from "@/components/market-stats"
import { TrendingItems } from "@/components/trending-items"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <svg className="h-6 w-6 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">CS2 饰品交易所</h1>
              <p className="text-xs text-muted-foreground">专业饰品价格追踪平台</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs text-muted-foreground">市场总值</div>
              <div className="text-lg font-bold text-primary">¥3,456,789,123</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">24h成交量</div>
              <div className="text-lg font-bold text-accent">¥456,123,890</div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <div className="mb-6">
          <MarketOverview />
        </div>

        <div className="mb-6">
          <CandlestickChart />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <MarketStats />
          </div>
          <div>
            <TrendingItems />
          </div>
        </div>
      </main>
    </div>
  )
}
