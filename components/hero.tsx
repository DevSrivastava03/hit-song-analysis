"use client"

import { useEffect, useRef, useState } from "react"

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)

      if (!heroRef.current) return
      const opacity = Math.max(0, 1 - currentScrollY / 800)
      heroRef.current.style.opacity = String(opacity)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center"
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          animation: "grain 8s steps(10) infinite",
        }}
      />

      <h1 className="relative z-10 mb-8 max-w-5xl font-sans text-7xl font-black uppercase leading-[0.9] tracking-tighter md:text-9xl">
        <span className="block text-balance">In 2000, Faith Hill was #1.</span>
        <span className="gradient-text mt-4 block text-balance">Would she still be a hit today?</span>
      </h1>

      <p className="relative z-10 max-w-xl text-base font-normal text-muted-foreground md:text-lg">
        24 years of Billboard chart data. One question. Endless insights.
      </p>

      <div className="relative z-10 mt-16 animate-float">
        <svg
          className="h-8 w-8 text-foreground"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  )
}
