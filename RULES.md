# RULES.md — Фронтенд FocusApp

## Философия

> Минимум абстракций. Выноси код только когда реально нужно в двух местах.

---

## 1. Структура проекта

### 1.1 Сейчас (только web)
```
focusapp/
├── apps/
│   └── web/
│       ├── src/
│       │   ├── api/           # OpenAPI клиент + сгенерированные типы
│       │   ├── components/    # UI-компоненты
│       │   ├── hooks/         # Кастомные хуки
│       │   ├── stores/        # Zustand
│       │   ├── pages/         # Страницы/роуты
│       │   └── lib/           # Утилиты
│       └── package.json
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

### 1.2 Когда появится extension/desktop
```
focusapp/
├── apps/
│   ├── web/
│   ├── extension/        # Plasmo
│   └── desktop/          # Tauri
├── packages/
│   └── ui/               # Общие компоненты (выносим из web)
```

### 1.3 Правило выноса в packages/
```
❌ "Потом пригодится"
❌ "Так правильнее"
✅ "Сейчас использую в web И extension"
```

---

## 2. Стек

| Слой | Технология |
|------|------------|
| UI | React + Tailwind + shadcn/ui |
| Стейт (клиент) | Zustand |
| Стейт (сервер) | TanStack Query |
| API-клиент | openapi-fetch (типы из Rust) |
| Роутинг | React Router или TanStack Router |
| Формы | React Hook Form + Zod |
| Extension | Plasmo |
| Desktop | Tauri |

---

## 3. Связь с Rust API

### 3.1 Генерация типов
```bash
# Rust генерирует OpenAPI spec → TS-типы генерируются автоматически
pnpm generate-api
```

### 3.2 API-клиент
```typescript
// src/api/client.ts
import createClient from 'openapi-fetch'
import type { paths } from './schema'

export const api = createClient<paths>({
  baseUrl: import.meta.env.VITE_API_URL,
})
```

### 3.3 Использование
```typescript
// Полная типизация из Rust
const { data, error } = await api.GET('/api/v1/tasks')
//     ^? Task[] — тип пришёл из OpenAPI

await api.POST('/api/v1/tasks', {
  body: { title: 'New task' }  // Типизировано
})
```

### 3.4 Правило
```
❌ Дублировать типы вручную
✅ Всегда генерировать из OpenAPI
✅ Запускать generate-api после изменений в API
```

---

## 4. Состояние

### 4.1 Где что хранить
```
TanStack Query  → Данные с сервера (tasks, projects)
Zustand         → UI-состояние (sidebar open, theme, draft)
URL             → Навигация, фильтры (?status=done&project=123)
localStorage    → Персистентные настройки (через Zustand persist)
```

### 4.2 TanStack Query
```typescript
// src/hooks/useTasks.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/api/client'

export function useTasks() {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const { data } = await api.GET('/api/v1/tasks')
      return data
    },
  })
}

export function useCreateTask() {
  const qc = useQueryClient()
  
  return useMutation({
    mutationFn: (title: string) => 
      api.POST('/api/v1/tasks', { body: { title } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  })
}
```

### 4.3 Zustand (только для UI)
```typescript
// src/stores/uiStore.ts
import { create } from 'zustand'

interface UIState {
  sidebarOpen: boolean
  toggleSidebar: () => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}))
```

---

## 5. Компоненты

### 5.1 Структура папки components
```
src/components/
├── ui/              # shadcn/ui компоненты (генерируются)
│   ├── button.tsx
│   └── dialog.tsx
├── task/            # Доменные компоненты
│   ├── TaskCard.tsx
│   ├── TaskList.tsx
│   └── TaskForm.tsx
└── layout/          # Layout компоненты
    ├── Sidebar.tsx
    └── Header.tsx
```

### 5.2 Структура компонента
```typescript
// 1. Импорты
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useTasks } from '@/hooks/useTasks'

// 2. Типы (если нужны)
interface TaskCardProps {
  taskId: string
  onEdit?: () => void
}

// 3. Компонент
export function TaskCard({ taskId, onEdit }: TaskCardProps) {
  // Хуки
  const { data: tasks } = useTasks()
  const [isOpen, setIsOpen] = useState(false)
  
  // Вычисления
  const task = tasks?.find(t => t.id === taskId)
  
  // Ранний возврат
  if (!task) return null
  
  // Рендер
  return (...)
}
```

### 5.3 Размер компонента
```
< 50 строк   → Нормально
50-100 строк → Подумай о разделении
> 100 строк  → Обязательно разбей
```

### 5.4 Правило разделения
```typescript
// ❌ Один файл на 200 строк
function TaskPage() {
  // ...форма, список, фильтры, модалки...
}

// ✅ Разбито по ответственности
function TaskPage() {
  return (
    <>
      <TaskFilters />
      <TaskList />
      <CreateTaskDialog />
    </>
  )
}
```

---

## 6. Стили (Tailwind)

### 6.1 Базовые правила
```tsx
// ✅ Tailwind по умолчанию
<div className="flex gap-4 p-4 rounded-lg bg-white shadow">

// ✅ Условные классы через cn()
import { cn } from '@/lib/utils'

<div className={cn(
  "p-4 rounded-lg",
  isActive && "bg-blue-50 border-blue-200",
  isDisabled && "opacity-50 cursor-not-allowed"
)}>

// ❌ Inline styles
<div style={{ marginTop: 20 }}>
```

### 6.2 Повторяющиеся стили
```typescript
// Повторяется 3+ раз → вынеси в переменную или компонент
const cardStyles = "p-4 rounded-lg bg-white shadow border"

// Или создай компонент
function Card({ children, className }) {
  return <div className={cn(cardStyles, className)}>{children}</div>
}
```

---

## 7. Формы

### 7.1 React Hook Form + Zod
```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const taskSchema = z.object({
  title: z.string().min(1, 'Обязательное поле').max(200),
  projectId: z.string().optional(),
})

type TaskForm = z.infer<typeof taskSchema>

export function CreateTaskForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<TaskForm>({
    resolver: zodResolver(taskSchema),
  })
  
  const createTask = useCreateTask()
  
  const onSubmit = (data: TaskForm) => {
    createTask.mutate(data)
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} />
      {errors.title && <span>{errors.title.message}</span>}
      <Button type="submit">Создать</Button>
    </form>
  )
}
```

---

## 8. Обработка ошибок и загрузки

### 8.1 Состояния запроса
```typescript
function TaskList() {
  const { data, isLoading, error } = useTasks()
  
  if (isLoading) return <TaskListSkeleton />
  if (error) return <ErrorMessage error={error} />
  if (!data?.length) return <EmptyState />
  
  return (
    <ul>
      {data.map(task => <TaskCard key={task.id} task={task} />)}
    </ul>
  )
}
```

### 8.2 Правило
```
✅ Всегда обрабатывай: loading, error, empty, success
❌ Показывать пустой экран при загрузке
❌ Игнорировать ошибки
```

---

## 9. Именование

### 9.1 Файлы
```
Компоненты     → PascalCase.tsx    (TaskCard.tsx)
Хуки           → camelCase.ts      (useTasks.ts)
Утилиты        → camelCase.ts      (formatDate.ts)
Сторы          → camelCase.ts      (uiStore.ts)
Типы           → camelCase.ts      (types.ts)
```

### 9.2 Переменные
```typescript
// Компоненты — PascalCase
function TaskCard() {}

// Хуки — use prefix
function useTasks() {}

// Обработчики — handle prefix
const handleClick = () => {}
const handleSubmit = () => {}

// Булевы — is/has/can prefix
const isLoading = true
const hasError = false
const canEdit = true
```

---

## 10. Импорты

### 10.1 Алиасы
```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

```typescript
// ✅ Алиасы
import { Button } from '@/components/ui/button'
import { useTasks } from '@/hooks/useTasks'

// ❌ Относительные пути из ада
import { Button } from '../../../components/ui/button'
```

### 10.2 Порядок импортов
```typescript
// 1. React/внешние библиотеки
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

// 2. Внутренние модули
import { Button } from '@/components/ui/button'
import { useTasks } from '@/hooks/useTasks'

// 3. Типы
import type { Task } from '@/api/schema'
```

---

## 11. TypeScript

### 11.1 Строгость
```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
```

### 11.2 Правила
```typescript
// ❌ any
const data: any = ...

// ✅ unknown + проверка
const data: unknown = ...
if (isTask(data)) { ... }

// ❌ Type assertion без причины
const task = data as Task

// ✅ Type guard
function isTask(data: unknown): data is Task {
  return typeof data === 'object' && data !== null && 'id' in data
}
```

---

## 12. Безопасность

```typescript
// ❌ Секреты в коде
const API_KEY = "sk-123..."

// ✅ Env переменные (только VITE_ публичные)
const apiUrl = import.meta.env.VITE_API_URL

// ❌ dangerouslySetInnerHTML без санитизации
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// ✅ Санитизация
import DOMPurify from 'dompurify'
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(userInput) }} />
```

---

## 13. Git

### 13.1 Коммиты
```bash
feat(web): add task filtering
fix(web): fix empty state flicker
refactor(web): extract TaskList component
style(web): update button hover states
```

### 13.2 Ветки
```
main       → продакшн
dev        → разработка
feat/xxx   → фича
fix/xxx    → багфикс
```

---

## 14. Чеклист перед коммитом

- [ ] `pnpm build` — нет ошибок
- [ ] `pnpm lint` — нет warnings
- [ ] Обработаны loading/error состояния
- [ ] Нет console.log (кроме dev)
- [ ] Нет хардкода URL/ключей
- [ ] Компоненты < 100 строк
- [ ] Запустил `pnpm generate-api` если менялся API

---

## 15. Эволюция проекта

| Этап | Структура |
|------|-----------|
| Сейчас | `apps/web` — всё внутри |
| + Extension | Выносим UI в `packages/ui` |
| + Desktop | Переиспользуем `packages/ui` |

```
Правило: не создавай packages/ пока нет второго приложения.
```

---

## 16. Производительность

### 16.1 Оптимизируй по факту
```
❌ "Это может быть медленным"
✅ "Я измерил в React DevTools — это медленно"
```

### 16.2 Базовые практики
```typescript
// Мемоизация — только при проблемах
const MemoizedList = memo(TaskList)

// Ленивая загрузка — для роутов
const Settings = lazy(() => import('./pages/Settings'))

// Виртуализация — для списков > 100 элементов
import { useVirtualizer } from '@tanstack/react-virtual'
```

---

## 17. Когда нарушать правила

Нарушай если:
1. Понимаешь зачем правило существует
2. Понимаешь последствия
3. Оставляешь комментарий `// HACK:` или `// TODO:`

```typescript
// HACK: Временный фикс для Safari, убрать после обновления iOS
// TODO: Отрефакторить когда добавим extension
```


