"use client"

import { useEffect, useRef, useState } from "react"
import { Bar } from "react-chartjs-2"
import { mockDecadeComparison } from "@/lib/mock-data"

export function DecadeComparison() {
  const [isVisible, setIsVisible] = useState(false)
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

  const metrics = ["bpm", "energy", "valence", "loudness", "duration"]
  const metricLabels = {
    bpm: "BPM",
    energy: "Energy",
    valence: "Valence",
    loudness: "Loudness (dB)",
    duration: "Duration (sec)",
  }

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-4 py-24">
      <div
        className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
      >
        <h2 className="mb-4 text-center font-serif text-4xl font-bold md:text-5xl">Decade by Decade</h2>
        <p className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground md:text-xl">
          A side-by-side comparison of how hit songs have changed across three decades.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => {
            const chartData = {
              labels: ["2000s", "2010s", "2020s"],
              datasets: [
                {
                  label: metricLabels[metric as keyof typeof metricLabels],
                  data: [
                    mockDecadeComparison["2000s"][metric as keyof (typeof mockDecadeComparison)["2000s"]],
                    mockDecadeComparison["2010s"][metric as keyof (typeof mockDecadeComparison)["2010s"]],
                    mockDecadeComparison["2020s"][metric as keyof (typeof mockDecadeComparison)["2020s"]],
                  ],
                  backgroundColor: ["rgba(239, 68, 68, 0.7)", "rgba(59, 130, 246, 0.7)", "rgba(168, 85, 247, 0.7)"],
                  borderWidth: 0,
                },
              ],
            }

            const options = {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  display: false,
                },
                tooltip: {
                  backgroundColor: "rgba(0, 0, 0, 0.8)",
                  padding: 12,
                },
              },
              scales: {
                y: {
                  beginAtZero: true,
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
              <div key={metric} className="rounded-lg bg-card p-6 shadow-sm">
                <h3 className="mb-4 text-center text-xl font-bold">
                  {metricLabels[metric as keyof typeof metricLabels]}
                </h3>
                <div className="h-64">
                  <Bar data={chartData} options={options} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
