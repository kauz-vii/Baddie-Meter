"use client"

import type React from "react"

import { useCallback, useMemo, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ResultCard, { type Result } from "./result-card"

const MAX_BYTES = 10 * 1024 * 1024 // 10MB
const ACCEPTED = ["image/jpeg", "image/png"]

export default function Uploader() {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | undefined>(undefined)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  const pickFile = useCallback(() => inputRef.current?.click(), [])

  const onFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    setResult(null)
    const f = e.target.files?.[0]
    if (!f) return
    if (!ACCEPTED.includes(f.type)) {
      setError("Please upload a JPG or PNG image.")
      setFile(null)
      setPreview(undefined)
      return
    }
    if (f.size > MAX_BYTES) {
      setError("File must be 10MB or less.")
      setFile(null)
      setPreview(undefined)
      return
    }
    setFile(f)
    const url = URL.createObjectURL(f)
    setPreview(url)
  }, [])

  const canSubmit = useMemo(() => !!file && !loading, [file, loading])

  const submit = useCallback(async () => {
    if (!file) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const form = new FormData()
      form.append("image", file)
      const res = await fetch("/api/classify", {
        method: "POST",
        body: form,
      })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || "Something went wrong")
      }
      const data = (await res.json()) as Result
      setResult(data)
    } catch (err: any) {
      setError(err?.message || "Unexpected error")
    } finally {
      setLoading(false)
    }
  }, [file])

  const reset = useCallback(() => {
    setFile(null)
    setPreview(undefined)
    setError(null)
    setResult(null)
    if (inputRef.current) inputRef.current.value = ""
  }, [])

  if (result) {
    return <ResultCard result={result} imageUrl={preview} onReset={reset} />
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED.join(",")}
              onChange={onFileChange}
              className="sr-only"
              aria-label="Upload image"
            />
            <Button variant="secondary" onClick={pickFile} aria-label="Choose image">
              Choose image
            </Button>
            <Button onClick={submit} disabled={!canSubmit} aria-disabled={!canSubmit} aria-label="Get result">
              {loading ? "Analyzing..." : "Get result"}
            </Button>
          </div>

          {file ? (
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="truncate max-w-[60%]">{file.name}</span>
              <span>•</span>
              <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
              <span>•</span>
              <span className="uppercase">{file.type.replace("image/", "")}</span>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No file selected. Supported formats: JPG or PNG (max 10MB).</p>
          )}

          {preview ? (
            <img
              src={preview || "/placeholder.svg"}
              alt="Selected image preview"
              className="h-56 w-full object-cover rounded-lg border border-border"
            />
          ) : null}

          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
      </CardContent>
    </Card>
  )
}
