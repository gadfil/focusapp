import { Check, Circle } from 'lucide-react'
import { useTasksStore } from '@/stores/tasksStore'
import { cn } from '@/lib/utils'

export function TaskList() {
  const tasks = useTasksStore((state) => state.tasks)
  const toggleTask = useTasksStore((state) => state.toggleTask)

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-48 h-48 mb-6 opacity-50">
          <svg viewBox="0 0 200 200" className="w-full h-full text-gray-300">
            <circle cx="100" cy="100" r="80" fill="currentColor" opacity="0.1" />
            <path
              d="M100 40 L100 100 L140 100"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
        <p className="text-gray-400 text-lg">Нет задач</p>
      </div>
    )
  }

  return (
    <div className="divide-y divide-gray-100">
      {tasks.map((task) => (
        <button
          key={task.id}
          onClick={() => toggleTask(task.id)}
          className="flex items-center gap-3 w-full p-4 hover:bg-gray-50 transition-colors text-left"
        >
          <div className="flex-shrink-0">
            {task.completed ? (
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            ) : (
              <Circle className="w-5 h-5 text-gray-300" />
            )}
          </div>
          <span className={cn('flex-1 text-sm', task.completed && 'line-through text-gray-400')}>
            {task.title}
          </span>
          {task.pomodoros > 0 && (
            <span className="text-xs text-gray-400">
              {task.pomodoros} 🍅
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
