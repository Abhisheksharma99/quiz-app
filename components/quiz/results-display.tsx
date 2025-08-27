"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Mail, Target, Lightbulb, Activity, RotateCcw, Trophy } from "lucide-react"
import type { QuizResult } from "@/lib/models/quiz-result"

interface ResultsDisplayProps {
  result: QuizResult["recommendation"]
  name: string
  onRestart: () => void
  emailSent: boolean
}

export function ResultsDisplay({ result, name, onRestart, emailSent }: ResultsDisplayProps) {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Success Message with Animation */}
      <div className="text-center mb-8 animate-fadeInUp">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-full mb-6 shadow-lg animate-bounce">
          <Trophy className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Congratulations, {name}!</h1>
        <p className="text-xl text-muted-foreground">Your personalized fitness journey awaits</p>
      </div>

      {/* FitPath Branding */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl mb-4 shadow-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-lg font-semibold text-muted-foreground">FitPath Results</h2>
      </div>

      {/* Main Results */}
      <Card className="shadow-2xl border-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm overflow-hidden">
        <div className="bg-gradient-to-r from-teal-500 to-emerald-600 p-1">
          <div className="bg-white dark:bg-gray-800 rounded-t-lg">
            <CardHeader className="text-center pb-6 pt-8">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-slate-100 to-teal-100 dark:from-slate-900 dark:to-teal-900 p-3 rounded-xl shadow-lg">
                  <Target className="w-8 h-8 text-teal-600 dark:text-teal-400" />
                </div>
              </div>
              <div className="inline-block bg-gradient-to-r from-teal-500 to-emerald-600 text-white text-sm font-bold uppercase tracking-wide px-4 py-2 rounded-full mb-4 shadow-lg">
                {result.type}
              </div>
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent text-balance mb-4">
                {result.title}
              </CardTitle>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">{result.description}</p>
            </CardHeader>
          </div>
        </div>
        <CardContent className="px-8 pb-8">
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900 dark:to-orange-900 p-2 rounded-xl shadow-lg">
                  <Lightbulb className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Your Action Plan</h3>
              </div>
              <div className="grid gap-4">
                {result.tips.map((tip, index) => (
                  <div
                    key={index}
                    className="group flex items-start space-x-4 p-6 rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20 border border-teal-100 dark:border-teal-800 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-teal-500 to-emerald-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg group-hover:scale-110 transition-transform duration-200">
                      {index + 1}
                    </div>
                    <p className="text-foreground leading-relaxed text-lg font-medium">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Email Status */}
            <div className={`flex items-center justify-center space-x-3 p-6 rounded-2xl border-2 transition-all duration-300 ${
              emailSent 
                ? "bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800" 
                : "bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-800"
            }`}>
              <div className={`p-2 rounded-xl ${
                emailSent 
                  ? "bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900" 
                  : "bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900"
              }`}>
                <Mail className={`w-5 h-5 ${
                  emailSent 
                    ? "text-green-600 dark:text-green-400" 
                    : "text-blue-600 dark:text-blue-400"
                }`} />
              </div>
              <div className="text-center">
                <p className={`font-semibold text-lg ${
                  emailSent 
                    ? "text-green-700 dark:text-green-300" 
                    : "text-blue-700 dark:text-blue-300"
                }`}>
                  {emailSent ? "Email Sent Successfully!" : "Sending Email..."}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {emailSent
                    ? "Check your inbox for detailed recommendations and tips"
                    : "Creating your personalized email with full recommendations"}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button
                onClick={onRestart}
                variant="outline"
                className="px-8 py-3 border-2 border-teal-200 dark:border-teal-700 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-900/20 font-semibold rounded-xl transition-all duration-200 hover:scale-105 flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Take Quiz Again
              </Button>
              <div className="text-sm text-muted-foreground text-center max-w-md">
                Share your results with friends and help them discover their perfect fitness path too!
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
