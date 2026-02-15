"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog"
import type { Section, StudySession, BandScore } from "@/lib/ielts-store"

interface LogSessionProps {
  onAddSession: (session: StudySession) => void
  onAddScore: (score: BandScore) => void
}

const BAND_SCORES = [
  "4.0", "4.5", "5.0", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0", "8.5", "9.0",
]

export function LogSession({ onAddSession, onAddScore }: LogSessionProps) {
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState<Section>("listening")
  const [duration, setDuration] = useState("45")
  const [bandScore, setBandScore] = useState("")
  const [notes, setNotes] = useState("")

  const handleSubmit = () => {
    const today = new Date().toISOString().split("T")[0]
    const session: StudySession = {
      id: `s-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      date: today,
      section,
      duration: parseInt(duration) || 30,
      bandScore: bandScore ? parseFloat(bandScore) : undefined,
      notes,
    }
    onAddSession(session)

    if (bandScore) {
      onAddScore({
        section,
        score: parseFloat(bandScore),
        date: today,
      })
    }

    // Reset form
    setSection("listening")
    setDuration("45")
    setBandScore("")
    setNotes("")
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Log Study Session
        </Button>
      </DialogTrigger>
      <DialogContent className="border-border bg-card sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">Log Study Session</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Record your IELTS preparation session to track your progress.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="section" className="text-sm text-foreground">Section</Label>
            <Select value={section} onValueChange={(v) => setSection(v as Section)}>
              <SelectTrigger id="section" className="border-border bg-background text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-border bg-card">
                <SelectItem value="listening">Listening</SelectItem>
                <SelectItem value="reading">Reading</SelectItem>
                <SelectItem value="writing">Writing</SelectItem>
                <SelectItem value="speaking">Speaking</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="duration" className="text-sm text-foreground">Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="5"
              max="240"
              className="border-border bg-background text-foreground"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="band" className="text-sm text-foreground">
              Band Score <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Select value={bandScore} onValueChange={setBandScore}>
              <SelectTrigger id="band" className="border-border bg-background text-foreground">
                <SelectValue placeholder="Select score..." />
              </SelectTrigger>
              <SelectContent className="border-border bg-card">
                {BAND_SCORES.map((score) => (
                  <SelectItem key={score} value={score}>
                    {score}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="notes" className="text-sm text-foreground">
              Notes <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What did you practice?"
              className="border-border bg-background text-foreground"
            />
          </div>

          <Button onClick={handleSubmit} className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90">
            Save Session
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function QuickLogCards({ onAddSession }: { onAddSession: (session: StudySession) => void }) {
  const quickSessions: { section: Section; label: string; duration: number }[] = [
    { section: "listening", label: "Listening", duration: 30 },
    { section: "reading", label: "Reading", duration: 60 },
    { section: "writing", label: "Writing", duration: 45 },
    { section: "speaking", label: "Speaking", duration: 15 },
  ]

  const sectionColors: Record<Section, string> = {
    listening: "border-chart-1/30 hover:border-chart-1/60",
    reading: "border-chart-2/30 hover:border-chart-2/60",
    writing: "border-chart-3/30 hover:border-chart-3/60",
    speaking: "border-chart-4/30 hover:border-chart-4/60",
  }

  const sectionDots: Record<Section, string> = {
    listening: "bg-chart-1",
    reading: "bg-chart-2",
    writing: "bg-chart-3",
    speaking: "bg-chart-4",
  }

  const handleQuickLog = (section: Section, duration: number) => {
    const today = new Date().toISOString().split("T")[0]
    onAddSession({
      id: `s-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      date: today,
      section,
      duration,
      notes: "Quick log",
    })
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-base font-semibold text-foreground">Quick Log</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {quickSessions.map((qs) => (
            <button
              key={qs.section}
              onClick={() => handleQuickLog(qs.section, qs.duration)}
              className={`flex items-center gap-2 rounded-lg border-2 bg-background p-3 text-left transition-colors ${sectionColors[qs.section]}`}
            >
              <div className={`h-2.5 w-2.5 rounded-full ${sectionDots[qs.section]}`} />
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground">{qs.label}</span>
                <span className="text-xs text-muted-foreground">{qs.duration} min</span>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
