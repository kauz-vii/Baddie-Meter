"use client"

import { useEffect, useState } from "react"

export default function LandingSplash() {
  const [visible, setVisible] = useState(true)
  const [fade, setFade] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFade(true), 2500) // start fade after 2.5s
    const hideTimer = setTimeout(() => setVisible(false), 3500) // remove after 3.5s
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-40 flex items-center justify-center bg-background transition-opacity duration-700 ${
        fade ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center gap-5">
        {/* Floating pills background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <span className="absolute left-[-1rem] top-6 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-float">
            Baddie
          </span>
          <span className="absolute right-[-1rem] top-12 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-float [animation-delay:.6s]">
            Pookie
          </span>
          <span className="absolute left-10 bottom-4 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-float [animation-delay:1.2s]">
            100%
          </span>
        </div>

        <div className="rounded-2xl border border-border px-6 py-4 bg-card shadow-sm animate-bm-pop">
          <span className="inline-block text-sm text-muted-foreground">Welcome to</span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Baddie <span className="text-primary">Meter</span>
          </h1>
        </div>

        {/* Meter with sweeping needle */}
        <div
          className="relative h-2 w-48 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={fade ? 100 : 66}
          aria-label="Loading"
        >
          <div className="absolute inset-y-0 left-0 w-2 rounded-full bg-primary animate-bm-sweep" />
        </div>
      </div>
    </div>
  )
}
