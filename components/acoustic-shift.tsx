"use client"

import { useEffect, useRef, useState } from "react"
import { Line } from "react-chartjs-2"
import { mockAcousticData } from "@/lib/mock-data"

export function AcousticShift() {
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

  const createGradient = (ctx: CanvasRenderingContext2D) => {
    const gradient = ctx.createLinearGradient(0, 0, ctx.canvas.width, 0)
    gradient.addColorStop(0, "rgba(10, 10, 10, 0.3)")
    gradient.addColorStop(0.5, "rgba(115, 115, 115, 0.2)")
    gradient.addColorStop(1, "rgba(163, 163, 163, 0.3)")
    return gradient
  }

  const chartData = {
    labels: mockAcousticData.map((d) => d.year),
    datasets: [
      {
        label: "Acousticness",
        data: mockAcousticData.map((d) => d.acousticness),
        borderColor: "#0a0a0a",
        backgroundColor: (context: any) => {
          const chart = context.chart
          const { ctx } = chart
          return createGradient(ctx)
        },
        tension: 0.4,
        fill: true,
        pointRadius: 6,
        pointHoverRadius: 9,
        pointBackgroundColor: mockAcousticData.map((d, idx) => {
          const progress = idx / (mockAcousticData.length - 1)
          if (progress < 0.4) return "#0a0a0a"
          if (progress < 0.7) return "#737373"
          return "#a3a3a3"
        }),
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
        backgroundColor: "#ffffff",
        titleColor: "#0a0a0a",
        bodyColor: "#0a0a0a",
        borderColor: "#e5e5e5",
        borderWidth: 1,
        padding: 16,
        titleFont: {
          size: 16,
          family: "Georgia, serif",
        },
      },
    },
    scales: {
      y: {
        min: 0,
        max: 1,
        grid: {
          color: "rgba(10, 10, 10, 0.1)",
        },
        ticks: {
          color: "#0a0a0a",
          font: {
            family: "monospace",
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#0a0a0a",
        },
      },
    },
  }

  return (
    <section ref={sectionRef} className="mx-auto max-w-6xl px-4 py-24">
      <div
        className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
      >
        <h2 className="mb-4 font-serif text-5xl font-bold leading-tight md:text-7xl">
          <span className="gradient-text">The Machine</span> Takeover
        </h2>
        <p className="mb-4 text-xl italic text-muted-foreground">From organic blobs to sharp pixels.</p>
        <p className="mb-8 text-lg text-muted-foreground md:text-xl">
          Low acousticness = synthetic. High acousticness = live instruments.
        </p>

        <div className="mb-8 h-96 rounded-lg border border-border bg-card p-6 shadow-2xl">
          <Line data={chartData} options={options} />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="group overflow-hidden rounded-xl border-2 border-foreground bg-card p-8 transition-all hover:scale-105 hover:shadow-2xl">
            <div className="mb-3 text-5xl">🎸</div>
            <div className="mb-2 font-mono text-sm font-medium text-muted-foreground">2000s</div>
            <div className="mb-2 font-serif text-3xl font-bold">More Acoustic</div>
            <p className="text-sm italic text-muted-foreground">
              Warm. Analog. Organic sound. Live instruments breathing.
            </p>
          </div>

          <div className="group overflow-hidden rounded-xl border-2 border-muted-foreground bg-card p-8 transition-all hover:scale-105 hover:shadow-2xl">
            <div className="mb-3 text-5xl">🤖</div>
            <div className="mb-2 font-mono text-sm font-medium text-muted-foreground">2020s</div>
            <div className="mb-2 font-serif text-3xl font-bold">More Electronic</div>
            <p className="text-sm italic text-muted-foreground">Icy. Digital. Synthesized. Machines humming.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
