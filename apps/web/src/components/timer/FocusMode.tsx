import { X, ChevronDown } from 'lucide-react'
import { PomodoroTimer } from './PomodoroTimer'
import { useUIStore } from '@/stores/uiStore'
import { useTimerStore } from '@/stores/timerStore'
import { useTasksStore } from '@/stores/tasksStore'
import { Button } from '@/components/ui/button'

export function FocusMode() {
  const exitFocusMode = useUIStore((state) => state.exitFocusMode)
  const completedPomodoros = useTimerStore((state) => state.completedPomodoros)
  const tasks = useTasksStore((state) => state.tasks)
  const pendingTasks = tasks.filter((t) => !t.completed)

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560)',
          filter: 'blur(8px)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Top Bar */}
        <div className="flex items-center justify-between p-6">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors">
            <span className="text-sm">Выберите задачу</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <Button
            onClick={exitFocusMode}
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Center - Timer */}
        <div className="flex-1 flex items-center justify-center">
          <PomodoroTimer variant="focus" />
        </div>

        {/* Right Panel */}
        <div className="absolute right-6 top-24 w-80 space-y-4">
          {/* Daily Focus Time */}
          <div className="p-6 rounded-lg bg-white/10 backdrop-blur-sm text-white">
            <h3 className="text-sm font-medium mb-2">Время фокусировки сегодня</h3>
            <p className="text-3xl font-semibold">{completedPomodoros * 25}м</p>
            <p className="text-xs text-white/60 mt-1">{completedPomodoros} помодоро</p>
          </div>

          {/* Today's Tasks */}
          <div className="p-6 rounded-lg bg-white/10 backdrop-blur-sm text-white">
            <h3 className="text-sm font-medium mb-3">Сегодняшние задачи</h3>
            {pendingTasks.length === 0 ? (
              <p className="text-sm text-white/60">Нет задач</p>
            ) : (
              <div className="space-y-2">
                {pendingTasks.slice(0, 5).map((task) => (
                  <div key={task.id} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/60 mt-1.5" />
                    <span className="text-white/80">{task.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Focus Timeline */}
          <div className="p-6 rounded-lg bg-white/10 backdrop-blur-sm text-white">
            <h3 className="text-sm font-medium mb-3">Сегодняшние записи</h3>
            {completedPomodoros === 0 ? (
              <p className="text-sm text-white/60">Пока нет записей</p>
            ) : (
              <div className="space-y-3">
                {Array.from({ length: Math.min(completedPomodoros, 5) }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                      <span className="text-xs">🍅</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-white/80">Помодоро #{i + 1}</p>
                      <p className="text-xs text-white/60">25 минут</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
