import { Sun, Lightbulb, Calendar, Inbox, Plus, User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  className?: string
}

const smartLists = [
  { id: 'today', name: 'Сегодня', icon: Sun, count: 0, time: '0м' },
  { id: 'tomorrow', name: 'Завтра', icon: Lightbulb, count: 0, time: '0м' },
  { id: 'week', name: 'Эта неделя', icon: Calendar, count: 0, time: '0м' },
  { id: 'planned', name: 'Запланированные', icon: Inbox, count: 0, time: '0м' }
]

const projects = [
  { id: '1', name: 'allnode', color: 'bg-green-500', count: 2 },
  { id: '2', name: 'pomodoro-app', color: 'bg-red-500', count: 9 }
]

export function Sidebar({ className }: SidebarProps) {
  return (
    <aside className={cn('w-64 bg-gray-50 border-r border-gray-200 flex flex-col', className)}>
      {/* Profile Section */}
      <div className="p-4 border-b border-gray-200">
        <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Войти / Регистрация</span>
        </button>
      </div>

      {/* Smart Lists */}
      <div className="p-4 space-y-1">
        {smartLists.map((list) => {
          const Icon = list.icon
          return (
            <button
              key={list.id}
              className={cn(
                'flex items-center justify-between w-full p-2 rounded-lg hover:bg-gray-100 transition-colors group',
                list.id === 'today' && 'bg-red-50 text-red-600 hover:bg-red-100'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn('w-4 h-4', list.id === 'today' ? 'text-red-600' : 'text-gray-500')} />
                <span className={cn('text-sm font-medium', list.id === 'today' ? 'text-red-600' : 'text-gray-700')}>
                  {list.name}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>{list.count}</span>
                <span>•</span>
                <span>{list.time}</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Projects */}
      <div className="flex-1 p-4 pt-0">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Проекты</h3>
        </div>
        <div className="space-y-1">
          {projects.map((project) => (
            <button
              key={project.id}
              className="flex items-center justify-between w-full p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={cn('w-3 h-3 rounded-full', project.color)} />
                <span className="text-sm text-gray-700">{project.name}</span>
              </div>
              <span className="text-xs text-gray-400">{project.count}</span>
            </button>
          ))}
        </div>

        {/* Add Project Button */}
        <button className="flex items-center gap-2 w-full p-2 mt-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700">
          <Plus className="w-4 h-4" />
          <span className="text-sm">Добавить проект</span>
        </button>
      </div>
    </aside>
  )
}
