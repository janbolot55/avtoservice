'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, Send, ArrowLeft } from 'lucide-react'
import { messageApi } from '@/lib/api'
import { useAuthStore } from '@/store/authStore'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface Message {
  id: string
  content: string
  createdAt: string
  sender: { id: string; firstName: string; lastName: string; role: string }
}

interface Conversation {
  id: string
  orderNumber: string
  status: string
  car: { make: string; model: string; year: number; user: { firstName: string; lastName: string } }
  messages: Message[]
  _count: { messages: number }
}

export default function MasterMessagesPage() {
  const { user } = useAuthStore()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selected, setSelected] = useState<Conversation | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messageApi.getConversations()
      .then(r => setConversations((r.data as { data: Conversation[] }).data ?? []))
      .catch(() => toast.error('Не удалось загрузить чаты'))
      .finally(() => setLoading(false))
  }, [])

  const openConversation = async (conv: Conversation) => {
    setSelected(conv)
    try {
      const r = await messageApi.getOrderMessages(conv.id)
      setMessages((r.data as { data: Message[] }).data ?? [])
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
    } catch { toast.error('Ошибка загрузки сообщений') }
  }

  const send = async () => {
    if (!text.trim() || !selected) return
    setSending(true)
    try {
      const r = await messageApi.sendMessage(selected.id, text.trim())
      setMessages(m => [...m, (r.data as { data: Message }).data])
      setText('')
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
    } catch { toast.error('Ошибка отправки') } finally { setSending(false) }
  }

  return (
    <div className="h-[calc(100vh-5rem)] flex gap-4">
      <div className={cn('flex flex-col w-72 flex-shrink-0', selected && 'hidden md:flex')}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <h1 className="font-display font-bold text-2xl text-white">Сообщения</h1>
          <p className="text-white/40 text-sm">Чаты с клиентами</p>
        </motion.div>

        {loading ? (
          <div className="space-y-2">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}</div>
        ) : conversations.length === 0 ? (
          <div className="flex flex-col items-center py-16 gap-3">
            <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-white/20" strokeWidth={1.5} />
            </div>
            <p className="text-white/40 text-sm text-center">Нет активных диалогов</p>
          </div>
        ) : (
          <div className="space-y-2 overflow-y-auto flex-1">
            {conversations.map((c, i) => (
              <motion.button key={c.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                onClick={() => openConversation(c)}
                className={cn('w-full text-left p-3.5 rounded-xl border transition-all',
                  selected?.id === c.id
                    ? 'border-red-600/25 bg-red-600/8'
                    : 'border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04]')}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-mono text-xs text-red-400">{c.orderNumber}</span>
                  {c._count.messages > 0 && (
                    <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center font-bold">
                      {c._count.messages}
                    </span>
                  )}
                </div>
                <p className="text-sm text-white/70 mb-0.5">{c.car.user.firstName} {c.car.user.lastName}</p>
                <p className="text-xs text-white/35">{c.car.make} {c.car.model} {c.car.year}</p>
                {c.messages[0] && <p className="text-xs text-white/25 truncate mt-1">{c.messages[0].content}</p>}
              </motion.button>
            ))}
          </div>
        )}
      </div>

      <div className={cn('flex-1 flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.01] overflow-hidden', !selected && 'hidden md:flex')}>
        {!selected ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center">
              <MessageSquare className="w-7 h-7 text-white/20" strokeWidth={1.5} />
            </div>
            <p className="text-white/40 font-medium">Выберите диалог</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 p-4 border-b border-white/[0.06]">
              <button onClick={() => setSelected(null)} className="md:hidden w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center">
                <ArrowLeft className="w-4 h-4 text-white/50" />
              </button>
              <div>
                <div className="font-mono text-sm text-red-400">{selected.orderNumber}</div>
                <div className="text-xs text-white/40">{selected.car.user.firstName} · {selected.car.make} {selected.car.model}</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <AnimatePresence initial={false}>
                {messages.map(m => {
                  const isMe = m.sender.id === user?.id
                  return (
                    <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      className={cn('flex', isMe ? 'justify-end' : 'justify-start')}>
                      <div className={cn('max-w-[75%] px-4 py-2.5 rounded-2xl text-sm',
                        isMe
                          ? 'bg-red-600/20 border border-red-600/20 text-white/90 rounded-br-sm'
                          : 'bg-white/[0.05] border border-white/[0.08] text-white/70 rounded-bl-sm')}>
                        {!isMe && <p className="text-xs font-medium text-red-400 mb-1">{m.sender.firstName}</p>}
                        <p>{m.content}</p>
                        <p className={cn('text-[10px] mt-1', isMe ? 'text-white/30 text-right' : 'text-white/25')}>
                          {new Date(m.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
              <div ref={bottomRef} />
            </div>

            <div className="p-4 border-t border-white/[0.06]">
              <div className="flex gap-2">
                <input value={text} onChange={e => setText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
                  placeholder="Написать клиенту..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 focus:border-red-600/40 focus:outline-none text-sm" />
                <button onClick={send} disabled={!text.trim() || sending}
                  className="w-10 h-10 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-40 flex items-center justify-center transition-all shadow-[0_0_16px_rgba(220,20,60,0.3)]">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
