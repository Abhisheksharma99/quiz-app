import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"

export async function GET() {
  try {
    const db = await getDatabase()
    const results = await db.collection("quiz-results").find({}).sort({ completedAt: -1 }).toArray()

    // Calculate stats
    const totalSubmissions = results.length
    const emailsSent = results.filter((r) => r.emailSent).length
    const averageScore =
      totalSubmissions > 0 ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / totalSubmissions) : 0

    // Recent submissions (last 24 hours)
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const recentSubmissions = results.filter((r) => new Date(r.completedAt) > yesterday).length

    const stats = {
      totalSubmissions,
      emailsSent,
      averageScore,
      recentSubmissions,
    }

    return NextResponse.json({ results, stats })
  } catch (error) {
    console.error("Error fetching admin results:", error)
    return NextResponse.json({ error: "Failed to fetch results" }, { status: 500 })
  }
}
