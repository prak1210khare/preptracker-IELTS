"use client"

import { Flame, Target, Clock, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { StudySession, BandScore } from "@/lib/ielts-store"

interface StatsCardsProps {
  sessions: StudySession[]
  scores: BandScore[]
  currentStreak: number
  longestStreak: number
}

export function StatsCards({ sessions, scores, currentStreak, longestStreak }: StatsCardsProps) {
  const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0)
  const totalHours = Math.round(totalMinutes / 60 * 10) / 10
  const avgBand =
    scores.length > 0
      ? Math.round((scores.reduce((sum, s) => sum + s.score, 0) / scores.length) * 2) / 2
      : 0

  const stats = [
    {
      label: "Current Streak",
      value: `${currentStreak} day${currentStreak !== 1 ? "s" : ""}`,
      subtitle: `Longest: ${longestStreak} days`,
      icon: Flame,
      iconColor: "text-warning",
      iconBg: "bg-warning/10",
    },
    {
      label: "Total Sessions",
      value: sessions.length.toString(),
      subtitle: `${totalHours}h total study time`,
      icon: Target,
      iconColor: "text-primary",
      iconBg: "bg-primary/10",
    },
    {
      label: "Study Time",
      value: `${totalHours}h`,
      subtitle: `~${Math.round(totalMinutes / Math.max(sessions.length, 1))} min/session`,
      icon: Clock,
      iconColor: "text-accent",
      iconBg: "bg-accent/10",
    },
    {
      label: "Avg Band Score",
      value: avgBand > 0 ? avgBand.toFixed(1) : "--",
      subtitle: scores.length > 0 ? `From ${scores.length} test${scores.length !== 1 ? "s" : ""}` : "No scores yet",
      icon: TrendingUp,
      iconColor: "text-success",
      iconBg: "bg-success/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">{stat.label}</span>
                <span className="font-display text-2xl font-bold tracking-tight text-foreground">{stat.value}</span>
                <span className="text-xs text-muted-foreground">{stat.subtitle}</span>
              </div>
              <div className={`rounded-lg p-2 ${stat.iconBg}`}>
                <stat.icon className={`h-4 w-4 ${stat.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
