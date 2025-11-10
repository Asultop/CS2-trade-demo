import { Card } from "@/components/ui/card"

export function MarketStats() {
  const topGainers = [
    { name: "M4A4 | 龙王", price: "¥8,950", change: "+45.2%", volume: "¥2.3M" },
    { name: "AK-47 | 红线", price: "¥1,820", change: "+51.7%", volume: "¥4.8M" },
    { name: "AWP | 二西莫夫", price: "¥3,240", change: "+38.9%", volume: "¥1.9M" },
    { name: "手套 | 深红之网", price: "¥24,500", change: "+28.4%", volume: "¥890K" },
  ]

  const topVolume = [
    { name: "AK-47 | 红线", volume: "¥4.8M", trades: "2,456" },
    { name: "M4A4 | 龙王", volume: "¥2.3M", trades: "856" },
    { name: "AWP | 二西莫夫", volume: "¥1.9M", trades: "1,234" },
    { name: "手套 | 深红之网", volume: "¥890K", trades: "234" },
  ]

  return (
    <Card className="bg-card p-6">
      <h2 className="mb-4 text-lg font-bold text-foreground">市场统计</h2>

      <div className="mb-6">
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">涨幅榜 TOP 4</h3>
        <div className="space-y-3">
          {topGainers.map((item, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">成交额: {item.volume}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground">{item.price}</p>
                <p className="text-sm font-semibold text-primary">{item.change}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">成交量排行</h3>
        <div className="space-y-3">
          {topVolume.map((item, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-sm font-bold text-accent">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.trades} 笔交易</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-accent">{item.volume}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
