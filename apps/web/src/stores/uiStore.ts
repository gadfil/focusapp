import { create } from 'zustand'

interface UIState {
  // State
  isFocusMode: boolean
  isSidebarOpen: boolean

  // Actions
  toggleFocusMode: () => void
  enterFocusMode: () => void
  exitFocusMode: () => void
  toggleSidebar: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isFocusMode: false,
  isSidebarOpen: true,

  toggleFocusMode: () => set((state) => ({ isFocusMode: !state.isFocusMode })),

  enterFocusMode: () => set({ isFocusMode: true }),

  exitFocusMode: () => set({ isFocusMode: false }),

  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen }))
}))
