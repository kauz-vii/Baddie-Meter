"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"

export default function LandingSplash() {
  const [visible] = useState(true)
  const [exiting, setExiting] = useState(false)
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)

  // subtle mouse parallax for particles (stores normalized coords in CSS vars)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) / r.width
    const y = (e.clientY - r.top - r.height / 2) / r.height
    el.style.setProperty("--mx", String(x))
    el.style.setProperty("--my", String(y))
  }

  useEffect(() => {
    // no auto fade/hide; animation loops
  }, [])

  if (!visible) return null

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onAnimationEnd={() => {
        if (exiting) router.push("/meter")
      }}
      aria-hidden="true"
      className={`fixed inset-0 z-40 flex items-center justify-center bg-transparent ${exiting ? "bm-splash-exit" : ""}`}
    >
      {/* Animated gradient background + soft vignette */}
      <div className="bm-gradient-bg absolute inset-0 -z-20" aria-hidden="true" />
      <div className="bm-vignette absolute inset-0 pointer-events-none -z-10" aria-hidden="true" />

      {/* Morphing color blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <span className="bm-blob" style={{ background: "var(--bm-pink)", left: "8%", top: "15%" }} />
        <span
          className="bm-blob [animation-duration:22s]"
          style={{ background: "var(--bm-purple)", right: "10%", top: "25%" }}
        />
        <span
          className="bm-blob [animation-duration:26s]"
          style={{ background: "var(--bm-blue)", left: "30%", bottom: "8%" }}
        />
      </div>

      {/* One-time camera flash + glitter burst on load */}
      <div className="bm-flash absolute inset-0 pointer-events-none z-30" aria-hidden />
      <div className="bm-glitter absolute inset-0 pointer-events-none z-30" aria-hidden />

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

        {/* Floating pills layer sits above the title now */}
        <div className="pointer-events-none absolute inset-0 z-0 bm-pills-mask">
          <span
            className="absolute left-2 top-6 rounded-full border border-border/60 bg-card/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-drift-a"
            style={{ borderColor: "var(--bm-pink)" }}
          >
            Baddie
          </span>
          <span
            className="absolute right-3 top-14 rounded-full border border-border/60 bg-card/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-drift-b [animation-delay:.6s]"
            style={{ borderColor: "var(--bm-blue)" }}
          >
            Pookie
          </span>
          <span
            className="absolute left-10 bottom-6 rounded-full border border-border/60 bg-card/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-drift-c [animation-delay:1.1s]"
            style={{ borderColor: "var(--bm-purple)" }}
          >
            100%
          </span>
          {/* extra fun chips */}
          <span
            className="absolute right-10 bottom-10 rounded-full border border-border/60 bg-card/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-drift-b [animation-delay:.2s]"
            style={{ borderColor: "var(--bm-pink)" }}
          >
            Slay
          </span>
          <span
            className="absolute left-1/2 top-2 rounded-full border border-border/60 bg-card/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm animate-bm-drift-a [animation-delay:.9s]"
            style={{ borderColor: "var(--bm-purple)" }}
          >
            Sweet
          </span>
        </div>

        {/* Title block with eyeliner sweep accent */}
        <div className="z-10 relative text-center">
          <h1 className="bm-title-glow relative inline-block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight uppercase">
            Baddie Meter
            <span className="bm-eyeline absolute left-[-10%] bottom-[-0.6rem] h-[3px] w-[120%]" aria-hidden />
          </h1>
        </div>

        {/* Revamped loader: shimmering track + moving orbs */}
        {/* removed */}

        <Button size="lg" className="mt-6" onClick={() => setExiting(true)} aria-label="Start using Baddie Meter">
          {"Let's Start"}
        </Button>
      </div>

      {/* Subtle floating particle dots that react to mouse movement */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "12%", ["--y" as any]: "78%", ["--d" as any]: ".1s", ["--h" as any]: "9s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "28%", ["--y" as any]: "22%", ["--d" as any]: ".6s", ["--h" as any]: "8s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "44%", ["--y" as any]: "70%", ["--d" as any]: "1.1s", ["--h" as any]: "10s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "66%", ["--y" as any]: "18%", ["--d" as any]: ".2s", ["--h" as any]: "7.5s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "74%", ["--y" as any]: "58%", ["--d" as any]: ".9s", ["--h" as any]: "11s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "86%", ["--y" as any]: "34%", ["--d" as any]: ".3s", ["--h" as any]: "9.5s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "16%", ["--y" as any]: "40%", ["--d" as any]: ".8s", ["--h" as any]: "8.5s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "52%", ["--y" as any]: "12%", ["--d" as any]: ".45s", ["--h" as any]: "10.5s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "38%", ["--y" as any]: "86%", ["--d" as any]: "1.25s", ["--h" as any]: "12s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "70%", ["--y" as any]: "80%", ["--d" as any]: ".65s", ["--h" as any]: "9.8s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "6%", ["--y" as any]: "60%", ["--d" as any]: "1.35s", ["--h" as any]: "11.6s" }}
        />
        <span
          className="bm-particle"
          style={{ ["--x" as any]: "90%", ["--y" as any]: "10%", ["--d" as any]: ".15s", ["--h" as any]: "8.8s" }}
        />
      </div>
    </div>
  )
}
