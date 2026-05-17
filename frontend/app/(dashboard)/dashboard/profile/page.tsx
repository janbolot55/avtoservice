'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, Save, Lock } from 'lucide-react'
import { toast } from 'sonner'
import { userApi } from '@/lib/api'
import { useAuthStore } from '@/store/authStore'

export default function ProfilePage() {
  const { user, updateUser } = useAuthStore()
  const [form, setForm] = useState({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    phone: user?.phone ?? '',
  })
  const [saving, setSaving] = useState(false)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await userApi.updateProfile(form)
      updateUser(form)
      toast.success('Профиль обновлён')
    } catch {
      toast.error('Ошибка обновления профиля')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Профиль</h1>
        <p className="text-white/40 text-sm">Управление личными данными</p>
      </motion.div>

      {/* Avatar */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="flex items-center gap-5 p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <div className="w-16 h-16 rounded-full bg-red-600/20 border-2 border-red-600/30 flex items-center justify-center flex-shrink-0">
          <span className="font-display font-bold text-xl text-red-400">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </span>
        </div>
        <div>
          <p className="font-display font-semibold text-lg text-white">{user?.firstName} {user?.lastName}</p>
          <p className="text-sm text-white/40">{user?.email}</p>
          <p className="text-xs text-white/25 mt-1 flex items-center gap-1">
            <Lock className="w-3 h-3" />
            {user?.role === 'CLIENT' ? 'Клиент' : user?.role === 'MASTER' ? 'Мастер' : 'Администратор'}
          </p>
        </div>
      </motion.div>

      {/* Edit form */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <h2 className="font-display font-semibold text-lg text-white mb-5">Личные данные</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-white/40 mb-1.5">Имя</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
                <input value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-white/40 mb-1.5">Фамилия</label>
              <input value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/40 mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
              <input value={user?.email ?? ''} disabled
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-white/30 text-sm cursor-not-allowed" />
            </div>
            <p className="text-xs text-white/20 mt-1">Email нельзя изменить</p>
          </div>

          <div>
            <label className="block text-xs text-white/40 mb-1.5">Телефон</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
              <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                placeholder="+7 (999) 999-99-99"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 focus:border-red-600/40 focus:outline-none text-sm" />
            </div>
          </div>

          <button type="submit" disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-all shadow-[0_0_20px_rgba(220,20,60,0.3)]">
            <Save className="w-4 h-4" />
            {saving ? 'Сохранение...' : 'Сохранить изменения'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}
