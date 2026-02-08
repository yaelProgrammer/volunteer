"use client"

import { useEffect, useState } from "react"
import type { Volunteer, InterestArea } from "@/lib/types"
import { Fireworks } from "@/components/fireworks"
import { VolunteerPopup } from "@/components/volunteer-popup"
import { useSoundEffects } from "@/hooks/use-sound-effects"

const DEFAULT_INTEREST_AREAS: InterestArea[] = [
  { id: "saturday-clubs", label: "מועדוניות שבת", color: "#8B5CF6" },
  { id: "midweek-clubs", label: "מועדוניות אמצע שבוע", color: "#3B82F6" },
  { id: "private-afternoon", label: 'התנדבות פרטית אחה"צ', color: "#10B981" },
  { id: "trips-activities", label: "פעילויות טיולים וימי כיף", color: "#F59E0B" },
]

export default function DisplayPage() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([])
  const [interestAreas, setInterestAreas] = useState<InterestArea[]>(DEFAULT_INTEREST_AREAS)
  const [backgroundImage, setBackgroundImage] = useState<string>("")
  const [newVolunteer, setNewVolunteer] = useState<Volunteer | null>(null)
  const [showFireworks, setShowFireworks] = useState(false)

  const { playApplause, playCheer, playWhoosh } = useSoundEffects()

  useEffect(() => {
    const savedVolunteers = localStorage.getItem("volunteers")
    const savedInterestAreas = localStorage.getItem("interestAreas")
    const savedBackground = localStorage.getItem("backgroundImage")

    if (savedVolunteers) {
      const parsed = JSON.parse(savedVolunteers)
      setVolunteers(parsed.map((v: any) => ({ ...v, timestamp: new Date(v.timestamp) })))
    }
    if (savedInterestAreas) {
      setInterestAreas(JSON.parse(savedInterestAreas))
    }
    if (savedBackground) {
      setBackgroundImage(savedBackground)
    }

    const channel = new BroadcastChannel("volunteer-updates")
    channel.onmessage = (event) => {
      if (event.data.type === "new-volunteer") {
        setNewVolunteer(event.data.volunteer)
        setShowFireworks(true)
        setInterestAreas(event.data.interestAreas)

        playWhoosh()
        setTimeout(() => playCheer(), 200)
        setTimeout(() => playApplause(), 400)

        setTimeout(() => {
          setShowFireworks(false)
          setNewVolunteer(null)
        }, 5000)
      } else if (event.data.type === "update") {
        const parsed = event.data.volunteers
        setVolunteers(parsed.map((v: any) => ({ ...v, timestamp: new Date(v.timestamp) })))
        setInterestAreas(event.data.interestAreas)
        setBackgroundImage(event.data.backgroundImage)
      }
    }

    return () => channel.close()
  }, [playApplause, playCheer, playWhoosh])

  const getVolunteersByInterest = (interestId: string) => {
    return volunteers.filter((v) => v.interests.includes(interestId))
  }

  const totalVolunteers = volunteers.length

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
        backgroundColor: backgroundImage ? "transparent" : "hsl(var(--background))",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for better text visibility */}
      {backgroundImage && <div className="absolute inset-0 bg-black/40" />}

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col p-8">
        {/* Header with Total Count */}
        <div className="mb-12 text-center">
          <h1 className="text-balance text-6xl font-bold text-white drop-shadow-2xl">מצטרפות למשפחה!</h1>
          <div className="mt-6 inline-flex items-center gap-4 rounded-full bg-white/90 px-8 py-4 backdrop-blur-sm">
            <span className="text-5xl font-bold text-primary">{totalVolunteers}</span>
            <span className="text-2xl font-medium text-foreground">מתנדבות</span>
          </div>
        </div>

        {/* Interest Areas Grid */}
        <div className="grid flex-1 gap-6 md:grid-cols-2">
          {interestAreas.map((interest) => {
            const count = getVolunteersByInterest(interest.id).length
            const volunteersList = getVolunteersByInterest(interest.id)

            return (
              <div
                key={interest.id}
                className="flex flex-col rounded-3xl border-4 border-white/30 bg-white/90 p-6 backdrop-blur-sm transition-all hover:scale-105"
                style={{
                  boxShadow: `0 20px 60px ${interest.color}40`,
                }}
              >
                {/* Category Header */}
                <div className="mb-4 flex items-center gap-4">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-full text-3xl font-bold text-white shadow-lg"
                    style={{ backgroundColor: interest.color }}
                  >
                    {count}
                  </div>
                  <h2 className="text-balance text-2xl font-bold text-foreground">{interest.label}</h2>
                </div>

                {/* Volunteers List */}
                <div className="flex-1 space-y-2 overflow-y-auto">
                  {volunteersList.length === 0 ? (
                    <p className="py-4 text-center text-muted-foreground">מחכות למתנדבות...</p>
                  ) : (
                    volunteersList.map((volunteer) => (
                      <div
                        key={volunteer.id}
                        className="flex items-center gap-3 rounded-xl p-3 transition-colors"
                        style={{
                          backgroundColor: `${interest.color}20`,
                        }}
                      >
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{
                            backgroundColor: interest.color,
                          }}
                        />
                        <span className="font-medium text-foreground">{volunteer.name}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Fireworks Animation */}
      {showFireworks && (
        <Fireworks
          colors={newVolunteer?.interests.map((id) => interestAreas.find((a) => a.id === id)?.color || "#fff") || []}
        />
      )}

      {/* New Volunteer Popup */}
      {newVolunteer && <VolunteerPopup volunteer={newVolunteer} interestAreas={interestAreas} />}
    </div>
  )
}
