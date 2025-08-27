"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Users, Mail, TrendingUp, Calendar, Search, Eye } from "lucide-react"
import type { QuizResult } from "@/lib/models/quiz-result"

export function AdminDashboard() {
  const [results, setResults] = useState<QuizResult[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [stats, setStats] = useState({
    totalSubmissions: 0,
    emailsSent: 0,
    averageScore: 0,
    recentSubmissions: 0,
  })

  useEffect(() => {
    fetchResults()
  }, [])

  const fetchResults = async () => {
    try {
      const response = await fetch("/api/admin/results")
      if (response.ok) {
        const data = await response.json()
        setResults(data.results)
        setStats(data.stats)
      }
    } catch (error) {
      console.error("Failed to fetch results:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredResults = results.filter(
    (result) =>
      result.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.recommendation.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getRecommendationColor = (type: string) => {
    const colors: Record<string, string> = {
      "Beginner Friendly": "bg-green-100 text-green-800",
      "Balanced Approach": "bg-blue-100 text-blue-800",
      "High Performance": "bg-purple-100 text-purple-800",
      "Weight Management": "bg-orange-100 text-orange-800",
      "Strength & Muscle": "bg-red-100 text-red-800",
      "Cardiovascular Focus": "bg-cyan-100 text-cyan-800",
      "Maintenance Mode": "bg-gray-100 text-gray-800",
    }
    return colors[type] || "bg-gray-100 text-gray-800"
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Quiz Results Dashboard</h1>
        <p className="text-muted-foreground">Monitor quiz submissions and user engagement</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSubmissions}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Emails Sent</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.emailsSent}</div>
            <p className="text-xs text-muted-foreground">
              {stats.totalSubmissions > 0
                ? `${Math.round((stats.emailsSent / stats.totalSubmissions) * 100)}% success rate`
                : "No data"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageScore}%</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent (24h)</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.recentSubmissions}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Results */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle>Quiz Submissions</CardTitle>
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by name, email, or recommendation type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-80"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredResults.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  {searchTerm ? "No results found matching your search." : "No quiz submissions yet."}
                </p>
              </div>
            ) : (
              filteredResults.map((result) => (
                <div
                  key={result._id}
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1 space-y-2 sm:space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <h3 className="font-semibold text-foreground">{result.name}</h3>
                      <Badge className={getRecommendationColor(result.recommendation.type)}>
                        {result.recommendation.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{result.email}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs text-muted-foreground">
                      <span>Score: {result.score}%</span>
                      <span className="hidden sm:inline">•</span>
                      <span>Completed: {new Date(result.completedAt).toLocaleDateString()}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className={result.emailSent ? "text-green-600" : "text-orange-600"}>
                        Email: {result.emailSent ? "Sent" : "Pending"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3 sm:mt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`/results/${result._id}`, "_blank")}
                      className="bg-transparent"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
