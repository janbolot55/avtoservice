'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Search, Clock, Car, User } from 'lucide-react'
import { toast } from 'sonner'
import { bookingApi } from '@/lib/api'
import { cn } from '@/lib/utils'

const statusMap: Record<string, { label: string; color: string; bg: string }> = {
  PENDING: { label: 'Ожидает', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' },
  CONFIRMED: { label: 'Подтверждено', color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/20' },
  IN_PROGRESS: { label: 'В работе', color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/20' },
  COMPLETED: { label: 'Завершено', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/20' },
  CANCELLED: { label: 'Отменено', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/20' },
  NO_SHOW: { label: 'Не явился', color: 'text-white/40', bg: 'bg-white/5 border-white/10' },
}

interface Booking {
  id: string
  date: string
  timeSlot: string
  status: string
  totalPrice: string | number
  notes?: string
  client: { id: string; firstName: string; lastName: string; email: string; phone?: string }
  car: { make: string; model: string; year: number; plateNumber?: string }
  services: { service: { name: string } }[]
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [dateFilter, setDateFilter] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = { limit: '50' }
      if (statusFilter) params.status = statusFilter
      if (dateFilter) params.date = dateFilter
      if (search) params.search = search
      const { data } = await bookingApi.getAll(params)
      setBookings((data as { data: Booking[] }).data ?? [])
    } catch {
      toast.error('Не удалось загрузить записи')
    } finally {
      setLoading(false)
    }
  }, [search, statusFilter, dateFilter])

  useEffect(() => {
    const t = setTimeout(load, 300)
    return () => clearTimeout(t)
  }, [load])

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Все записи</h1>
        <p className="text-white/40 text-sm">Управление расписанием и записями</p>
      </motion.div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/25 focus:border-red-600/40 focus:outline-none text-sm" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/60 text-sm focus:border-red-600/40 focus:outline-none">
          <option value="" className="bg-[#1a1a1a]">Все статусы</option>
          {Object.entries(statusMap).map(([k, v]) => <option key={k} value={k} className="bg-[#1a1a1a]">{v.label}</option>)}
        </select>
        <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/60 text-sm focus:border-red-600/40 focus:outline-none [color-scheme:dark]" />
      </div>

      {loading ? (
        <div className="space-y-2">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}</div>
      ) : bookings.length === 0 ? (
        <div className="flex flex-col items-center py-16 gap-2">
          <CalendarDays className="w-8 h-8 text-white/15" strokeWidth={1.5} />
          <p className="text-white/35">Записи не найдены</p>
        </div>
      ) : (
        <div className="space-y-2">
          {bookings.map((b, i) => {
            const st = statusMap[b.status] ?? { label: b.status, color: 'text-white/50', bg: 'bg-white/5 border-white/10' }
            return (
              <motion.div key={b.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-white/[0.1] transition-all">
                <div className="w-9 h-9 rounded-xl bg-purple-600/10 border border-purple-600/15 flex items-center justify-center flex-shrink-0">
                  <CalendarDays className="w-4 h-4 text-purple-400" strokeWidth={1.75} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-1.5 text-sm text-white/70">
                      <User className="w-3 h-3" />
                      <span>{b.client.firstName} {b.client.lastName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-white/35">
                      <Car className="w-3 h-3" />
                      <span>{b.car.make} {b.car.model}</span>
                      {b.car.plateNumber && <span className="font-mono">{b.car.plateNumber}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-white/30">
                    <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3" />
                      {new Date(b.date).toLocaleDateString('ru-RU')}
                    </span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{b.timeSlot}</span>
                    {b.services.length > 0 && (
                      <span>{b.services.map(s => s.service.name).join(', ')}</span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full border', st.color, st.bg)}>{st.label}</span>
                  <span className="text-xs text-white/30 font-mono">{Number(b.totalPrice).toLocaleString('ru')} ₸</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
