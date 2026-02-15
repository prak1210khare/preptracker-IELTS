"use client"

import { useMemo, useState } from "react"
import {
  Trophy,
  Medal,
  Crown,
  Shirt,
  ShoppingBag,
  Droplets,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Flame,
  Star,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  generateLeaderboard,
  PRIZE_TIERS,
  type StudySession,
  type BandScore,
  type LeaderboardStudent,
  type PrizeTier,
} from "@/lib/ielts-store"

interface BatchLeaderboardProps {
  sessions: StudySession[]
  scores: BandScore[]
  currentStreak: number
}

const tierConfig: Record<
  string,
  {
    icon: typeof Trophy
    gradient: string
    bg: string
    border: string
    text: string
    badgeBg: string
  }
> = {
  hoodie: {
    icon: Crown,
    gradient: "from-[hsl(45,93%,47%)] to-[hsl(35,90%,50%)]",
    bg: "bg-[hsl(45,93%,47%)]/10",
    border: "border-[hsl(45,93%,47%)]/30",
    text: "text-[hsl(45,93%,47%)]",
    badgeBg: "bg-[hsl(45,93%,47%)]/15 text-[hsl(45,93%,35%)] border-[hsl(45,93%,47%)]/30",
  },
  tshirt: {
    icon: Shirt,
    gradient: "from-[hsl(217,91%,50%)] to-[hsl(230,80%,55%)]",
    bg: "bg-[hsl(217,91%,50%)]/10",
    border: "border-[hsl(217,91%,50%)]/30",
    text: "text-[hsl(217,91%,50%)]",
    badgeBg: "bg-[hsl(217,91%,50%)]/15 text-[hsl(217,91%,40%)] border-[hsl(217,91%,50%)]/30",
  },
  tote: {
    icon: ShoppingBag,
    gradient: "from-[hsl(152,60%,46%)] to-[hsl(160,50%,50%)]",
    bg: "bg-[hsl(152,60%,46%)]/10",
    border: "border-[hsl(152,60%,46%)]/30",
    text: "text-[hsl(152,60%,46%)]",
    badgeBg: "bg-[hsl(152,60%,46%)]/15 text-[hsl(152,60%,36%)] border-[hsl(152,60%,46%)]/30",
  },
  bottle: {
    icon: Droplets,
    gradient: "from-[hsl(340,75%,55%)] to-[hsl(350,70%,60%)]",
    bg: "bg-[hsl(340,75%,55%)]/10",
    border: "border-[hsl(340,75%,55%)]/30",
    text: "text-[hsl(340,75%,55%)]",
    badgeBg: "bg-[hsl(340,75%,55%)]/15 text-[hsl(340,75%,45%)] border-[hsl(340,75%,55%)]/30",
  },
  notebook: {
    icon: BookOpen,
    gradient: "from-[hsl(262,60%,55%)] to-[hsl(270,55%,60%)]",
    bg: "bg-[hsl(262,60%,55%)]/10",
    border: "border-[hsl(262,60%,55%)]/30",
    text: "text-[hsl(262,60%,55%)]",
    badgeBg: "bg-[hsl(262,60%,55%)]/15 text-[hsl(262,60%,45%)] border-[hsl(262,60%,55%)]/30",
  },
}

function getRankTier(rank: number): PrizeTier | null {
  return PRIZE_TIERS.find((t) => rank >= t.rankRange[0] && rank <= t.rankRange[1]) ?? null
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(45,93%,47%)] to-[hsl(35,90%,50%)]">
        <Crown className="h-4 w-4 text-[hsl(0,0%,100%)]" />
      </div>
    )
  }
  if (rank === 2) {
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(220,10%,70%)] to-[hsl(220,10%,55%)]">
        <Medal className="h-4 w-4 text-[hsl(0,0%,100%)]" />
      </div>
    )
  }
  if (rank === 3) {
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(30,60%,55%)] to-[hsl(25,50%,45%)]">
        <Medal className="h-4 w-4 text-[hsl(0,0%,100%)]" />
      </div>
    )
  }
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
      <span className="text-xs font-bold text-muted-foreground">{rank}</span>
    </div>
  )
}

function StudentRow({ student, rank }: { student: LeaderboardStudent; rank: number }) {
  const tier = getRankTier(rank)
  const config = tier ? tierConfig[tier.id] : null

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border-2 px-3 py-2.5 transition-all ${
        student.isCurrentUser
          ? "border-primary/40 bg-primary/5 ring-1 ring-primary/20"
          : rank <= 30 && config
            ? `${config.border} ${config.bg}`
            : "border-transparent bg-transparent"
      }`}
    >
      <RankBadge rank={rank} />

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-bold text-muted-foreground">
        {student.isCurrentUser ? (
          <Star className="h-4 w-4 text-primary" />
        ) : (
          student.avatar
        )}
      </div>

      <div className="flex flex-1 flex-col gap-0.5">
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold ${student.isCurrentUser ? "text-primary" : "text-foreground"}`}>
            {student.name}
          </span>
          {student.isCurrentUser && (
            <Badge className="border-primary/30 bg-primary/10 text-[10px] text-primary">
              You
            </Badge>
          )}
          {tier && rank <= 30 && config && (
            <Badge variant="outline" className={`text-[10px] ${config.badgeBg}`}>
              {tier.title}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <span>Band {student.avgBand.toFixed(1)}</span>
          <span className="text-border">|</span>
          <span>{student.totalSessions} sessions</span>
          <span className="text-border">|</span>
          <span className="flex items-center gap-0.5">
            <Flame className="h-3 w-3 text-destructive" />
            {student.streak}d
          </span>
        </div>
      </div>

      <div className="text-right">
        <span className="text-sm font-bold text-foreground">{student.score}</span>
        <p className="text-[10px] text-muted-foreground">pts</p>
      </div>
    </div>
  )
}

export function BatchLeaderboard({ sessions, scores, currentStreak }: BatchLeaderboardProps) {
  const [showAll, setShowAll] = useState(false)

  const leaderboard = useMemo(
    () => generateLeaderboard(sessions, scores, currentStreak),
    [sessions, scores, currentStreak],
  )

  const userRank = leaderboard.findIndex((s) => s.isCurrentUser) + 1
  const userTier = getRankTier(userRank)
  const displayList = showAll ? leaderboard : leaderboard.slice(0, 15)

  return (
    <div className="flex flex-col gap-4">
      {/* Prize Tiers Overview */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="font-display text-base font-semibold text-foreground flex items-center gap-2">
              <Trophy className="h-4 w-4 text-[hsl(45,93%,47%)]" />
              Batch Prize Tiers
            </CardTitle>
            <Badge variant="outline" className="border-primary/30 text-primary">
              Top 30 Win Goodies
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Score is calculated from your band average, total sessions, and streak.
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2">
            {PRIZE_TIERS.map((tier) => {
              const config = tierConfig[tier.id]
              const Icon = config.icon
              const isUserTier = userTier?.id === tier.id

              return (
                <div
                  key={tier.id}
                  className={`flex items-center gap-3 rounded-xl border-2 p-3 transition-all ${
                    isUserTier
                      ? `${config.border} ${config.bg} ring-1 ring-primary/20`
                      : "border-border bg-background"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${config.gradient}`}
                  >
                    <Icon className="h-5 w-5 text-[hsl(0,0%,100%)]" />
                  </div>
                  <div className="flex flex-1 flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">{tier.title}</span>
                      {isUserTier && (
                        <Badge className="border-primary/30 bg-primary/10 text-[10px] text-primary">
                          Your Prize
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{tier.description}</span>
                  </div>
                  <Badge variant="outline" className={`shrink-0 text-xs ${config.badgeBg}`}>
                    #{tier.rankRange[0]}-{tier.rankRange[1]}
                  </Badge>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Leaderboard */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="font-display text-base font-semibold text-foreground">
              Batch Leaderboard
            </CardTitle>
            <Badge
              variant="outline"
              className={
                userRank <= 30
                  ? "border-success/30 text-success"
                  : "border-destructive/30 text-destructive"
              }
            >
              Your Rank: #{userRank}
            </Badge>
          </div>
          {userTier ? (
            <p className="text-xs text-success">
              You are in the prize zone! Keep it up to secure your {userTier.title}.
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Practice more to climb into the top 30 and win a prize!
            </p>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-1.5">
            {displayList.map((student, i) => (
              <StudentRow key={student.id} student={student} rank={i + 1} />
            ))}
          </div>

          {leaderboard.length > 15 && (
            <div className="mt-3 flex justify-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAll(!showAll)}
                className="gap-1 text-xs text-muted-foreground hover:text-foreground"
              >
                {showAll ? (
                  <>
                    Show Less <ChevronUp className="h-3 w-3" />
                  </>
                ) : (
                  <>
                    Show All {leaderboard.length} Students <ChevronDown className="h-3 w-3" />
                  </>
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
