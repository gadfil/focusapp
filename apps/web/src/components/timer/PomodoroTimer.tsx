import { useEffect } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { useTimerStore } from '@/stores/timerStore'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PomodoroTimerProps {
  className?: string
  variant?: 'default' | 'focus'
}

export function PomodoroTimer({ className, variant = 'default' }: PomodoroTimerProps) {
  const { isRunning, timeLeft, start, pause, reset, tick } = useTimerStore()

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        tick()
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [isRunning, tick])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`

  const progress = ((25 * 60 - timeLeft) / (25 * 60)) * 100

  if (variant === 'focus') {
    return (
      <div className={cn('flex flex-col items-center gap-8', className)}>
        {/* Circular Timer */}
        <div className="relative">
          <svg width="320" height="320" className="transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="160"
              cy="160"
              r="150"
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="8"
            />
            {/* Progress circle */}
            <circle
              cx="160"
              cy="160"
              r="150"
              fill="none"
              stroke="white"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 150}`}
              strokeDashoffset={`${2 * Math.PI * 150 * (1 - progress / 100)}`}
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          {/* Timer display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-7xl font-light text-white tracking-wider">{formattedTime}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <Button
            onClick={reset}
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10 w-12 h-12"
          >
            <RotateCcw className="w-6 h-6" />
          </Button>
          <Button
            onClick={isRunning ? pause : start}
            className="bg-white text-gray-900 hover:bg-gray-100 h-14 px-8 text-lg font-medium rounded-full"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5 mr-2" />
                Пауза
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2" />
                Начать фокусировку
              </>
            )}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('flex items-center gap-4 p-6 bg-white rounded-lg shadow-sm', className)}>
      <div className="flex flex-col items-center gap-2">
        <span className="text-4xl font-semibold text-gray-900">{formattedTime}</span>
        <span className="text-xs text-gray-500">Pomodoro</span>
      </div>
      <div className="flex gap-2">
        <Button onClick={isRunning ? pause : start} size="sm">
          {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        <Button onClick={reset} size="sm" variant="outline">
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
