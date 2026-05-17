'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Check, X, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'
import { adminApi } from '@/lib/api'
import { cn } from '@/lib/utils'

interface Review {
  id: string
  rating: number
  comment?: string
  isApproved: boolean
  isVisible: boolean
  createdAt: string
  client: { id: string; firstName: string; lastName: string; avatar?: string }
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all')

  const load = async () => {
    setLoading(true)
    try {
      const params: Record<string, unknown> = { limit: 50 }
      if (filter === 'pending') params.isApproved = false
      if (filter === 'approved') params.isApproved = true
      const { data } = await adminApi.getReviews(params)
      setReviews((data as { data: Review[] }).data ?? [])
    } catch {
      toast.error('Не удалось загрузить отзывы')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [filter])

  const update = async (id: string, updates: { isApproved?: boolean; isVisible?: boolean }) => {
    try {
      await adminApi.updateReview(id, updates)
      toast.success('Отзыв обновлён')
      setReviews(r => r.map(x => x.id === id ? { ...x, ...updates } : x))
    } catch { toast.error('Ошибка обновления') }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Отзывы</h1>
        <p className="text-white/40 text-sm">Модерация отзывов клиентов</p>
      </motion.div>

      <div className="flex gap-2">
        {(['all', 'pending', 'approved'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={cn('px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
              filter === f ? 'bg-red-600/20 border border-red-600/30 text-red-400' : 'border border-white/[0.08] text-white/40 hover:text-white/70 hover:bg-white/[0.04]')}>
            {f === 'all' ? 'Все' : f === 'pending' ? 'На модерации' : 'Одобренные'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>
      ) : reviews.length === 0 ? (
        <div className="flex flex-col items-center py-16 gap-2">
          <Star className="w-8 h-8 text-white/15" strokeWidth={1.5} />
          <p className="text-white/35">Отзывов нет</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className={cn('rounded-2xl border p-5 transition-all', r.isApproved ? 'border-white/[0.07] bg-white/[0.02]' : 'border-yellow-400/15 bg-yellow-400/[0.03]')}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-white/40">
                      {r.client.firstName[0]}{r.client.lastName[0]}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/80">{r.client.firstName} {r.client.lastName}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className={cn('w-3 h-3', j < r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/15')} />
                      ))}
                      <span className="text-xs text-white/30 ml-1">{new Date(r.createdAt).toLocaleDateString('ru-RU')}</span>
                    </div>
                    {r.comment && <p className="text-sm text-white/50 mt-2 leading-relaxed">{r.comment}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {!r.isApproved ? (
                    <button onClick={() => update(r.id, { isApproved: true })}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-600/15 border border-green-600/25 text-green-400 text-xs font-medium hover:bg-green-600/25 transition-colors">
                      <Check className="w-3 h-3" /> Одобрить
                    </button>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-green-400/60">
                      <Check className="w-3 h-3" /> Одобрен
                    </span>
                  )}
                  <button onClick={() => update(r.id, { isVisible: !r.isVisible })}
                    className="p-1.5 rounded-lg border border-white/[0.08] text-white/30 hover:text-white/70 hover:bg-white/[0.05] transition-colors">
                    {r.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
