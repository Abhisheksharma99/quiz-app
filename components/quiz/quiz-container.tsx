"use client"

import { useState } from "react"
import { UserInfoForm } from "./user-info-form"
import { QuestionCard } from "./question-card"
import { ProgressIndicator } from "./progress-indicator"
import { ResultsDisplay } from "./results-display"
import { quizQuestions } from "@/lib/models/quiz-result"
import type { QuizAnswer, QuizResult } from "@/lib/models/quiz-result"
import { Activity } from "lucide-react"

type QuizStep = "user-info" | "questions" | "results"

export function QuizContainer() {
  const [currentStep, setCurrentStep] = useState<QuizStep>("user-info")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [userInfo, setUserInfo] = useState({ name: "", email: "" })
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const [result, setResult] = useState<QuizResult["recommendation"] | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const handleUserInfoSubmit = (name: string, email: string) => {
    setUserInfo({ name, email })
    setCurrentStep("questions")
  }

  const handleOptionSelect = (option: string, index: number) => {
    const currentQuestion = quizQuestions[currentQuestionIndex]
    const newAnswer: QuizAnswer = {
      questionId: currentQuestion.id,
      selectedOption: option,
      optionIndex: index,
    }

    setAnswers((prev) => {
      const filtered = prev.filter((a) => a.questionId !== currentQuestion.id)
      return [...filtered, newAnswer]
    })
  }

  const getCurrentAnswer = () => {
    const currentQuestion = quizQuestions[currentQuestionIndex]
    return answers.find((a) => a.questionId === currentQuestion.id)?.selectedOption || null
  }

  const handleNext = async () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentQuestionIndex((prev) => prev + 1)
        setIsAnimating(false)
      }, 250)
    } else {
      // Submit quiz
      await submitQuiz()
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentQuestionIndex((prev) => prev - 1)
        setIsAnimating(false)
      }, 250)
    }
  }

  const submitQuiz = async () => {
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userInfo.email,
          name: userInfo.name,
          answers,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setResult(data.recommendation)
        setEmailSent(true)
        setCurrentStep("results")
      } else {
        console.error("Failed to submit quiz")
        // Handle error - could show a toast or error message
      }
    } catch (error) {
      console.error("Error submitting quiz:", error)
      // Handle error
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRestart = () => {
    setCurrentStep("user-info")
    setCurrentQuestionIndex(0)
    setUserInfo({ name: "", email: "" })
    setAnswers([])
    setResult(null)
    setEmailSent(false)
  }

  if (currentStep === "user-info") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[url('/api/placeholder/1200/800')] opacity-5 bg-cover bg-center"></div>
        <div className="relative z-10 w-full">
          <UserInfoForm onSubmit={handleUserInfoSubmit} />
        </div>
      </div>
    )
  }

  if (currentStep === "questions") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl mb-4 shadow-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">FitPath Quiz</h1>
            <p className="text-muted-foreground">Answer honestly to get the best recommendations</p>
          </div>
          <ProgressIndicator currentStep={currentQuestionIndex + 1} totalSteps={quizQuestions.length} />
          <QuestionCard
            question={quizQuestions[currentQuestionIndex]}
            selectedOption={getCurrentAnswer()}
            onOptionSelect={handleOptionSelect}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isFirst={currentQuestionIndex === 0}
            isLast={currentQuestionIndex === quizQuestions.length - 1}
            isAnimating={isAnimating}
          />
          {isSubmitting && (
            <div className="text-center mt-8 p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg">
              <div className="animate-spin w-8 h-8 border-4 border-teal-200 border-t-teal-500 rounded-full mx-auto mb-4"></div>
              <p className="text-muted-foreground font-medium">Processing your results...</p>
              <p className="text-sm text-muted-foreground mt-1">Creating your personalized fitness plan</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (currentStep === "results" && result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
        <ResultsDisplay result={result} name={userInfo.name} onRestart={handleRestart} emailSent={emailSent} />
      </div>
    )
  }

  return null
}
