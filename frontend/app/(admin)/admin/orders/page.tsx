'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ClipboardList, Search, Wrench, Car, User, ChevronDown, ChevronUp, Save, X } from 'lucide-react'
import { toast } from 'sonner'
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
const STATUS_OPTIONS = Object.keys(statusMap)

interface Order {
  id: string
  orderNumber: string
  status: string
  totalCost: string | number
  laborCost: string | number
  partsCost: string | number
  diagnosis?: string
  workDone?: string
  notes?: string
  createdAt: string
  car: { make: string; model: string; year: number; plateNumber?: string; user: { firstName: string; lastName: string; email: string } }
  master?: { id: string; firstName: string; lastName: string }
  payment?: { status: string; amount: string | number }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [editId, setEditId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({ status: '', diagnosis: '', workDone: '', laborCost: '', partsCost: '', notes: '' })
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = { limit: '50' }
      if (search) params.search = search
      if (statusFilter) params.status = statusFilter
      const { data } = await orderApi.getAll(params)
      setOrders((data as { data: Order[] }).data ?? [])
    } catch {
      toast.error('Не удалось загрузить заказы')
    } finally {
      setLoading(false)
    }
  }, [search, statusFilter])

  useEffect(() => {
    const t = setTimeout(load, 300)
    return () => clearTimeout(t)
  }, [load])

  const openEdit = (o: Order) => {
    setEditId(o.id)
    setEditForm({ status: o.status, diagnosis: o.diagnosis ?? '', workDone: o.workDone ?? '', laborCost: String(Number(o.laborCost)), partsCost: String(Number(o.partsCost)), notes: o.notes ?? '' })
  }

  const handleSave = async () => {
    if (!editId) return
    setSaving(true)
    try {
      await orderApi.update(editId, {
        status: editForm.status,
        diagnosis: editForm.diagnosis || undefined,
        workDone: editForm.workDone || undefined,
        laborCost: editForm.laborCost ? Number(editForm.laborCost) : undefined,
        partsCost: editForm.partsCost ? Number(editForm.partsCost) : undefined,
        notes: editForm.notes || undefined,
      })
      toast.success('Заказ обновлён')
      setEditId(null)
      load()
    } catch {
      toast.error('Ошибка обновления')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Все заказы</h1>
        <p className="text-white/40 text-sm">Управление всеми заказами на ремонт</p>
      </motion.div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-52">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск по номеру заказа..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/25 focus:border-red-600/40 focus:outline-none text-sm" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/60 text-sm focus:border-red-600/40 focus:outline-none">
          <option value="" className="bg-[#1a1a1a]">Все статусы</option>
          {STATUS_OPTIONS.map(s => <option key={s} value={s} className="bg-[#1a1a1a]">{statusMap[s].label}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl" />)}</div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center py-16 gap-2">
          <ClipboardList className="w-8 h-8 text-white/15" strokeWidth={1.5} />
          <p className="text-white/35">Заказы не найдены</p>
        </div>
      ) : (
        <div className="space-y-2">
          {orders.map((o, i) => {
            const st = statusMap[o.status] ?? { label: o.status, color: 'text-white/50', bg: 'bg-white/5 border-white/10' }
            const isOpen = expanded === o.id
            const isEditing = editId === o.id
            return (
              <motion.div key={o.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] overflow-hidden">
                <button onClick={() => setExpanded(isOpen ? null : o.id)} className="w-full flex items-center gap-4 p-4 text-left hover:bg-white/[0.02] transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-orange-600/10 border border-orange-600/15 flex items-center justify-center flex-shrink-0">
                    <Wrench className="w-4 h-4 text-orange-400" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-medium text-white/80">{o.orderNumber}</span>
                      {o.master && (
                        <span className="flex items-center gap-1 text-xs text-white/30">
                          <User className="w-3 h-3" />{o.master.firstName} {o.master.lastName}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/30 mt-0.5">
                      <Car className="w-3 h-3" />
                      <span>{o.car.make} {o.car.model} {o.car.year}</span>
                      <span>· {o.car.user.firstName} {o.car.user.lastName}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full border', st.color, st.bg)}>{st.label}</span>
                    <span className="text-xs text-white/30 font-mono hidden sm:block">{Number(o.totalCost).toLocaleString('ru')} ₸</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-white/25" /> : <ChevronDown className="w-4 h-4 text-white/25" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-white/[0.05] p-4">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div className="grid sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs text-white/40 mb-1.5">Статус</label>
                            <select value={editForm.status} onChange={e => setEditForm(f => ({ ...f, status: e.target.value }))}
                              className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 text-sm focus:border-red-600/40 focus:outline-none">
                              {STATUS_OPTIONS.map(s => <option key={s} value={s} className="bg-[#1a1a1a]">{statusMap[s].label}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs text-white/40 mb-1.5">Работа (₸)</label>
                            <input type="number" value={editForm.laborCost} onChange={e => setEditForm(f => ({ ...f, laborCost: e.target.value }))}
                              className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 text-sm focus:border-red-600/40 focus:outline-none" />
                          </div>
                          <div>
                            <label className="block text-xs text-white/40 mb-1.5">Детали (₸)</label>
                            <input type="number" value={editForm.partsCost} onChange={e => setEditForm(f => ({ ...f, partsCost: e.target.value }))}
                              className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 text-sm focus:border-red-600/40 focus:outline-none" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-white/40 mb-1.5">Диагностика</label>
                          <textarea value={editForm.diagnosis} onChange={e => setEditForm(f => ({ ...f, diagnosis: e.target.value }))} rows={2}
                            className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 text-sm focus:border-red-600/40 focus:outline-none resize-none" />
                        </div>
                        <div>
                          <label className="block text-xs text-white/40 mb-1.5">Выполненные работы</label>
                          <textarea value={editForm.workDone} onChange={e => setEditForm(f => ({ ...f, workDone: e.target.value }))} rows={2}
                            className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 text-sm focus:border-red-600/40 focus:outline-none resize-none" />
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => setEditId(null)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/[0.1] text-white/40 hover:text-white/70 text-sm transition-colors">
                            <X className="w-3.5 h-3.5" /> Отмена
                          </button>
                          <button onClick={handleSave} disabled={saving} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-medium transition-colors">
                            <Save className="w-3.5 h-3.5" /> {saving ? 'Сохранение...' : 'Сохранить'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="grid sm:grid-cols-2 gap-3 text-sm">
                          {o.diagnosis && (
                            <div>
                              <p className="text-xs text-white/30 mb-1 uppercase tracking-wide">Диагностика</p>
                              <p className="text-white/60">{o.diagnosis}</p>
                            </div>
                          )}
                          {o.workDone && (
                            <div>
                              <p className="text-xs text-white/30 mb-1 uppercase tracking-wide">Работы</p>
                              <p className="text-white/60">{o.workDone}</p>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex gap-4 text-xs text-white/40">
                            <span>Работа: <span className="font-mono text-white/60">{Number(o.laborCost).toLocaleString('ru')} ₸</span></span>
                            <span>Детали: <span className="font-mono text-white/60">{Number(o.partsCost).toLocaleString('ru')} ₸</span></span>
                            <span>Итого: <span className="font-mono font-semibold text-white/80">{Number(o.totalCost).toLocaleString('ru')} ₸</span></span>
                          </div>
                          <button onClick={() => openEdit(o)} className="px-3 py-1.5 rounded-lg border border-white/[0.1] text-white/40 hover:text-white/80 hover:bg-white/[0.05] text-xs transition-all">
                            Редактировать
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
