import type { Section, StudySession, BandScore } from "./ielts-store"

/**
 * Creates a StudySession + BandScore from practice results.
 * Called automatically when user finishes an exercise.
 */
export function createSessionFromPractice(opts: {
  section: Section
  durationMs: number
  bandScore: number
  notes: string
}): { session: StudySession; score: BandScore } {
  const today = new Date().toISOString().split("T")[0]
  const durationMin = Math.max(1, Math.round(opts.durationMs / 60000))

  const session: StudySession = {
    id: `s-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    date: today,
    section: opts.section,
    duration: durationMin,
    bandScore: opts.bandScore,
    notes: opts.notes,
  }

  const score: BandScore = {
    section: opts.section,
    score: opts.bandScore,
    date: today,
  }

  return { session, score }
}

/**
 * Format milliseconds into a human-readable mm:ss string.
 */
export function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
}

/**
 * Return a colour class for a band score.
 */
export function bandColor(band: number): string {
  if (band >= 7.5) return "text-success"
  if (band >= 6.5) return "text-primary"
  if (band >= 5.5) return "text-warning"
  return "text-destructive"
}
