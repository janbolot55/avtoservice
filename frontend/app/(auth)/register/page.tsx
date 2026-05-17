'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, UserPlus, CheckCircle, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import { useAuthStore } from '@/store/authStore'
import { authApi } from '@/lib/api'
import type { AxiosError } from 'axios'

interface AuthResponse {
  success: boolean
  data: {
    user: { id: string; email: string; firstName: string; lastName: string; role: 'CLIENT' | 'MASTER' | 'ADMIN'; avatar?: string; phone?: string }
    accessToken: string
    refreshToken: string
  }
}

const perks = [
  { text: 'Онлайн запись на сервис 24/7', code: 'FEAT_01' },
  { text: 'Отслеживание статуса ремонта', code: 'FEAT_02' },
  { text: 'История обслуживания автомобиля', code: 'FEAT_03' },
  { text: 'Фотоотчёты от мастеров', code: 'FEAT_04' },
  { text: 'Цифровые чеки и гарантии', code: 'FEAT_05' },
]

export default function RegisterPage() {
  const router = useRouter()
  const { setAuth } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '' })

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password.length < 8) { toast.error('Пароль должен быть не менее 8 символов'); return }
    setLoading(true)
    try {
      const { data } = await authApi.register(form) as { data: AuthResponse }
      setAuth(data.data.user, data.data.accessToken, data.data.refreshToken)
      toast.success('Добро пожаловать! Аккаунт создан.')
      router.push('/dashboard')
    } catch (err) {
      const error = err as AxiosError<{ message: string }>
      toast.error(error.response?.data?.message ?? 'Ошибка регистрации')
    } finally {
      setLoading(false)
    }
  }

  const strength = Math.min(4, Math.floor(form.password.length / 2))

  return (
    <div className="min-h-screen bg-[#060606] flex overflow-hidden">

      {/* ─── Left Panel ─── */}
      <div className="hidden lg:flex w-[480px] flex-shrink-0 relative overflow-hidden flex-col">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'repeating-linear-gradient(-60deg, #dc143c, #dc143c 1px, transparent 1px, transparent 45px)' }} />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(160deg, rgba(6,6,6,0.9) 0%, rgba(80,0,15,0.25) 60%, rgba(6,6,6,0.95) 100%)' }} />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] blur-[130px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.16) 0%, transparent 65%)' }} />

        {/* Right edge */}
        <div className="absolute top-0 right-0 bottom-0 w-px"
          style={{ background: 'linear-gradient(180deg, transparent, rgba(220,20,60,0.35) 30%, rgba(220,20,60,0.35) 70%, transparent)' }} />

        {/* Scan line */}
        <motion.div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(220,20,60,0.45) 50%, transparent)' }}
          animate={{ top: ['-2px', '102%'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear', repeatDelay: 5 }}
        />

        <div className="relative z-10 flex flex-col h-full p-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 w-fit group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-red-600/15 rounded-xl border border-red-600/30" />
              <span className="relative font-orbitron font-bold text-sm text-red-400">AS</span>
            </div>
            <div>
              <div className="font-display font-bold text-lg text-white leading-none">AutoService</div>
              <div className="font-mono text-[9px] text-red-500/70 tracking-[0.3em] uppercase">PRO · v2.0</div>
            </div>
          </Link>

          {/* Main text */}
          <div className="flex-1 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-6 bg-red-600/60" />
                <span className="font-mono text-[9px] text-red-500/60 tracking-[0.3em] uppercase">Регистрация</span>
              </div>
              <h1 className="font-display font-bold text-5xl text-white leading-[1.05] mb-8">
                Создайте<br />
                <span className="text-gradient-red">бесплатный</span><br />
                аккаунт
              </h1>

              {/* Feature list */}
              <div className="space-y-3">
                {perks.map((perk, i) => (
                  <motion.div
                    key={perk.code}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-5 h-5 rounded-md bg-red-600/10 border border-red-600/20 flex items-center justify-center flex-shrink-0 group-hover:bg-red-600/15 transition-all">
                      <CheckCircle className="w-3 h-3 text-red-500" />
                    </div>
                    <span className="text-sm text-white/50 group-hover:text-white/70 transition-colors">{perk.text}</span>
                    <span className="ml-auto font-mono text-[8px] text-white/15 tracking-wider">{perk.code}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
          >
            <div className="flex items-center gap-3">
              <div className="font-orbitron font-bold text-2xl text-white">8,000+</div>
              <div className="text-sm text-white/40 leading-tight">клиентов уже<br />используют платформу</div>
              <div className="ml-auto flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="font-mono text-[8px] text-green-500/60">LIVE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── Right Panel ─── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-16 overflow-y-auto relative">
        <div className="absolute inset-0 bg-[#080808]" />
        <div className="absolute inset-0 bg-grid opacity-[0.12]" />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md py-8"
        >
          {/* Mobile logo */}
          <div className="lg:hidden mb-8 flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600/15 rounded-xl border border-red-600/30 flex items-center justify-center">
              <span className="font-orbitron font-bold text-xs text-red-400">AS</span>
            </div>
            <span className="font-display font-bold text-white">AutoService PRO</span>
          </div>

          <div className="mb-8">
            <div className="font-mono text-[9px] text-red-500/50 tracking-[0.35em] uppercase mb-3">SYSTEM · REGISTER</div>
            <h2 className="font-display font-bold text-[2.2rem] text-white leading-none mb-3">Регистрация</h2>
            <p className="text-white/35 text-sm">
              Уже есть аккаунт?{' '}
              <Link href="/login" className="text-red-400 hover:text-red-300 transition-colors font-medium">
                Войти
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              {([
                { key: 'firstName' as const, label: 'Имя', placeholder: 'Иван' },
                { key: 'lastName' as const, label: 'Фамилия', placeholder: 'Петров' },
              ]).map(({ key, label, placeholder }) => (
                <div key={key} className="group">
                  <label className="block font-mono text-[9px] text-white/35 tracking-[0.22em] uppercase mb-2">{label}</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={form[key]}
                      onChange={set(key)}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-white/15 focus:border-red-600/50 focus:bg-white/[0.05] focus:outline-none focus:ring-1 focus:ring-red-600/20 transition-all text-sm"
                      required
                    />
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl bg-red-600/0 group-focus-within:bg-red-600/60 transition-all duration-300" />
                  </div>
                </div>
              ))}
            </div>

            {/* Email */}
            <div className="group">
              <label className="block font-mono text-[9px] text-white/35 tracking-[0.22em] uppercase mb-2">Email</label>
              <div className="relative">
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-white/15 focus:border-red-600/50 focus:bg-white/[0.05] focus:outline-none focus:ring-1 focus:ring-red-600/20 transition-all text-sm"
                  required
                />
                <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl bg-red-600/0 group-focus-within:bg-red-600/60 transition-all duration-300" />
              </div>
            </div>

            {/* Phone */}
            <div className="group">
              <label className="block font-mono text-[9px] text-white/35 tracking-[0.22em] uppercase mb-2">
                Телефон <span className="text-white/15">(необязательно)</span>
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  placeholder="+7 900 000 00 00"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-white/15 focus:border-red-600/50 focus:bg-white/[0.05] focus:outline-none focus:ring-1 focus:ring-red-600/20 transition-all text-sm"
                />
                <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl bg-red-600/0 group-focus-within:bg-red-600/60 transition-all duration-300" />
              </div>
            </div>

            {/* Password */}
            <div className="group">
              <label className="block font-mono text-[9px] text-white/35 tracking-[0.22em] uppercase mb-2">Пароль</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
                  placeholder="Минимум 8 символов"
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-white/15 focus:border-red-600/50 focus:bg-white/[0.05] focus:outline-none focus:ring-1 focus:ring-red-600/20 transition-all text-sm"
                  minLength={8}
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

              {/* Strength bars */}
              <div className="mt-2.5">
                <div className="flex gap-1 mb-1">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="h-1 flex-1 rounded-full transition-all duration-400"
                      style={{
                        background: i < strength
                          ? strength <= 1 ? '#dc143c' : strength <= 2 ? '#f59e0b' : '#22c55e'
                          : 'rgba(255,255,255,0.06)',
                      }}
                    />
                  ))}
                </div>
                <div className="font-mono text-[8px] text-white/20 tracking-wider">
                  POWER_LEVEL: {['—', 'LOW', 'MED', 'HIGH', 'MAX'][strength]}
                </div>
              </div>
            </div>

            {/* Terms */}
            <p className="text-xs text-white/25 leading-relaxed pt-1">
              Регистрируясь, вы соглашаетесь с{' '}
              <Link href="/terms" className="text-white/40 hover:text-white/60 underline">условиями</Link>
              {' '}и{' '}
              <Link href="/privacy" className="text-white/40 hover:text-white/60 underline">политикой конфиденциальности</Link>.
            </p>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 45px rgba(220,20,60,0.5)' }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-4 bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 text-sm relative overflow-hidden group"
              style={{ boxShadow: '0 0 25px rgba(220,20,60,0.3)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="relative z-10 w-4 h-4" />
                  <span className="relative z-10">Создать аккаунт</span>
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
