"use client"

import { useEffect, useRef, useState } from "react"
import { Line } from "react-chartjs-2"
import { mockDurationData } from "@/lib/mock-data"

export function SongLength() {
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

  const chartData = {
    labels: mockDurationData.map((d) => d.year),
    datasets: [
      {
        label: "Song Length (seconds)",
        data: mockDurationData.map((d) => d.duration),
        borderColor: "rgb(34, 197, 94)",
        backgroundColor: "rgba(34, 197, 94, 0.1)",
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6,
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
        callbacks: {
          label: (context: { parsed: { y: number } }) => {
            const seconds = context.parsed.y
            const minutes = Math.floor(seconds / 60)
            const remainingSeconds = Math.round(seconds % 60)
            return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
          },
        },
      },
    },
    scales: {
      y: {
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
        },
        ticks: {
          callback: (value: string | number) => {
            const seconds = Number(value)
            const minutes = Math.floor(seconds / 60)
            const remainingSeconds = Math.round(seconds % 60)
            return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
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
    <section ref={sectionRef} className="bg-muted/30 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
        >
          <h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl">Did TikTok Make Songs Shorter?</h2>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            The average hit song has shrunk by nearly <span className="font-bold text-foreground">30 seconds</span>{" "}
            since 2000.
          </p>

          <div className="h-96 rounded-lg bg-card p-6 shadow-sm">
            <Line data={chartData} options={options} />
          </div>

          <p className="mt-6 text-center text-base text-muted-foreground">
            In the streaming era, shorter songs mean more plays, more streams, and more revenue.
          </p>
        </div>
      </div>
    </section>
  )
}
