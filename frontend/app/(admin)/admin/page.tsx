'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, ClipboardList, CalendarDays, DollarSign, Star, TrendingUp, Activity, Shield } from 'lucide-react'
import { adminApi } from '@/lib/api'
import { cn } from '@/lib/utils'

interface Stats {
  users: { total: number; clients: number; masters: number }
  bookings: { total: number }
  orders: { active: number; completed: number }
  revenue: { total: number; monthly: number }
  reviews: { count: number; avgRating: number }
  recentActivity: { id: string; action: string; entity?: string; createdAt: string; user?: { firstName: string; lastName: string; role: string } }[]
}

export default function AdminPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await adminApi.getStats()
        setStats((data as { data: Stats }).data)
      } catch {} finally { setLoading(false) }
    }
    load()
  }, [])

  const cards = stats ? [
    { label: 'Пользователей', value: stats.users.total, sub: `Клиентов: ${stats.users.clients} · Мастеров: ${stats.users.masters}`, icon: Users, color: 'from-blue-600/20 to-blue-600/5', iconColor: 'text-blue-400' },
    { label: 'Активных заказов', value: stats.orders.active, sub: `Завершено: ${stats.orders.completed}`, icon: ClipboardList, color: 'from-orange-600/20 to-orange-600/5', iconColor: 'text-orange-400' },
    { label: 'Записей', value: stats.bookings.total, sub: 'Всего за всё время', icon: CalendarDays, color: 'from-purple-600/20 to-purple-600/5', iconColor: 'text-purple-400' },
    { label: 'Выручка за месяц', value: `${stats.revenue.monthly.toLocaleString('ru')} ₸`, sub: `Всего: ${stats.revenue.total.toLocaleString('ru')} ₸`, icon: DollarSign, color: 'from-green-600/20 to-green-600/5', iconColor: 'text-green-400', mono: true },
    { label: 'Отзывов', value: stats.reviews.count, sub: `Рейтинг: ${stats.reviews.avgRating} ★`, icon: Star, color: 'from-yellow-600/20 to-yellow-600/5', iconColor: 'text-yellow-400' },
  ] : []

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Панель управления</h1>
        <p className="text-white/40 text-sm">Общая статистика и активность системы</p>
      </motion.div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {loading
          ? [...Array(5)].map((_, i) => <div key={i} className="skeleton h-32 rounded-2xl" />)
          : cards.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <div className={cn('rounded-2xl border border-white/[0.07] bg-gradient-to-br p-5 h-full', c.color)}>
                <div className={cn('p-2 rounded-xl bg-white/[0.05] w-fit mb-4', c.iconColor)}>
                  <c.icon className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div className={cn('font-bold text-2xl text-white mb-1', c.mono ? 'font-orbitron text-lg' : 'font-orbitron')}>
                  {c.value}
                </div>
                <div className="text-xs text-white/50 font-medium mb-1">{c.label}</div>
                <div className="text-xs text-white/25">{c.sub}</div>
              </div>
            </motion.div>
          ))}
      </div>

      {/* Quick links */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
        <h2 className="font-display font-semibold text-lg text-white mb-5">Быстрый доступ</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { href: '/admin/users', icon: Users, label: 'Пользователи', color: 'hover:bg-blue-600/10 hover:border-blue-600/20' },
            { href: '/admin/orders', icon: ClipboardList, label: 'Заказы', color: 'hover:bg-orange-600/10 hover:border-orange-600/20' },
            { href: '/admin/bookings', icon: CalendarDays, label: 'Записи', color: 'hover:bg-purple-600/10 hover:border-purple-600/20' },
            { href: '/admin/services', icon: TrendingUp, label: 'Услуги', color: 'hover:bg-green-600/10 hover:border-green-600/20' },
            { href: '/admin/reviews', icon: Star, label: 'Отзывы', color: 'hover:bg-yellow-600/10 hover:border-yellow-600/20' },
            { href: '/admin/logs', icon: Activity, label: 'Логи', color: 'hover:bg-red-600/10 hover:border-red-600/20' },
          ].map(a => (
            <a key={a.href} href={a.href}>
              <div className={cn('flex flex-col items-center gap-2 p-4 rounded-xl border border-white/[0.07] transition-all duration-200 cursor-pointer', a.color)}>
                <a.icon className="w-5 h-5 text-white/40" strokeWidth={1.75} />
                <span className="text-xs text-white/40 font-medium">{a.label}</span>
              </div>
            </a>
          ))}
        </div>
      </motion.div>

      {/* Recent activity */}
      {stats?.recentActivity && stats.recentActivity.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
          <div className="flex items-center gap-2 mb-5">
            <Activity className="w-4 h-4 text-white/30" strokeWidth={1.75} />
            <h2 className="font-display font-semibold text-lg text-white">Последняя активность</h2>
          </div>
          <div className="space-y-2">
            {stats.recentActivity.slice(0, 10).map((a) => (
              <div key={a.id} className="flex items-center gap-3 py-2 border-b border-white/[0.04] last:border-0">
                <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/[0.07] flex items-center justify-center flex-shrink-0">
                  <Shield className="w-3 h-3 text-white/20" strokeWidth={1.75} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-sm text-white/60 font-mono">{a.action}</span>
                  {a.entity && <span className="text-xs text-white/25 ml-2">{a.entity}</span>}
                  {a.user && <span className="text-xs text-white/30 ml-2">· {a.user.firstName} {a.user.lastName}</span>}
                </div>
                <span className="text-xs text-white/20 flex-shrink-0">
                  {new Date(a.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
