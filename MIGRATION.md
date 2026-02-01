# Migration Guide - Major Updates

## Обновленные пакеты

### React 18 → 19 ⚠️ BREAKING CHANGES

**Изменения:**
- `react`: 18.3.1 → **19.2.4**
- `react-dom`: 18.3.1 → **19.2.4**
- `@types/react`: 18.3.12 → **19.2.10**
- `@types/react-dom`: 18.3.1 → **19.2.3**

**Breaking changes:**
- Удалены устаревшие API (defaultProps для function components)
- Изменения в типах (FC больше не включает children по умолчанию)
- Новые возможности: `use()` hook, Server Components

**Что нужно сделать:**
- Явно добавлять `children` в типы props, если используется
- Удалить использование `defaultProps` в функциональных компонентах

### Zod 3 → 4 ⚠️ BREAKING CHANGES

**Изменения:**
- `zod`: 3.23.8 → **4.3.6**
- `@hookform/resolvers`: 3.9.1 → **5.2.2**

**Breaking changes:**
- Некоторые API изменения в валидаторах
- Изменения в error handling

**Что нужно сделать:**
- Проверить все zod схемы на совместимость
- Обновить обработку ошибок валидации

### Tailwind CSS 3 → 4 ⚠️ BREAKING CHANGES

**Изменения:**
- `tailwindcss`: 3.4.15 → **4.1.8**
- `tailwind-merge`: 2.5.4 → **3.4.0**
- Добавлено: `@tailwindcss/postcss` **4.1.8**
- Добавлено: `@tailwindcss/vite` **4.1.8**

**Breaking changes:**
- Новый синтаксис конфигурации через CSS (`@import "tailwindcss"`)
- PostCSS плагин перенесен в отдельный пакет `@tailwindcss/postcss`
- Рекомендуется использовать `@tailwindcss/vite` для лучшей интеграции
- Некоторые утилиты переименованы или удалены
- Изменения в цветовой палитре

**Что изменено:**
- ✅ Обновлен [src/index.css](apps/web/src/index.css):
  - `@import "tailwindcss"` вместо `@tailwind`
  - Удалены `@layer base` директивы (не поддерживаются в v4)
  - Удалены `@apply` директивы (не поддерживаются в v4)
  - Заменены на обычный CSS с использованием CSS переменных
- ✅ Обновлен [postcss.config.js](apps/web/postcss.config.js): использует `@tailwindcss/postcss`
- ✅ Обновлен [vite.config.ts](apps/web/vite.config.ts): добавлен `@tailwindcss/vite` плагин
- ⚠️ Сохранен [tailwind.config.js](apps/web/tailwind.config.js) для обратной совместимости

**Что нужно сделать:**
- Проверить все Tailwind классы на совместимость
- Заменить `@apply` на обычные CSS классы, где используется
- При необходимости мигрировать конфиг на CSS @theme

### Vite 5 → 7 ⚠️ BREAKING CHANGES

**Изменения:**
- `vite`: 5.4.11 → **7.3.1**
- `@vitejs/plugin-react`: 4.3.3 → **5.1.2**

**Breaking changes:**
- Некоторые изменения в API плагинов
- Улучшенная производительность

**Что изменено:**
- ✅ Обновлен [vite.config.ts](apps/web/vite.config.ts) для React 19 и Tailwind CSS 4
- ✅ Добавлен `@tailwindcss/vite` плагин для оптимальной производительности

### Другие обновления

- `lucide-react`: 0.460.0 → **0.563.0**
- `eslint-plugin-react-hooks`: 5.0.0 → **7.0.1**
- `eslint-plugin-react-refresh`: 0.4.14 → **0.5.0**
- `@types/node`: 22.9.0 → **25.2.0**

## Команды для применения изменений

```bash
# 1. Удалить старые зависимости
rm -rf node_modules pnpm-lock.yaml

# 2. Установить обновленные зависимости
pnpm install

# 3. Проверить сборку
pnpm build

# 4. Запустить dev-сервер
pnpm dev
```

## Возможные проблемы

### 1. TypeScript ошибки с React 19

Если видите ошибки типа `Property 'children' does not exist`:

```typescript
// ❌ Старый способ
const Component: React.FC = ({ children }) => ...

// ✅ Новый способ
interface ComponentProps {
  children: React.ReactNode
}
const Component = ({ children }: ComponentProps) => ...
```

### 2. Zod validation errors

Если схемы Zod не работают, проверьте документацию Zod v4:
- https://zod.dev/

### 3. Tailwind классы не работают

Убедитесь, что CSS импортируется правильно:
```css
@import "tailwindcss";
```

Проверьте console на предупреждения об устаревших классах.

### 4. Vite build errors

Очистите кэш и пересоберите:
```bash
rm -rf .vite node_modules/.vite
pnpm build
```

## Дополнительная информация

- [React 19 Migration Guide](https://react.dev/blog/2024/12/05/react-19)
- [Zod v4 Release Notes](https://github.com/colinhacks/zod/releases)
- [Tailwind CSS v4 Beta](https://tailwindcss.com/docs/v4-beta)
- [Vite 7 Migration Guide](https://vitejs.dev/guide/migration)
