import { useState, KeyboardEvent } from 'react'
import { Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useTasksStore } from '@/stores/tasksStore'
import { cn } from '@/lib/utils'

interface TaskInputProps {
  className?: string
}

export function TaskInput({ className }: TaskInputProps) {
  const [value, setValue] = useState('')
  const addTask = useTasksStore((state) => state.addTask)

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      addTask(value.trim())
      setValue('')
    }
  }

  return (
    <div className={cn('relative', className)}>
      <Plus className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Добавить задачу..."
        className="pl-10 h-12 text-base"
      />
    </div>
  )
}
