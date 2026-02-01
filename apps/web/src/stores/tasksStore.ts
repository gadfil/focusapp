import { create } from 'zustand'

interface Task {
  id: string
  title: string
  completed: boolean
  pomodoros: number
  estimatedPomodoros?: number
}

interface TasksState {
  // State
  tasks: Task[]

  // Actions
  addTask: (title: string) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void
  incrementPomodoros: (id: string) => void
}

export const useTasksStore = create<TasksState>((set) => ({
  tasks: [],

  addTask: (title) => set((state) => ({
    tasks: [...state.tasks, {
      id: crypto.randomUUID(),
      title,
      completed: false,
      pomodoros: 0
    }]
  })),

  toggleTask: (id) => set((state) => ({
    tasks: state.tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
  })),

  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(task => task.id !== id)
  })),

  incrementPomodoros: (id) => set((state) => ({
    tasks: state.tasks.map(task =>
      task.id === id ? { ...task, pomodoros: task.pomodoros + 1 } : task
    )
  }))
}))
