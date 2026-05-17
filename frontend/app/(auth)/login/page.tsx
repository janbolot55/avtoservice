'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, ArrowRight, LogIn, ChevronRight } from 'lucide-react'
import { toast } from 'sonner'
import { useAuthStore } from '@/store/authStore'
import { authApi } from '@/lib/api'
import type { AxiosError } from 'axios'

interface AuthResponse {
  success: boolean
  data: {
    user: {
      id: string
      email: string
      firstName: string
      lastName: string
      role: 'CLIENT' | 'MASTER' | 'ADMIN'
      avatar?: string
      phone?: string
    }
    accessToken: string
    refreshToken: string
  }
}

const DEMO_ACCOUNTS = [
  { role: 'Клиент', tag: 'CLIENT', email: 'client@autoservice.com', password: 'Client123!' },
  { role: 'Мастер', tag: 'MASTER', email: 'master@autoservice.com', password: 'Master123!' },
  { role: 'Администратор', tag: 'ADMIN', email: 'admin@autoservice.com', password: 'Admin123!' },
]

export default function LoginPage() {
  const router = useRouter()
  const { setAuth } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.email || !form.password) { toast.error('Заполните все поля'); return }
    setLoading(true)
    try {
      const { data } = await authApi.login(form) as { data: AuthResponse }
      setAuth(data.data.user, data.data.accessToken, data.data.refreshToken)
      toast.success(`Добро пожаловать, ${data.data.user.firstName}!`)
      const role = data.data.user.role
      router.push(role === 'ADMIN' ? '/admin' : role === 'MASTER' ? '/master' : '/dashboard')
    } catch (err) {
      const error = err as AxiosError<{ message: string }>
      toast.error(error.response?.data?.message ?? 'Ошибка входа')
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = (email: string, password: string) => setForm({ email, password })

  return (
    <div className="min-h-screen bg-[#060606] flex overflow-hidden">

      {/* ─── Left Panel ─── */}
      <div className="hidden lg:flex w-[480px] flex-shrink-0 relative overflow-hidden flex-col">
        {/* Diagonal stripes */}
        <div className="absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: 'repeating-linear-gradient(60deg, #dc143c, #dc143c 1px, transparent 1px, transparent 40px)' }} />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(160deg, rgba(100,0,20,0.3) 0%, rgba(6,6,6,0.95) 60%)' }} />

        {/* Red orb */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] blur-[120px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.18) 0%, transparent 65%)' }} />

        {/* Right edge glow */}
        <div className="absolute top-0 right-0 bottom-0 w-px"
          style={{ background: 'linear-gradient(180deg, transparent, rgba(220,20,60,0.4) 30%, rgba(220,20,60,0.4) 70%, transparent)' }} />

        {/* Scan line */}
        <motion.div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(220,20,60,0.5) 50%, transparent)' }}
          animate={{ top: ['-2px', '102%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear', repeatDelay: 4 }}
        />

        <div className="relative z-10 flex flex-col h-full p-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 w-fit group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-red-600/15 rounded-xl border border-red-600/30" />
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.2) 0%, transparent 70%)' }} />
              <span className="relative font-orbitron font-bold text-sm text-red-400">AS</span>
            </div>
            <div>
              <div className="font-display font-bold text-lg text-white leading-none">AutoService</div>
              <div className="font-mono text-[9px] text-red-500/70 tracking-[0.3em] uppercase">PRO · v2.0</div>
            </div>
          </Link>

          {/* Main content */}
          <div className="flex-1 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-6 bg-red-600/60" />
                <span className="font-mono text-[9px] text-red-500/60 tracking-[0.3em] uppercase">Авторизация</span>
              </div>
              <h1 className="font-display font-bold text-5xl text-white leading-[1.05] mb-5">
                Войдите<br />в ваш<br />
                <span className="text-gradient-red">кабинет</span>
              </h1>
              <p className="text-white/35 text-sm leading-relaxed max-w-xs">
                Управляйте записями, следите за ремонтом и общайтесь с мастерами в реальном времени.
              </p>
            </motion.div>
          </div>

          {/* Demo accounts */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-px flex-1 bg-white/[0.05]" />
              <span className="font-mono text-[9px] text-white/20 tracking-[0.25em] uppercase">Демо-доступ</span>
              <div className="h-px flex-1 bg-white/[0.05]" />
            </div>
            {DEMO_ACCOUNTS.map((acc, i) => (
              <motion.button
                key={acc.role}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                onClick={() => fillDemo(acc.email, acc.password)}
                className="w-full flex items-center gap-3 p-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-red-600/20 transition-all duration-200 text-left group"
              >
                <div className="w-7 h-7 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-mono text-[8px] text-red-500 font-bold">{acc.tag[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-white/70 group-hover:text-white transition-colors">{acc.role}</div>
                  <div className="font-mono text-[9px] text-white/25 truncate">{acc.email}</div>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-white/15 group-hover:text-red-500 transition-colors" />
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Right Panel ─── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-16 relative">
        {/* Subtle background */}
        <div className="absolute inset-0 bg-[#080808]" />
        <div className="absolute inset-0 bg-grid opacity-[0.12]" />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden mb-10 flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600/15 rounded-xl border border-red-600/30 flex items-center justify-center">
              <span className="font-orbitron font-bold text-xs text-red-400">AS</span>
            </div>
            <span className="font-display font-bold text-white">AutoService PRO</span>
          </div>

          {/* Form header */}
          <div className="mb-10">
            <div className="font-mono text-[9px] text-red-500/50 tracking-[0.35em] uppercase mb-3">SYSTEM · LOGIN</div>
            <h2 className="font-display font-bold text-[2.2rem] text-white leading-none mb-3">Вход</h2>
            <p className="text-white/35 text-sm">
              Нет аккаунта?{' '}
              <Link href="/register" className="text-red-400 hover:text-red-300 transition-colors font-medium">
                Зарегистрируйтесь
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="group">
              <label className="block font-mono text-[9px] text-white/35 tracking-[0.25em] uppercase mb-2">Email</label>
              <div className="relative">
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-white/15 focus:border-red-600/50 focus:bg-white/[0.05] focus:outline-none focus:ring-1 focus:ring-red-600/20 transition-all duration-200 text-sm font-mono"
                  required
                />
                <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl bg-red-600/0 group-focus-within:bg-red-600/60 transition-all duration-300" />
              </div>
            </div>

            {/* Password */}
            <div className="group">
              <label className="block font-mono text-[9px] text-white/35 tracking-[0.25em] uppercase mb-2">Пароль</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  placeholder="••••••••"
                  className="w-full px-4 py-3.5 pr-12 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-white/15 focus:border-red-600/50 focus:bg-white/[0.05] focus:outline-none focus:ring-1 focus:ring-red-600/20 transition-all duration-200 text-sm font-mono"
                  required
                />
                <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl bg-red-600/0 group-focus-within:bg-red-600/60 transition-all duration-300" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex justify-end mt-2">
                <Link href="/forgot-password" className="font-mono text-[9px] text-white/25 hover:text-white/50 tracking-[0.15em] transition-colors">
                  Забыли пароль?
                </Link>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 45px rgba(220,20,60,0.5)' }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-4 bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 text-sm relative overflow-hidden group mt-2"
              style={{ boxShadow: '0 0 25px rgba(220,20,60,0.3)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="relative z-10 w-4 h-4" />
                  <span className="relative z-10">Войти в систему</span>
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </motion.button>
          </form>

          {/* Mobile demo */}
          <div className="lg:hidden mt-8 pt-6 border-t border-white/[0.06] space-y-2">
            <p className="font-mono text-[9px] text-white/20 tracking-[0.25em] uppercase mb-3">Демо-аккаунты</p>
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.role}
                onClick={() => fillDemo(acc.email, acc.password)}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05] transition-all text-left"
              >
                <div>
                  <div className="text-xs font-medium text-white/70">{acc.role}</div>
                  <div className="font-mono text-[9px] text-white/25">{acc.email}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/20" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
