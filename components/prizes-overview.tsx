"use client"

import {
  Crown,
  Shirt,
  ShoppingBag,
  Droplets,
  BookOpen,
  Trophy,
  Gift,
  TrendingUp,
  Target,
  Flame,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const prizes = [
  {
    rank: "Top 10",
    title: "Premium Hoodie",
    icon: Crown,
    color: "from-[hsl(45,93%,47%)] to-[hsl(35,90%,50%)]",
    bg: "bg-[hsl(45,93%,47%)]/10",
    text: "text-[hsl(45,93%,47%)]",
    border: "border-[hsl(45,93%,47%)]/30",
    desc: "Exclusive zip-up hoodie for the batch's best performers.",
  },
  {
    rank: "#11 - 15",
    title: "Branded T-Shirt",
    icon: Shirt,
    color: "from-[hsl(217,91%,50%)] to-[hsl(230,80%,55%)]",
    bg: "bg-[hsl(217,91%,50%)]/10",
    text: "text-[hsl(217,91%,50%)]",
    border: "border-[hsl(217,91%,50%)]/30",
    desc: "Custom-printed branded t-shirt to flaunt your prep journey.",
  },
  {
    rank: "#16 - 20",
    title: "Tote Bag",
    icon: ShoppingBag,
    color: "from-[hsl(152,60%,46%)] to-[hsl(160,50%,50%)]",
    bg: "bg-[hsl(152,60%,46%)]/10",
    text: "text-[hsl(152,60%,46%)]",
    border: "border-[hsl(152,60%,46%)]/30",
    desc: "Sturdy canvas tote bag - perfect for your study materials.",
  },
  {
    rank: "#21 - 25",
    title: "Water Bottle",
    icon: Droplets,
    color: "from-[hsl(340,75%,55%)] to-[hsl(350,70%,60%)]",
    bg: "bg-[hsl(340,75%,55%)]/10",
    text: "text-[hsl(340,75%,55%)]",
    border: "border-[hsl(340,75%,55%)]/30",
    desc: "Premium insulated bottle - keeps drinks cold for 24 hours.",
  },
  {
    rank: "#26 - 30",
    title: "Premium Notebook",
    icon: BookOpen,
    color: "from-[hsl(262,60%,55%)] to-[hsl(270,55%,60%)]",
    bg: "bg-[hsl(262,60%,55%)]/10",
    text: "text-[hsl(262,60%,55%)]",
    border: "border-[hsl(262,60%,55%)]/30",
    desc: "A5 hardcover notebook with IELTS prep templates built in.",
  },
]

const scoringCriteria = [
  {
    icon: Target,
    label: "Band Average",
    weight: "50%",
    desc: "Your mean band score across all sections.",
  },
  {
    icon: TrendingUp,
    label: "Total Sessions",
    weight: "30%",
    desc: "Number of practice sessions completed.",
  },
  {
    icon: Flame,
    label: "Streak",
    weight: "20%",
    desc: "Days of consecutive daily practice.",
  },
]

export function PrizesOverview() {
  return (
    <div className="flex flex-col gap-4">
      {/* Prize list */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Gift className="h-4 w-4 text-primary" />
            <CardTitle className="font-display text-base font-semibold text-foreground">
              What You Can Win
            </CardTitle>
          </div>
          <p className="text-xs text-muted-foreground">
            Top 30 students in your batch receive goodies based on their rank.
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2.5">
            {prizes.map((p) => {
              const Icon = p.icon
              return (
                <div
                  key={p.title}
                  className={`flex items-center gap-3 rounded-xl border-2 ${p.border} ${p.bg} p-3`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${p.color}`}
                  >
                    <Icon className="h-5 w-5 text-[hsl(0,0%,100%)]" />
                  </div>
                  <div className="flex flex-1 flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {p.title}
                      </span>
                      <Badge variant="outline" className="text-[10px] text-muted-foreground">
                        {p.rank}
                      </Badge>
                    </div>
                    <span className="text-xs leading-snug text-muted-foreground">{p.desc}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Scoring breakdown */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-[hsl(45,93%,47%)]" />
            <CardTitle className="font-display text-base font-semibold text-foreground">
              How Ranks Are Decided
            </CardTitle>
          </div>
          <p className="text-xs text-muted-foreground">
            Your composite score is a weighted total of three factors.
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {scoringCriteria.map((c) => {
              const Icon = c.icon
              return (
                <div key={c.label} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <Icon className="h-4 w-4 text-foreground" />
                  </div>
                  <div className="flex flex-1 flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">{c.label}</span>
                      <span className="text-xs font-bold text-primary">{c.weight}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{c.desc}</span>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-4 rounded-lg bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
            Practice every day, improve your band scores, and maintain your streak to climb the leaderboard and win bigger prizes!
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
