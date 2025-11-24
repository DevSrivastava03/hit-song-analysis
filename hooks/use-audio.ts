"use client"

import { useCallback, useRef, useEffect } from "react"

type SoundType =
  | "click"
  | "whoosh"
  | "pulse-2000s"
  | "pulse-2010s"
  | "pulse-2020s"
  | "data-point"
  | "transition"
  | "breathe"

export function useAudio() {
  const audioContextRef = useRef<AudioContext | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)

  useEffect(() => {
    // Initialize Web Audio API
    if (typeof window !== "undefined") {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      gainNodeRef.current = audioContextRef.current.createGain()
      gainNodeRef.current.connect(audioContextRef.current.destination)
      gainNodeRef.current.gain.value = 0.3 // Set master volume to 30%
    }

    return () => {
      audioContextRef.current?.close()
    }
  }, [])

  const playSound = useCallback((type: SoundType, intensity = 0.5) => {
    if (!audioContextRef.current || !gainNodeRef.current) return

    const ctx = audioContextRef.current
    const masterGain = gainNodeRef.current
    const now = ctx.currentTime

    // Create oscillator and gain node
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(masterGain)

    // Configure sound based on type
    switch (type) {
      case "click":
        // Subtle click sound
        osc.frequency.value = 800
        gain.gain.setValueAtTime(0.1 * intensity, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05)
        osc.start(now)
        osc.stop(now + 0.05)
        break

      case "whoosh":
        // Sweeping whoosh
        osc.type = "sine"
        osc.frequency.setValueAtTime(200, now)
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.3)
        gain.gain.setValueAtTime(0.2 * intensity, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3)
        osc.start(now)
        osc.stop(now + 0.3)
        break

      case "pulse-2000s":
        // Warm, slow pulse (representing 2000s ~120 BPM)
        osc.type = "sine"
        osc.frequency.value = 220 // Warm lower frequency
        gain.gain.setValueAtTime(0.15 * intensity, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5)
        osc.start(now)
        osc.stop(now + 0.5)
        break

      case "pulse-2010s":
        // Brighter, mid-tempo pulse (representing 2010s ~130 BPM)
        osc.type = "triangle"
        osc.frequency.value = 440 // Brighter mid frequency
        gain.gain.setValueAtTime(0.15 * intensity, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35)
        osc.start(now)
        osc.stop(now + 0.35)
        break

      case "pulse-2020s":
        // Sharp, fast pulse (representing 2020s ~150 BPM)
        osc.type = "square"
        osc.frequency.value = 880 // High frequency, electronic
        gain.gain.setValueAtTime(0.12 * intensity, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2)
        osc.start(now)
        osc.stop(now + 0.2)
        break

      case "data-point":
        // Subtle blip for data points
        osc.type = "sine"
        osc.frequency.value = 1200
        gain.gain.setValueAtTime(0.08 * intensity, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08)
        osc.start(now)
        osc.stop(now + 0.08)
        break

      case "transition":
        // Page transition sweep
        osc.type = "sine"
        osc.frequency.setValueAtTime(100, now)
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.4)
        gain.gain.setValueAtTime(0.15 * intensity, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4)
        osc.start(now)
        osc.stop(now + 0.4)
        break

      case "breathe":
        // Gentle breathing sound
        osc.type = "sine"
        osc.frequency.value = 150
        gain.gain.setValueAtTime(0.05 * intensity, now)
        gain.gain.setValueAtTime(0.15 * intensity, now + 0.5)
        gain.gain.setValueAtTime(0.05 * intensity, now + 1.0)
        osc.start(now)
        osc.stop(now + 1.0)
        break
    }
  }, [])

  return { playSound }
}
