"use client"

import { useEffect, useRef, useState } from "react"
import { Scatter } from "react-chartjs-2"
import { Chart as ChartJS, LinearScale, PointElement, Tooltip, Legend } from "chart.js"
import { mockScatterData } from "@/lib/mock-data"
import { useAudio } from "@/hooks/use-audio"

ChartJS.register(LinearScale, PointElement, Tooltip, Legend)

export function EnergyDanceability() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredPoint, setHoveredPoint] = useState<{ decade: string; index: number } | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const { playSound } = useAudio()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          playSound("whoosh", 0.5)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [playSound])

  const createDataset = (decade: "2000s" | "2010s" | "2020s", color: string) => ({
    label: decade,
    data: mockScatterData[decade].map((d) => ({ x: d.energy, y: d.danceability })),
    backgroundColor: color,
    pointRadius: 8,
    pointHoverRadius: 12,
  })

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.9)",
        padding: 16,
        titleFont: {
          size: 16,
          family: "Georgia, serif",
        },
        callbacks: {
          label: (context: { parsed: { x: number; y: number }; dataset: { label: string } }) => {
            const decade = context.dataset.label
            if (decade === "2000s") {
              playSound("pulse-2000s", 0.5)
            } else if (decade === "2010s") {
              playSound("pulse-2010s", 0.5)
            } else {
              playSound("pulse-2020s", 0.5)
            }
            return `Energy: ${context.parsed.x.toFixed(2)}, Dance: ${context.parsed.y.toFixed(2)}`
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Energy",
          font: { size: 14, family: "monospace" },
        },
        min: 0,
        max: 1,
        grid: {
          color: "rgba(147, 51, 234, 0.1)",
        },
      },
      y: {
        title: {
          display: true,
          text: "Danceability",
          font: { size: 14, family: "monospace" },
        },
        min: 0,
        max: 1,
        grid: {
          color: "rgba(147, 51, 234, 0.1)",
        },
      },
    },
  }

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-b from-background to-purple-50/30 px-4 py-24 dark:to-purple-950/10"
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
        >
          <h2 className="mb-4 text-center font-serif text-5xl font-bold leading-tight md:text-7xl">
            <span className="gradient-text">Three Generations</span> of Movement
          </h2>
          <p className="mx-auto mb-4 max-w-3xl text-center text-xl italic text-muted-foreground">
            Danceability is a feeling.
          </p>
          <p className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground md:text-xl">
            Watch how hit songs evolved from slow burns to high-energy anthems.
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="group relative">
              <h3 className="mb-4 text-center font-serif text-3xl font-bold">2000s</h3>
              <p className="mb-4 text-center text-sm italic text-muted-foreground">warm, nostalgic haze</p>
              <div
                className="relative h-80 overflow-hidden rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 p-4 shadow-lg backdrop-blur transition-transform hover:scale-105 dark:from-orange-950/20 dark:to-yellow-950/20"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E\")",
                }}
                onMouseEnter={() => playSound("pulse-2000s", 0.7)}
              >
                <Scatter
                  data={{
                    datasets: [createDataset("2000s", "rgba(251, 146, 60, 0.7)")],
                  }}
                  options={chartOptions}
                />
              </div>
            </div>

            <div className="group relative">
              <h3 className="mb-4 text-center font-serif text-3xl font-bold">2010s</h3>
              <p className="mb-4 text-center text-sm italic text-muted-foreground">glossy, iPod Nano era</p>
              <div
                className="relative h-80 overflow-hidden rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 p-4 shadow-lg transition-transform hover:scale-105 hover:shadow-2xl dark:from-blue-950/20 dark:to-cyan-950/20"
                style={{
                  boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.1), 0 10px 10px -5px rgba(59, 130, 246, 0.04)",
                }}
                onMouseEnter={() => playSound("pulse-2010s", 0.7)}
              >
                <Scatter
                  data={{
                    datasets: [createDataset("2010s", "rgba(59, 130, 246, 0.7)")],
                  }}
                  options={chartOptions}
                />
              </div>
            </div>

            <div className="group relative">
              <h3 className="mb-4 text-center font-serif text-3xl font-bold">2020s</h3>
              <p className="mb-4 text-center text-sm italic text-muted-foreground">minimal, hyperpop-coded</p>
              <div
                className="relative h-80 overflow-hidden rounded-lg border-2 border-purple-300 bg-gradient-to-br from-purple-50 to-pink-50 p-4 shadow-lg transition-all hover:border-purple-500 hover:scale-105 dark:border-purple-700 dark:from-purple-950/20 dark:to-pink-950/20"
                onMouseEnter={() => playSound("pulse-2020s", 0.7)}
              >
                <Scatter
                  data={{
                    datasets: [createDataset("2020s", "rgba(168, 85, 247, 0.8)")],
                  }}
                  options={chartOptions}
                />
              </div>
            </div>
          </div>

          <p className="mt-12 text-center text-lg font-medium italic text-muted-foreground">
            The scatter tightens. The energy rises. The future moves faster.
          </p>
        </div>
      </div>
    </section>
  )
}
