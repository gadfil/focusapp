import { create } from 'zustand'

type TimerMode = 'work' | 'shortBreak' | 'longBreak'

interface TimerState {
  // State
  isRunning: boolean
  timeLeft: number
  mode: TimerMode
  currentTaskId: string | null
  completedPomodoros: number

  // Actions
  start: () => void
  pause: () => void
  reset: () => void
  tick: () => void
  setTask: (taskId: string | null) => void
  completePomodoro: () => void
  setMode: (mode: TimerMode) => void
}

const WORK_TIME = 25 * 60
const SHORT_BREAK = 5 * 60
const LONG_BREAK = 15 * 60

export const useTimerStore = create<TimerState>((set, get) => ({
  isRunning: false,
  timeLeft: WORK_TIME,
  mode: 'work',
  currentTaskId: null,
  completedPomodoros: 0,

  start: () => set({ isRunning: true }),

  pause: () => set({ isRunning: false }),

  reset: () => {
    const { mode } = get()
    const timeForMode = mode === 'work' ? WORK_TIME : mode === 'shortBreak' ? SHORT_BREAK : LONG_BREAK
    set({ timeLeft: timeForMode, isRunning: false })
  },

  tick: () => {
    const { timeLeft, isRunning } = get()
    if (isRunning && timeLeft > 0) {
      set({ timeLeft: timeLeft - 1 })
    }
  },

  setTask: (taskId) => set({ currentTaskId: taskId }),

  completePomodoro: () => set((state) => {
    const newCompletedCount = state.completedPomodoros + 1
    const nextMode = newCompletedCount % 4 === 0 ? 'longBreak' : 'shortBreak'
    const nextTime = nextMode === 'longBreak' ? LONG_BREAK : SHORT_BREAK

    return {
      completedPomodoros: newCompletedCount,
      mode: nextMode,
      timeLeft: nextTime,
      isRunning: false
    }
  }),

  setMode: (mode) => {
    const timeForMode = mode === 'work' ? WORK_TIME : mode === 'shortBreak' ? SHORT_BREAK : LONG_BREAK
    set({ mode, timeLeft: timeForMode, isRunning: false })
  }
}))
