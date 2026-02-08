"use client"

import { useEffect, useState } from "react"

type FireworkParticle = {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  color: string
  life: number
}

type FireworksProps = {
  colors: string[]
}

export function Fireworks({ colors }: FireworksProps) {
  const [particles, setParticles] = useState<FireworkParticle[]>([])

  useEffect(() => {
    const createFirework = (x: number, y: number) => {
      const newParticles: FireworkParticle[] = []
      const particleCount = 50
      const color = colors[Math.floor(Math.random() * colors.length)]

      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount
        const velocity = 2 + Math.random() * 3
        newParticles.push({
          id: Date.now() + i,
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,
          color,
          life: 1,
        })
      }

      setParticles((prev) => [...prev, ...newParticles])
    }

    const positions = [
      { x: 20, y: 20 },
      { x: 80, y: 20 },
      { x: 50, y: 40 },
      { x: 30, y: 60 },
      { x: 70, y: 60 },
    ]

    const timeouts: NodeJS.Timeout[] = []
    positions.forEach((pos, index) => {
      const timeout = setTimeout(() => {
        createFirework(pos.x, pos.y)
      }, index * 400)
      timeouts.push(timeout)
    })

    return () => {
      timeouts.forEach(clearTimeout)
    }
  }, [colors])

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.1,
            life: p.life - 0.02,
          }))
          .filter((p) => p.life > 0),
      )
    }, 30)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute h-2 w-2 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            opacity: particle.life,
            boxShadow: `0 0 10px ${particle.color}`,
          }}
        />
      ))}
    </div>
  )
}
