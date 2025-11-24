"use client"

import { useEffect, useRef, useState } from "react"
import { Bar } from "react-chartjs-2"
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js"
import { mockHitFormulaData } from "@/lib/mock-data"
import { useAudio } from "@/hooks/use-audio"

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export function HitFormula() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedYear, setSelectedYear] = useState(2024)
  const sectionRef = useRef<HTMLDivElement>(null)
  const { playSound } = useAudio()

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

  const yearData = mockHitFormulaData.find((d) => d.year === selectedYear) || mockHitFormulaData[0]

  const chartData = {
    labels: ["Energy", "Danceability", "Valence", "Acousticness"],
    datasets: [
      {
        label: `Top 10 Songs - ${selectedYear}`,
        data: [yearData.energy, yearData.danceability, yearData.valence, yearData.acousticness],
        backgroundColor: [
          "rgba(59, 130, 246, 0.7)",
          "rgba(236, 72, 153, 0.7)",
          "rgba(251, 146, 60, 0.7)",
          "rgba(168, 85, 247, 0.7)",
        ],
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
        callbacks: {
          beforeLabel: () => {
            playSound("data-point", 0.6)
            return ""
          },
        },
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
          <h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl">The Hit Formula</h2>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            Average audio features of the top 10 songs each year. See how the formula has evolved.
          </p>

          <div className="mb-6 flex flex-wrap gap-3">
            {[2000, 2005, 2010, 2015, 2020, 2024].map((year) => (
              <button
                key={year}
                onClick={() => {
                  setSelectedYear(year)
                  if (year < 2010) {
                    playSound("pulse-2000s", 0.6)
                  } else if (year < 2020) {
                    playSound("pulse-2010s", 0.6)
                  } else {
                    playSound("pulse-2020s", 0.6)
                  }
                }}
                className={`rounded-full px-6 py-2 text-sm font-medium transition-colors ${
                  selectedYear === year
                    ? "bg-foreground text-background"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          <div className="h-96 rounded-lg bg-card p-6 shadow-sm">
            <Bar data={chartData} options={options} />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-card p-4">
              <div className="text-sm font-medium text-muted-foreground">Average BPM</div>
              <div className="text-3xl font-bold">{yearData.bpm}</div>
            </div>
            <div className="rounded-lg bg-card p-4">
              <div className="text-sm font-medium text-muted-foreground">Average Loudness</div>
              <div className="text-3xl font-bold">{yearData.loudness} dB</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
