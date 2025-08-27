interface ProgressIndicatorProps {
  currentStep: number
  totalSteps: number
}

export function ProgressIndicator({ currentStep, totalSteps }: ProgressIndicatorProps) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            {Array.from({ length: totalSteps }, (_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index < currentStep
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-600'
                    : index === currentStep - 1
                    ? 'bg-gradient-to-r from-teal-400 to-emerald-500 animate-pulse'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-muted-foreground ml-2">
            Question {currentStep} of {totalSteps}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-teal-600 dark:text-teal-400">{Math.round(progress)}% Complete</span>
        </div>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden shadow-inner">
        <div
          className="bg-gradient-to-r from-teal-500 to-emerald-600 h-full rounded-full transition-all duration-700 ease-out shadow-sm"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
