import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { QuizResult, QuizAnswer } from "@/lib/models/quiz-result"
import { generateRecommendation } from "@/lib/recommendation-engine"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, answers }: { email: string; name: string; answers: QuizAnswer[] } = body

    if (!email || !name || !answers || answers.length !== 5) {
      return NextResponse.json({ error: "Missing required fields or incomplete answers" }, { status: 400 })
    }

    // Generate recommendation based on answers
    const recommendation = generateRecommendation(answers)

    // Calculate simple score (percentage of questions answered)
    const score = Math.round((answers.length / 5) * 100)

    // Create quiz result
    const quizResult: Omit<QuizResult, "_id"> = {
      email,
      name,
      answers,
      score,
      recommendation,
      completedAt: new Date(),
      emailSent: false,
    }

    // Save to database
    const db = await getDatabase()
    const result = await db.collection("quiz-results").insertOne(quizResult)

    // Send confirmation email
    try {
      // Get the base URL from the request - prefer local host in development
      const protocol = request.headers.get('x-forwarded-proto') || 'http'
      const host = request.headers.get('host')
      const baseUrl = process.env.NODE_ENV === 'development' 
        ? `${protocol}://${host}` 
        : (process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`)
                     
      console.log("Attempting to send email via:", `${baseUrl}/api/send-email`)
      
      const emailResponse = await fetch(
        `${baseUrl}/api/send-email`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            name,
            recommendation,
            resultId: result.insertedId,
          }),
        },
      )

      console.log("Email response status:", emailResponse.status)
      
      if (emailResponse.ok) {
        console.log("Email sent successfully, updating database...")
        // Update email sent status
        await db.collection("quiz-results").updateOne({ _id: result.insertedId }, { $set: { emailSent: true } })
        console.log("Database updated: emailSent = true")
      } else {
        const errorText = await emailResponse.text()
        console.error("Email sending failed:", emailResponse.status, errorText)
      }
    } catch (emailError) {
      console.error("Failed to send email:", emailError)
      // Continue without failing the quiz submission
    }

    return NextResponse.json({
      success: true,
      resultId: result.insertedId,
      recommendation,
    })
  } catch (error) {
    console.error("Quiz submission error:", error)
    return NextResponse.json({ error: "Failed to submit quiz" }, { status: 500 })
  }
}
