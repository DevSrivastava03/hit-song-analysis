"use client"

import { useEffect, useRef, useState } from "react"
import { Line } from "react-chartjs-2"
import { mockGenreData } from "@/lib/mock-data"

export function GenreSignatures() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedMetric, setSelectedMetric] = useState<"energy" | "valence" | "danceability" | "acousticness">("energy")
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const chartData = {
    labels: mockGenreData.pop.map((d) => d.year),
    datasets: [
      {
        label: "Pop",
        data: mockGenreData.pop.map((d) => d[selectedMetric]),
        borderColor: "rgb(236, 72, 153)",
        backgroundColor: "rgba(236, 72, 153, 0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Hip-Hop",
        data: mockGenreData.hiphop.map((d) => d[selectedMetric]),
        borderColor: "rgb(34, 197, 94)",
        backgroundColor: "rgba(34, 197, 94, 0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Rock",
        data: mockGenreData.rock.map((d) => d[selectedMetric]),
        borderColor: "rgb(168, 85, 247)",
        backgroundColor: "rgba(168, 85, 247, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          usePointStyle: true,
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 12,
      },
    },
    scales: {
      y: {
        min: 0,
        max: 1,
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  }

  return (
    <section ref={sectionRef} className="bg-muted/30 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
        >
          <h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl">Genre Audio Signatures</h2>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            Each genre has a distinct sonic fingerprint. Explore how they've evolved.
          </p>

          <div className="mb-6 flex flex-wrap gap-3">
            {(["energy", "valence", "danceability", "acousticness"] as const).map((metric) => (
              <button
                key={metric}
                onClick={() => setSelectedMetric(metric)}
                className={`rounded-full px-6 py-2 text-sm font-medium capitalize transition-colors ${
                  selectedMetric === metric
                    ? "bg-foreground text-background"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
              >
                {metric}
              </button>
            ))}
          </div>

          <div className="h-96 rounded-lg bg-card p-6 shadow-sm">
            <Line data={chartData} options={options} />
          </div>
        </div>
      </div>
    </section>
  )
}
