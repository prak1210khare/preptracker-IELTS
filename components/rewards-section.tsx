"use client"

import { useState } from "react"
import {
  Lock,
  CheckCircle2,
  Award,
  Star,
  GraduationCap,
  Mic,
  Shirt,
  Droplets,
  ShoppingBag,
  BookOpen,
  Package,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import type { StudySession, BandScore } from "@/lib/ielts-store"
import { REWARDS, GOODIES, type Goodie } from "@/lib/ielts-store"

interface RewardsSectionProps {
  sessions: StudySession[]
  scores: BandScore[]
  streakWeeks: number
  claimedRewards: Set<string>
  onClaimReward: (rewardId: string) => void
}

const rewardIcons: Record<string, typeof Award> = {
  "mock-eval": Award,
  "speaking-slot": Mic,
  "uni-consult": GraduationCap,
}

const goodieIcons: Record<string, typeof Shirt> = {
  tshirt: Shirt,
  bottle: Droplets,
  bag: ShoppingBag,
  notebook: BookOpen,
  hoodie: Package,
}

const goodieColors: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  tshirt: { bg: "bg-chart-1/10", border: "border-chart-1/30", text: "text-chart-1", glow: "shadow-chart-1/10" },
  bottle: { bg: "bg-chart-2/10", border: "border-chart-2/30", text: "text-chart-2", glow: "shadow-chart-2/10" },
  bag: { bg: "bg-chart-3/10", border: "border-chart-3/30", text: "text-chart-3", glow: "shadow-chart-3/10" },
  notebook: { bg: "bg-chart-4/10", border: "border-chart-4/30", text: "text-chart-4", glow: "shadow-chart-4/10" },
  hoodie: { bg: "bg-chart-5/10", border: "border-chart-5/30", text: "text-chart-5", glow: "shadow-chart-5/10" },
}

const tierColors: Record<string, { bg: string; border: string; badge: string; icon: string }> = {
  gold: {
    bg: "bg-gold/5",
    border: "border-gold/30",
    badge: "bg-gold/10 text-gold border-gold/30",
    icon: "text-gold",
  },
  silver: {
    bg: "bg-muted",
    border: "border-border",
    badge: "bg-secondary text-secondary-foreground border-border",
    icon: "text-muted-foreground",
  },
  bronze: {
    bg: "bg-warning/5",
    border: "border-warning/20",
    badge: "bg-warning/10 text-warning border-warning/30",
    icon: "text-warning",
  },
}

function getProgress(rewardId: string, sessions: StudySession[], scores: BandScore[], streakWeeks: number): number {
  switch (rewardId) {
    case "mock-eval": {
      const sessionProgress = Math.min(sessions.length / 15, 1)
      const streakProgress = Math.min(streakWeeks / 3, 1)
      return Math.max(sessionProgress, streakProgress) * 100
    }
    case "speaking-slot": {
      const sessionProgress = Math.min(sessions.length / 30, 1)
      const speakingScores = scores
        .filter((s) => s.section === "speaking")
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      let improvement = 0
      if (speakingScores.length >= 2) {
        improvement = speakingScores[speakingScores.length - 1].score - speakingScores[0].score
      }
      const improvementProgress = Math.min(improvement / 0.5, 1)
      return Math.max(sessionProgress, improvementProgress) * 100
    }
    case "uni-consult": {
      const avgScore =
        scores.length > 0
          ? scores.reduce((sum, s) => sum + s.score, 0) / scores.length
          : 0
      const scoreProgress = Math.min(avgScore / 7.0, 1)
      const sessionProgress = Math.min(sessions.length / 50, 1)
      return Math.max(scoreProgress, sessionProgress) * 100
    }
    default:
      return 0
  }
}

function getGoodieProgress(goodie: Goodie, sessions: StudySession[], scores: BandScore[], streakWeeks: number): number {
  switch (goodie.id) {
    case "tshirt":
      return Math.min((sessions.length / 10) * 100, 100)
    case "bottle":
      return Math.min((streakWeeks / 2) * 100, 100)
    case "bag": {
      const maxScore = scores.length > 0 ? Math.max(...scores.map((s) => s.score)) : 0
      return Math.min((maxScore / 7.0) * 100, 100)
    }
    case "notebook":
      return Math.min((sessions.length / 25) * 100, 100)
    case "hoodie": {
      if (scores.length < 4) return Math.min((scores.length / 4) * 50, 50)
      const avg = scores.reduce((sum, s) => sum + s.score, 0) / scores.length
      return Math.min((avg / 7.5) * 100, 100)
    }
    default:
      return 0
  }
}

export function RewardsSection({
  sessions,
  scores,
  streakWeeks,
  claimedRewards,
  onClaimReward,
}: RewardsSectionProps) {
  const [selectedReward, setSelectedReward] = useState<string | null>(null)
  const [selectedGoodie, setSelectedGoodie] = useState<string | null>(null)

  return (
    <>
      {/* Service Rewards */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="font-display text-base font-semibold text-foreground">
              Milestone Rewards
            </CardTitle>
            <Badge variant="outline" className="border-primary/30 text-primary">
              {REWARDS.filter((r) => r.unlockCondition(sessions, scores, streakWeeks)).length}/{REWARDS.length} Unlocked
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {REWARDS.map((reward) => {
              const isUnlocked = reward.unlockCondition(sessions, scores, streakWeeks)
              const isClaimed = claimedRewards.has(reward.id)
              const progress = getProgress(reward.id, sessions, scores, streakWeeks)
              const colors = tierColors[reward.tier]
              const Icon = rewardIcons[reward.id] || Star

              return (
                <button
                  key={reward.id}
                  onClick={() => setSelectedReward(reward.id)}
                  className={`flex flex-col gap-3 rounded-xl border-2 p-4 text-left transition-all ${
                    isClaimed
                      ? "border-success/30 bg-success/5"
                      : isUnlocked
                        ? `${colors.border} ${colors.bg} ring-1 ring-primary/20`
                        : "border-border bg-background opacity-75"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        isClaimed
                          ? "bg-success/10"
                          : isUnlocked
                            ? `${colors.bg}`
                            : "bg-muted"
                      }`}
                    >
                      {isClaimed ? (
                        <CheckCircle2 className="h-5 w-5 text-success" />
                      ) : isUnlocked ? (
                        <Icon className={`h-5 w-5 ${colors.icon}`} />
                      ) : (
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">{reward.title}</span>
                        <Badge
                          variant="outline"
                          className={`text-[10px] uppercase ${
                            isClaimed
                              ? "border-success/30 text-success"
                              : isUnlocked
                                ? colors.badge
                                : "border-border text-muted-foreground"
                          }`}
                        >
                          {isClaimed ? "Claimed" : isUnlocked ? "Unlocked" : reward.tier}
                        </Badge>
                      </div>
                      <span className="text-xs text-muted-foreground">{reward.requirement}</span>
                    </div>
                  </div>
                  {!isClaimed && (
                    <div className="flex items-center gap-3">
                      <Progress
                        value={progress}
                        className="h-1.5 flex-1 bg-muted"
                      />
                      <span className="text-xs font-medium text-muted-foreground">
                        {Math.round(progress)}%
                      </span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Goodies Section */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="font-display text-base font-semibold text-foreground">
              Consistency Goodies
            </CardTitle>
            <Badge variant="outline" className="border-success/30 text-success">
              {GOODIES.filter((g) => g.unlockCondition(sessions, scores, streakWeeks)).length}/{GOODIES.length} Earned
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Hit milestones and get real goodies delivered to your door!
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {GOODIES.map((goodie) => {
              const isUnlocked = goodie.unlockCondition(sessions, scores, streakWeeks)
              const isClaimed = claimedRewards.has(`goodie-${goodie.id}`)
              const progress = getGoodieProgress(goodie, sessions, scores, streakWeeks)
              const colors = goodieColors[goodie.id] || goodieColors.tshirt
              const Icon = goodieIcons[goodie.id] || Package

              return (
                <button
                  key={goodie.id}
                  onClick={() => setSelectedGoodie(goodie.id)}
                  className={`group relative flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-all hover:scale-[1.02] ${
                    isClaimed
                      ? "border-success/30 bg-success/5"
                      : isUnlocked
                        ? `${colors.border} ${colors.bg}`
                        : "border-border bg-background"
                  }`}
                >
                  {isUnlocked && !isClaimed && (
                    <span className="absolute -right-1 -top-1 flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-success" />
                    </span>
                  )}
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110 ${
                      isClaimed
                        ? "bg-success/10"
                        : isUnlocked
                          ? colors.bg
                          : "bg-muted"
                    }`}
                  >
                    {isClaimed ? (
                      <CheckCircle2 className="h-6 w-6 text-success" />
                    ) : isUnlocked ? (
                      <Icon className={`h-6 w-6 ${colors.text}`} />
                    ) : (
                      <Lock className="h-5 w-5 text-muted-foreground/50" />
                    )}
                  </div>
                  <span className={`text-xs font-semibold leading-tight ${
                    isUnlocked || isClaimed ? "text-foreground" : "text-muted-foreground"
                  }`}>
                    {goodie.title}
                  </span>
                  {!isClaimed && (
                    <div className="flex w-full items-center gap-1.5">
                      <Progress value={progress} className="h-1 flex-1 bg-muted" />
                      <span className="text-[10px] font-medium text-muted-foreground">
                        {Math.round(progress)}%
                      </span>
                    </div>
                  )}
                  {isClaimed && (
                    <span className="text-[10px] font-medium text-success">Claimed</span>
                  )}
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Service Reward Dialog */}
      <Dialog open={!!selectedReward} onOpenChange={() => setSelectedReward(null)}>
        <DialogContent className="border-border bg-card sm:max-w-md">
          {selectedReward && (() => {
            const reward = REWARDS.find((r) => r.id === selectedReward)!
            const isUnlocked = reward.unlockCondition(sessions, scores, streakWeeks)
            const isClaimed = claimedRewards.has(reward.id)
            const progress = getProgress(reward.id, sessions, scores, streakWeeks)
            const colors = tierColors[reward.tier]
            const Icon = rewardIcons[reward.id] || Star

            return (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      isClaimed ? "bg-success/10" : isUnlocked ? colors.bg : "bg-muted"
                    }`}>
                      {isClaimed ? (
                        <CheckCircle2 className="h-6 w-6 text-success" />
                      ) : (
                        <Icon className={`h-6 w-6 ${isUnlocked ? colors.icon : "text-muted-foreground"}`} />
                      )}
                    </div>
                    <div>
                      <DialogTitle className="font-display text-foreground">{reward.title}</DialogTitle>
                      <DialogDescription className="text-muted-foreground">
                        {reward.requirement}
                      </DialogDescription>
                    </div>
                  </div>
                </DialogHeader>
                <div className="flex flex-col gap-4 py-2">
                  <p className="text-sm leading-relaxed text-foreground">{reward.description}</p>
                  
                  {!isClaimed && (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium text-foreground">{Math.round(progress)}%</span>
                      </div>
                      <Progress value={progress} className="h-2 bg-muted" />
                    </div>
                  )}

                  {isUnlocked && !isClaimed && (
                    <Button
                      onClick={() => {
                        onClaimReward(reward.id)
                        setSelectedReward(null)
                      }}
                      className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Claim Reward
                    </Button>
                  )}

                  {isClaimed && (
                    <div className="rounded-lg bg-success/10 p-3 text-center">
                      <p className="text-sm font-medium text-success">
                        Reward Claimed! Check your email for details.
                      </p>
                    </div>
                  )}

                  {!isUnlocked && (
                    <div className="rounded-lg bg-muted p-3 text-center">
                      <p className="text-sm text-muted-foreground">
                        Keep studying to unlock this reward!
                      </p>
                    </div>
                  )}
                </div>
              </>
            )
          })()}
        </DialogContent>
      </Dialog>

      {/* Goodie Dialog */}
      <Dialog open={!!selectedGoodie} onOpenChange={() => setSelectedGoodie(null)}>
        <DialogContent className="border-border bg-card sm:max-w-md">
          {selectedGoodie && (() => {
            const goodie = GOODIES.find((g) => g.id === selectedGoodie)!
            const isUnlocked = goodie.unlockCondition(sessions, scores, streakWeeks)
            const isClaimed = claimedRewards.has(`goodie-${goodie.id}`)
            const progress = getGoodieProgress(goodie, sessions, scores, streakWeeks)
            const colors = goodieColors[goodie.id] || goodieColors.tshirt
            const Icon = goodieIcons[goodie.id] || Package

            return (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-3">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${
                      isClaimed ? "bg-success/10" : isUnlocked ? colors.bg : "bg-muted"
                    }`}>
                      {isClaimed ? (
                        <CheckCircle2 className="h-7 w-7 text-success" />
                      ) : (
                        <Icon className={`h-7 w-7 ${isUnlocked ? colors.text : "text-muted-foreground"}`} />
                      )}
                    </div>
                    <div>
                      <DialogTitle className="font-display text-foreground">{goodie.title}</DialogTitle>
                      <DialogDescription className="text-muted-foreground">
                        {goodie.milestone}
                      </DialogDescription>
                    </div>
                  </div>
                </DialogHeader>
                <div className="flex flex-col gap-4 py-2">
                  <p className="text-sm leading-relaxed text-foreground">{goodie.description}</p>

                  {!isClaimed && (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium text-foreground">{Math.round(progress)}%</span>
                      </div>
                      <Progress value={progress} className="h-2 bg-muted" />
                    </div>
                  )}

                  {isUnlocked && !isClaimed && (
                    <div className="flex flex-col gap-3">
                      <div className="rounded-lg border border-border bg-muted/50 p-3">
                        <p className="text-xs text-muted-foreground">
                          Claim your goodie and we will get your shipping address to deliver it straight to your door. Delivery within 7-10 business days.
                        </p>
                      </div>
                      <Button
                        onClick={() => {
                          onClaimReward(`goodie-${goodie.id}`)
                          setSelectedGoodie(null)
                        }}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        Claim Goodie
                      </Button>
                    </div>
                  )}

                  {isClaimed && (
                    <div className="rounded-lg bg-success/10 p-3 text-center">
                      <p className="text-sm font-medium text-success">
                        Goodie Claimed! We will email you to collect your shipping details.
                      </p>
                    </div>
                  )}

                  {!isUnlocked && (
                    <div className="rounded-lg bg-muted p-3 text-center">
                      <p className="text-sm text-muted-foreground">
                        Keep going! You are {Math.round(progress)}% of the way there.
                      </p>
                    </div>
                  )}
                </div>
              </>
            )
          })()}
        </DialogContent>
      </Dialog>
    </>
  )
}
