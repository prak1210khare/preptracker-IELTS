"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Volume2 } from "lucide-react"
import type { ListeningExercise } from "@/lib/practice-data"

interface ListeningPracticeProps {
  exercise: ListeningExercise
  onComplete: (correct: number, total: number) => void
}

export function ListeningPractice({ exercise, onComplete }: ListeningPracticeProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const total = exercise.questions.length
  const answered = Object.keys(answers).length
  const allAnswered = answered === total

  const correctCount = exercise.questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctId ? 1 : 0)
  }, 0)

  const handleSubmit = () => {
    setSubmitted(true)
    onComplete(correctCount, total)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Scenario card */}
      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <div className="mb-2 flex items-center gap-2">
          <Volume2 className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Audio Scenario</span>
          <Badge variant="secondary" className="text-xs">Read carefully</Badge>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{exercise.scenario}</p>
      </div>

      {/* Questions */}
      <div className="flex flex-col gap-5">
        {exercise.questions.map((q, qi) => {
          const isCorrect = submitted && answers[q.id] === q.correctId
          const isWrong = submitted && answers[q.id] && answers[q.id] !== q.correctId

          return (
            <div key={q.id} className="flex flex-col gap-2">
              <p className="text-sm font-medium text-foreground">
                <span className="mr-1 text-muted-foreground">Q{qi + 1}.</span>
                {q.question}
                {submitted && isCorrect && (
                  <span className="ml-2 text-xs text-success">Correct</span>
                )}
                {submitted && isWrong && (
                  <span className="ml-2 text-xs text-destructive">Incorrect</span>
                )}
              </p>
              <RadioGroup
                value={answers[q.id] || ""}
                onValueChange={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                disabled={submitted}
                className="flex flex-col gap-1.5"
              >
                {q.options.map((opt) => {
                  const isThisCorrect = submitted && opt.id === q.correctId
                  const isThisWrong = submitted && answers[q.id] === opt.id && opt.id !== q.correctId

                  return (
                    <div
                      key={opt.id}
                      className={`flex items-center gap-2 rounded-md border px-3 py-2 transition-colors ${
                        isThisCorrect
                          ? "border-success/50 bg-success/10"
                          : isThisWrong
                            ? "border-destructive/50 bg-destructive/10"
                            : "border-border bg-background"
                      }`}
                    >
                      <RadioGroupItem value={opt.id} id={`${q.id}-${opt.id}`} />
                      <Label
                        htmlFor={`${q.id}-${opt.id}`}
                        className="flex-1 cursor-pointer text-sm text-foreground"
                      >
                        {opt.text}
                      </Label>
                    </div>
                  )
                })}
              </RadioGroup>
            </div>
          )
        })}
      </div>

      {/* Submit */}
      {!submitted && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {answered}/{total} answered
          </p>
          <Button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Submit Answers
          </Button>
        </div>
      )}
    </div>
  )
}
