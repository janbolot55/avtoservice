'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarDays, Plus, X, ChevronRight, Clock, Car } from 'lucide-react'
import { toast } from 'sonner'
import { bookingApi, serviceApi, userApi } from '@/lib/api'
import { cn } from '@/lib/utils'

const statusMap: Record<string, { label: string; color: string; bg: string }> = {
  PENDING: { label: 'Ожидает', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' },
  CONFIRMED: { label: 'Подтверждено', color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/20' },
  IN_PROGRESS: { label: 'В работе', color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/20' },
  COMPLETED: { label: 'Завершено', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/20' },
  CANCELLED: { label: 'Отменено', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/20' },
  NO_SHOW: { label: 'Не явился', color: 'text-white/40', bg: 'bg-white/5 border-white/10' },
}

const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00']

interface Booking {
  id: string
  date: string
  timeSlot: string
  status: string
  totalPrice: string | number
  notes?: string
  car: { id: string; make: string; model: string; year: number }
  services: { service: { id: string; name: string; price: string | number }; price: string | number }[]
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [cars, setCars] = useState<{ id: string; make: string; model: string; year: number }[]>([])
  const [services, setServices] = useState<{ id: string; name: string; price: string | number; category: string }[]>([])
  const [form, setForm] = useState({ carId: '', date: '', timeSlot: '', serviceIds: [] as string[], notes: '' })
  const [slots, setSlots] = useState<string[]>([])
  const [saving, setSaving] = useState(false)

  const load = async () => {
    try {
      const { data } = await bookingApi.getMyBookings({ limit: 20 })
      setBookings((data as { data: Booking[] }).data ?? [])
    } catch {
      toast.error('Не удалось загрузить записи')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const openModal = async () => {
    try {
      const [c, s] = await Promise.all([userApi.getCars(), serviceApi.getAll({ isActive: true })])
      setCars((c.data as { data: typeof cars }).data ?? [])
      setServices((s.data as { data: typeof services }).data ?? [])
    } catch { toast.error('Ошибка загрузки данных') }
    setForm({ carId: '', date: '', timeSlot: '', serviceIds: [], notes: '' })
    setSlots(TIME_SLOTS)
    setShowModal(true)
  }

  const onDateChange = async (date: string) => {
    setForm(f => ({ ...f, date, timeSlot: '' }))
    if (!date) return
    try {
      const { data } = await bookingApi.getSlots(date)
      setSlots((data as { data: string[] }).data ?? TIME_SLOTS)
    } catch { setSlots(TIME_SLOTS) }
  }

  const toggleService = (id: string) => {
    setForm(f => ({
      ...f,
      serviceIds: f.serviceIds.includes(id) ? f.serviceIds.filter(s => s !== id) : [...f.serviceIds, id],
    }))
  }

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.carId || !form.date || !form.timeSlot || !form.serviceIds.length) {
      toast.error('Заполните все обязательные поля'); return
    }
    setSaving(true)
    try {
      await bookingApi.create({ carId: form.carId, date: new Date(form.date).toISOString(), timeSlot: form.timeSlot, serviceIds: form.serviceIds, notes: form.notes })
      toast.success('Запись создана!')
      setShowModal(false)
      load()
    } catch {
      toast.error('Ошибка создания записи')
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = async (id: string) => {
    if (!confirm('Отменить запись?')) return
    try {
      await bookingApi.cancel(id)
      toast.success('Запись отменена')
      load()
    } catch { toast.error('Ошибка отмены') }
  }

  const totalSelected = form.serviceIds.reduce((s, id) => {
    const svc = services.find(x => x.id === id)
    return s + (svc ? Number(svc.price) : 0)
  }, 0)

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">Мои записи</h1>
          <p className="text-white/40 text-sm">Запись на обслуживание и история визитов</p>
        </div>
        <button onClick={openModal} className="flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded-xl transition-all shadow-[0_0_20px_rgba(220,20,60,0.3)]">
          <Plus className="w-4 h-4" />
          Записаться
        </button>
      </motion.div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>
      ) : bookings.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-20 gap-3">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center">
            <CalendarDays className="w-7 h-7 text-white/20" strokeWidth={1.5} />
          </div>
          <p className="text-white/50 font-medium">Нет записей</p>
          <button onClick={openModal} className="mt-2 px-5 py-2.5 bg-red-600/20 border border-red-600/30 text-red-400 text-sm font-medium rounded-xl hover:bg-red-600/30 transition-colors">
            Записаться
          </button>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b, i) => {
            const st = statusMap[b.status] ?? { label: b.status, color: 'text-white/50', bg: 'bg-white/5 border-white/10' }
            const canCancel = ['PENDING', 'CONFIRMED'].includes(b.status)
            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 hover:border-white/[0.1] transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-600/15 border border-purple-600/20 flex items-center justify-center flex-shrink-0">
                      <CalendarDays className="w-5 h-5 text-purple-400" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display font-semibold text-white">{b.car.make} {b.car.model}</span>
                        <span className="text-white/30 text-sm">{b.car.year}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-white/40 mb-2">
                        <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3" />{new Date(b.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{b.timeSlot}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {b.services.map(s => (
                          <span key={s.service.id} className="text-xs px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/50">
                            {s.service.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <span className={cn('text-xs font-medium px-2.5 py-1 rounded-full border', st.color, st.bg)}>{st.label}</span>
                    <span className="font-orbitron text-sm text-white/70">{Number(b.totalPrice).toLocaleString('ru')} ₸</span>
                    {canCancel && (
                      <button onClick={() => handleCancel(b.id)} className="text-xs text-red-400/60 hover:text-red-400 transition-colors">
                        Отменить
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Booking Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay"
            onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}
          >
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-2xl border border-white/[0.1] bg-[#0f0f0f] p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-xl text-white">Запись на обслуживание</h2>
                <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-white/[0.07] text-white/40 hover:text-white/80 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleBook} className="space-y-5">
                {/* Car */}
                <div>
                  <label className="block text-xs text-white/40 mb-2">Автомобиль *</label>
                  {cars.length === 0 ? (
                    <p className="text-sm text-yellow-400/70 bg-yellow-400/10 border border-yellow-400/20 rounded-xl px-3 py-2.5">
                      Сначала добавьте автомобиль в разделе «Мои автомобили»
                    </p>
                  ) : (
                    <select value={form.carId} onChange={e => setForm(f => ({ ...f, carId: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm">
                      <option value="" className="bg-[#1a1a1a]">— Выберите автомобиль —</option>
                      {cars.map(c => <option key={c.id} value={c.id} className="bg-[#1a1a1a]">{c.make} {c.model} ({c.year})</option>)}
                    </select>
                  )}
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs text-white/40 mb-2">Дата *</label>
                  <input type="date" value={form.date} min={new Date().toISOString().split('T')[0]}
                    onChange={e => onDateChange(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm [color-scheme:dark]" />
                </div>

                {/* Time */}
                {form.date && (
                  <div>
                    <label className="block text-xs text-white/40 mb-2">Время *</label>
                    <div className="grid grid-cols-4 gap-2">
                      {slots.map(slot => (
                        <button type="button" key={slot} onClick={() => setForm(f => ({ ...f, timeSlot: slot }))}
                          className={cn('py-2 text-xs font-medium rounded-lg border transition-all',
                            form.timeSlot === slot
                              ? 'bg-red-600/20 border-red-600/40 text-red-400'
                              : 'bg-white/[0.03] border-white/[0.07] text-white/50 hover:bg-white/[0.07]'
                          )}>
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Services */}
                <div>
                  <label className="block text-xs text-white/40 mb-2">Услуги * (выберите минимум одну)</label>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {services.map(s => (
                      <label key={s.id} className={cn('flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all',
                        form.serviceIds.includes(s.id)
                          ? 'bg-red-600/10 border-red-600/30'
                          : 'bg-white/[0.02] border-white/[0.07] hover:bg-white/[0.04]'
                      )}>
                        <div className="flex items-center gap-3">
                          <input type="checkbox" checked={form.serviceIds.includes(s.id)} onChange={() => toggleService(s.id)} className="accent-red-600" />
                          <span className="text-sm text-white/70">{s.name}</span>
                        </div>
                        <span className="text-xs text-white/40 font-mono">{Number(s.price).toLocaleString('ru')} ₸</span>
                      </label>
                    ))}
                  </div>
                </div>

                {form.serviceIds.length > 0 && (
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                    <span className="text-xs text-white/40">Итого:</span>
                    <span className="font-orbitron text-sm text-white font-semibold">{totalSelected.toLocaleString('ru')} ₸</span>
                  </div>
                )}

                {/* Notes */}
                <div>
                  <label className="block text-xs text-white/40 mb-2">Комментарий</label>
                  <textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} rows={2}
                    placeholder="Опишите проблему или пожелания..."
                    className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 focus:border-red-600/40 focus:outline-none text-sm resize-none" />
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/[0.1] text-white/50 hover:text-white/80 text-sm font-medium transition-all">
                    Отмена
                  </button>
                  <button type="submit" disabled={saving || !cars.length} className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-semibold transition-all">
                    {saving ? 'Запись...' : 'Записаться'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
