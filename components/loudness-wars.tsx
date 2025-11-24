"use client"

import { useEffect, useRef, useState } from "react"
import { Line } from "react-chartjs-2"
import { mockLoudnessData } from "@/lib/mock-data"

export function LoudnessWars() {
  const [isVisible, setIsVisible] = useState(false)
  const [shake, setShake] = useState(false)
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
    labels: mockLoudnessData.map((d) => d.year),
    datasets: [
      {
        label: "Loudness (dB)",
        data: mockLoudnessData.map((d) => d.loudness),
        borderColor: "rgb(239, 68, 68)",
        backgroundColor: "rgba(239, 68, 68, 0.3)",
        tension: 0.2,
        fill: true,
        pointRadius: mockLoudnessData.map(
          (d) => Math.max(4, 4 + (d.loudness + 10) * 0.5), // Larger points for louder years
        ),
        pointHoverRadius: 10,
        borderWidth: mockLoudnessData.map(
          (d) => Math.max(2, 2 + (d.loudness + 10) * 0.3), // Thicker lines for louder years
        ),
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
        backgroundColor: "rgba(0, 0, 0, 0.9)",
        padding: 16,
        titleFont: {
          size: 16,
          family: "Georgia, serif",
        },
        callbacks: {
          label: (context: { parsed: { y: number } }) => `${context.parsed.y.toFixed(1)} dB`,
        },
      },
    },
    scales: {
      y: {
        grid: {
          color: "rgba(239, 68, 68, 0.1)",
        },
        ticks: {
          callback: (value: string | number) => `${value} dB`,
          font: {
            family: "monospace",
          },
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
    <section ref={sectionRef} className="bg-gradient-to-b from-background to-red-50/30 px-4 py-24 dark:to-red-950/10">
      <div className="mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
        >
          <h2 className="mb-4 font-serif text-5xl font-bold md:text-7xl">
            <span className="gradient-text">The Flattening</span>
          </h2>
          <p className="mb-4 text-xl italic text-muted-foreground">Was loudness power, or panic?</p>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            Music producers keep pushing the volume. Louder. Louder. Louder.
          </p>

          <div
            className={`relative h-96 overflow-hidden rounded-lg bg-gradient-to-br from-red-50 to-orange-50 p-6 shadow-xl transition-all dark:from-red-950/20 dark:to-orange-950/20 ${shake ? "animate-pulse scale-105" : ""}`}
            onMouseEnter={() => setShake(true)}
            onMouseLeave={() => setShake(false)}
            style={{
              boxShadow: shake ? "0 0 40px rgba(239, 68, 68, 0.4)" : undefined,
            }}
          >
            <Line data={chartData} options={options} />

            <div className="absolute right-8 top-8 rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white shadow-lg">
              ↑ LOUDER
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border-2 border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-950/20">
              <div className="mb-2 text-sm font-medium uppercase tracking-wider text-red-600 dark:text-red-400">
                2000
              </div>
              <div className="text-3xl font-bold">-9.2 dB</div>
              <p className="mt-2 text-sm text-muted-foreground">Dynamic range. Room to breathe.</p>
            </div>
            <div className="rounded-lg border-2 border-red-600 bg-gradient-to-br from-red-100 to-orange-100 p-6 shadow-lg dark:border-red-500 dark:from-red-950/40 dark:to-orange-950/40">
              <div className="mb-2 text-sm font-medium uppercase tracking-wider text-red-700 dark:text-red-300">
                2024
              </div>
              <div className="text-3xl font-bold">-4.1 dB</div>
              <p className="mt-2 text-sm text-muted-foreground">Compressed. Flattened. Maximum volume.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
