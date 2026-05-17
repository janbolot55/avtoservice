'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Check, CheckCheck } from 'lucide-react'
import { toast } from 'sonner'
import { userApi } from '@/lib/api'
import { cn } from '@/lib/utils'

const typeIcons: Record<string, string> = {
  BOOKING_CONFIRMED: '📅',
  BOOKING_CANCELLED: '❌',
  ORDER_STATUS_CHANGED: '🔧',
  ORDER_COMPLETED: '✅',
  PAYMENT_RECEIVED: '💳',
  MESSAGE_RECEIVED: '💬',
  REMINDER: '⏰',
  PROMOTION: '🎁',
}

interface Notification {
  id: string
  type: string
  title: string
  body: string
  isRead: boolean
  createdAt: string
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const { data } = await userApi.getNotifications()
      setNotifications((data as { data: Notification[] }).data ?? [])
    } catch {
      toast.error('Не удалось загрузить уведомления')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const markRead = async (id: string) => {
    try {
      await userApi.markNotificationRead(id)
      setNotifications(n => n.map(x => x.id === id ? { ...x, isRead: true } : x))
    } catch {}
  }

  const markAllRead = async () => {
    const unread = notifications.filter(n => !n.isRead)
    await Promise.all(unread.map(n => userApi.markNotificationRead(n.id)))
    setNotifications(n => n.map(x => ({ ...x, isRead: true })))
    toast.success('Все уведомления прочитаны')
  }

  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">Уведомления</h1>
          <p className="text-white/40 text-sm">
            {unreadCount > 0 ? `${unreadCount} непрочитанных` : 'Все прочитаны'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[0.1] text-white/40 hover:text-white/80 hover:bg-white/[0.04] text-xs font-medium transition-all">
            <CheckCheck className="w-3.5 h-3.5" /> Прочитать все
          </button>
        )}
      </motion.div>

      {loading ? (
        <div className="space-y-2">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
      ) : notifications.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-20 gap-3">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center">
            <Bell className="w-7 h-7 text-white/20" strokeWidth={1.5} />
          </div>
          <p className="text-white/50 font-medium">Нет уведомлений</p>
          <p className="text-white/25 text-sm">Здесь будут ваши уведомления</p>
        </motion.div>
      ) : (
        <div className="space-y-2">
          {notifications.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => !n.isRead && markRead(n.id)}
              className={cn(
                'flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer',
                n.isRead
                  ? 'border-white/[0.06] bg-transparent hover:bg-white/[0.02]'
                  : 'border-red-600/15 bg-red-600/[0.04] hover:bg-red-600/[0.06]'
              )}
            >
              <div className="text-xl flex-shrink-0 mt-0.5">{typeIcons[n.type] ?? '🔔'}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={cn('text-sm font-medium', n.isRead ? 'text-white/60' : 'text-white/90')}>{n.title}</p>
                  <span className="text-xs text-white/20 flex-shrink-0">
                    {new Date(n.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-white/35 mt-0.5 leading-relaxed">{n.body}</p>
                <p className="text-xs text-white/20 mt-1">
                  {new Date(n.createdAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}
                </p>
              </div>
              {!n.isRead && (
                <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 mt-2" />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
