"use client"

import { useState, useCallback, useEffect } from "react"
import { Header } from "@/components/header"
import { StatsCards } from "@/components/stats-cards"
import { PracticeLauncher, QuickPracticeCards } from "@/components/practice/practice-launcher"
import type { Section } from "@/lib/ielts-store"
import { RecentSessions } from "@/components/recent-sessions"
import { RewardsSection } from "@/components/rewards-section"
import { StreakCalendar } from "@/components/streak-calendar"
import { BandScoreChart } from "@/components/band-score-chart"
import { SectionBreakdown } from "@/components/section-breakdown"
import { PrizesOverview } from "@/components/prizes-overview"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toaster, toast } from "sonner"
import {
  calculateStreak,
  generateDemoData,
  type StudySession,
  type BandScore,
} from "@/lib/ielts-store"

export default function Page() {
  const [sessions, setSessions] = useState<StudySession[]>([])
  const [scores, setScores] = useState<BandScore[]>([])
  const [claimedRewards, setClaimedRewards] = useState<Set<string>>(new Set())
  const [mounted, setMounted] = useState(false)
  const [practiceOpen, setPracticeOpen] = useState(false)
  const [practiceSection, setPracticeSection] = useState<Section | null>(null)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    const demoData = generateDemoData()
    setSessions(demoData.sessions)
    setScores(demoData.scores)
    setMounted(true)
  }, [])

  const { currentStreak, longestStreak, streakWeeks } = mounted
    ? calculateStreak(sessions)
    : { currentStreak: 0, longestStreak: 0, streakWeeks: 0 }

  const handleAddSession = useCallback((session: StudySession) => {
    setSessions((prev) => [...prev, session])
    toast.success("Session logged!", {
      description: `${session.section.charAt(0).toUpperCase() + session.section.slice(1)} - ${session.duration} min`,
    })
  }, [])

  const handleAddScore = useCallback((score: BandScore) => {
    setScores((prev) => [...prev, score])
  }, [])

  const handleClaimReward = useCallback((rewardId: string) => {
    setClaimedRewards((prev) => new Set([...prev, rewardId]))
    toast.success("Reward claimed!", {
      description: "Check your email for next steps.",
    })
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      <Header
        currentStreak={currentStreak}
        totalSessions={sessions.length}
        sessions={sessions}
        scores={scores}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Top action bar */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              Dashboard
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Track your IELTS preparation and unlock rewards for consistency.
            </p>
          </div>
          <PracticeLauncher
            onAddSession={handleAddSession}
            onAddScore={handleAddScore}
            open={practiceOpen}
            onOpenChange={(v) => {
              setPracticeOpen(v)
              if (!v) setPracticeSection(null)
            }}
            initialSection={practiceSection}
          />
        </div>

        {/* Stats */}
        <div className="mb-6">
          <StatsCards
            sessions={sessions}
            scores={scores}
            currentStreak={currentStreak}
            longestStreak={longestStreak}
          />
        </div>

        {/* Main content tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-4 w-full sm:w-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
            <TabsTrigger value="prizes">Prizes</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid gap-4 lg:grid-cols-3">
              {/* Left column */}
              <div className="flex flex-col gap-4 lg:col-span-2">
                <BandScoreChart scores={scores} />
                <SectionBreakdown sessions={sessions} />
              </div>

              {/* Right column */}
              <div className="flex flex-col gap-4">
                <QuickPracticeCards onStartPractice={(s) => {
                  setPracticeSection(s)
                  setPracticeOpen(true)
                }} />
                <StreakCalendar sessions={sessions} />
                <RecentSessions sessions={sessions} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="progress">
            <div className="grid gap-4 lg:grid-cols-2">
              <BandScoreChart scores={scores} />
              <SectionBreakdown sessions={sessions} />
              <StreakCalendar sessions={sessions} />
              <RecentSessions sessions={sessions} />
            </div>
          </TabsContent>

          <TabsContent value="rewards">
            <div className="grid gap-4 lg:grid-cols-2">
              <RewardsSection
                sessions={sessions}
                scores={scores}
                streakWeeks={streakWeeks}
                claimedRewards={claimedRewards}
                onClaimReward={handleClaimReward}
              />
              <StreakCalendar sessions={sessions} />
            </div>
          </TabsContent>

          <TabsContent value="prizes">
            <PrizesOverview />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
