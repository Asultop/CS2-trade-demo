import { Card } from "@/components/ui/card"
import { TrendingUp, AlertTriangle } from "lucide-react"

export function TrendingItems() {
  const trending = [
    { name: "AK-47 红线", price: "¥1,820", change: "+51.7%", alert: true },
    { name: "M4A4 龙王", price: "¥8,950", change: "+45.2%", alert: true },
    { name: "AWP 二西莫夫", price: "¥3,240", change: "+38.9%", alert: false },
    { name: "匕首 渐变大理石", price: "¥12,300", change: "+12.4%", alert: false },
    { name: "手套 深红之网", price: "¥24,500", change: "+28.4%", alert: true },
  ]

  return (
    <Card className="bg-card p-6">
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-bold text-foreground">热门饰品</h2>
      </div>

      <div className="space-y-3">
        {trending.map((item, index) => (
          <div
            key={index}
            className="rounded-lg border border-border bg-secondary/30 p-3 transition-colors hover:bg-secondary/50"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-foreground">{item.name}</p>
                  {item.alert && <AlertTriangle className="h-4 w-4 text-destructive" />}
                </div>
                <p className="mt-1 text-sm font-semibold text-primary">{item.change}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground">{item.price}</p>
              </div>
            </div>
            {item.alert && (
              <div className="mt-2 flex items-center gap-1 text-xs text-destructive">
                <AlertTriangle className="h-3 w-3" />
                <span>异常波动</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg bg-muted/50 p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground">市场分析</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          当前市场呈现强势拉升态势，多个热门饰品出现异常波动。成交量显著增加，疑似有大资金入场操盘。投资者需警惕高位回调风险。
        </p>
      </div>
    </Card>
  )
}
