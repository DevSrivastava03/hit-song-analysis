"use client"

import { useEffect, useRef, useState } from "react"
import { Line } from "react-chartjs-2"
import { mockValenceData } from "@/lib/mock-data"

export function HappinessTrend() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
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
    labels: mockValenceData.map((d) => d.year),
    datasets: [
      {
        label: "Valence (Happiness)",
        data: mockValenceData.map((d) => d.valence),
        borderColor: "rgb(251, 146, 60)",
        backgroundColor: "rgba(251, 146, 60, 0.2)",
        tension: 0.3,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 8,
        pointBackgroundColor: mockValenceData.map((d) =>
          d.valence < 0.5 ? "rgba(239, 68, 68, 0.8)" : "rgba(251, 146, 60, 0.8)",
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
      },
    },
    scales: {
      y: {
        min: 0,
        max: 1,
        grid: {
          color: "rgba(251, 146, 60, 0.1)",
        },
        ticks: {
          callback: (value: string | number) => Number(value).toFixed(1),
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
    <section
      ref={sectionRef}
      className="mx-auto max-w-6xl px-4 py-24"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
      }}
    >
      <div
        className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
      >
        <h2 className="mb-4 font-serif text-5xl font-bold leading-tight md:text-7xl">
          <span className="gradient-text">Are We Okay?</span>
        </h2>
        <p className="mb-4 text-xl italic text-muted-foreground">Is joy still measurable?</p>
        <p className="mb-8 text-lg text-muted-foreground md:text-xl">
          Valence measures musical positivity. The line keeps falling.
        </p>

        <div
          className="relative h-96 overflow-hidden rounded-lg bg-gradient-to-br from-orange-50 to-red-50 p-6 shadow-xl backdrop-blur dark:from-orange-950/20 dark:to-red-950/20"
          style={{
            filter: "contrast(1.05)",
          }}
        >
          <Line data={chartData} options={options} />

          <div className="absolute left-1/2 top-8 -translate-x-1/2 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              <span className="rounded-full bg-background/80 px-3 py-1 backdrop-blur">The descent of joy</span>
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-8 text-center dark:border-orange-800 dark:from-orange-950/20 dark:to-yellow-950/20">
          <p className="mb-2 text-lg text-muted-foreground">The answer:</p>
          <p className="text-4xl font-bold md:text-5xl">
            <span className="gradient-text">Yes, we're sadder.</span>
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            Music has gradually shifted toward more melancholic tones.
          </p>
        </div>
      </div>
    </section>
  )
}
