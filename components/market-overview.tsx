import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"

export function MarketOverview() {
  const stats = [
    { label: "大盘指数", value: "2,847.62", change: "+3.24%", trend: "up" },
    { label: "热门饰品", value: "1,234", change: "+156", trend: "up" },
    { label: "日均交易", value: "98,765", change: "-2.3%", trend: "down" },
    { label: "活跃用户", value: "45,678", change: "+8.7%", trend: "up" },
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
