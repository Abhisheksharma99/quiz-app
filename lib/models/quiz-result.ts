export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  category: "personality" | "preferences" | "goals" | "experience" | "interests"
}

export interface QuizAnswer {
  questionId: string
  selectedOption: string
  optionIndex: number
}

export interface QuizResult {
  _id?: string
  email: string
  name: string
  answers: QuizAnswer[]
  score: number
  recommendation: {
    type: string
    title: string
    description: string
    tips: string[]
  }
  completedAt: Date
  emailSent: boolean
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    question: "What best describes your current fitness level?",
    options: [
      "Complete beginner - I rarely exercise",
      "Somewhat active - I exercise occasionally",
      "Moderately fit - I exercise regularly",
      "Very fit - I exercise intensively most days",
    ],
    category: "experience",
  },
  {
    id: "q2",
    question: "What is your primary fitness goal?",
    options: [
      "Lose weight and improve overall health",
      "Build muscle and strength",
      "Improve cardiovascular endurance",
      "Maintain current fitness level",
    ],
    category: "goals",
  },
  {
    id: "q3",
    question: "How much time can you dedicate to exercise per week?",
    options: ["Less than 2 hours", "2-4 hours", "4-6 hours", "More than 6 hours"],
    category: "preferences",
  },
  {
    id: "q4",
    question: "What type of exercise do you enjoy most?",
    options: [
      "Cardio activities (running, cycling, swimming)",
      "Strength training (weights, resistance)",
      "Group classes (yoga, pilates, dance)",
      "Outdoor activities (hiking, sports)",
    ],
    category: "interests",
  },
  {
    id: "q5",
    question: "How would you describe your personality when it comes to fitness?",
    options: [
      "I prefer structured routines and plans",
      "I like variety and trying new things",
      "I enjoy competing with others",
      "I prefer solo, meditative activities",
    ],
    category: "personality",
  },
]
