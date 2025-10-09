"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export type Result = {
  score: number // 0..100
  label: "Baddie" | "Pookie"
  message: string
}

export default function ResultCard({
  result,
  imageUrl,
  onReset,
}: {
  result: Result
  imageUrl?: string
  onReset: () => void
}) {
  const { score, label, message } = result
  const pct = Math.max(0, Math.min(100, Math.round(score)))

  return (
    <Card className="overflow-hidden bm-pop-in">
      <CardHeader>
        <CardTitle className="text-pretty animate-bm-pop">
          {pct}% {label}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        {imageUrl ? (
          <img
            src={imageUrl || "/placeholder.svg"}
            alt="Uploaded preview"
            className="h-56 w-full object-cover rounded-lg border border-border"
          />
        ) : null}

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">0%</span>
            <span className="text-muted-foreground">100%</span>
          </div>
          <div
            className="h-3 w-full rounded-full bg-muted"
            role="progressbar"
            aria-label="Baddie score"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
          >
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="text-pretty text-sm text-muted-foreground">{message}</p>
        </div>

        <p className="text-center text-sm italic text-foreground/80">
          No matter which one you are — <span className="font-semibold">Baddie</span> or{" "}
          <span className="font-semibold">Pookie</span> — keep slaying!
        </p>

        <div className="flex justify-end">
          <Button variant="secondary" onClick={onReset} aria-label="Try another image">
            Try another
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
