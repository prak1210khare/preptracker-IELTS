export type Section = "listening" | "reading" | "writing" | "speaking"

export interface StudySession {
  id: string
  date: string
  section: Section
  duration: number // minutes
  bandScore?: number
  notes: string
}

export interface BandScore {
  section: Section
  score: number
  date: string
}

export interface Reward {
  id: string
  title: string
  description: string
  tier: "gold" | "silver" | "bronze"
  requirement: string
  unlockCondition: (sessions: StudySession[], scores: BandScore[], streakWeeks: number) => boolean
  claimed: boolean
}

export const REWARDS: Omit<Reward, "claimed">[] = [
  {
    id: "mock-eval",
    title: "Free Expert Mock Evaluation",
    description:
      "Get a comprehensive mock test evaluated by an IELTS expert with personalized feedback on all four sections.",
    tier: "gold",
    requirement: "Complete 15 study sessions OR maintain 3-week consistency",
    unlockCondition: (sessions, _scores, streakWeeks) =>
      sessions.length >= 15 || streakWeeks >= 3,
  },
  {
    id: "speaking-slot",
    title: "Priority Speaking Evaluation Slot",
    description:
      "Skip the queue and get priority access to a 1-on-1 speaking evaluation with instant feedback.",
    tier: "silver",
    requirement: "+0.5 band improvement OR 30 study sessions",
    unlockCondition: (sessions, scores) => {
      if (sessions.length >= 30) return true
      const speakingScores = scores
        .filter((s) => s.section === "speaking")
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      if (speakingScores.length >= 2) {
        const improvement =
          speakingScores[speakingScores.length - 1].score - speakingScores[0].score
        return improvement >= 0.5
      }
      return false
    },
  },
  {
    id: "uni-consult",
    title: "University Shortlisting Consultation",
    description:
      "30-minute personalized consultation to shortlist universities based on your IELTS score and profile.",
    tier: "bronze",
    requirement: "Achieve target band score OR complete a major milestone",
    unlockCondition: (sessions, scores) => {
      const avgScore =
        scores.length > 0
          ? scores.reduce((sum, s) => sum + s.score, 0) / scores.length
          : 0
      return avgScore >= 7.0 || sessions.length >= 50
    },
  },
]

export interface Goodie {
  id: string
  title: string
  description: string
  image: string
  milestone: string
  sessionsRequired: number
  unlockCondition: (sessions: StudySession[], scores: BandScore[], streakWeeks: number) => boolean
}

export const GOODIES: Goodie[] = [
  {
    id: "tshirt",
    title: "Leap IELTS T-Shirt",
    description: "Exclusive Leap Finance branded t-shirt to wear on your study abroad journey. Show everyone you earned it!",
    image: "tshirt",
    milestone: "Complete 10 study sessions",
    sessionsRequired: 10,
    unlockCondition: (sessions) => sessions.length >= 10,
  },
  {
    id: "bottle",
    title: "Insulated Water Bottle",
    description: "Premium 500ml insulated bottle to keep you hydrated during those long study sessions. Keeps drinks cold for 24hrs.",
    image: "bottle",
    milestone: "Maintain a 2-week streak",
    sessionsRequired: 14,
    unlockCondition: (_sessions, _scores, streakWeeks) => streakWeeks >= 2,
  },
  {
    id: "bag",
    title: "Leap Prep Tote Bag",
    description: "Sturdy canvas tote bag perfect for carrying your IELTS books and study materials. Designed for students on-the-go.",
    image: "bag",
    milestone: "Reach 7.0+ band in any section",
    sessionsRequired: 25,
    unlockCondition: (_sessions, scores) => {
      return scores.some((s) => s.score >= 7.0)
    },
  },
  {
    id: "notebook",
    title: "Premium Study Notebook",
    description: "A5 hardcover notebook with IELTS prep templates, vocabulary sections, and essay planning pages built right in.",
    image: "notebook",
    milestone: "Complete 25 study sessions",
    sessionsRequired: 25,
    unlockCondition: (sessions) => sessions.length >= 25,
  },
  {
    id: "hoodie",
    title: "Leap Achiever Hoodie",
    description: "The ultimate reward. A premium zip-up hoodie exclusively for students who've shown exceptional dedication.",
    image: "hoodie",
    milestone: "Score 7.5+ overall average",
    sessionsRequired: 50,
    unlockCondition: (_sessions, scores) => {
      if (scores.length < 4) return false
      const avg = scores.reduce((sum, s) => sum + s.score, 0) / scores.length
      return avg >= 7.5
    },
  },
]

// --- Batch Leaderboard Types & Data ---

export interface PrizeTier {
  id: string
  title: string
  rankRange: [number, number]
  description: string
}

export const PRIZE_TIERS: PrizeTier[] = [
  {
    id: "hoodie",
    title: "Premium Hoodie",
    rankRange: [1, 10],
    description: "Top 10 students receive an exclusive premium zip-up hoodie.",
  },
  {
    id: "tshirt",
    title: "Branded T-Shirt",
    rankRange: [11, 15],
    description: "Ranks 11-15 receive a custom printed branded t-shirt.",
  },
  {
    id: "tote",
    title: "Tote Bag",
    rankRange: [16, 20],
    description: "Ranks 16-20 receive a sturdy canvas tote bag.",
  },
  {
    id: "bottle",
    title: "Water Bottle",
    rankRange: [21, 25],
    description: "Ranks 21-25 receive a premium insulated water bottle.",
  },
  {
    id: "notebook",
    title: "Premium Notebook",
    rankRange: [26, 30],
    description: "Ranks 26-30 receive an A5 hardcover premium notebook.",
  },
]

export interface LeaderboardStudent {
  id: string
  name: string
  avatar: string
  avgBand: number
  totalSessions: number
  streak: number
  score: number // composite ranking score
  isCurrentUser: boolean
}

function compositeScore(avgBand: number, totalSessions: number, streak: number): number {
  // Weighted: 50% band, 30% sessions (normalized to 50 cap), 20% streak (normalized to 30 cap)
  const bandPart = (avgBand / 9) * 50
  const sessionPart = (Math.min(totalSessions, 50) / 50) * 30
  const streakPart = (Math.min(streak, 30) / 30) * 20
  return Math.round((bandPart + sessionPart + streakPart) * 10) / 10
}

const BATCH_NAMES = [
  "Aarav Mehta", "Priya Sharma", "Rohan Gupta", "Sneha Patel", "Vikram Singh",
  "Ananya Reddy", "Karan Joshi", "Diya Nair", "Arjun Kumar", "Meera Iyer",
  "Aditya Rao", "Ishita Verma", "Nikhil Das", "Kavya Menon", "Rahul Chopra",
  "Pooja Bansal", "Siddharth Bhat", "Tanvi Desai", "Manish Aggarwal", "Riya Tiwari",
  "Kunal Saxena", "Shruti Jain", "Vivek Malhotra", "Neha Kulkarni", "Pranav Sinha",
  "Akshita Mishra", "Dhruv Pandey", "Simran Kaur", "Harsh Tripathi", "Ankita Ghosh",
  "Varun Choudhary", "Megha Rastogi", "Amit Thakur", "Kriti Bhargava", "Rajesh Narayan",
  "Swati Bhatnagar", "Pankaj Srivastava", "Nandini Pillai", "Gaurav Kapoor", "Sakshi Dutta",
  "Tarun Khanna", "Bhavna Sethi", "Deepak Mahajan", "Rashi Goyal", "Ajay Venkatesh",
]

const AVATARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")

export function generateLeaderboard(
  userSessions: StudySession[],
  userScores: BandScore[],
  userStreak: number,
): LeaderboardStudent[] {
  const userAvg =
    userScores.length > 0
      ? Math.round((userScores.reduce((s, sc) => s + sc.score, 0) / userScores.length) * 2) / 2
      : 0
  const userComposite = compositeScore(userAvg, userSessions.length, userStreak)

  // Generate 44 simulated students
  const simulated: LeaderboardStudent[] = BATCH_NAMES.map((name, i) => {
    // Seed-based pseudo-random for consistency per name
    const seed = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0)
    const rand = (offset: number) => ((seed * (offset + 1) * 9301 + 49297) % 233280) / 233280

    const avgBand = Math.round((5.0 + rand(1) * 3.5) * 2) / 2 // 5.0 to 8.5
    const totalSessions = Math.floor(5 + rand(2) * 45) // 5 to 50
    const streak = Math.floor(rand(3) * 25) // 0 to 25

    return {
      id: `sim-${i}`,
      name,
      avatar: AVATARS[i % AVATARS.length],
      avgBand,
      totalSessions,
      streak,
      score: compositeScore(avgBand, totalSessions, streak),
      isCurrentUser: false,
    }
  })

  const currentUser: LeaderboardStudent = {
    id: "current-user",
    name: "You",
    avatar: "Y",
    avgBand: userAvg,
    totalSessions: userSessions.length,
    streak: userStreak,
    score: userComposite,
    isCurrentUser: true,
  }

  const all = [...simulated, currentUser]
  all.sort((a, b) => b.score - a.score)

  return all
}

export function calculateStreak(sessions: StudySession[]): {
  currentStreak: number
  longestStreak: number
  streakWeeks: number
} {
  if (sessions.length === 0) return { currentStreak: 0, longestStreak: 0, streakWeeks: 0 }

  const uniqueDates = [
    ...new Set(sessions.map((s) => s.date)),
  ].sort((a, b) => new Date(b).getTime() - new Date(a).getTime())

  let currentStreak = 1
  let longestStreak = 1
  let tempStreak = 1

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const lastStudy = new Date(uniqueDates[0])
  lastStudy.setHours(0, 0, 0, 0)

  const daysSinceLastStudy = Math.floor(
    (today.getTime() - lastStudy.getTime()) / (1000 * 60 * 60 * 24)
  )
  if (daysSinceLastStudy > 1) {
    currentStreak = 0
  }

  for (let i = 1; i < uniqueDates.length; i++) {
    const curr = new Date(uniqueDates[i - 1])
    const prev = new Date(uniqueDates[i])
    const diff = Math.floor(
      (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
    )
    if (diff === 1) {
      tempStreak++
      if (daysSinceLastStudy <= 1 && i <= tempStreak) {
        currentStreak = tempStreak
      }
    } else {
      tempStreak = 1
    }
    longestStreak = Math.max(longestStreak, tempStreak)
  }

  longestStreak = Math.max(longestStreak, tempStreak)
  if (currentStreak === 1 && daysSinceLastStudy <= 1) {
    currentStreak = 1
  }

  const streakWeeks = Math.floor(currentStreak / 7)

  return { currentStreak, longestStreak, streakWeeks }
}

export function getWeeklyActivity(sessions: StudySession[]): { day: string; sessions: number }[] {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const now = new Date()
  const weekStart = new Date(now)
  weekStart.setDate(now.getDate() - now.getDay() + 1)
  weekStart.setHours(0, 0, 0, 0)

  return days.map((day, i) => {
    const date = new Date(weekStart)
    date.setDate(weekStart.getDate() + i)
    const dateStr = date.toISOString().split("T")[0]
    const count = sessions.filter((s) => s.date === dateStr).length
    return { day, sessions: count }
  })
}

export function getSectionDistribution(sessions: StudySession[]): { section: string; count: number; fill: string }[] {
  const sections: Section[] = ["listening", "reading", "writing", "speaking"]
  const fills = [
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-3))",
    "hsl(var(--chart-4))",
  ]
  return sections.map((section, i) => ({
    section: section.charAt(0).toUpperCase() + section.slice(1),
    count: sessions.filter((s) => s.section === section).length,
    fill: fills[i],
  }))
}

// Generate some demo data to showcase the app
export function generateDemoData(): { sessions: StudySession[]; scores: BandScore[] } {
  const sessions: StudySession[] = []
  const scores: BandScore[] = []
  const sections: Section[] = ["listening", "reading", "writing", "speaking"]
  const now = new Date()

  for (let i = 20; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(now.getDate() - i)
    const dateStr = date.toISOString().split("T")[0]

    // skip some random days for realism
    if (Math.random() > 0.75 && i > 2) continue

    const section = sections[Math.floor(Math.random() * sections.length)]
    const duration = 30 + Math.floor(Math.random() * 60)
    const baseBand = 5.5 + (20 - i) * 0.05
    const bandScore = Math.round((baseBand + Math.random() * 0.5) * 2) / 2

    sessions.push({
      id: `demo-${i}-${Math.random().toString(36).slice(2)}`,
      date: dateStr,
      section,
      duration,
      bandScore,
      notes: "",
    })

    if (Math.random() > 0.5) {
      scores.push({
        section,
        score: bandScore,
        date: dateStr,
      })
    }
  }

  return { sessions, scores }
}
