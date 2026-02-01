import { Timer } from 'lucide-react'
import { Sidebar } from '@/components/layout/Sidebar'
import { StatsBar } from '@/components/stats/StatsCard'
import { TaskInput } from '@/components/task/TaskInput'
import { TaskList } from '@/components/task/TaskList'
import { FocusMode } from '@/components/timer/FocusMode'
import { Button } from '@/components/ui/button'
import { useUIStore } from '@/stores/uiStore'
import { useTasksStore } from '@/stores/tasksStore'

export function Dashboard() {
  const isFocusMode = useUIStore((state) => state.isFocusMode)
  const enterFocusMode = useUIStore((state) => state.enterFocusMode)
  const tasks = useTasksStore((state) => state.tasks)

  const pendingTasks = tasks.filter((t) => !t.completed).length
  const completedTasks = tasks.filter((t) => t.completed).length
  const totalPomodoros = tasks.reduce((sum, t) => sum + t.pomodoros, 0)

  return (
    <>
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-semibold text-gray-900">Сегодня</h1>
              <Button onClick={enterFocusMode} className="gap-2">
                <Timer className="w-4 h-4" />
                Режим фокусировки
              </Button>
            </div>
          </header>

          {/* Stats Bar */}
          <StatsBar
            estimatedTime={0}
            pendingTasks={pendingTasks}
            timeSpent={totalPomodoros * 25}
            completedTasks={completedTasks}
          />

          {/* Content Area */}
          <div className="flex-1 overflow-auto">
            <div className="max-w-4xl mx-auto p-6 space-y-4">
              <TaskInput />
              <TaskList />
            </div>
          </div>
        </main>
      </div>

      {/* Focus Mode Overlay */}
      {isFocusMode && <FocusMode />}
    </>
  )
}
