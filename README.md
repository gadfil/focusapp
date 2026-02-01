# Productivity App

Гибрид Pomodoro-таймера, to-do листа и Kanban-доски.

## Структура проекта

```
productivity-app/
├── apps/
│   └── web/                 # Основное веб-приложение (Vite + React)
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## Стек технологий

- **Frontend**: React 18 + TypeScript
- **Build**: Vite
- **Styles**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand + TanStack Query
- **Routing**: TanStack Router
- **Forms**: React Hook Form + Zod
- **Monorepo**: pnpm workspaces + Turborepo

## Быстрый старт

### Установка зависимостей

```bash
pnpm install
```

### Разработка

```bash
pnpm dev
```

Откроется на [http://localhost:5173](http://localhost:5173)

### Сборка

```bash
pnpm build
```

### Линтинг

```bash
pnpm lint
```

## Переменные окружения

Скопируйте `.env.example` в `.env` и настройте:

```bash
VITE_API_URL=http://localhost:8080
VITE_WS_URL=ws://localhost:8080/ws
```

## Документация

См. [claude.md](./claude.md) для полной документации по архитектуре и правилам разработки.
