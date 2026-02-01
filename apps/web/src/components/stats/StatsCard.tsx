import { cn } from '@/lib/utils'
import React from 'react'

interface StatsCardProps {
  label: string
  value: number
  unit?: string
  className?: string
}

export function StatsCard({
  label,
  value,
  unit = '',
  className,
}: StatsCardProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-2xl font-semibold text-gray-900">
        {value}
        {unit && <span className="text-sm text-gray-500 ml-1">{unit}</span>}
      </span>
    </div>
  )
}

interface StatsBarProps {
  estimatedTime: number
  pendingTasks: number
  timeSpent: number
  completedTasks: number
  className?: string
}

export function StatsBar({
  estimatedTime,
  pendingTasks,
  timeSpent,
  completedTasks,
  className,
}: StatsBarProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-4 gap-6 p-4 bg-white border-b border-gray-200',
        className
      )}
    >
      <StatsCard label="Время оценки" value={estimatedTime} unit="м" />
      <StatsCard label="Ожидающие" value={pendingTasks} />
      <StatsCard label="Потрачено времени" value={timeSpent} unit="м" />
      <StatsCard label="Завершено" value={completedTasks} />
    </div>
  )
}
