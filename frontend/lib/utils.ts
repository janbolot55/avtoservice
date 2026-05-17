import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number | string): string {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(Number(amount))
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('ru-RU', options ?? { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date))
}

export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(date))
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
}

export const orderStatusLabels: Record<string, { label: string; color: string }> = {
  CREATED: { label: 'Создан', color: 'text-blue-400' },
  DIAGNOSED: { label: 'Диагностика', color: 'text-yellow-400' },
  IN_REPAIR: { label: 'В ремонте', color: 'text-orange-400' },
  PARTS_ORDERED: { label: 'Запчасти', color: 'text-purple-400' },
  READY: { label: 'Готово', color: 'text-green-400' },
  DELIVERED: { label: 'Выдан', color: 'text-gray-400' },
  CANCELLED: { label: 'Отменён', color: 'text-red-400' },
}

export const bookingStatusLabels: Record<string, { label: string; color: string }> = {
  PENDING: { label: 'Ожидание', color: 'text-yellow-400' },
  CONFIRMED: { label: 'Подтверждён', color: 'text-blue-400' },
  IN_PROGRESS: { label: 'В процессе', color: 'text-orange-400' },
  COMPLETED: { label: 'Завершён', color: 'text-green-400' },
  CANCELLED: { label: 'Отменён', color: 'text-red-400' },
  NO_SHOW: { label: 'Не явился', color: 'text-gray-400' },
}
