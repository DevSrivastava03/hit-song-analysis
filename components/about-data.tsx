export function AboutData() {
  return (
    <section className="border-t border-border px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-6 text-center font-serif text-3xl font-bold">About the Data</h2>
        <div className="space-y-4 text-muted-foreground">
          <p>
            This analysis explores 24 years of Billboard Hot 100 data (2000–2024) combined with Spotify audio features
            to understand how hit songs have evolved.
          </p>
          <p>
            <strong className="text-foreground">Data sources:</strong> Billboard Hot 100 chart data and Spotify's audio
            analysis API, which provides metrics like tempo (BPM), energy, danceability, valence (happiness), loudness,
            acousticness, and more.
          </p>
          <p>
            <strong className="text-foreground">Current version:</strong> This prototype uses mock data for
            demonstration. The final version will load data from{" "}
            <code className="rounded bg-muted px-2 py-1 text-sm">/mnt/data/billboard_24years_lyrics_spotify.csv</code>.
          </p>
          <p className="text-sm">
            Created as a data storytelling exercise inspired by{" "}
            <a
              href="https://pudding.cool"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              The Pudding
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
