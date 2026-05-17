'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Search, User } from 'lucide-react'
import { messageApi } from '@/lib/api'
import { toast } from 'sonner'

interface Message {
  id: string
  content: string
  createdAt: string
  isRead: boolean
  sender: { id: string; firstName: string; lastName: string; role: string }
  repairOrder: { id: string; orderNumber: string }
}

const roleLabel: Record<string, string> = { CLIENT: 'Клиент', MASTER: 'Мастер', ADMIN: 'Админ' }
const roleColor: Record<string, string> = {
  CLIENT: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  MASTER: 'text-green-400 bg-green-400/10 border-green-400/20',
  ADMIN: 'text-red-400 bg-red-400/10 border-red-400/20',
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    messageApi.getAllMessages({ limit: 50 })
      .then(r => setMessages((r.data as { data: Message[] }).data ?? []))
      .catch(() => toast.error('Не удалось загрузить сообщения'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = messages.filter(m =>
    m.content.toLowerCase().includes(search.toLowerCase()) ||
    m.sender.firstName.toLowerCase().includes(search.toLowerCase()) ||
    m.repairOrder.orderNumber.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">Сообщения</h1>
          <p className="text-white/40 text-sm">Все сообщения платформы</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Поиск по сообщениям..."
            className="pl-9 pr-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/25 focus:border-red-600/40 focus:outline-none text-sm w-64" />
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Всего сообщений', value: messages.length },
          { label: 'Непрочитанных', value: messages.filter(m => !m.isRead).length },
          { label: 'Сегодня', value: messages.filter(m => new Date(m.createdAt).toDateString() === new Date().toDateString()).length },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="p-4 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
            <div className="font-orbitron font-bold text-2xl text-white mb-1">{s.value}</div>
            <div className="text-xs text-white/40">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Messages list */}
      {loading ? (
        <div className="space-y-2">{[...Array(8)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
      ) : filtered.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-20 gap-3">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center">
            <MessageSquare className="w-7 h-7 text-white/20" strokeWidth={1.5} />
          </div>
          <p className="text-white/40">Нет сообщений</p>
        </motion.div>
      ) : (
        <div className="space-y-2">
          {filtered.map((m, i) => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.03] transition-all">
              <div className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-white/40" strokeWidth={1.75} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-sm font-medium text-white/80">{m.sender.firstName} {m.sender.lastName}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md border font-medium ${roleColor[m.sender.role] ?? 'text-white/40'}`}>
                    {roleLabel[m.sender.role] ?? m.sender.role}
                  </span>
                  <span className="font-mono text-xs text-red-400/70">{m.repairOrder.orderNumber}</span>
                  {!m.isRead && <span className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                </div>
                <p className="text-sm text-white/55 truncate">{m.content}</p>
              </div>
              <span className="text-xs text-white/25 flex-shrink-0">
                {new Date(m.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
