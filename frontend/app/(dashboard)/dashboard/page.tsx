'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Car, CalendarDays, ClipboardList, Bell, ChevronRight, Clock, CheckCircle, AlertCircle, Wrench } from 'lucide-react'
import Link from 'next/link'
import { useAuthStore } from '@/store/authStore'
import { bookingApi, orderApi, userApi } from '@/lib/api'
import { cn } from '@/lib/utils'

const statusMap: Record<string, { label: string; color: string }> = {
  PENDING: { label: 'Ожидает', color: 'text-yellow-400' },
  CONFIRMED: { label: 'Подтверждено', color: 'text-blue-400' },
  IN_PROGRESS: { label: 'В работе', color: 'text-orange-400' },
  COMPLETED: { label: 'Завершено', color: 'text-green-400' },
  CANCELLED: { label: 'Отменено', color: 'text-red-400' },
  CREATED: { label: 'Создан', color: 'text-white/50' },
  DIAGNOSED: { label: 'Диагностика', color: 'text-blue-400' },
  IN_REPAIR: { label: 'В ремонте', color: 'text-orange-400' },
  PARTS_ORDERED: { label: 'Заказаны детали', color: 'text-yellow-400' },
  READY: { label: 'Готово', color: 'text-green-400' },
  DELIVERED: { label: 'Выдано', color: 'text-white/50' },
}

export default function DashboardPage() {
  const { user } = useAuthStore()
  const [bookings, setBookings] = useState<Record<string, unknown>[]>([])
  const [orders, setOrders] = useState<Record<string, unknown>[]>([])
  const [cars, setCars] = useState<Record<string, unknown>[]>([])
  const [notifications, setNotifications] = useState<Record<string, unknown>[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [b, o, c, n] = await Promise.allSettled([
          bookingApi.getMyBookings({ limit: 3 }),
          orderApi.getMyOrders({ limit: 3 }),
          userApi.getCars(),
          userApi.getNotifications(),
        ])
        if (b.status === 'fulfilled') setBookings((b.value.data as { data: Record<string, unknown>[] }).data ?? [])
        if (o.status === 'fulfilled') setOrders((o.value.data as { data: Record<string, unknown>[] }).data ?? [])
        if (c.status === 'fulfilled') setCars((c.value.data as { data: Record<string, unknown>[] }).data ?? [])
        if (n.status === 'fulfilled') setNotifications((n.value.data as { data: Record<string, unknown>[] }).data ?? [])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const unread = notifications.filter((n) => !n.isRead).length

  const stats = [
    { label: 'Автомобили', value: cars.length, icon: Car, href: '/dashboard/cars', color: 'from-blue-600/20 to-blue-600/5', iconColor: 'text-blue-400' },
    { label: 'Записи', value: bookings.length, icon: CalendarDays, href: '/dashboard/bookings', color: 'from-purple-600/20 to-purple-600/5', iconColor: 'text-purple-400' },
    { label: 'Ремонты', value: orders.length, icon: ClipboardList, href: '/dashboard/orders', color: 'from-orange-600/20 to-orange-600/5', iconColor: 'text-orange-400' },
    { label: 'Уведомления', value: unread, icon: Bell, href: '/dashboard/notifications', color: 'from-red-600/20 to-red-600/5', iconColor: 'text-red-400' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">
          Добро пожаловать, {user?.firstName}!
        </h1>
        <p className="text-white/40 text-sm">Обзор вашего личного кабинета</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
          >
            <Link href={s.href}>
              <div className={cn('relative rounded-2xl border border-white/[0.07] bg-gradient-to-br p-5 cursor-pointer hover:border-white/[0.12] transition-all duration-300 card-hover', s.color)}>
                <div className="flex items-start justify-between mb-4">
                  <div className={cn('p-2 rounded-xl bg-white/[0.05]', s.iconColor)}>
                    <s.icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </div>
                <div className="font-orbitron font-bold text-2xl text-white mb-1">
                  {loading ? <span className="skeleton w-8 h-7 block" /> : s.value}
                </div>
                <div className="text-xs text-white/40">{s.label}</div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-lg text-white">Последние записи</h2>
            <Link href="/dashboard/bookings" className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-1">
              Все <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
          ) : bookings.length === 0 ? (
            <EmptyState icon={CalendarDays} text="Нет записей" sub="Запишитесь на обслуживание" href="/dashboard/bookings" />
          ) : (
            <div className="space-y-3">
              {bookings.map((b) => {
                const st = statusMap[b.status as string] ?? { label: b.status as string, color: 'text-white/50' }
                return (
                  <Link key={b.id as string} href={`/dashboard/bookings`}>
                    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-colors cursor-pointer">
                      <div className="w-9 h-9 rounded-xl bg-purple-600/15 border border-purple-600/20 flex items-center justify-center flex-shrink-0">
                        <CalendarDays className="w-4 h-4 text-purple-400" strokeWidth={1.75} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white/80 truncate">
                          {(b.car as Record<string, unknown>)?.make as string} {(b.car as Record<string, unknown>)?.model as string}
                        </div>
                        <div className="text-xs text-white/30">
                          {new Date(b.date as string).toLocaleDateString('ru-RU')} · {b.timeSlot as string}
                        </div>
                      </div>
                      <span className={cn('text-xs font-medium', st.color)}>{st.label}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-lg text-white">История ремонтов</h2>
            <Link href="/dashboard/orders" className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-1">
              Все <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
          ) : orders.length === 0 ? (
            <EmptyState icon={Wrench} text="Нет ремонтов" sub="История ремонтов пуста" href="/dashboard/orders" />
          ) : (
            <div className="space-y-3">
              {orders.map((o) => {
                const st = statusMap[o.status as string] ?? { label: o.status as string, color: 'text-white/50' }
                return (
                  <Link key={o.id as string} href={`/dashboard/orders`}>
                    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-colors cursor-pointer">
                      <div className="w-9 h-9 rounded-xl bg-orange-600/15 border border-orange-600/20 flex items-center justify-center flex-shrink-0">
                        <Wrench className="w-4 h-4 text-orange-400" strokeWidth={1.75} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white/80 truncate">{o.orderNumber as string}</div>
                        <div className="text-xs text-white/30">
                          {(o.car as Record<string, unknown>)?.make as string} {(o.car as Record<string, unknown>)?.model as string}
                        </div>
                      </div>
                      <span className={cn('text-xs font-medium', st.color)}>{st.label}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </motion.div>
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
      >
        <h2 className="font-display font-semibold text-lg text-white mb-5">Быстрые действия</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { href: '/dashboard/bookings', icon: CalendarDays, label: 'Записаться', color: 'hover:bg-purple-600/10 hover:border-purple-600/30' },
            { href: '/dashboard/cars', icon: Car, label: 'Добавить авто', color: 'hover:bg-blue-600/10 hover:border-blue-600/30' },
            { href: '/dashboard/orders', icon: ClipboardList, label: 'Заказы', color: 'hover:bg-orange-600/10 hover:border-orange-600/30' },
            { href: '/dashboard/profile', icon: CheckCircle, label: 'Профиль', color: 'hover:bg-green-600/10 hover:border-green-600/30' },
          ].map((a) => (
            <Link key={a.href} href={a.href}>
              <div className={cn('flex flex-col items-center gap-2 p-4 rounded-xl border border-white/[0.07] transition-all duration-200 cursor-pointer', a.color)}>
                <a.icon className="w-5 h-5 text-white/50" strokeWidth={1.75} />
                <span className="text-xs text-white/50 font-medium text-center">{a.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

function EmptyState({ icon: Icon, text, sub, href }: { icon: React.ElementType; text: string; sub: string; href: string }) {
  return (
    <div className="flex flex-col items-center py-8 gap-2">
      <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center mb-1">
        <Icon className="w-5 h-5 text-white/20" strokeWidth={1.75} />
      </div>
      <p className="text-sm text-white/40 font-medium">{text}</p>
      <p className="text-xs text-white/25">{sub}</p>
      <Link href={href} className="mt-2 text-xs text-red-400 hover:text-red-300 transition-colors">Перейти →</Link>
    </div>
  )
}
