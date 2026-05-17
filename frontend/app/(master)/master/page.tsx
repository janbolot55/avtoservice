'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ClipboardList, Wrench, CheckCircle, Clock, ChevronRight, User, Car } from 'lucide-react'
import Link from 'next/link'
import { useAuthStore } from '@/store/authStore'
import { orderApi } from '@/lib/api'
import { cn } from '@/lib/utils'

const statusMap: Record<string, { label: string; color: string; bg: string }> = {
  CREATED: { label: 'Новый', color: 'text-white/50', bg: 'bg-white/5 border-white/10' },
  DIAGNOSED: { label: 'Диагностика', color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/20' },
  IN_REPAIR: { label: 'В ремонте', color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/20' },
  PARTS_ORDERED: { label: 'Ждём детали', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' },
  READY: { label: 'Готово', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/20' },
  DELIVERED: { label: 'Выдано', color: 'text-white/30', bg: 'bg-white/5 border-white/10' },
  CANCELLED: { label: 'Отменено', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/20' },
}

interface Order {
  id: string
  orderNumber: string
  status: string
  totalCost: string | number
  createdAt: string
  car: { make: string; model: string; year: number; plateNumber?: string }
  master?: { firstName: string; lastName: string }
}

export default function MasterPage() {
  const { user } = useAuthStore()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await orderApi.getAll({ limit: 10 })
        setOrders((data as { data: Order[] }).data ?? [])
      } catch {} finally { setLoading(false) }
    }
    load()
  }, [])

  const active = orders.filter(o => ['IN_REPAIR', 'DIAGNOSED', 'PARTS_ORDERED'].includes(o.status))
  const ready = orders.filter(o => o.status === 'READY')
  const completed = orders.filter(o => o.status === 'DELIVERED')

  const stats = [
    { label: 'В работе', value: active.length, icon: Wrench, color: 'from-orange-600/20 to-orange-600/5', iconColor: 'text-orange-400' },
    { label: 'Готово к выдаче', value: ready.length, icon: CheckCircle, color: 'from-green-600/20 to-green-600/5', iconColor: 'text-green-400' },
    { label: 'Всего заказов', value: orders.length, icon: ClipboardList, color: 'from-blue-600/20 to-blue-600/5', iconColor: 'text-blue-400' },
    { label: 'Выдано', value: completed.length, icon: Clock, color: 'from-white/5 to-white/5', iconColor: 'text-white/40' },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Рабочий стол</h1>
        <p className="text-white/40 text-sm">Добро пожаловать, {user?.firstName} {user?.lastName}</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <div className={cn('rounded-2xl border border-white/[0.07] bg-gradient-to-br p-5', s.color)}>
              <div className={cn('p-2 rounded-xl bg-white/[0.05] w-fit mb-4', s.iconColor)}>
                <s.icon className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div className="font-orbitron font-bold text-2xl text-white mb-1">
                {loading ? <span className="skeleton w-8 h-7 block" /> : s.value}
              </div>
              <div className="text-xs text-white/40">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-semibold text-lg text-white">Текущие заказы</h2>
          <Link href="/master/orders" className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-1">
            Все заказы <ChevronRight className="w-3 h-3" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center py-10 gap-2">
            <ClipboardList className="w-8 h-8 text-white/15" strokeWidth={1.5} />
            <p className="text-sm text-white/30">Нет активных заказов</p>
          </div>
        ) : (
          <div className="space-y-2">
            {orders.slice(0, 8).map((o) => {
              const st = statusMap[o.status] ?? { label: o.status, color: 'text-white/50', bg: 'bg-white/5 border-white/10' }
              return (
                <Link key={o.id} href={`/master/orders`}>
                  <div className="flex items-center gap-4 p-3.5 rounded-xl hover:bg-white/[0.04] transition-colors cursor-pointer">
                    <div className="w-9 h-9 rounded-xl bg-orange-600/10 border border-orange-600/15 flex items-center justify-center flex-shrink-0">
                      <Wrench className="w-4 h-4 text-orange-400" strokeWidth={1.75} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white/80 font-mono">{o.orderNumber}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-white/30 mt-0.5">
                        <Car className="w-3 h-3" />
                        <span>{o.car.make} {o.car.model} {o.car.year}</span>
                        {o.car.plateNumber && <span className="font-mono">{o.car.plateNumber}</span>}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full border', st.color, st.bg)}>{st.label}</span>
                      <span className="text-xs text-white/30 font-mono">{Number(o.totalCost).toLocaleString('ru')} ₸</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </motion.div>
    </div>
  )
}
