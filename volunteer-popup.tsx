"use client"

import type { Volunteer, InterestArea } from "@/lib/types"
import { Sparkles } from "lucide-react"

type VolunteerPopupProps = {
  volunteer: Volunteer
  interestAreas: InterestArea[]
}

export function VolunteerPopup({ volunteer, interestAreas }: VolunteerPopupProps) {
  const volunteerColors = volunteer.interests.map((id) => interestAreas.find((a) => a.id === id)?.color || "#fff")
  const primaryColor = volunteerColors[0] || "#8B5CF6"

  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center">
      <div
        className="animate-zoom-in-bounce rounded-3xl border-4 border-white bg-white p-12 text-center shadow-2xl"
        style={{
          boxShadow: `0 0 100px ${primaryColor}80`,
        }}
      >
        <div className="mb-6 flex justify-center">
          <Sparkles className="h-16 w-16 animate-spin-slow" style={{ color: primaryColor }} />
        </div>
        <h2 className="animate-slide-down mb-3 text-5xl font-bold text-foreground">ברוכה הבאה!</h2>
        <p className="animate-slide-up mb-6 text-4xl font-bold" style={{ color: primaryColor }}>
          {volunteer.name}
        </p>
        <div className="flex justify-center gap-3">
          {volunteer.interests.map((interestId, index) => {
            const area = interestAreas.find((a) => a.id === interestId)
            return (
              <div
                key={interestId}
                className="h-8 w-8 animate-bounce rounded-full shadow-lg"
                style={{
                  backgroundColor: area?.color,
                  animationDelay: `${index * 0.2}s`,
                }}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
