"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Mic, Clock, MessageCircle } from "lucide-react"
import type { SpeakingTopic } from "@/lib/practice-data"

interface SpeakingPracticeProps {
  exercise: SpeakingTopic
  onComplete: (band: number) => void
}

type Phase = "think" | "speak" | "followup" | "rate"

export function SpeakingPractice({ exercise, onComplete }: SpeakingPracticeProps) {
  const [phase, setPhase] = useState<Phase>("think")
  const [secondsLeft, setSecondsLeft] = useState(exercise.thinkTime)
  const [currentFollowUp, setCurrentFollowUp] = useState(0)
  const [selectedBand, setSelectedBand] = useState<number | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  // Timer effect
  useEffect(() => {
    if (phase === "think" || phase === "speak") {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearTimer()
            if (phase === "think") {
              setPhase("speak")
              return exercise.speakTime
            } else {
              setPhase("followup")
              return 0
            }
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearTimer()
  }, [phase, exercise.speakTime, clearTimer])

  const skipToSpeak = () => {
    clearTimer()
    setPhase("speak")
    setSecondsLeft(exercise.speakTime)
  }

  const finishSpeaking = () => {
    clearTimer()
    setPhase("followup")
  }

  const handleFollowUpNext = () => {
    if (currentFollowUp < exercise.followUpQuestions.length - 1) {
      setCurrentFollowUp((prev) => prev + 1)
    } else {
      setPhase("rate")
    }
  }

  const handleRate = (band: number) => {
    setSelectedBand(band)
  }

  const handleSubmit = () => {
    if (selectedBand !== null) {
      onComplete(selectedBand)
    }
  }

  const totalTime = phase === "think" ? exercise.thinkTime : exercise.speakTime
  const progress = phase === "think" || phase === "speak"
    ? ((totalTime - secondsLeft) / totalTime) * 100
    : 100

  const formatSeconds = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, "0")}`
  }

  const bandOptions = [4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0]

  return (
    <div className="flex flex-col gap-5">
      {/* Cue Card */}
      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <div className="mb-2 flex items-center gap-2">
          <Mic className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Cue Card</span>
          <Badge variant="secondary" className="text-xs">{exercise.title}</Badge>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{exercise.cueCard}</p>
      </div>

      {/* Phase indicator */}
      {(phase === "think" || phase === "speak") && (
        <div className="flex flex-col gap-2 rounded-lg border border-border bg-background p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">
                {phase === "think" ? "Preparation Time" : "Speaking Time"}
              </span>
            </div>
            <span className="font-mono text-lg font-semibold text-foreground">
              {formatSeconds(secondsLeft)}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {phase === "think"
              ? "Read the cue card and prepare your answer. Make notes mentally."
              : "Speak your answer aloud now. Try to cover all the points on the cue card."}
          </p>
          {phase === "think" && (
            <Button
              variant="outline"
              size="sm"
              onClick={skipToSpeak}
              className="mt-1 w-fit border-border text-foreground"
            >
              Ready to speak
            </Button>
          )}
          {phase === "speak" && (
            <Button
              variant="outline"
              size="sm"
              onClick={finishSpeaking}
              className="mt-1 w-fit border-border text-foreground"
            >
              Finish speaking
            </Button>
          )}
        </div>
      )}

      {/* Follow-up questions */}
      {phase === "followup" && (
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-background p-4">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Follow-up Question {currentFollowUp + 1}/{exercise.followUpQuestions.length}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {exercise.followUpQuestions[currentFollowUp]}
          </p>
          <p className="text-xs text-muted-foreground">
            Speak your answer aloud, then click next when ready.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={handleFollowUpNext}
            className="w-fit border-border text-foreground"
          >
            {currentFollowUp < exercise.followUpQuestions.length - 1
              ? "Next Question"
              : "Finish Follow-ups"}
          </Button>
        </div>
      )}

      {/* Self-rating */}
      {phase === "rate" && (
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-background p-4">
          <div>
            <p className="text-sm font-medium text-foreground">
              Rate your speaking performance
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Be honest -- consider fluency, vocabulary, grammar, and pronunciation.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {bandOptions.map((band) => (
              <button
                key={band}
                onClick={() => handleRate(band)}
                className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                  selectedBand === band
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-primary/50"
                }`}
              >
                {band.toFixed(1)}
              </button>
            ))}
          </div>
          <Button
            onClick={handleSubmit}
            disabled={selectedBand === null}
            className="w-fit bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Submit Rating
          </Button>
        </div>
      )}
    </div>
  )
}
