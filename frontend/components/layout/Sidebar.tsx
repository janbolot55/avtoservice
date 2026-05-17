'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Car, CalendarDays, ClipboardList, Bell,
  Settings, LogOut, ChevronLeft, ChevronRight, User,
  Wrench, BarChart3, Users, Package, Star, Shield, Activity,
  MessageSquare, FileText
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { authApi } from '@/lib/api'
import { toast } from 'sonner'
import { cn, getInitials } from '@/lib/utils'

const clientNav = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Главная' },
  { href: '/dashboard/cars', icon: Car, label: 'Мои автомобили' },
  { href: '/dashboard/bookings', icon: CalendarDays, label: 'Записи' },
  { href: '/dashboard/orders', icon: ClipboardList, label: 'История ремонтов' },
  { href: '/dashboard/messages', icon: MessageSquare, label: 'Сообщения' },
  { href: '/dashboard/notifications', icon: Bell, label: 'Уведомления' },
  { href: '/dashboard/profile', icon: User, label: 'Профиль' },
]

const masterNav = [
  { href: '/master', icon: LayoutDashboard, label: 'Рабочий стол' },
  { href: '/master/orders', icon: ClipboardList, label: 'Заказы' },
  { href: '/master/schedule', icon: CalendarDays, label: 'График' },
  { href: '/master/messages', icon: MessageSquare, label: 'Сообщения' },
  { href: '/master/profile', icon: User, label: 'Профиль' },
]

const adminNav = [
  { href: '/admin', icon: LayoutDashboard, label: 'Обзор' },
  { href: '/admin/users', icon: Users, label: 'Пользователи' },
  { href: '/admin/orders', icon: ClipboardList, label: 'Заказы' },
  { href: '/admin/bookings', icon: CalendarDays, label: 'Записи' },
  { href: '/admin/services', icon: Package, label: 'Услуги' },
  { href: '/admin/analytics', icon: BarChart3, label: 'Аналитика' },
  { href: '/admin/reviews', icon: Star, label: 'Отзывы' },
  { href: '/admin/messages', icon: MessageSquare, label: 'Сообщения' },
  { href: '/admin/logs', icon: Activity, label: 'Логи' },
  { href: '/admin/reports', icon: FileText, label: 'Отчёты' },
  { href: '/admin/settings', icon: Settings, label: 'Настройки' },
]

const bottomNav = [
  { href: '/dashboard/settings', icon: Settings, label: 'Настройки' },
]

interface SidebarProps {
  role?: 'CLIENT' | 'MASTER' | 'ADMIN'
}

export function Sidebar({ role = 'CLIENT' }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout, refreshToken } = useAuthStore()

  const navItems = role === 'ADMIN' ? adminNav : role === 'MASTER' ? masterNav : clientNav

  const handleLogout = async () => {
    try {
      if (refreshToken) await authApi.logout(refreshToken)
    } catch {}
    logout()
    toast.success('Вы вышли из системы')
    router.push('/')
  }

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className="relative flex flex-col h-screen bg-[#080808] border-r border-white/[0.06] flex-shrink-0"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 h-16 border-b border-white/[0.06]">
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2.5"
            >
              <div className="relative w-7 h-7 flex items-center justify-center flex-shrink-0">
                <div className="absolute inset-0 bg-red-600 rounded-md opacity-20" />
                <div className="absolute inset-0 border border-red-600/40 rounded-md" />
                <span className="relative font-orbitron font-bold text-[11px] text-red-500">AS</span>
              </div>
              <div>
                <div className="font-display font-bold text-sm text-white">AutoService</div>
                <div className="font-mono text-[9px] text-red-500 tracking-[0.15em]">PRO</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-7 h-7 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/[0.05] transition-all duration-200 flex-shrink-0"
        >
          {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Role Badge */}
      {!collapsed && (
        <div className="px-4 py-3 border-b border-white/[0.04]">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-600/8 border border-red-600/15">
            <Shield className="w-3 h-3 text-red-500" />
            <span className="text-xs font-medium text-red-400">
              {role === 'ADMIN' ? 'Администратор' : role === 'MASTER' ? 'Мастер' : 'Клиент'}
            </span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && item.href !== '/master' && item.href !== '/admin' && pathname.startsWith(item.href))
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: collapsed ? 0 : 2 }}
                className={cn(
                  'relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group',
                  isActive
                    ? 'bg-red-600/12 text-red-400 border border-red-600/20'
                    : 'text-white/40 hover:text-white/80 hover:bg-white/[0.04]'
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-red-500 rounded-r-full shadow-[0_0_8px_rgba(220,20,60,0.6)]" />
                )}
                <item.icon className={cn('w-4 h-4 flex-shrink-0', isActive && 'text-red-500')} strokeWidth={1.75} />
                <AnimatePresence mode="wait">
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="p-3 border-t border-white/[0.06] space-y-1">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/30 hover:text-red-400 hover:bg-red-600/8 transition-all duration-200 group"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" strokeWidth={1.75} />
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium">
                Выйти
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* User info */}
        <div className={cn('flex items-center gap-3 px-3 py-2', collapsed && 'justify-center')}>
          <div className="w-8 h-8 rounded-full bg-red-600/20 border border-red-600/30 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-red-400 font-display">
              {user ? getInitials(user.firstName, user.lastName) : 'U'}
            </span>
          </div>
          <AnimatePresence mode="wait">
            {!collapsed && user && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-w-0">
                <div className="text-sm font-medium text-white/80 truncate">{user.firstName} {user.lastName}</div>
                <div className="text-xs text-white/30 truncate">{user.email}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  )
}
