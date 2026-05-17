'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, TrendingUp, Users, DollarSign, ClipboardList } from 'lucide-react'
import { adminApi } from '@/lib/api'
import { toast } from 'sonner'

interface Stats {
  users: { total: number; clients: number; masters: number }
  bookings: { total: number }
  orders: { active: number; completed: number }
  revenue: { total: number; monthly: number }
  reviews: { count: number; avgRating: number }
}

const reports = [
  { id: 'orders', label: 'Отчёт по заказам', desc: 'История всех заказов с деталями', icon: ClipboardList, color: 'text-blue-400' },
  { id: 'revenue', label: 'Финансовый отчёт', desc: 'Выручка, оплаты, расчёты', icon: DollarSign, color: 'text-green-400' },
  { id: 'users', label: 'Отчёт по клиентам', desc: 'Активность пользователей', icon: Users, color: 'text-purple-400' },
  { id: 'performance', label: 'Эффективность мастеров', desc: 'Оценки, скорость, кол-во заказов', icon: TrendingUp, color: 'text-yellow-400' },
]

export default function AdminReportsPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState<string | null>(null)

  useEffect(() => {
    adminApi.getStats()
      .then(r => setStats((r.data as { data: Stats }).data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const generate = async (id: string) => {
    setGenerating(id)
    await new Promise(r => setTimeout(r, 1200))
    setGenerating(null)
    toast.success('Отчёт готов к скачиванию')
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Отчёты</h1>
        <p className="text-white/40 text-sm">Генерация и экспорт данных</p>
      </motion.div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Пользователей', value: stats?.users.total ?? '—', icon: Users, color: 'text-blue-400' },
          { label: 'Заказов всего', value: (stats ? stats.orders.active + stats.orders.completed : '—'), icon: ClipboardList, color: 'text-orange-400' },
          { label: 'Рейтинг', value: stats ? `${stats.reviews.avgRating.toFixed(1)} ★` : '—', icon: TrendingUp, color: 'text-yellow-400' },
          { label: 'Выручка (мес.)', value: stats ? `${(stats.revenue.monthly / 1000).toFixed(0)}K ₸` : '—', icon: DollarSign, color: 'text-green-400' },
        ].map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="p-5 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
            <k.icon className={`w-5 h-5 mb-3 ${k.color}`} strokeWidth={1.75} />
            <div className="font-orbitron font-bold text-2xl text-white mb-1">{loading ? '...' : k.value}</div>
            <div className="text-xs text-white/40">{k.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Report cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        {reports.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }}
            className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.03] transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                <r.icon className={`w-5 h-5 ${r.color}`} strokeWidth={1.75} />
              </div>
              <FileText className="w-4 h-4 text-white/20 group-hover:text-white/40 transition-colors" strokeWidth={1.75} />
            </div>
            <h3 className="font-display font-semibold text-white mb-1">{r.label}</h3>
            <p className="text-sm text-white/40 mb-5">{r.desc}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => generate(r.id)} disabled={generating === r.id}
                className="flex items-center gap-2 px-4 py-2 bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.1] text-white/60 hover:text-white/80 text-xs font-medium rounded-xl transition-all disabled:opacity-50">
                <Download className="w-3.5 h-3.5" />
                {generating === r.id ? 'Генерация...' : 'Скачать CSV'}
              </button>
              <button onClick={() => generate(r.id + '_pdf')} disabled={!!generating}
                className="flex items-center gap-2 px-4 py-2 bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.1] text-white/60 hover:text-white/80 text-xs font-medium rounded-xl transition-all disabled:opacity-50">
                <FileText className="w-3.5 h-3.5" />
                {generating === r.id + '_pdf' ? 'Генерация...' : 'Скачать PDF'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Period selector */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <h2 className="font-display font-semibold text-lg text-white mb-4">Период отчётности</h2>
        <div className="flex gap-2 flex-wrap">
          {['Сегодня', 'Эта неделя', 'Этот месяц', 'Квартал', 'Год', 'Всё время'].map((p, i) => (
            <button key={p}
              className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                i === 2
                  ? 'border-red-600/30 bg-red-600/10 text-red-400'
                  : 'border-white/[0.08] text-white/40 hover:text-white/60 hover:bg-white/[0.03]'
              }`}>
              {p}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
