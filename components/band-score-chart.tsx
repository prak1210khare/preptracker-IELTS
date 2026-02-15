"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"
import type { BandScore } from "@/lib/ielts-store"

interface BandScoreChartProps {
  scores: BandScore[]
  targetBand?: number
}

export function BandScoreChart({ scores, targetBand = 7.0 }: BandScoreChartProps) {
  const sortedScores = [...scores].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  )

  const chartData = sortedScores.map((s) => ({
    date: new Date(s.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    score: s.score,
    section: s.section,
  }))

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="font-display text-base font-semibold text-foreground">
            Band Score Progress
          </CardTitle>
          <div className="flex items-center gap-1.5">
            <div className="h-0.5 w-4 bg-warning" />
            <span className="text-xs text-muted-foreground">Target: {targetBand}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {chartData.length < 2 ? (
          <div className="flex h-48 items-center justify-center">
            <p className="text-sm text-muted-foreground">
              Log at least 2 scores to see your progress chart.
            </p>
          </div>
        ) : (
          <div className="w-full" style={{ minHeight: 192 }}>
            <ResponsiveContainer width="100%" height={192} minWidth={0}>
              <LineChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[4, 9]}
                  ticks={[4, 5, 6, 7, 8, 9]}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={24}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12,
                    color: "hsl(var(--foreground))",
                  }}
                />
                <ReferenceLine
                  y={targetBand}
                  stroke="hsl(var(--warning))"
                  strokeDasharray="6 3"
                  strokeWidth={1.5}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2.5}
                  dot={{
                    fill: "hsl(var(--primary))",
                    stroke: "hsl(var(--card))",
                    strokeWidth: 2,
                    r: 4,
                  }}
                  activeDot={{
                    fill: "hsl(var(--primary))",
                    stroke: "hsl(var(--primary-foreground))",
                    strokeWidth: 2,
                    r: 6,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
