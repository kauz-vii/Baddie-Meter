export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-baddie-meter-title"
      className="mb-8 rounded-lg border border-border bg-background/50 p-5"
    >
      <h2 id="about-baddie-meter-title" className="text-balance text-xl font-semibold mb-3 flex items-center gap-2">
        <span aria-hidden="true">💋</span>
        <span>About Baddie Meter</span>
      </h2>

      <div className="space-y-4 text-pretty leading-relaxed">
        <p className="text-foreground">
          Welcome to <strong>Baddie Meter</strong> — the ultimate AI-powered vibe detector 😎. Upload a photo and let
          our model tell you your true energy score — are you serving
          <em> baddie confidence</em> or radiating <em>pookie sweetness</em>?
        </p>

        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="mt-0.5 select-none" aria-hidden="true">
              ✨
            </span>
            <p className="text-foreground">
              <strong>Baddie Energy:</strong> Bold, stylish, confident, and totally self-assured. She owns every room
              she walks into — flawless fits, killer poses, and that “I know I slay” attitude.
            </p>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 select-none" aria-hidden="true">
              💞
            </span>
            <p className="text-foreground">
              <strong>Pookie Energy:</strong> Soft, caring, and effortlessly adorable. More cozy vibes, genuine smiles,
              and warm-hearted charm. She’s the comfort everyone needs on a bad day.
            </p>
          </li>
        </ul>

        <p className="text-muted-foreground">
          So, what’s your vibe? Drop a pic and let <strong>Baddie Meter</strong> decide — are you
          <em> that girl</em> or <em>the sweetheart everyone loves</em>? 🥳 💖
        </p>
      </div>
    </section>
  )
}
