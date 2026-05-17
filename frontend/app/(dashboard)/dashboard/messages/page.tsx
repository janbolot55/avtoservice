'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Send, Search, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/authStore'

interface Message {
  id: string
  from: 'me' | 'other'
  text: string
  time: string
}

interface Chat {
  id: string
  name: string
  role: string
  lastMessage: string
  time: string
  unread: number
  messages: Message[]
}

const mockChats: Chat[] = [
  {
    id: '1',
    name: 'Александр Мастер',
    role: 'Мастер',
    lastMessage: 'Ваш автомобиль готов к выдаче',
    time: '14:32',
    unread: 1,
    messages: [
      { id: '1', from: 'other', text: 'Добрый день! Ваш автомобиль поступил на диагностику.', time: '10:15' },
      { id: '2', from: 'me', text: 'Спасибо, когда будет готов результат?', time: '10:20' },
      { id: '3', from: 'other', text: 'Диагностика займёт около 2 часов. Сообщу как только закончу.', time: '10:22' },
      { id: '4', from: 'other', text: 'Диагностика завершена. Нужна замена тормозных колодок и масла.', time: '12:45' },
      { id: '5', from: 'me', text: 'Хорошо, делайте. Сколько это займёт?', time: '12:50' },
      { id: '6', from: 'other', text: 'Ваш автомобиль готов к выдаче', time: '14:32' },
    ],
  },
  {
    id: '2',
    name: 'Поддержка AutoService',
    role: 'Администратор',
    lastMessage: 'Ваш отзыв принят, спасибо!',
    time: 'Вчера',
    unread: 0,
    messages: [
      { id: '1', from: 'me', text: 'Здравствуйте, хочу оставить отзыв о сервисе.', time: 'Вчера 09:00' },
      { id: '2', from: 'other', text: 'Здравствуйте! Мы рады вашему обращению. Расскажите о вашем опыте.', time: 'Вчера 09:05' },
      { id: '3', from: 'me', text: 'Всё прошло отлично, мастер очень профессиональный!', time: 'Вчера 09:10' },
      { id: '4', from: 'other', text: 'Ваш отзыв принят, спасибо!', time: 'Вчера 09:12' },
    ],
  },
]

export default function ClientMessagesPage() {
  const { user } = useAuthStore()
  const [chats] = useState<Chat[]>(mockChats)
  const [activeChat, setActiveChat] = useState<Chat>(mockChats[0])
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [messages, setMessages] = useState<Record<string, Message[]>>(
    Object.fromEntries(mockChats.map(c => [c.id, c.messages]))
  )

  const filtered = chats.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))

  const send = () => {
    if (!input.trim()) return
    const msg: Message = {
      id: Date.now().toString(),
      from: 'me',
      text: input.trim(),
      time: new Date().toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages(prev => ({ ...prev, [activeChat.id]: [...(prev[activeChat.id] ?? []), msg] }))
    setInput('')
  }

  const chatMessages = messages[activeChat.id] ?? []

  return (
    <div className="h-[calc(100vh-130px)] flex gap-4">
      {/* Sidebar */}
      <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
        className="w-72 flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] flex-shrink-0 overflow-hidden">
        <div className="p-4 border-b border-white/[0.06]">
          <h2 className="font-display font-bold text-lg text-white mb-3">Сообщения</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/25" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск..."
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/70 placeholder-white/20 text-sm focus:border-red-600/40 focus:outline-none" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.map(chat => (
            <button key={chat.id} onClick={() => setActiveChat(chat)}
              className={cn('w-full p-4 text-left border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors',
                activeChat.id === chat.id && 'bg-red-600/[0.06] border-l-2 border-l-red-600/50')}>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-red-600/20 border border-red-600/25 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-red-400">{chat.name[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-sm font-medium text-white/80 truncate">{chat.name}</span>
                    <span className="text-xs text-white/25 flex-shrink-0 ml-2">{chat.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/35 truncate">{chat.lastMessage}</span>
                    {chat.unread > 0 && (
                      <span className="ml-2 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Chat area */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] overflow-hidden">
        {/* Chat header */}
        <div className="flex items-center gap-3 p-4 border-b border-white/[0.06]">
          <div className="w-9 h-9 rounded-full bg-red-600/20 border border-red-600/25 flex items-center justify-center">
            <span className="text-xs font-bold text-red-400">{activeChat.name[0]}</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">{activeChat.name}</div>
            <div className="text-xs text-white/30">{activeChat.role}</div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {chatMessages.length === 0 ? (
            <div className="flex flex-col items-center py-16 gap-3">
              <MessageSquare className="w-10 h-10 text-white/10" strokeWidth={1.5} />
              <p className="text-white/25 text-sm">Нет сообщений</p>
            </div>
          ) : (
            chatMessages.map(msg => (
              <div key={msg.id} className={cn('flex', msg.from === 'me' ? 'justify-end' : 'justify-start')}>
                <div className={cn('max-w-[70%] rounded-2xl px-4 py-2.5 text-sm',
                  msg.from === 'me'
                    ? 'bg-red-600/20 border border-red-600/25 text-white/85 rounded-tr-sm'
                    : 'bg-white/[0.05] border border-white/[0.08] text-white/70 rounded-tl-sm')}>
                  <p>{msg.text}</p>
                  <div className={cn('flex items-center gap-1 mt-1', msg.from === 'me' ? 'justify-end' : 'justify-start')}>
                    <Clock className="w-2.5 h-2.5 text-white/20" />
                    <span className="text-[10px] text-white/25">{msg.time}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/[0.06]">
          <div className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
              placeholder="Введите сообщение..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 text-sm focus:border-red-600/40 focus:outline-none" />
            <button onClick={send} disabled={!input.trim()}
              className="w-10 h-10 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors">
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
