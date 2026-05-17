'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, DollarSign, Star, ClipboardList } from 'lucide-react'
import { adminApi } from '@/lib/api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

interface Stats {
  users: { total: number; clients: number; masters: number }
  bookings: { total: number }
  orders: { active: number; completed: number }
  revenue: { total: number; monthly: number }
  reviews: { count: number; avgRating: number }
}

const COLORS = ['#dc143c', '#3b82f6', '#f97316', '#22c55e', '#a855f7']

export default function AdminAnalyticsPage() {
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

  const usersPie = stats ? [
    { name: 'Клиенты', value: stats.users.clients },
    { name: 'Мастера', value: stats.users.masters },
    { name: 'Администраторы', value: stats.users.total - stats.users.clients - stats.users.masters },
  ].filter(x => x.value > 0) : []

  const ordersBar = stats ? [
    { name: 'Активные', value: stats.orders.active, fill: '#f97316' },
    { name: 'Завершённые', value: stats.orders.completed, fill: '#22c55e' },
  ] : []

  const revenueBar = stats ? [
    { name: 'За месяц', value: stats.revenue.monthly },
    { name: 'Всего', value: stats.revenue.total },
  ] : []

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="skeleton h-8 w-48 rounded-xl" />
        <div className="grid lg:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-64 rounded-2xl" />)}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Аналитика</h1>
        <p className="text-white/40 text-sm">Статистика и показатели сервиса</p>
      </motion.div>

      {/* KPI */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Пользователей', value: stats?.users.total ?? 0, icon: Users, color: 'text-blue-400' },
          { label: 'Всего записей', value: stats?.bookings.total ?? 0, icon: ClipboardList, color: 'text-purple-400' },
          { label: 'Рейтинг', value: `${stats?.reviews.avgRating ?? 0} ★`, icon: Star, color: 'text-yellow-400' },
          { label: 'Выручка (месяц)', value: `${(stats?.revenue.monthly ?? 0).toLocaleString('ru')} ₸`, icon: DollarSign, color: 'text-green-400', mono: true },
        ].map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <k.icon className={`w-5 h-5 mb-3 ${k.color}`} strokeWidth={1.75} />
              <div className={`font-bold text-2xl text-white mb-1 ${k.mono ? 'font-orbitron text-lg' : 'font-orbitron'}`}>{k.value}</div>
              <div className="text-xs text-white/40">{k.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Orders chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-4 h-4 text-white/30" strokeWidth={1.75} />
            <h2 className="font-display font-semibold text-lg text-white">Заказы</h2>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ordersBar} barCategoryGap={30}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {ordersBar.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Users pie */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-4 h-4 text-white/30" strokeWidth={1.75} />
            <h2 className="font-display font-semibold text-lg text-white">Распределение пользователей</h2>
          </div>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={usersPie} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {usersPie.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 flex-1">
              {usersPie.map((u, i) => (
                <div key={u.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="text-sm text-white/60">{u.name}</span>
                  </div>
                  <span className="font-orbitron text-sm text-white/80">{u.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Revenue */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-4 h-4 text-white/30" strokeWidth={1.75} />
            <h2 className="font-display font-semibold text-lg text-white">Выручка</h2>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueBar} barCategoryGap={60}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: number) => [`${v.toLocaleString('ru')} ₸`]} contentStyle={{ background: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="value" fill="#dc143c" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  )
}
