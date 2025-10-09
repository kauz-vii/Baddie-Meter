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
      <div className="flex flex-col items-center gap-4">
        <div className="rounded-2xl border border-border px-6 py-4 bg-card shadow-sm">
          <span className="inline-block text-sm text-muted-foreground">Welcome to</span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Baddie <span className="text-primary">Meter</span>
          </h1>
        </div>
        <div
          className="h-1.5 w-40 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={fade ? 100 : 66}
          aria-label="Loading"
        >
          <div className={`h-full bg-primary transition-all duration-[2500ms] ${fade ? "w-full" : "w-2/3"}`} />
        </div>
      </div>
    </div>
  )
}
