import type { QuizAnswer, QuizResult } from "./models/quiz-result"

export function generateRecommendation(answers: QuizAnswer[]): QuizResult["recommendation"] {
  // Calculate scores based on answers
  const scores = {
    beginner: 0,
    intermediate: 0,
    advanced: 0,
    weightLoss: 0,
    muscleBuilding: 0,
    cardio: 0,
    maintenance: 0,
  }

  answers.forEach((answer) => {
    switch (answer.questionId) {
      case "q1": // Fitness level
        if (answer.optionIndex === 0) scores.beginner += 3
        else if (answer.optionIndex === 1) (scores.beginner += 1), (scores.intermediate += 2)
        else if (answer.optionIndex === 2) scores.intermediate += 3
        else scores.advanced += 3
        break

      case "q2": // Primary goal
        if (answer.optionIndex === 0) scores.weightLoss += 3
        else if (answer.optionIndex === 1) scores.muscleBuilding += 3
        else if (answer.optionIndex === 2) scores.cardio += 3
        else scores.maintenance += 3
        break

      case "q3": // Time availability
        if (answer.optionIndex === 0) scores.beginner += 2
        else if (answer.optionIndex === 1) scores.intermediate += 2
        else if (answer.optionIndex === 2) (scores.intermediate += 1), (scores.advanced += 2)
        else scores.advanced += 3
        break
    }
  })

  // Determine primary recommendation type
  const maxScore = Math.max(...Object.values(scores))
  const primaryType = Object.entries(scores).find(([_, score]) => score === maxScore)?.[0] || "beginner"

  // Generate personalized recommendations
  const recommendations = {
    beginner: {
      type: "Beginner Friendly",
      title: "Start Your Fitness Journey",
      description: "A gentle introduction to fitness with basic exercises and gradual progression.",
      tips: [
        "Start with 20-30 minute walks daily",
        "Try bodyweight exercises like squats and push-ups",
        "Focus on building consistency over intensity",
        "Consider joining beginner-friendly group classes",
      ],
    },
    intermediate: {
      type: "Balanced Approach",
      title: "Structured Fitness Plan",
      description: "A well-rounded program combining cardio and strength training.",
      tips: [
        "Aim for 3-4 workout sessions per week",
        "Mix cardio and strength training days",
        "Track your progress with a fitness app",
        "Gradually increase workout intensity",
      ],
    },
    advanced: {
      type: "High Performance",
      title: "Advanced Training Program",
      description: "Intensive workouts designed for experienced fitness enthusiasts.",
      tips: [
        "Focus on compound movements and progressive overload",
        "Incorporate periodization in your training",
        "Consider working with a personal trainer",
        "Prioritize recovery and nutrition",
      ],
    },
    weightLoss: {
      type: "Weight Management",
      title: "Fat Loss Focused Plan",
      description: "Combine cardio and strength training with nutrition guidance for effective weight loss.",
      tips: [
        "Create a moderate caloric deficit",
        "Combine cardio with resistance training",
        "Focus on whole foods and proper hydration",
        "Track your food intake and exercise",
      ],
    },
    muscleBuilding: {
      type: "Strength & Muscle",
      title: "Muscle Building Program",
      description: "Strength-focused workouts designed to build lean muscle mass.",
      tips: [
        "Prioritize compound exercises like squats and deadlifts",
        "Ensure adequate protein intake (0.8-1g per lb bodyweight)",
        "Allow proper rest between strength sessions",
        "Progressive overload is key to muscle growth",
      ],
    },
    cardio: {
      type: "Cardiovascular Focus",
      title: "Endurance Training Plan",
      description: "Improve your cardiovascular health and endurance capacity.",
      tips: [
        "Mix different types of cardio (HIIT, steady-state)",
        "Gradually increase duration and intensity",
        "Include recovery days in your schedule",
        "Monitor your heart rate during workouts",
      ],
    },
    maintenance: {
      type: "Maintenance Mode",
      title: "Sustainable Fitness Routine",
      description: "Maintain your current fitness level with a balanced approach.",
      tips: [
        "Focus on consistency over perfection",
        "Include activities you genuinely enjoy",
        "Listen to your body and adjust as needed",
        "Maintain a balanced diet and lifestyle",
      ],
    },
  }

  return recommendations[primaryType as keyof typeof recommendations] || recommendations.beginner
}
