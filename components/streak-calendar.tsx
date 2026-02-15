"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { StudySession, Section } from "@/lib/ielts-store"

const SECTION_LABELS: Record<Section, string> = {
  listening: "L",
  reading: "R",
  writing: "W",
  speaking: "S",
}

const SECTION_COLORS: Record<Section, string> = {
  listening: "bg-chart-1 text-primary-foreground",
  reading: "bg-chart-2 text-primary-foreground",
  writing: "bg-chart-3 text-primary-foreground",
  speaking: "bg-chart-4 text-primary-foreground",
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

const DAY_HEADERS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

interface StreakCalendarProps {
  sessions: StudySession[]
}

export function StreakCalendar({ sessions }: StreakCalendarProps) {
  const [monthOffset, setMonthOffset] = useState(0)

  const { year, month, daysInMonth, startDayOfWeek, todayStr } = useMemo(() => {
    const now = new Date()
    const viewDate = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1)
    const y = viewDate.getFullYear()
    const m = viewDate.getMonth()
    const dim = new Date(y, m + 1, 0).getDate()
    // getDay() returns 0 for Sunday; convert to Monday-based (0=Mon, 6=Sun)
    const rawDay = new Date(y, m, 1).getDay()
    const sdow = rawDay === 0 ? 6 : rawDay - 1
    const tStr = now.toISOString().split("T")[0]
    return { year: y, month: m, daysInMonth: dim, startDayOfWeek: sdow, todayStr: tStr }
  }, [monthOffset])

  // Build a map from date string -> sessions on that day
  const sessionsByDate = useMemo(() => {
    const map: Record<string, StudySession[]> = {}
    for (const s of sessions) {
      if (!map[s.date]) map[s.date] = []
      map[s.date].push(s)
    }
    return map
  }, [sessions])

  // Build all day cells: leading blanks + actual days
  const cells: (null | { day: number; dateStr: string })[] = []
  for (let i = 0; i < startDayOfWeek; i++) {
    cells.push(null)
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const mm = String(month + 1).padStart(2, "0")
    const dd = String(d).padStart(2, "0")
    cells.push({ day: d, dateStr: `${year}-${mm}-${dd}` })
  }

  // Split into weeks (rows of 7)
  const weeks: (typeof cells)[] = []
  for (let i = 0; i < cells.length; i += 7) {
    const row = cells.slice(i, i + 7)
    while (row.length < 7) row.push(null)
    weeks.push(row)
  }

  const canGoForward = monthOffset < 0

  function summarizeSessions(daySessions: StudySession[]): React.ReactNode {
    if (daySessions.length === 0) return null

    // Group sessions by section and calculate total time per section
    const sectionTimes: Partial<Record<Section, number>> = {}
    for (const s of daySessions) {
      sectionTimes[s.section] = (sectionTimes[s.section] || 0) + s.duration
    }

    const uniqueSections = Object.keys(sectionTimes) as Section[]
    const totalMin = daySessions.reduce((sum, s) => sum + s.duration, 0)

    return (
      <div className="flex flex-col items-center gap-0.5">
        <div className="flex flex-wrap justify-center gap-0.5">
          {uniqueSections.map((sec) => (
            <span
              key={sec}
              className={`group/badge relative inline-flex h-3.5 w-3.5 cursor-default items-center justify-center rounded-sm text-[7px] font-bold leading-none ${SECTION_COLORS[sec]}`}
            >
              {SECTION_LABELS[sec]}
              <span className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[10px] font-medium text-background opacity-0 shadow-lg transition-opacity group-hover/badge:opacity-100">
                {sec.charAt(0).toUpperCase() + sec.slice(1)}: {sectionTimes[sec]}min
                <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-foreground" />
              </span>
            </span>
          ))}
        </div>
        <span className="text-[8px] leading-none text-muted-foreground">
          {totalMin}m
        </span>
      </div>
    )
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="font-display text-base font-semibold text-foreground">
            Study Activity
          </CardTitle>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setMonthOffset((o) => o - 1)}
              aria-label="Previous month"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="min-w-[120px] text-center text-sm font-medium text-foreground">
              {MONTH_NAMES[month]} {year}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setMonthOffset((o) => o + 1)}
              disabled={!canGoForward}
              aria-label="Next month"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Day of week headers */}
        <div className="mb-1 grid grid-cols-7 gap-1">
          {DAY_HEADERS.map((d) => (
            <span key={d} className="text-center text-[10px] font-medium text-muted-foreground">
              {d}
            </span>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="flex flex-col gap-1">
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-1">
              {week.map((cell, ci) => {
                if (!cell) {
                  return <div key={ci} className="aspect-square" />
                }

                const daySessions = sessionsByDate[cell.dateStr] || []
                const hasSession = daySessions.length > 0
                const isToday = cell.dateStr === todayStr
                const isFuture = cell.dateStr > todayStr

                return (
                  <div
                    key={ci}
                    className={`flex min-h-[52px] flex-col items-center rounded-lg p-0.5 transition-colors ${
                      isFuture
                        ? "bg-transparent opacity-40"
                        : hasSession
                          ? "bg-primary/10 ring-1 ring-primary/30"
                          : isToday
                            ? "ring-1 ring-primary/50 bg-primary/5"
                            : "bg-muted/50"
                    }`}
                    title={cell.dateStr}
                  >
                    <span
                      className={`text-[11px] font-semibold leading-tight ${
                        isToday
                          ? "text-primary"
                          : hasSession
                            ? "text-foreground"
                            : "text-muted-foreground"
                      }`}
                    >
                      {cell.day}
                    </span>
                    {hasSession && summarizeSessions(daySessions)}
                    {!hasSession && !isFuture && isToday && (
                      <span className="mt-0.5 text-[8px] leading-none text-primary/60">
                        Today
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-3 flex flex-wrap items-center justify-between border-t border-border pt-3">
          <div className="flex flex-wrap gap-2">
            {(["listening", "reading", "writing", "speaking"] as Section[]).map((sec) => (
              <div key={sec} className="flex items-center gap-1">
                <span
                  className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm text-[7px] font-bold leading-none ${SECTION_COLORS[sec]}`}
                >
                  {SECTION_LABELS[sec]}
                </span>
                <span className="text-[10px] text-muted-foreground capitalize">
                  {sec}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="h-2.5 w-2.5 rounded-sm bg-muted" />
              <span>No study</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2.5 w-2.5 rounded-sm bg-primary/20 ring-1 ring-primary/30" />
              <span>Studied</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
