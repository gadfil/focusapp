# claude.md

## Проект

**Productivity App** — гибрид Pomodoro-таймера, to-do листа и Kanban-доски.

**Платформы:** Web → Desktop (Tauri) → Chrome Extension (Plasmo) → Mobile → Telegram Bot

**Архитектура:**
- Фронтенд: TypeScript монорепо (этот репозиторий)
- Бэкенд: Rust (отдельный репозиторий), API типы через OpenAPI

---

## Структура проекта

```
productivity-app/
├── apps/
│   └── web/                 # Основное веб-приложение (Vite + React)
│       ├── src/
│       │   ├── api/         # OpenAPI клиент, сгенерированные типы
│       │   ├── components/  # UI-компоненты
│       │   ├── hooks/       # Кастомные хуки
│       │   ├── stores/      # Zustand сторы
│       │   ├── pages/       # Страницы/роуты
│       │   └── lib/         # Утилиты
│       └── package.json
├── packages/                # Появится при добавлении extension/desktop
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

**Правило:** Не создавать `packages/` пока нет второго приложения.

---

## Стек

| Слой | Технология | Заметки |
|------|------------|---------|
| UI | React 18 + TypeScript | Функциональные компоненты |
| Стили | Tailwind CSS + shadcn/ui | Никаких inline styles |
| Состояние (UI) | Zustand | Таймер, sidebar, theme |
| Состояние (сервер) | TanStack Query | Проекты, задачи, статистика |
| API | openapi-fetch | Типы генерируются из Rust |
| Роутинг | TanStack Router | Type-safe роутинг |
| Формы | React Hook Form + Zod | Валидация |
| Real-time | WebSocket | Синхронизация между устройствами |
| Desktop | Tauri | Позже |
| Extension | Plasmo | Позже |

---

## Доменная модель

### Иерархия
```
User
└── Project
    ├── Tags (общие для проекта)
    └── Board
        └── Column
            └── Task
                ├── Tags
                ├── Priority (low | medium | high | critical)
                ├── Pomodoros[]
                └── Subtask
                    └── Pomodoros[]
```

### Основные сущности

```typescript
// Генерируются из OpenAPI, НЕ создавать вручную
interface Project {
  id: string
  name: string
  description?: string
  tags: Tag[]
  boards: Board[]
}

interface Board {
  id: string
  name: string
  color: string
  columns: Column[]
}

interface Column {
  id: string
  name: string
  color: string
  position: number
}

interface Task {
  id: string
  name: string
  description?: string
  estimatePomodoros?: number
  estimatePoints?: number
  estimateDuration?: number
  priority: 'low' | 'medium' | 'high' | 'critical'
  tags: Tag[]
  deadline?: string
  reminders: Reminder[]
  recurrence?: string // cron
  pomodoros: Pomodoro[]
  subtasks: Subtask[]
}

interface Pomodoro {
  id: string
  duration: number // default 25 min
  breakType: 'short' | 'long'
  status: 'running' | 'completed' | 'interrupted'
  taskId?: string
  subtaskId?: string
  startedAt: string
  endedAt?: string
}
```

---

## Ключевые фичи

### Pomodoro-таймер
- **Глобальный режим** — таймер без привязки к задаче
- **Привязанный режим** — запуск для конкретной задачи
- **Постфактум** — привязка завершённой помидорки к задаче

### Kanban
- Drag & drop колонок и задач
- Кастомные цвета и звуки
- Фильтрация по тегам и приоритетам

### Тарифы
- **Free:** 3 проекта, 5 досок, базовая статистика
- **Pro:** ∞ проектов, совместный доступ, расширенная аналитика

---

## Правила кодогенерации

### Общие
- TypeScript strict mode, никаких `any`
- Функциональные компоненты, без классов
- < 50 строк на компонент
- Использовать алиас `@/` для импортов

### API
```typescript
// ✅ Использовать сгенерированный клиент
import { api } from '@/api/client'
const { data } = await api.GET('/api/v1/projects')

// ❌ Не создавать типы вручную
interface Project { ... } // Типы приходят из OpenAPI
```

### Состояние
```typescript
// ✅ Серверные данные — TanStack Query
const { data: projects } = useProjects()

// ✅ UI состояние — Zustand
const { isRunning, start, pause } = useTimerStore()

// ❌ Не использовать
// - Redux
// - MobX  
// - Context для глобального состояния
```

### Компоненты
```typescript
// ✅ Структура компонента
interface TaskCardProps {
  task: Task
  onMove?: (columnId: string) => void
}

export function TaskCard({ task, onMove }: TaskCardProps) {
  // 1. Хуки
  const { mutate: updateTask } = useUpdateTask()
  const [isEditing, setIsEditing] = useState(false)
  
  // 2. Вычисления
  const isOverdue = task.deadline && new Date(task.deadline) < new Date()
  
  // 3. Обработчики
  const handleComplete = () => updateTask({ id: task.id, completed: true })
  
  // 4. Рендер
  return (
    <div className={cn(
      "p-4 rounded-lg bg-white shadow",
      isOverdue && "border-red-500"
    )}>
      {task.name}
    </div>
  )
}
```

### Стили
```typescript
// ✅ Tailwind
<div className="flex gap-4 p-4 rounded-lg">

// ✅ Условные классы через cn()
<div className={cn("p-4", isActive && "bg-blue-50")}>

// ✅ shadcn/ui для базовых компонентов
import { Button } from '@/components/ui/button'

// ❌ Inline styles
<div style={{ marginTop: 20 }}>
```

---

## Структура компонентов

```
src/components/
├── ui/                    # shadcn/ui (генерируются)
│   ├── button.tsx
│   ├── dialog.tsx
│   └── ...
├── timer/                 # Pomodoro-таймер
│   ├── Timer.tsx
│   ├── TimerControls.tsx
│   └── TimerSettings.tsx
├── board/                 # Kanban
│   ├── Board.tsx
│   ├── Column.tsx
│   ├── ColumnHeader.tsx
│   └── TaskCard.tsx
├── task/                  # Задачи
│   ├── TaskForm.tsx
│   ├── TaskDetail.tsx
│   ├── SubtaskList.tsx
│   └── PriorityBadge.tsx
├── project/               # Проекты
│   ├── ProjectList.tsx
│   ├── ProjectCard.tsx
│   └── ProjectSettings.tsx
├── stats/                 # Статистика
│   ├── StatsOverview.tsx
│   ├── PomodoroChart.tsx
│   └── ProductivityGraph.tsx
└── layout/                # Layout
    ├── Sidebar.tsx
    ├── Header.tsx
    └── MobileNav.tsx
```

---

## Структура хуков

```
src/hooks/
├── api/                   # TanStack Query хуки
│   ├── useProjects.ts
│   ├── useBoards.ts
│   ├── useTasks.ts
│   ├── usePomodoros.ts
│   └── useStats.ts
├── useTimer.ts            # Логика таймера
├── useDragAndDrop.ts      # DnD для kanban
└── useWebSocket.ts        # Real-time синхронизация
```

### Пример API-хука
```typescript
// src/hooks/api/useTasks.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/api/client'

export const taskKeys = {
  all: ['tasks'] as const,
  byBoard: (boardId: string) => [...taskKeys.all, 'board', boardId] as const,
}

export function useTasks(boardId: string) {
  return useQuery({
    queryKey: taskKeys.byBoard(boardId),
    queryFn: async () => {
      const { data } = await api.GET('/api/v1/boards/{boardId}/tasks', {
        params: { path: { boardId } }
      })
      return data
    },
  })
}

export function useCreateTask() {
  const qc = useQueryClient()
  
  return useMutation({
    mutationFn: async (input: { boardId: string; columnId: string; name: string }) => {
      const { data } = await api.POST('/api/v1/tasks', { body: input })
      return data
    },
    onSuccess: (_, { boardId }) => {
      qc.invalidateQueries({ queryKey: taskKeys.byBoard(boardId) })
    },
  })
}

export function useMoveTask() {
  const qc = useQueryClient()
  
  return useMutation({
    mutationFn: async ({ taskId, columnId, position }: { 
      taskId: string
      columnId: string
      position: number 
    }) => {
      await api.PATCH('/api/v1/tasks/{taskId}/move', {
        params: { path: { taskId } },
        body: { columnId, position }
      })
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: taskKeys.all })
    },
  })
}
```

---

## Структура сторов

```
src/stores/
├── timerStore.ts          # Pomodoro таймер
├── uiStore.ts             # Sidebar, modals, theme
└── settingsStore.ts       # Пользовательские настройки
```

### Пример: Timer Store
```typescript
// src/stores/timerStore.ts
import { create } from 'zustand'

interface TimerState {
  // Состояние
  isRunning: boolean
  timeLeft: number
  mode: 'work' | 'shortBreak' | 'longBreak'
  currentTaskId: string | null
  completedPomodoros: number
  
  // Действия
  start: () => void
  pause: () => void
  reset: () => void
  tick: () => void
  setTask: (taskId: string | null) => void
  completePomodoro: () => void
}

export const useTimerStore = create<TimerState>((set, get) => ({
  isRunning: false,
  timeLeft: 25 * 60,
  mode: 'work',
  currentTaskId: null,
  completedPomodoros: 0,
  
  start: () => set({ isRunning: true }),
  pause: () => set({ isRunning: false }),
  reset: () => set({ timeLeft: 25 * 60, isRunning: false }),
  tick: () => set(s => ({ timeLeft: Math.max(0, s.timeLeft - 1) })),
  setTask: (taskId) => set({ currentTaskId: taskId }),
  completePomodoro: () => set(s => ({ 
    completedPomodoros: s.completedPomodoros + 1,
    mode: s.completedPomodoros % 4 === 3 ? 'longBreak' : 'shortBreak'
  })),
}))
```

---

## НЕ делать

```
❌ Создавать packages/ до появления второго приложения
❌ Дублировать типы из API вручную
❌ Использовать Redux, MobX, Context для глобального состояния
❌ Добавлять зависимости без явной необходимости
❌ Использовать any, as, ! без комментария
❌ Писать компоненты > 100 строк
❌ Оптимизировать преждевременно (memo, useMemo, useCallback)
❌ Создавать абстракции "на будущее"
❌ Inline styles вместо Tailwind
```

---

## Команды

```bash
pnpm dev              # Запуск dev-сервера
pnpm build            # Сборка
pnpm lint             # Линтинг
pnpm generate-api     # Генерация типов из OpenAPI
```

---

## Переменные окружения

```bash
VITE_API_URL=http://localhost:8080
VITE_WS_URL=ws://localhost:8080/ws
```

---

## Roadmap контекст

Текущий этап: **MVP**
- Auth (Email + Google + Apple)
- Проекты, доски, колонки, задачи
- Базовый Pomodoro-таймер
- Привязка помидорок к задачам

**Не реализовывать пока:**
- Совместные проекты (v2.0)
- Отслеживание активности (v2.0 Desktop)
- Платежи (v2.0)
- Telegram Bot (v1.2)