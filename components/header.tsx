"use client"

import { useState } from "react"
import { BookOpen, Flame, Menu, Trophy, HelpCircle, User } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BatchLeaderboard } from "@/components/batch-leaderboard"
import type { StudySession, BandScore } from "@/lib/ielts-store"

interface HeaderProps {
  currentStreak: number
  totalSessions: number
  sessions: StudySession[]
  scores: BandScore[]
}

export function Header({ currentStreak, totalSessions, sessions, scores }: HeaderProps) {
  const [leaderboardOpen, setLeaderboardOpen] = useState(false)
  const [rewardsInfoOpen, setRewardsInfoOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <>
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
                IELTS Prep Tracker
              </h1>
              <p className="text-xs text-muted-foreground">by Leap Finance</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
              <Flame className="h-4 w-4 text-warning" />
              <span className="text-sm font-semibold text-foreground">
                {currentStreak} day{currentStreak !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="hidden items-center gap-2 rounded-lg bg-muted px-3 py-2 sm:flex">
              <span className="text-xs text-muted-foreground">Sessions</span>
              <span className="text-sm font-bold text-foreground">{totalSessions}</span>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg border border-border">
                  <Menu className="h-4 w-4 text-foreground" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 border-border bg-card">
                <DropdownMenuItem
                  onClick={() => setLeaderboardOpen(true)}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Trophy className="h-4 w-4 text-warning" />
                  <span>Leaderboard</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setRewardsInfoOpen(true)}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <HelpCircle className="h-4 w-4 text-primary" />
                  <span>How Rewards Are Decided</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => setProfileOpen(true)}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span>Profile</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Leaderboard Dialog */}
      <Dialog open={leaderboardOpen} onOpenChange={setLeaderboardOpen}>
        <DialogContent className="border-border bg-card sm:max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-foreground flex items-center gap-2">
              <Trophy className="h-5 w-5 text-warning" />
              Batch Leaderboard
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              See how you rank against other students in your batch.
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <BatchLeaderboard
              sessions={sessions}
              scores={scores}
              currentStreak={currentStreak}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* How Rewards Are Decided Dialog */}
      <Dialog open={rewardsInfoOpen} onOpenChange={setRewardsInfoOpen}>
        <DialogContent className="border-border bg-card sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-foreground flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" />
              How Rewards Are Decided
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Understand how you can earn rewards through consistent IELTS preparation.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <h4 className="text-sm font-semibold text-foreground mb-2">Leaderboard Score</h4>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Your leaderboard ranking is calculated using a composite score:
              </p>
              <ul className="mt-2 flex flex-col gap-1.5 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Badge variant="outline" className="shrink-0 text-[10px] border-primary/30 text-primary">50%</Badge>
                  Average band score across all sections
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="outline" className="shrink-0 text-[10px] border-success/30 text-success">30%</Badge>
                  Total study sessions completed (capped at 50)
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="outline" className="shrink-0 text-[10px] border-warning/30 text-warning">20%</Badge>
                  Current streak in days (capped at 30)
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <h4 className="text-sm font-semibold text-foreground mb-2">Milestone Rewards</h4>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Unlock service rewards by hitting specific study milestones. These include free mock evaluations, priority speaking slots, and university consultations.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <h4 className="text-sm font-semibold text-foreground mb-2">Consistency Goodies</h4>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Physical goodies (t-shirts, bottles, bags, etc.) are earned by maintaining consistent study habits. Each goodie has a specific milestone tied to sessions completed, streak weeks, or band scores achieved.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <h4 className="text-sm font-semibold text-foreground mb-2">Batch Prizes</h4>
              <p className="text-xs leading-relaxed text-muted-foreground">
                The top 30 students in each batch win prizes based on their leaderboard rank. Ranks 1-10 win a premium hoodie, 11-15 a t-shirt, 16-20 a tote bag, 21-25 a water bottle, and 26-30 a notebook.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Profile Dialog */}
      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent className="border-border bg-card sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display text-foreground flex items-center gap-2">
              <User className="h-5 w-5 text-muted-foreground" />
              Your Profile
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Your IELTS preparation summary at a glance.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                S
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Student</p>
                <p className="text-xs text-muted-foreground">IELTS Prep Batch 2026</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
                <p className="text-lg font-bold text-foreground">{totalSessions}</p>
                <p className="text-[10px] text-muted-foreground">Total Sessions</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Flame className="h-4 w-4 text-warning" />
                  <p className="text-lg font-bold text-foreground">{currentStreak}</p>
                </div>
                <p className="text-[10px] text-muted-foreground">Day Streak</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
