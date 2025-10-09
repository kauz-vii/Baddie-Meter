"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export default function LandingSplash() {
  const [visible] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // no auto fade/hide; animation loops
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 flex items-center justify-center bg-background/95 backdrop-blur-sm"
    >
      <div className="relative flex flex-col items-center gap-6 px-6">
        {/* Rotating color rings for pink/blue/purple vibe */}
        <div className="pointer-events-none absolute -inset-10 -z-10">
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-72 rounded-full border-2 animate-bm-rotate-slow"
            style={{ borderColor: "var(--bm-pink)" }}
          />
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-96 rounded-full border-2 animate-bm-rotate-rev"
            style={{ borderColor: "var(--bm-blue)" }}
          />
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[28rem] rounded-full border-2 animate-bm-rotate-slow [animation-duration:14s]"
            style={{ borderColor: "var(--bm-purple)" }}
          />
        </div>

        {/* Floating pills background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <span
            className="absolute left-[-1rem] top-6 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-float"
            style={{ borderColor: "var(--bm-pink)" }}
          >
            Baddie
          </span>
          <span
            className="absolute right-[-1rem] top-12 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-float [animation-delay:.6s]"
            style={{ borderColor: "var(--bm-blue)" }}
          >
            Pookie
          </span>
          <span
            className="absolute left-10 bottom-4 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-float [animation-delay:1.2s]"
            style={{ borderColor: "var(--bm-purple)" }}
          >
            100%
          </span>
        </div>

        {/* Title */}
        <div className="rounded-2xl border border-border/70 px-6 py-4 bg-card/90 shadow-sm animate-bm-pulse-pop">
          <span className="inline-block text-sm text-muted-foreground">Welcome to</span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            <span style={{ color: "var(--bm-pink)" }}>Baddie</span>{" "}
            <span style={{ color: "var(--bm-blue)" }}>Meter</span>
          </h1>
        </div>

        {/* Meter with looping sweep blocks */}
        <div
          className="relative h-2 w-56 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label="Loading"
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="absolute inset-y-0 left-0 w-10 rounded-full animate-bm-sweep-loop"
            style={{ background: "var(--bm-pink)" }}
          />
          <div
            className="absolute inset-y-0 left-0 w-10 rounded-full animate-bm-sweep-loop [animation-delay:.2s]"
            style={{ background: "var(--bm-blue)" }}
          />
          <div
            className="absolute inset-y-0 left-0 w-10 rounded-full animate-bm-sweep-loop [animation-delay:.4s]"
            style={{ background: "var(--bm-purple)" }}
          />
        </div>

        <Button size="lg" className="mt-2" onClick={() => router.push("/meter")} aria-label="Start using Baddie Meter">
          {"Let's Start"}
        </Button>
      </div>
    </div>
  )
}
