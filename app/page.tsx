"use client"

import { Hero } from "@/components/hero"
import { TempoTimeline } from "@/components/tempo-timeline"
import { EnergyDanceability } from "@/components/energy-danceability"
import { HappinessTrend } from "@/components/happiness-trend"
import { GenreSignatures } from "@/components/genre-signatures"
import { LoudnessWars } from "@/components/loudness-wars"
import { SongLength } from "@/components/song-length"
import { AcousticShift } from "@/components/acoustic-shift"
import { HitFormula } from "@/components/hit-formula"
import { DecadeComparison } from "@/components/decade-comparison"
import { FaithHillCase } from "@/components/faith-hill-case"
import { AboutData } from "@/components/about-data"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <TempoTimeline />
      <EnergyDanceability />
      <HappinessTrend />
      <GenreSignatures />
      <LoudnessWars />
      <SongLength />
      <AcousticShift />
      <HitFormula />
      <DecadeComparison />
      <FaithHillCase />
      <AboutData />
    </main>
  )
}
