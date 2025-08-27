"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { QuizQuestion } from "@/lib/models/quiz-result"
import { Brain, Clock, Target, Dumbbell, Heart, ChevronLeft, ChevronRight, Sparkles } from "lucide-react"

interface QuestionCardProps {
  question: QuizQuestion
  selectedOption: string | null
  onOptionSelect: (option: string, index: number) => void
  onNext: () => void
  onPrevious: () => void
  isFirst: boolean
  isLast: boolean
  isAnimating: boolean
}

export function QuestionCard({
  question,
  selectedOption,
  onOptionSelect,
  onNext,
  onPrevious,
  isFirst,
  isLast,
  isAnimating,
}: QuestionCardProps) {
  return (
    <div
      className={cn(
        "transition-all duration-500 ease-in-out",
        isAnimating ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0",
      )}
    >
      <Card className="w-full max-w-2xl mx-auto shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <CardContent className="p-8">
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-slate-100 to-teal-100 dark:from-slate-900 dark:to-teal-900 rounded-xl mb-4 shadow-lg">
                {question.category === 'personality' && <Brain className="w-6 h-6 text-slate-600 dark:text-slate-400" />}
                {question.category === 'preferences' && <Clock className="w-6 h-6 text-slate-600 dark:text-slate-400" />}
                {question.category === 'goals' && <Target className="w-6 h-6 text-slate-600 dark:text-slate-400" />}
                {question.category === 'experience' && <Dumbbell className="w-6 h-6 text-slate-600 dark:text-slate-400" />}
                {question.category === 'interests' && <Heart className="w-6 h-6 text-slate-600 dark:text-slate-400" />}
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2 text-balance">{question.question}</h2>
              <p className="text-muted-foreground">Choose the option that best describes you</p>
            </div>

            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => onOptionSelect(option, index)}
                  className={cn(
                    "w-full p-4 text-left rounded-xl border-2 transition-all duration-200 transform hover:scale-[1.02]",
                    "hover:border-teal-300 hover:bg-teal-50 hover:shadow-lg dark:hover:bg-teal-900/20",
                    "focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2",
                    selectedOption === option 
                      ? "border-teal-400 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-900/30 dark:to-emerald-900/30 shadow-lg scale-[1.02]" 
                      : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50",
                  )}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={cn(
                        "w-5 h-5 rounded-full border-2 transition-all duration-200 flex items-center justify-center",
                        selectedOption === option 
                          ? "border-teal-500 bg-gradient-to-r from-teal-500 to-emerald-600" 
                          : "border-gray-400 dark:border-gray-500",
                      )}
                    >
                      {selectedOption === option && (
                        <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      )}
                    </div>
                    <span className="text-foreground font-medium">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-6 gap-4">
              <Button 
                variant="outline" 
                onClick={onPrevious} 
                disabled={isFirst} 
                className="px-6 bg-transparent border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              <Button 
                onClick={onNext} 
                disabled={!selectedOption} 
                className="px-6 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLast ? (
                  <>
                    Complete Quiz
                    <Sparkles className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
