"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Users, TrendingUp, Target, Sparkles, Settings, Download, Upload, Palette } from "lucide-react"
import type { InterestArea, Volunteer } from "@/lib/types"
import { exportToExcel } from "@/lib/excel-export"

const GOAL = 100

const DEFAULT_INTEREST_AREAS: InterestArea[] = [
  { id: "saturday-clubs", label: "מועדוניות שבת", color: "#8B5CF6" },
  { id: "midweek-clubs", label: "מועדוניות אמצע שבוע", color: "#3B82F6" },
  { id: "private-afternoon", label: 'התנדבות פרטית אחה"צ', color: "#10B981" },
  { id: "trips-activities", label: "פעילויות טיולים וימי כיף", color: "#F59E0B" },
]

export function AdminDashboard() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([])
  const [name, setName] = useState("")
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [interestAreas, setInterestAreas] = useState<InterestArea[]>(DEFAULT_INTEREST_AREAS)
  const [backgroundImage, setBackgroundImage] = useState<string>("")
  const [showColorSettings, setShowColorSettings] = useState(false)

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
  }, [])

  useEffect(() => {
    localStorage.setItem("volunteers", JSON.stringify(volunteers))
  }, [volunteers])

  useEffect(() => {
    localStorage.setItem("interestAreas", JSON.stringify(interestAreas))
  }, [interestAreas])

  useEffect(() => {
    localStorage.setItem("backgroundImage", backgroundImage)
  }, [backgroundImage])

  useEffect(() => {
    const channel = new BroadcastChannel("volunteer-updates")
    channel.postMessage({ type: "update", volunteers, interestAreas, backgroundImage })
    return () => channel.close()
  }, [volunteers, interestAreas, backgroundImage])

  const toggleInterest = (interestId: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interestId) ? prev.filter((id) => id !== interestId) : [...prev, interestId],
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && selectedInterests.length > 0) {
      const newVolunteer: Volunteer = {
        id: Date.now(),
        name: name.trim(),
        interests: selectedInterests,
        timestamp: new Date(),
      }
      setVolunteers((prev) => [newVolunteer, ...prev])
      setName("")
      setSelectedInterests([])

      const channel = new BroadcastChannel("volunteer-updates")
      channel.postMessage({ type: "new-volunteer", volunteer: newVolunteer, interestAreas })
      channel.close()
    }
  }

  const handleColorChange = (id: string, color: string) => {
    setInterestAreas((prev) => prev.map((area) => (area.id === id ? { ...area, color } : area)))
  }

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        setBackgroundImage(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleExport = () => {
    exportToExcel(volunteers, interestAreas)
  }

  const totalVolunteers = volunteers.length
  const percentageOfGoal = Math.min((totalVolunteers / GOAL) * 100, 100)

  const getVolunteersByInterest = (interestId: string) => {
    return volunteers.filter((v) => v.interests.includes(interestId))
  }

  return (
    <>
      {/* Header with Logo */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <Sparkles className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">מערכת ניהול מתנדבות</h1>
                <p className="text-sm text-muted-foreground">מעקב והצגה בזמן אמת</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowColorSettings(!showColorSettings)}
                className="gap-2"
              >
                <Palette className="h-4 w-4" />
                צבעים
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExport}
                className="gap-2 bg-transparent"
                disabled={volunteers.length === 0}
              >
                <Download className="h-4 w-4" />
                ייצוא לאקסל
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {showColorSettings && (
          <Card className="mb-6 p-6">
            <div className="mb-4 flex items-center gap-2">
              <Settings className="h-5 w-5" />
              <h2 className="text-xl font-semibold">הגדרות צבעים ותמונת רקע</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="text-sm font-medium">צבעי תחומי עניין</h3>
                {interestAreas.map((area) => (
                  <div key={area.id} className="flex items-center gap-3">
                    <input
                      type="color"
                      value={area.color}
                      onChange={(e) => handleColorChange(area.id, e.target.value)}
                      className="h-10 w-16 cursor-pointer rounded border border-input"
                    />
                    <span className="text-sm">{area.label}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="mb-3 text-sm font-medium">תמונת רקע למסך הקרנה</h3>
                <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-border p-6 transition-colors hover:border-primary">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">לחצ/י להעלאת תמונה</span>
                  <input type="file" accept="image/*" onChange={handleBackgroundUpload} className="hidden" />
                </label>
                {backgroundImage && (
                  <div className="mt-3">
                    <img
                      src={backgroundImage || "/placeholder.svg"}
                      alt="Preview"
                      className="h-32 w-full rounded-lg object-cover"
                    />
                    <Button variant="outline" size="sm" onClick={() => setBackgroundImage("")} className="mt-2 w-full">
                      הסרת תמונה
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Registration Form */}
          <Card className="p-6 lg:col-span-1">
            <h2 className="mb-4 text-xl font-semibold text-foreground">הוספת מתנדבת חדשה</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                  שם המתנדבת
                </label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="הזן/י שם מלא"
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium text-foreground">תחומי עניין</label>
                <div className="space-y-3">
                  {interestAreas.map((interest) => (
                    <div key={interest.id} className="flex items-center gap-2">
                      <Checkbox
                        id={interest.id}
                        checked={selectedInterests.includes(interest.id)}
                        onCheckedChange={() => toggleInterest(interest.id)}
                      />
                      <div className="h-4 w-4 rounded-full" style={{ backgroundColor: interest.color }} />
                      <label htmlFor={interest.id} className="cursor-pointer select-none text-sm text-foreground">
                        {interest.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={!name.trim() || selectedInterests.length === 0}>
                הוספה
              </Button>
            </form>
          </Card>

          {/* Statistics Dashboard */}
          <div className="space-y-6 lg:col-span-2">
            {/* Top Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">סך הכל מתנדבות</p>
                    <p className="mt-2 text-4xl font-bold text-foreground">{totalVolunteers}</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-1/20">
                    <Users className="h-6 w-6 text-chart-1" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-muted-foreground">התקדמות ליעד</p>
                      <Target className="h-5 w-5 text-chart-2" />
                    </div>
                    <p className="mt-2 text-4xl font-bold text-foreground">{percentageOfGoal.toFixed(0)}%</p>
                    <Progress value={percentageOfGoal} className="mt-3" />
                    <p className="mt-2 text-right text-xs text-muted-foreground">יעד: {GOAL} מתנדבות</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Volunteers */}
            <Card className="p-6">
              <div className="mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-chart-3" />
                <h2 className="text-xl font-semibold text-foreground">מצטרפות חדשות</h2>
              </div>
              <div className="max-h-[300px] space-y-2 overflow-y-auto">
                {volunteers.length === 0 ? (
                  <p className="py-8 text-center text-muted-foreground">עדיין לא נוספו מתנדבות</p>
                ) : (
                  volunteers.map((volunteer) => (
                    <div
                      key={volunteer.id}
                      className="flex items-start justify-between rounded-lg border border-border/50 bg-muted/30 p-3 transition-colors hover:bg-muted/50"
                    >
                      <div>
                        <p className="font-medium text-foreground">{volunteer.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {volunteer.timestamp.toLocaleTimeString("he-IL", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        {volunteer.interests.map((interestId) => {
                          const area = interestAreas.find((a) => a.id === interestId)
                          return (
                            <div
                              key={interestId}
                              className="h-6 w-6 rounded-full border-2 border-background"
                              style={{ backgroundColor: area?.color }}
                              title={area?.label}
                            />
                          )
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>

            {/* Interest Categories */}
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-semibold text-foreground">סיווג לפי תחומי עניין</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {interestAreas.map((interest) => {
                  const count = getVolunteersByInterest(interest.id).length
                  return (
                    <div key={interest.id} className="rounded-lg border border-border/50 bg-muted/30 p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full" style={{ backgroundColor: interest.color }} />
                          <p className="text-sm font-medium text-foreground">{interest.label}</p>
                        </div>
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white"
                          style={{ backgroundColor: interest.color }}
                        >
                          {count}
                        </span>
                      </div>
                      {count > 0 && (
                        <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                          {getVolunteersByInterest(interest.id)
                            .slice(0, 3)
                            .map((v) => (
                              <div key={v.id}>• {v.name}</div>
                            ))}
                          {count > 3 && <div>ועוד {count - 3}...</div>}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </>
  )
}
