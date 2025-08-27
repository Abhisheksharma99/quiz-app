"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Target, User, CheckCircle, XCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import type { QuizResult } from "@/lib/models/quiz-result"
import { quizQuestions } from "@/lib/models/quiz-result"

interface ResultsViewerProps {
  resultId: string
}

export function ResultsViewer({ resultId }: ResultsViewerProps) {
  const [result, setResult] = useState<QuizResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    fetchResult()
  }, [resultId])

  const fetchResult = async () => {
    try {
      const response = await fetch(`/api/results/${resultId}`)
      if (response.ok) {
        const data = await response.json()
        setResult(data)
      } else if (response.status === 404) {
        setError("Result not found")
      } else {
        setError("Failed to load result")
      }
    } catch (error) {
      setError("Failed to load result")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading results...</p>
        </div>
      </div>
    )
  }

  if (error || !result) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Result Not Found</h2>
          <p className="text-muted-foreground mb-4">{error || "The requested result could not be found."}</p>
          <Button onClick={() => router.push("/")} className="bg-accent hover:bg-accent/90">
            Take Quiz
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="mb-6">
        <Button variant="outline" onClick={() => router.back()} className="mb-4 bg-transparent">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold text-foreground">Quiz Results</h1>
      </div>

      <div className="space-y-6">
        {/* User Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Participant Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-semibold text-foreground">{result.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-semibold text-foreground">{result.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="font-semibold text-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {new Date(result.completedAt).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email Status</p>
                <p className="font-semibold text-foreground flex items-center gap-2">
                  {result.emailSent ? (
                    <>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-green-600">Sent</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-orange-600" />
                      <span className="text-orange-600">Pending</span>
                    </>
                  )}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommendation Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Personalized Recommendation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-accent text-accent-foreground">{result.recommendation.type}</Badge>
                <span className="text-sm text-muted-foreground">Score: {result.score}%</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">{result.recommendation.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{result.recommendation.description}</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Personalized Tips:</h4>
                <div className="space-y-2">
                  {result.recommendation.tips.map((tip, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="flex-shrink-0 w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <p className="text-foreground">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Answers Review */}
        <Card>
          <CardHeader>
            <CardTitle>Quiz Answers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {result.answers.map((answer, index) => {
                const question = quizQuestions.find((q) => q.id === answer.questionId)
                if (!question) return null

                return (
                  <div key={answer.questionId} className="border-l-4 border-accent pl-4">
                    <h4 className="font-semibold text-foreground mb-2">
                      {index + 1}. {question.question}
                    </h4>
                    <div className="bg-accent/10 p-3 rounded-lg">
                      <p className="text-foreground font-medium">{answer.selectedOption}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 capitalize">Category: {question.category}</p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
