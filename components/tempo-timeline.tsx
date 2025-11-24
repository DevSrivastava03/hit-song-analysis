"use client"

import { useEffect, useRef, useState } from "react"
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js"
import { mockTempoData } from "@/lib/mock-data"
import { useAudio } from "@/hooks/use-audio"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

export function TempoTimeline() {
  const [isVisible, setIsVisible] = useState(false)
  const [showTopOnly, setShowTopOnly] = useState(false)
  const [hovered, setHovered] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const { playSound } = useAudio()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          playSound("transition", 0.4)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [playSound])

  const data = showTopOnly ? mockTempoData.topSongs : mockTempoData.allSongs

  const gradientColors = [
    "rgba(10, 10, 10, 0.9)", // Black
    "rgba(115, 115, 115, 0.8)", // Mid grey
    "rgba(163, 163, 163, 0.8)", // Light grey
  ]

  const chartData = {
    labels: data.map((d) => d.year),
    datasets: [
      {
        label: showTopOnly ? "#1 Songs" : "All Charting Songs",
        data: data.map((d) => d.bpm),
        borderColor: "#0a0a0a",
        backgroundColor: "rgba(10, 10, 10, 0.1)",
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 8,
        pointBackgroundColor: data.map((_, idx) => {
          const progress = idx / (data.length - 1)
          if (progress < 0.33) return gradientColors[0]
          if (progress < 0.66) return gradientColors[1]
          return gradientColors[2]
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
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        titleColor: "#0a0a0a",
        bodyColor: "#0a0a0a",
        borderColor: "#e5e5e5",
        borderWidth: 1,
        padding: 16,
        titleFont: {
          size: 16,
          family: "Georgia, serif",
        },
        bodyFont: {
          size: 14,
        },
        displayColors: false,
        callbacks: {
          beforeLabel: (context: any) => {
            const year = context.label
            if (year < 2010) {
              playSound("pulse-2000s", 0.6)
            } else if (year < 2020) {
              playSound("pulse-2010s", 0.6)
            } else {
              playSound("pulse-2020s", 0.6)
            }
            return ""
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: "rgba(10, 10, 10, 0.1)",
        },
        ticks: {
          callback: (value: string | number) => `${value} BPM`,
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
    <section ref={sectionRef} className="mx-auto max-w-6xl px-4 py-24">
      <div
        className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
      >
        <h2 className="mb-4 font-serif text-5xl font-bold leading-tight md:text-7xl">
          <span className="gradient-text">Heart Beats</span> of an Era
        </h2>

        <p className="mb-2 text-xl italic text-muted-foreground md:text-2xl">Every era has a pulse.</p>
        <p className="mb-8 text-lg text-muted-foreground">
          From <span className="font-bold text-foreground">120 BPM</span> lullabies to{" "}
          <span className="font-bold text-foreground">160 BPM</span> anxiety anthems.
        </p>

        <div className="mb-6 flex gap-4">
          <button
            onClick={() => {
              setShowTopOnly(false)
              playSound("click", 0.8)
            }}
            className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
              !showTopOnly
                ? "bg-foreground text-background shadow-lg"
                : "bg-secondary text-secondary-foreground hover:bg-muted"
            }`}
          >
            All Charting Songs
          </button>
          <button
            onClick={() => {
              setShowTopOnly(true)
              playSound("click", 0.8)
            }}
            className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
              showTopOnly
                ? "bg-foreground text-background shadow-lg"
                : "bg-secondary text-secondary-foreground hover:bg-muted"
            }`}
          >
            #1 Songs Only
          </button>
        </div>

        <div
          className={`h-96 rounded-lg bg-gradient-to-br from-card to-secondary/20 p-6 shadow-xl backdrop-blur transition-transform ${hovered ? "animate-breathe" : ""}`}
          onMouseEnter={() => {
            setHovered(true)
            playSound("breathe", 0.5)
          }}
          onMouseLeave={() => setHovered(false)}
        >
          <Line data={chartData} options={options} />
        </div>
      </div>
    </section>
  )
}
