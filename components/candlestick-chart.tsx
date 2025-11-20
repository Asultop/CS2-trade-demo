"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import Image from "next/image"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts"

export function CandlestickChart() {
  const [selectedPeriod, setSelectedPeriod] = useState("1D")
  const periods = ["1H", "4H", "1D", "1W", "1M"]

  // const priceData = [
  //   { time: "00:00", price: 7, volume: 320 },
  //   { time: "02:00", price: 620, volume: 450 },
  //   { time: "04:00", price: 590, volume: 380 },
  //   { time: "06:00", price: 680, volume: 620 },
  //   { time: "08:00", price: 750, volume: 890 },
  //   { time: "10:00", price: 820, volume: 1150 },
  //   { time: "12:00", price: 880, volume: 1420 },
  //   { time: "14:00", price: 950, volume: 1680 },
  //   { time: "16:00", price: 700, volume: 1950 },
  //   { time: "18:00", price: 1100, volume: 2280 },
  //   { time: "20:00", price: 1180, volume: 2650 },
  //   { time: "22:00", price: 2100, volume: 3100 },
  // ]
  const priceData = [
    { time: "00:00", price: 2100, volume: 1500 },
    { time: "01:00", price: 2105, volume: 1200 },
    { time: "02:00", price: 2102, volume: 1100 },
    { time: "03:00", price: 2110, volume: 1300 },
    { time: "04:00", price: 2120, volume: 1400 },
    { time: "05:00", price: 2125, volume: 1600 },
    { time: "06:00", price: 2130, volume: 1800 },
    { time: "07:00", price: 2140, volume: 2000 },
    { time: "08:00", price: 2155, volume: 2500 },
    { time: "09:00", price: 2450, volume: 8000 },    // 开始被操盘，成交量放大
    { time: "10:00", price: 3200, volume: 15000 },
    { time: "11:00", price: 5000, volume: 50000 },
    { time: "12:00", price: 15000, volume: 120000 }, // 拉升到顶点
    { time: "13:00", price: 18000, volume: 90000 },
    { time: "14:00", price: 22000, volume: 70000 },
    { time: "15:00", price: 20000, volume: 50000 }, // 分仓出货，成交量仍高
    { time: "16:00", price: 3, volume: 300000 },    // 崩盘，当日最后在 16:00 暴跌至 3，伴随巨大抛售量
  ]

  // 将数据分段（连续上涨或下跌）以便每段分别渲染不同颜色
  const buildSegmentedData = (data: { time: string; price: number; volume: number }[]) => {
    const n = data.length
    if (n === 0) return { chartData: data, segments: [] as any[] }

    type Seg = { start: number; end: number; dir: "up" | "down" }
    const segs: Seg[] = []

    for (let i = 0; i < n - 1; i++) {
      const dir = data[i + 1].price - data[i].price >= 0 ? "up" : "down"
      if (segs.length === 0) segs.push({ start: i, end: i + 1, dir })
      else {
        const last = segs[segs.length - 1]
        if (last.dir === dir) last.end = i + 1
        else segs.push({ start: i, end: i + 1, dir })
      }
    }

    // 生成 chartData（为每段创建字段 seg{i}，段外为 null）
    const chartData = data.map((d) => ({ ...d })) as any[]
    segs.forEach((s, idx) => {
      const key = `seg${idx}`
      for (let k = 0; k < n; k++) {
        chartData[k][key] = k >= s.start && k <= s.end ? data[k].price : null
      }
    })

    return { chartData, segments: segs }
  }

  const { chartData, segments } = buildSegmentedData(priceData)

  const hexToRgba = (hex: string, alpha = 1) => {
    const h = hex.replace('#', '')
    const bigint = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
    const r = (bigint >> 16) & 255
    const g = (bigint >> 8) & 255
    const b = bigint & 255
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }

  const initialPrice = priceData[0].price
  const currentPrice = priceData[priceData.length - 1].price
  const priceChange = ((currentPrice - initialPrice) / initialPrice) * 100

  const isRising = priceChange >= 0
  const mainColor = isRising ? "#ef4444" : "#22c55e" // 涨红跌绿
  const { resolvedTheme } = useTheme()

  // 标签使用当前主题主色的对比色（保证在当前主题上可见）
  const [labelColor, setLabelColor] = useState<string>("#111827")
  useEffect(() => {
    // 简化策略：根据 resolvedTheme 直接选取对比色
    // dark -> 白色，light -> 深色（接近 tailwind gray-900）
    try {
      if (resolvedTheme === "dark") setLabelColor("#ffffff")
      else setLabelColor("#111827")
    } catch (e) {
      setLabelColor("#111827")
    }
  }, [resolvedTheme])

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      const change = ((data.price - initialPrice) / initialPrice) * 100
      const changeColor = change >= 0 ? "#ef4444" : "#22c55e"
      return (
        <div className="rounded-lg border border-border bg-background/95 p-3 shadow-lg backdrop-blur-sm">
            <p className="text-sm font-medium" style={{ color: labelColor }}>
              {data.time}
            </p>
            <p className="mt-1 text-lg font-bold" style={{ color: labelColor }}>
              ¥{data.price.toFixed(2)}
            </p>
            <p className="text-sm" style={{ color: changeColor }}>
              {change >= 0 ? "+" : ""}
              {change.toFixed(2)}%
            </p>
            <p className="mt-1 text-xs" style={{ color: labelColor, opacity: 0.7 }}>
              成交量: {data.volume}
            </p>
          </div>
      )
    }
    return null
  }

  const VolumeTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="rounded-lg border border-border bg-background/95 p-2 shadow-lg backdrop-blur-sm">
            <p className="text-xs" style={{ color: labelColor, opacity: 0.7 }}>
              {data.time}
            </p>
            <p className="text-sm font-bold" style={{ color: labelColor }}>
              成交量: {data.volume}
            </p>
          </div>
      )
    }
    return null
  }

  return (
    <Card className="bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image src="/eg-sticker.png" alt="Evil Geniuses Sticker" width={60} height={60} className="rounded-lg" />
          <div>
            <h2 className="text-lg font-bold" style={{ color: labelColor }}>
              Evil Geniuses（全息）
            </h2>
            <p className="text-sm text-muted-foreground">印花 | 2021巴黎Major</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div>
            <span className="text-xs text-muted-foreground">当前价格</span>
            <p className="text-2xl font-bold" style={{ color: mainColor }}>
              ¥{currentPrice.toFixed(2)}
            </p>
          </div>
          <div>
            <span className="text-xs text-muted-foreground">24h涨幅</span>
            <p className="text-xl font-bold" style={{ color: mainColor }}>
              {priceChange >= 0 ? "+" : ""}
              {priceChange.toFixed(2)}%
            </p>
          </div>
          <div className="flex gap-2">
            {periods.map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`rounded px-3 py-1 text-sm font-medium transition-colors ${
                  selectedPeriod === period
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={labelColor} opacity={0.12} />
            <XAxis dataKey="time" stroke={labelColor} fontSize={12} tickLine={false} />
            <YAxis stroke={labelColor} fontSize={12} tickLine={false} tickFormatter={(value) => `¥${value}`} />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: hexToRgba(mainColor, 0.65), strokeWidth: 1, strokeDasharray: "5 5" }}
            />
            <ReferenceLine
              y={initialPrice}
              stroke={hexToRgba(mainColor, 0.28)}
              strokeDasharray="3 3"
              strokeWidth={1}
              opacity={0.6}
            />

            {segments.map((s, idx) => {
              const segColor = s.dir === 'up' ? '#ef4444' : '#22c55e'
              return (
                <Area
                  key={idx}
                  type="monotone"
                  dataKey={`seg${idx}`}
                  stroke={hexToRgba(segColor, 0.9)}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill={hexToRgba(segColor, 0.12)}
                  connectNulls={false}
                  isAnimationActive={true}
                  animationDuration={400}
                  dot={false}
                />
              )
            })}
          </AreaChart>
        </ResponsiveContainer>

        <ResponsiveContainer width="100%" height={80}>
          <BarChart data={priceData} margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
            <XAxis dataKey="time" stroke={labelColor} fontSize={12} tickLine={false} />
            <Tooltip content={<VolumeTooltip />} cursor={{ fill: hexToRgba(mainColor, 0.08) }} />
            <Bar dataKey="volume" fill={hexToRgba(mainColor, 0.28)} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
