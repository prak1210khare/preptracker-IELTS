"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { PenTool, Lightbulb } from "lucide-react"
import { scoreWriting, type WritingPrompt } from "@/lib/practice-data"

interface WritingPracticeProps {
  exercise: WritingPrompt
  onComplete: (band: number, feedback: string[]) => void
}

export function WritingPractice({ exercise, onComplete }: WritingPracticeProps) {
  const [text, setText] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState<{ band: number; feedback: string[] } | null>(null)

  const wordCount = useMemo(() => {
    return text.trim().split(/\s+/).filter(Boolean).length
  }, [text])

  const handleSubmit = () => {
    const scored = scoreWriting(text)
    setResult(scored)
    setSubmitted(true)
    onComplete(scored.band, scored.feedback)
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Prompt */}
      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <div className="mb-2 flex items-center gap-2">
          <PenTool className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">
            Writing {exercise.taskType === "task1" ? "Task 1" : "Task 2"}
          </span>
          <Badge variant="secondary" className="text-xs">{exercise.title}</Badge>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{exercise.prompt}</p>
      </div>

      {/* Tips */}
      <div className="rounded-lg border border-border bg-background p-3">
        <div className="mb-1.5 flex items-center gap-1.5">
          <Lightbulb className="h-3.5 w-3.5 text-warning" />
          <span className="text-xs font-medium text-foreground">Tips</span>
        </div>
        <ul className="flex flex-col gap-1">
          {exercise.tips.map((tip, i) => (
            <li key={i} className="flex gap-1.5 text-xs text-muted-foreground">
              <span className="mt-1 block h-1 w-1 shrink-0 rounded-full bg-muted-foreground/40" />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Editor */}
      <div className="flex flex-col gap-2">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start writing your essay here..."
          rows={12}
          disabled={submitted}
          className="resize-none border-border bg-background text-sm text-foreground"
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {wordCount} / {exercise.minWords} words
          </span>
          {wordCount >= exercise.minWords && !submitted && (
            <span className="text-success">Minimum word count reached</span>
          )}
        </div>
      </div>

      {/* Feedback after submission */}
      {submitted && result && (
        <div className="rounded-lg border border-border bg-muted/50 p-4">
          <p className="mb-2 text-sm font-medium text-foreground">
            Auto-feedback
          </p>
          <ul className="flex flex-col gap-1">
            {result.feedback.map((fb, i) => (
              <li key={i} className="flex gap-1.5 text-xs text-muted-foreground">
                <span className="mt-1 block h-1 w-1 shrink-0 rounded-full bg-primary" />
                {fb}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Submit */}
      {!submitted && (
        <div className="flex justify-end">
          <Button
            onClick={handleSubmit}
            disabled={wordCount < 50}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Submit Essay
          </Button>
        </div>
      )}
    </div>
  )
}
