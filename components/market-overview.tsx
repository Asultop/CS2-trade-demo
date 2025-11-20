import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"

export function MarketOverview() {
  const stats = [
    { label: "大盘指数", value: "1135.62", change: "-27.24%", trend: "down" },
    { label: "热门饰品", value: "678", change: "-556", trend: "down" },
    { label: "日均交易", value: "113574", change: "+22.3%", trend: "up" },
    { label: "活跃用户", value: "65,678", change: "+18.7%", trend: "up" },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index} className="bg-card p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{stat.value}</p>
              <div
                className={`mt-2 flex items-center gap-1 text-sm font-medium ${
                  stat.trend === "up" ? "text-primary" : "text-destructive"
                }`}
              >
                {stat.trend === "up" ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                <span>{stat.change}</span>
              </div>
            </div>
            <div className={`rounded-lg p-2 ${stat.trend === "up" ? "bg-primary/10" : "bg-destructive/10"}`}>
              <Activity className={`h-5 w-5 ${stat.trend === "up" ? "text-primary" : "text-destructive"}`} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
