import type { Volunteer, InterestArea } from "./types"

export function exportToExcel(volunteers: Volunteer[], interestAreas: InterestArea[]) {
  // Create CSV content
  const headers = ["שם המתנדבת", "תחומי התנדבות", "תאריך הצטרפות", "שעת הצטרפות"]

  const rows = volunteers.map((volunteer) => {
    const interests = volunteer.interests.map((id) => interestAreas.find((a) => a.id === id)?.label || id).join(", ")

    const date = volunteer.timestamp.toLocaleDateString("he-IL")
    const time = volunteer.timestamp.toLocaleTimeString("he-IL", {
      hour: "2-digit",
      minute: "2-digit",
    })

    return [volunteer.name, interests, date, time]
  })

  // Convert to CSV with BOM for Hebrew support
  const BOM = "\uFEFF"
  const csvContent = BOM + [headers, ...rows].map((row) => row.join(",")).join("\n")

  // Create download link
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)

  link.setAttribute("href", url)
  link.setAttribute("download", `volunteers_${new Date().toISOString().split("T")[0]}.csv`)
  link.style.visibility = "hidden"

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
