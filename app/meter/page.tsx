import AboutSection from "@/components/about-section"
import Uploader from "@/components/uploader"

export default function MeterPage() {
  return (
    <main className="min-h-dvh flex flex-col">
      <header className="w-full border-b border-border">
        <div className="mx-auto max-w-3xl w-full px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight text-pretty">Baddie Meter</h1>
          <span className="text-sm text-muted-foreground">Fast & Fun</span>
        </div>
      </header>

      <div className="flex-1">
        <div className="mx-auto max-w-3xl w-full px-4 py-8">
          <AboutSection />
          <section aria-label="Baddie Meter Uploader" className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-balance text-2xl font-semibold">Upload a photo</h2>
              <p className="text-muted-foreground">
                JPG or PNG up to 10MB. We&apos;ll instantly predict if it&apos;s a Baddie or Pookie.
              </p>
            </div>
            <Uploader />
          </section>
        </div>
      </div>

      <footer className="w-full border-t border-border">
        <div className="mx-auto max-w-3xl w-full px-4 py-4 text-center text-sm text-muted-foreground">
          Built for fun. Results are playful, not definitive.
        </div>
      </footer>
    </main>
  )
}
