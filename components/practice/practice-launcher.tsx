"use client"

import { useState, useEffect, useRef, useCallback, useMemo } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Play,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  Clock,
  Target,
  ArrowLeft,
  CheckCircle2,
  XCircle,
} from "lucide-react"
import type { Section, StudySession, BandScore } from "@/lib/ielts-store"
import {
  LISTENING_EXERCISES,
  READING_EXERCISES,
  WRITING_PROMPTS,
  SPEAKING_TOPICS,
  mcqToBand,
  getRandomExercise,
} from "@/lib/practice-data"
import { createSessionFromPractice, formatTime, bandColor } from "@/lib/band-score-utils"
import { ListeningPractice } from "./listening-practice"
import { ReadingPractice } from "./reading-practice"
import { WritingPractice } from "./writing-practice"
import { SpeakingPractice } from "./speaking-practice"

type Step = "select" | "practice" | "result"

interface PracticeLauncherProps {
  onAddSession: (session: StudySession) => void
  onAddScore: (score: BandScore) => void
  open: boolean
  onOpenChange: (open: boolean) => void
  initialSection?: Section | null
}

const sectionConfig: Record<
  Section,
  { label: string; icon: React.ReactNode; color: string; desc: string }
> = {
  listening: {
    label: "Listening",
    icon: <Headphones className="h-5 w-5" />,
    color: "border-[hsl(var(--chart-1))]/30 hover:border-[hsl(var(--chart-1))]/60 hover:bg-[hsl(var(--chart-1))]/5",
    desc: "Audio scenario + MCQ questions. Auto-scored.",
  },
  reading: {
    label: "Reading",
    icon: <BookOpen className="h-5 w-5" />,
    color: "border-[hsl(var(--chart-2))]/30 hover:border-[hsl(var(--chart-2))]/60 hover:bg-[hsl(var(--chart-2))]/5",
    desc: "Passage comprehension + MCQ questions. Auto-scored.",
  },
  writing: {
    label: "Writing",
    icon: <PenTool className="h-5 w-5" />,
    color: "border-[hsl(var(--chart-3))]/30 hover:border-[hsl(var(--chart-3))]/60 hover:bg-[hsl(var(--chart-3))]/5",
    desc: "Essay prompt with auto-feedback on structure and length.",
  },
  speaking: {
    label: "Speaking",
    icon: <Mic className="h-5 w-5" />,
    color: "border-[hsl(var(--chart-4))]/30 hover:border-[hsl(var(--chart-4))]/60 hover:bg-[hsl(var(--chart-4))]/5",
    desc: "Timed cue card + follow-ups. Self-rated.",
  },
}

export function PracticeLauncher({ onAddSession, onAddScore, open, onOpenChange, initialSection }: PracticeLauncherProps) {
  const [step, setStep] = useState<Step>("select")
  const [section, setSection] = useState<Section | null>(null)
  const [startTime, setStartTime] = useState<number>(0)
  const [elapsed, setElapsed] = useState(0)
  const [resultBand, setResultBand] = useState<number | null>(null)
  const [resultNotes, setResultNotes] = useState("")
  const [resultCorrect, setResultCorrect] = useState<number | null>(null)
  const [resultTotal, setResultTotal] = useState<number | null>(null)
  const [writingFeedback, setWritingFeedback] = useState<string[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Pick a random exercise each time a section is chosen
  const exercise = useMemo(() => {
    if (!section) return null
    switch (section) {
      case "listening":
        return { type: "listening" as const, data: getRandomExercise(LISTENING_EXERCISES) }
      case "reading":
        return { type: "reading" as const, data: getRandomExercise(READING_EXERCISES) }
      case "writing":
        return { type: "writing" as const, data: getRandomExercise(WRITING_PROMPTS) }
      case "speaking":
        return { type: "speaking" as const, data: getRandomExercise(SPEAKING_TOPICS) }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section, step])

  // Timer
  useEffect(() => {
    if (step === "practice" && startTime > 0) {
      timerRef.current = setInterval(() => {
        setElapsed(Date.now() - startTime)
      }, 1000)
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [step, startTime])

  const startPractice = (s: Section) => {
    setSection(s)
    setStep("practice")
    setStartTime(Date.now())
    setElapsed(0)
    setResultBand(null)
    setResultNotes("")
    setResultCorrect(null)
    setResultTotal(null)
    setWritingFeedback([])
  }

  // When dialog opens with an initial section, jump straight to practice
  useEffect(() => {
    if (open && initialSection && step === "select") {
      startPractice(initialSection)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialSection])

  const handleMcqComplete = useCallback(
    (correct: number, total: number) => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      const finalElapsed = Date.now() - startTime
      setElapsed(finalElapsed)
      const band = mcqToBand(correct, total)
      setResultBand(band)
      setResultCorrect(correct)
      setResultTotal(total)
      setResultNotes(`${correct}/${total} correct`)
      setStep("result")

      // Auto-log
      if (section) {
        const { session, score } = createSessionFromPractice({
          section,
          durationMs: finalElapsed,
          bandScore: band,
          notes: `${correct}/${total} correct`,
        })
        onAddSession(session)
        onAddScore(score)
      }
    },
    [startTime, section, onAddSession, onAddScore]
  )

  const handleWritingComplete = useCallback(
    (band: number, feedback: string[]) => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      const finalElapsed = Date.now() - startTime
      setElapsed(finalElapsed)
      setResultBand(band)
      setWritingFeedback(feedback)
      setResultNotes("Essay submitted")
      setStep("result")

      if (section) {
        const { session, score } = createSessionFromPractice({
          section,
          durationMs: finalElapsed,
          bandScore: band,
          notes: "Essay submitted",
        })
        onAddSession(session)
        onAddScore(score)
      }
    },
    [startTime, section, onAddSession, onAddScore]
  )

  const handleSpeakingComplete = useCallback(
    (band: number) => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      const finalElapsed = Date.now() - startTime
      setElapsed(finalElapsed)
      setResultBand(band)
      setResultNotes("Speaking practice completed")
      setStep("result")

      if (section) {
        const { session, score } = createSessionFromPractice({
          section,
          durationMs: finalElapsed,
          bandScore: band,
          notes: "Speaking practice completed",
        })
        onAddSession(session)
        onAddScore(score)
      }
    },
    [startTime, section, onAddSession, onAddScore]
  )

  const handleClose = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    onOpenChange(false)
    setStep("select")
    setSection(null)
  }

  return (
    <>
      <Button
        size="lg"
        onClick={() => onOpenChange(true)}
        className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Play className="h-4 w-4" />
        Start Practice
      </Button>

      <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose() }}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card sm:max-w-2xl">
          {/* Section selection */}
          {step === "select" && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-foreground">
                  Choose a Section
                </DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Pick an IELTS section to practice. Time and score are tracked automatically.
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 gap-3 py-2 sm:grid-cols-2">
                {(Object.keys(sectionConfig) as Section[]).map((s) => {
                  const cfg = sectionConfig[s]
                  return (
                    <button
                      key={s}
                      onClick={() => startPractice(s)}
                      className={`flex flex-col gap-1 rounded-lg border-2 bg-background p-4 text-left transition-colors ${cfg.color}`}
                    >
                      <div className="flex items-center gap-2 text-foreground">
                        {cfg.icon}
                        <span className="font-medium">{cfg.label}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{cfg.desc}</p>
                    </button>
                  )
                })}
              </div>
            </>
          )}

          {/* Active practice */}
          {step === "practice" && section && exercise && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleClose}
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <div className="flex-1">
                    <DialogTitle className="font-display text-foreground">
                      {sectionConfig[section].label} Practice
                    </DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                      {exercise.type === "listening" && exercise.data.title}
                      {exercise.type === "reading" && exercise.data.title}
                      {exercise.type === "writing" && exercise.data.title}
                      {exercise.type === "speaking" && exercise.data.title}
                    </DialogDescription>
                  </div>
                  {/* Live timer */}
                  <Badge variant="outline" className="gap-1 border-border font-mono text-foreground">
                    <Clock className="h-3 w-3" />
                    {formatTime(elapsed)}
                  </Badge>
                </div>
              </DialogHeader>

              <div className="py-2">
                {exercise.type === "listening" && (
                  <ListeningPractice
                    exercise={exercise.data}
                    onComplete={handleMcqComplete}
                  />
                )}
                {exercise.type === "reading" && (
                  <ReadingPractice
                    exercise={exercise.data}
                    onComplete={handleMcqComplete}
                  />
                )}
                {exercise.type === "writing" && (
                  <WritingPractice
                    exercise={exercise.data}
                    onComplete={handleWritingComplete}
                  />
                )}
                {exercise.type === "speaking" && (
                  <SpeakingPractice
                    exercise={exercise.data}
                    onComplete={handleSpeakingComplete}
                  />
                )}
              </div>
            </>
          )}

          {/* Results */}
          {step === "result" && section && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-foreground">
                  Session Complete
                </DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Your results have been auto-logged to the dashboard.
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-4 py-2">
                {/* Score card */}
                <div className="flex items-center gap-6 rounded-lg border border-border bg-muted/50 p-5">
                  <div className="flex flex-col items-center gap-1">
                    <Target className="h-5 w-5 text-muted-foreground" />
                    <span className={`text-3xl font-bold ${resultBand ? bandColor(resultBand) : "text-foreground"}`}>
                      {resultBand?.toFixed(1) ?? "--"}
                    </span>
                    <span className="text-xs text-muted-foreground">Band Score</span>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div className="flex flex-col items-center gap-1">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <span className="text-3xl font-bold text-foreground">
                      {formatTime(elapsed)}
                    </span>
                    <span className="text-xs text-muted-foreground">Duration</span>
                  </div>
                  {resultCorrect !== null && resultTotal !== null && (
                    <>
                      <div className="h-12 w-px bg-border" />
                      <div className="flex flex-col items-center gap-1">
                        <CheckCircle2 className="h-5 w-5 text-success" />
                        <span className="text-3xl font-bold text-foreground">
                          {resultCorrect}/{resultTotal}
                        </span>
                        <span className="text-xs text-muted-foreground">Correct</span>
                      </div>
                    </>
                  )}
                </div>

                {/* MCQ answer breakdown */}
                {resultCorrect !== null && resultTotal !== null && (
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1.5 text-success">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{resultCorrect} correct</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-destructive">
                      <XCircle className="h-4 w-4" />
                      <span>{resultTotal - resultCorrect} incorrect</span>
                    </div>
                  </div>
                )}

                {/* Writing feedback */}
                {writingFeedback.length > 0 && (
                  <div className="rounded-lg border border-border bg-background p-3">
                    <p className="mb-2 text-sm font-medium text-foreground">Feedback</p>
                    <ul className="flex flex-col gap-1">
                      {writingFeedback.map((fb, i) => (
                        <li key={i} className="flex gap-1.5 text-xs text-muted-foreground">
                          <span className="mt-1 block h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {fb}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={handleClose}
                    className="flex-1 border-border text-foreground"
                  >
                    Back to Dashboard
                  </Button>
                  <Button
                    onClick={() => {
                      setStep("select")
                      setSection(null)
                    }}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Practice Again
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

/**
 * Quick-start cards for the sidebar -- replaces the old QuickLogCards.
 */
export function QuickPracticeCards({
  onStartPractice,
}: {
  onStartPractice: (section: Section) => void
}) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-base font-semibold text-foreground">
          Quick Practice
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(sectionConfig) as Section[]).map((s) => {
            const cfg = sectionConfig[s]
            return (
              <button
                key={s}
                onClick={() => onStartPractice(s)}
                className={`flex items-center gap-2 rounded-lg border-2 bg-background p-3 text-left transition-colors ${cfg.color}`}
              >
                <div className="text-foreground">{cfg.icon}</div>
                <span className="text-sm font-medium text-foreground">{cfg.label}</span>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
