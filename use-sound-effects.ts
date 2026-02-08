"use client"

import { useCallback, useRef, useEffect } from "react"

export function useSoundEffects() {
  const applauseRef = useRef<HTMLAudioElement | null>(null)
  const cheerRef = useRef<HTMLAudioElement | null>(null)
  const whooshRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio elements
    applauseRef.current = new Audio("/sounds/applause.mp3")
    cheerRef.current = new Audio("/sounds/cheer.mp3")
    whooshRef.current = new Audio("/sounds/whoosh.mp3")

    // Set volume levels
    if (applauseRef.current) applauseRef.current.volume = 0.6
    if (cheerRef.current) cheerRef.current.volume = 0.5
    if (whooshRef.current) whooshRef.current.volume = 0.4

    return () => {
      // Cleanup
      if (applauseRef.current) {
        applauseRef.current.pause()
        applauseRef.current = null
      }
      if (cheerRef.current) {
        cheerRef.current.pause()
        cheerRef.current = null
      }
      if (whooshRef.current) {
        whooshRef.current.pause()
        whooshRef.current = null
      }
    }
  }, [])

  const playApplause = useCallback(() => {
    if (applauseRef.current) {
      applauseRef.current.currentTime = 0
      applauseRef.current.play().catch((e) => console.log("[v0] Audio play failed:", e))
    }
  }, [])

  const playCheer = useCallback(() => {
    if (cheerRef.current) {
      cheerRef.current.currentTime = 0
      cheerRef.current.play().catch((e) => console.log("[v0] Audio play failed:", e))
    }
  }, [])

  const playWhoosh = useCallback(() => {
    if (whooshRef.current) {
      whooshRef.current.currentTime = 0
      whooshRef.current.play().catch((e) => console.log("[v0] Audio play failed:", e))
    }
  }, [])

  return { playApplause, playCheer, playWhoosh }
}
