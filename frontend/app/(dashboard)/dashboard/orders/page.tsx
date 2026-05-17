'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ClipboardList, Wrench, ChevronDown, ChevronUp, Car, User, DollarSign } from 'lucide-react'
import { toast } from 'sonner'
import { orderApi } from '@/lib/api'
import { cn } from '@/lib/utils'

const statusMap: Record<string, { label: string; color: string; bg: string }> = {
  CREATED: { label: 'Создан', color: 'text-white/50', bg: 'bg-white/5 border-white/10' },
  DIAGNOSED: { label: 'Диагностика', color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/20' },
  IN_REPAIR: { label: 'В ремонте', color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/20' },
  PARTS_ORDERED: { label: 'Заказаны детали', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' },
  READY: { label: 'Готово', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/20' },
  DELIVERED: { label: 'Выдано', color: 'text-white/40', bg: 'bg-white/5 border-white/10' },
  CANCELLED: { label: 'Отменено', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/20' },
}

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
  completedAt?: string
  car: { make: string; model: string; year: number; plateNumber?: string }
  master?: { firstName: string; lastName: string; avatar?: string }
  payment?: { status: string; amount: string | number; paidAmount: string | number }
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await orderApi.getMyOrders({ limit: 50 })
        setOrders((data as { data: Order[] }).data ?? [])
      } catch {
        toast.error('Не удалось загрузить ремонты')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">История ремонтов</h1>
        <p className="text-white/40 text-sm">Все заказы на ремонт и их статусы</p>
      </motion.div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>
      ) : orders.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-20 gap-3">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center">
            <ClipboardList className="w-7 h-7 text-white/20" strokeWidth={1.5} />
          </div>
          <p className="text-white/50 font-medium">Нет ремонтов</p>
          <p className="text-white/25 text-sm">История ремонтов появится здесь</p>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {orders.map((o, i) => {
            const st = statusMap[o.status] ?? { label: o.status, color: 'text-white/50', bg: 'bg-white/5 border-white/10' }
            const isOpen = expanded === o.id
            return (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] overflow-hidden hover:border-white/[0.1] transition-all duration-300"
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : o.id)}
                  className="w-full flex items-start justify-between gap-4 p-5 text-left"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-600/15 border border-orange-600/20 flex items-center justify-center flex-shrink-0">
                      <Wrench className="w-5 h-5 text-orange-400" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-sm font-medium text-white/80">{o.orderNumber}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-white/40">
                        <Car className="w-3 h-3" />
                        <span>{o.car.make} {o.car.model} {o.car.year}</span>
                        {o.car.plateNumber && <span className="font-mono">· {o.car.plateNumber}</span>}
                      </div>
                      <div className="text-xs text-white/25 mt-0.5">
                        {new Date(o.createdAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right">
                      <span className={cn('text-xs font-medium px-2.5 py-1 rounded-full border', st.color, st.bg)}>{st.label}</span>
                      <div className="font-orbitron text-sm text-white/70 mt-1.5">{Number(o.totalCost).toLocaleString('ru')} ₸</div>
                    </div>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-white/30" /> : <ChevronDown className="w-4 h-4 text-white/30" />}
                  </div>
                </button>

                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-white/[0.05] px-5 pb-5"
                  >
                    <div className="pt-4 grid sm:grid-cols-2 gap-4">
                      {o.master && (
                        <InfoBlock label="Мастер" icon={User}>
                          {o.master.firstName} {o.master.lastName}
                        </InfoBlock>
                      )}
                      {o.diagnosis && (
                        <InfoBlock label="Диагностика" icon={ClipboardList}>
                          {o.diagnosis}
                        </InfoBlock>
                      )}
                      {o.workDone && (
                        <InfoBlock label="Выполненные работы" icon={Wrench}>
                          {o.workDone}
                        </InfoBlock>
                      )}
                      {o.notes && (
                        <InfoBlock label="Заметки" icon={ClipboardList}>
                          {o.notes}
                        </InfoBlock>
                      )}
                    </div>

                    {/* Costs */}
                    <div className="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                      <h4 className="text-xs text-white/30 font-medium uppercase tracking-wide mb-3">Стоимость</h4>
                      <CostRow label="Работы" value={Number(o.laborCost)} />
                      <CostRow label="Запчасти" value={Number(o.partsCost)} />
                      <div className="border-t border-white/[0.06] pt-2 mt-2">
                        <CostRow label="Итого" value={Number(o.totalCost)} bold />
                      </div>
                    </div>

                    {/* Payment */}
                    {o.payment && (
                      <div className="mt-3 flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-white/30" strokeWidth={1.75} />
                          <span className="text-sm text-white/50">Оплата</span>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-white/30">
                            {o.payment.status === 'PAID' ? 'Оплачено' : o.payment.status === 'PENDING' ? 'Ожидает оплаты' : o.payment.status}
                          </div>
                          <div className="font-orbitron text-sm text-white/70">{Number(o.payment.paidAmount).toLocaleString('ru')} / {Number(o.payment.amount).toLocaleString('ru')} ₸</div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function InfoBlock({ label, icon: Icon, children }: { label: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-1.5">
        <Icon className="w-3 h-3 text-white/30" strokeWidth={1.75} />
        <span className="text-xs text-white/30 uppercase tracking-wide font-medium">{label}</span>
      </div>
      <p className="text-sm text-white/60 leading-relaxed">{children}</p>
    </div>
  )
}

function CostRow({ label, value, bold }: { label: string; value: number; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={cn('text-sm', bold ? 'text-white/80 font-medium' : 'text-white/40')}>{label}</span>
      <span className={cn('font-mono text-sm', bold ? 'text-white font-semibold' : 'text-white/50')}>{value.toLocaleString('ru')} ₸</span>
    </div>
  )
}
