"use client"

import { Headphones, BookOpen, PenTool, Mic } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { StudySession, Section } from "@/lib/ielts-store"

const sectionIcons: Record<Section, typeof Headphones> = {
  listening: Headphones,
  reading: BookOpen,
  writing: PenTool,
  speaking: Mic,
}

const sectionColors: Record<Section, string> = {
  listening: "bg-chart-1/10 text-chart-1",
  reading: "bg-chart-2/10 text-chart-2",
  writing: "bg-chart-3/10 text-chart-3",
  speaking: "bg-chart-4/10 text-chart-4",
}

interface RecentSessionsProps {
  sessions: StudySession[]
}

export function RecentSessions({ sessions }: RecentSessionsProps) {
  const recentSessions = [...sessions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 8)

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-base font-semibold text-foreground">
          Recent Sessions
        </CardTitle>
      </CardHeader>
      <CardContent>
        {recentSessions.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No sessions yet. Start studying to track your progress!
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {recentSessions.map((session) => {
              const Icon = sectionIcons[session.section]
              return (
                <div
                  key={session.id}
                  className="flex items-center gap-3 rounded-lg border border-border bg-background p-3 transition-colors hover:bg-muted/50"
                >
                  <div className={`rounded-lg p-2 ${sectionColors[session.section]}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex flex-1 flex-col gap-0.5">
                    <span className="text-sm font-medium capitalize text-foreground">
                      {session.section}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(session.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      &middot; {session.duration} min
                    </span>
                  </div>
                  {session.bandScore && (
                    <Badge variant="secondary" className="bg-muted text-foreground">
                      {session.bandScore.toFixed(1)}
                    </Badge>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
