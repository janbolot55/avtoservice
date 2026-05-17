'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Users, Search, Shield, Car, CalendarDays, MoreVertical } from 'lucide-react'
import { toast } from 'sonner'
import { adminApi } from '@/lib/api'
import { cn } from '@/lib/utils'

const roleMap: Record<string, { label: string; color: string }> = {
  CLIENT: { label: 'Клиент', color: 'text-blue-400' },
  MASTER: { label: 'Мастер', color: 'text-orange-400' },
  ADMIN: { label: 'Администратор', color: 'text-red-400' },
}

interface User {
  id: string
  email: string
  phone?: string
  firstName: string
  lastName: string
  role: 'CLIENT' | 'MASTER' | 'ADMIN'
  isActive: boolean
  isVerified: boolean
  createdAt: string
  _count: { bookings: number; cars: number }
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = { limit: '50' }
      if (search) params.search = search
      if (roleFilter) params.role = roleFilter
      const { data } = await adminApi.getUsers(params)
      setUsers((data as { data: User[] }).data ?? [])
    } catch {
      toast.error('Не удалось загрузить пользователей')
    } finally {
      setLoading(false)
    }
  }, [search, roleFilter])

  useEffect(() => {
    const t = setTimeout(load, 300)
    return () => clearTimeout(t)
  }, [load])

  const toggleStatus = async (id: string, isActive: boolean) => {
    try {
      await adminApi.updateUserStatus(id, !isActive)
      toast.success(!isActive ? 'Пользователь активирован' : 'Пользователь заблокирован')
      setUsers(u => u.map(x => x.id === id ? { ...x, isActive: !isActive } : x))
      setOpenMenu(null)
    } catch { toast.error('Ошибка обновления') }
  }

  const changeRole = async (id: string, role: string) => {
    try {
      await adminApi.updateUserRole(id, role)
      toast.success('Роль изменена')
      setUsers(u => u.map(x => x.id === id ? { ...x, role: role as User['role'] } : x))
      setOpenMenu(null)
    } catch { toast.error('Ошибка изменения роли') }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Пользователи</h1>
        <p className="text-white/40 text-sm">Управление учётными записями</p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-52">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Поиск по имени или email..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/25 focus:border-red-600/40 focus:outline-none text-sm"
          />
        </div>
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/60 text-sm focus:border-red-600/40 focus:outline-none">
          <option value="" className="bg-[#1a1a1a]">Все роли</option>
          <option value="CLIENT" className="bg-[#1a1a1a]">Клиенты</option>
          <option value="MASTER" className="bg-[#1a1a1a]">Мастера</option>
          <option value="ADMIN" className="bg-[#1a1a1a]">Администраторы</option>
        </select>
      </div>

      {loading ? (
        <div className="space-y-2">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
      ) : users.length === 0 ? (
        <div className="flex flex-col items-center py-16 gap-2">
          <Users className="w-8 h-8 text-white/15" strokeWidth={1.5} />
          <p className="text-white/35">Пользователи не найдены</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/[0.07] overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-4 py-2.5 border-b border-white/[0.05] bg-white/[0.01]">
            {['Пользователь', 'Роль', 'Авто', 'Записи', ''].map((h, i) => (
              <span key={i} className="text-xs text-white/25 font-medium uppercase tracking-wide">{h}</span>
            ))}
          </div>
          <div className="divide-y divide-white/[0.04]">
            {users.map((u, i) => {
              const r = roleMap[u.role] ?? { label: u.role, color: 'text-white/50' }
              return (
                <motion.div key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className={cn('grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center px-4 py-3 hover:bg-white/[0.02] transition-colors', !u.isActive && 'opacity-50')}>
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-white/40 font-display">
                        {u.firstName[0]}{u.lastName[0]}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white/80 truncate">{u.firstName} {u.lastName}</p>
                      <p className="text-xs text-white/30 truncate">{u.email}</p>
                    </div>
                  </div>
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] whitespace-nowrap', r.color)}>
                    {r.label}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-white/30">
                    <Car className="w-3 h-3" />
                    <span>{u._count.cars}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-white/30">
                    <CalendarDays className="w-3 h-3" />
                    <span>{u._count.bookings}</span>
                  </div>
                  <div className="relative">
                    <button onClick={() => setOpenMenu(openMenu === u.id ? null : u.id)}
                      className="p-1.5 rounded-lg hover:bg-white/[0.07] text-white/25 hover:text-white/60 transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {openMenu === u.id && (
                      <div className="absolute right-0 top-full mt-1 z-10 w-44 rounded-xl border border-white/[0.1] bg-[#141414] shadow-xl overflow-hidden">
                        <button onClick={() => toggleStatus(u.id, u.isActive)}
                          className="w-full text-left px-3 py-2.5 text-sm text-white/60 hover:bg-white/[0.05] hover:text-white/90 transition-colors">
                          {u.isActive ? 'Заблокировать' : 'Активировать'}
                        </button>
                        {u.role !== 'ADMIN' && (
                          <button onClick={() => changeRole(u.id, u.role === 'CLIENT' ? 'MASTER' : 'CLIENT')}
                            className="w-full text-left px-3 py-2.5 text-sm text-white/60 hover:bg-white/[0.05] hover:text-white/90 transition-colors border-t border-white/[0.05]">
                            Сделать {u.role === 'CLIENT' ? 'мастером' : 'клиентом'}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
