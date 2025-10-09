import { NextResponse } from "next/server"

type JsonResult = {
  score: number
  label: "Baddie" | "Pookie"
  message: string
}

// Lightweight FNV-1a hash for deterministic pseudo-score
function fnv1a(buffer: Uint8Array): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < buffer.length; i++) {
    hash ^= buffer[i]
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash >>> 0
}

function toScore(hash: number): number {
  // Map hash to 0..100 range, skew slightly toward mid-range for fun
  const raw = hash % 101
  const eased = Math.round((raw + 10) / 1.1)
  return Math.max(0, Math.min(100, eased))
}

function buildMessage(score: number): string {
  if (score >= 90) return "Icon behavior detected. Cameras love you."
  if (score >= 75) return "Serving looks. Certified baddie energy."
  if (score >= 60) return "Strong vibes—definite baddie lean."
  if (score >= 40) return "Ambidextrous aura—baddie-pookie hybrid."
  if (score >= 25) return "Cozy-core vibes. Pookie-approved."
  return "Ultra pookie mode. Snack time and comfy hoodie energy."
}

export async function POST(req: Request) {
  try {
    const form = await req.formData()
    const file = form.get("image")
    if (!file || !(file instanceof Blob)) {
      return new NextResponse("Missing image file.", { status: 400 })
    }

    if (!["image/png", "image/jpeg"].includes((file as any).type)) {
      return new NextResponse("Only JPG or PNG are supported.", { status: 400 })
    }

    const size = (file as any).size as number
    if (size > 10 * 1024 * 1024) {
      return new NextResponse("File must be 10MB or less.", { status: 400 })
    }

    const buf = new Uint8Array(await file.arrayBuffer())
    const hash = fnv1a(buf)
    const score = toScore(hash)
    const label: "Baddie" | "Pookie" = score >= 50 ? "Baddie" : "Pookie"
    const message = buildMessage(score)

    const json: JsonResult = { score, label, message }
    return NextResponse.json(json)
  } catch (e) {
    return new NextResponse("Unable to process image.", { status: 500 })
  }
}
