"use client"

import { useEffect, useRef, useState } from "react"
import { Radar } from "react-chartjs-2"
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from "chart.js"

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

export function FaithHillCase() {
  const [isVisible, setIsVisible] = useState(false)
  const [showTransform, setShowTransform] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          setTimeout(() => setShowTransform(true), 500)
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
    labels: ["Energy", "Danceability", "Valence", "Acousticness", "Loudness"],
    datasets: [
      {
        label: "Faith Hill - Breathe (2000)",
        data: [0.55, 0.42, 0.74, 0.31, 0.35],
        borderColor: "rgba(251, 146, 60, 1)",
        backgroundColor: "rgba(251, 146, 60, 0.2)",
        pointBackgroundColor: "rgba(251, 146, 60, 1)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgba(251, 146, 60, 1)",
        borderWidth: 3,
      },
      {
        label: "2024 Average Hit",
        data: showTransform ? [0.88, 0.82, 0.55, 0.05, 0.92] : [0.55, 0.42, 0.74, 0.31, 0.35],
        borderColor: "rgba(59, 130, 246, 1)",
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        pointBackgroundColor: "rgba(59, 130, 246, 1)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 3,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 2000,
      easing: "easeInOutQuart" as const,
    },
    scales: {
      r: {
        min: 0,
        max: 1,
        ticks: {
          stepSize: 0.2,
          backdropColor: "transparent",
        },
        grid: {
          color: "rgba(147, 51, 234, 0.2)",
        },
      },
    },
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 14,
            family: "Georgia, serif",
          },
        },
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.9)",
        padding: 16,
      },
    },
  }

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-b from-purple-50/30 via-pink-50/30 to-background px-4 py-24 dark:from-purple-950/10 dark:via-pink-950/10"
    >
      <div className="mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
        >
          <h2 className="mb-4 text-center font-serif text-5xl font-bold leading-tight md:text-7xl">
            <span className="gradient-text">Breathe,</span> Reimagined
          </h2>
          <p className="mx-auto mb-12 max-w-3xl text-center text-xl italic text-muted-foreground md:text-2xl">
            Faith Hill's signature vs. today's blueprint
          </p>

          <div className="mb-12 overflow-hidden rounded-2xl bg-gradient-to-br from-card via-purple-50/50 to-blue-50/50 p-8 shadow-2xl backdrop-blur dark:from-card dark:via-purple-950/20 dark:to-blue-950/20">
            <div className="mx-auto h-96 max-w-2xl">
              <Radar data={chartData} options={options} />
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => setShowTransform(!showTransform)}
                className="rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-3 font-medium text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                {showTransform ? "Reset" : "Transform to 2024"}
              </button>
            </div>
          </div>

          <div className="mb-12 grid gap-6 md:grid-cols-3">
            <div className="group rounded-xl border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-yellow-50 p-6 text-center transition-all hover:scale-105 hover:border-orange-400 dark:border-orange-800 dark:from-orange-950/20 dark:to-yellow-950/20">
              <div className="mb-2 text-5xl">🎵</div>
              <div className="mb-1 font-mono text-sm font-medium text-orange-600 dark:text-orange-400">2000 BPM</div>
              <div className="text-4xl font-bold">137</div>
              <p className="mt-2 text-xs italic text-muted-foreground">A steady heartbeat</p>
            </div>
            <div className="group rounded-xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-6 text-center transition-all hover:scale-105 hover:border-purple-400 dark:border-purple-800 dark:from-purple-950/20 dark:to-pink-950/20">
              <div className="mb-2 text-5xl">💫</div>
              <div className="mb-1 font-mono text-sm font-medium text-purple-600 dark:text-purple-400">Valence</div>
              <div className="text-4xl font-bold">0.74</div>
              <p className="mt-2 text-xs italic text-muted-foreground">Optimistic, hopeful</p>
            </div>
            <div className="group rounded-xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 p-6 text-center transition-all hover:scale-105 hover:border-blue-400 dark:border-blue-800 dark:from-blue-950/20 dark:to-cyan-950/20">
              <div className="mb-2 text-5xl">🎸</div>
              <div className="mb-1 font-mono text-sm font-medium text-blue-600 dark:text-blue-400">Acousticness</div>
              <div className="text-4xl font-bold">0.31</div>
              <p className="mt-2 text-xs italic text-muted-foreground">Organic, human</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-foreground to-purple-900 px-8 py-16 text-center text-background shadow-2xl">
            <p className="mb-6 font-serif text-3xl font-bold md:text-5xl">Would it still be a hit?</p>
            <p className="mx-auto mb-6 max-w-2xl text-2xl font-medium md:text-3xl">Or was it a hit of its time?</p>
            <div className="mx-auto mt-8 max-w-3xl space-y-4 text-left text-lg opacity-90">
              <p>→ Too slow for TikTok virality</p>
              <p>→ Not loud enough for streaming algorithms</p>
              <p>→ Too acoustic for hyperpop ears</p>
              <p className="pt-4 text-xl font-bold">
                "Breathe" was perfect for 2000. But 2024 demands something different.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
