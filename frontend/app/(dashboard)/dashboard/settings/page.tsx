'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Shield, Moon, Globe, Save } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const notifToggles = [
  { key: 'booking', label: 'Записи и брони', description: 'Подтверждение и отмена записей' },
  { key: 'order', label: 'Обновления заказов', description: 'Изменение статуса ремонта' },
  { key: 'payment', label: 'Оплата', description: 'Счета и чеки об оплате' },
  { key: 'promo', label: 'Акции и скидки', description: 'Специальные предложения' },
]

export default function SettingsPage() {
  const [notifs, setNotifs] = useState<Record<string, boolean>>({
    booking: true, order: true, payment: true, promo: false,
  })
  const [saving, setSaving] = useState(false)

  const toggle = (key: string) => setNotifs(p => ({ ...p, [key]: !p[key] }))

  const save = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 600))
    setSaving(false)
    toast.success('Настройки сохранены')
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Настройки</h1>
        <p className="text-white/40 text-sm">Управление предпочтениями аккаунта</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2 mb-5">
          <Bell className="w-4 h-4 text-red-400" strokeWidth={1.75} />
          <h2 className="font-display font-semibold text-lg text-white">Уведомления</h2>
        </div>
        <div className="space-y-4">
          {notifToggles.map((t, i) => (
            <motion.div key={t.key} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}
              className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/80 font-medium">{t.label}</p>
                <p className="text-xs text-white/35">{t.description}</p>
              </div>
              <button onClick={() => toggle(t.key)}
                className={cn('relative w-10 h-[22px] rounded-full transition-all duration-200', notifs[t.key] ? 'bg-red-600' : 'bg-white/10')}>
                <div className={cn('absolute top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-all duration-200',
                  notifs[t.key] ? 'left-[calc(100%-20px)]' : 'left-0.5')} />
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2 mb-5">
          <Shield className="w-4 h-4 text-red-400" strokeWidth={1.75} />
          <h2 className="font-display font-semibold text-lg text-white">Конфиденциальность</h2>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Показывать профиль мастерам', desc: 'Мастера видят ваши контакты', active: true },
            { label: 'История поиска', desc: 'Сохранять поисковые запросы', active: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <div>
                <p className="text-sm text-white/70">{item.label}</p>
                <p className="text-xs text-white/30">{item.desc}</p>
              </div>
              <div className={cn('w-2 h-2 rounded-full', item.active ? 'bg-green-400' : 'bg-white/20')} />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2 mb-5">
          <Moon className="w-4 h-4 text-red-400" strokeWidth={1.75} />
          <h2 className="font-display font-semibold text-lg text-white">Интерфейс и язык</h2>
        </div>
        <p className="text-xs text-white/35 mb-3">Тема</p>
        <div className="flex gap-3 mb-5">
          {['Тёмная', 'Светлая', 'Авто'].map((theme, i) => (
            <button key={theme} className={cn('flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all',
              i === 0 ? 'border-red-600/30 bg-red-600/10 text-red-400' : 'border-white/[0.08] text-white/40 hover:text-white/60')}>
              {theme}
            </button>
          ))}
        </div>
        <p className="text-xs text-white/35 mb-3">Язык</p>
        <div className="flex gap-3">
          {['Русский', 'Қазақша', 'English'].map((lang, i) => (
            <button key={lang} className={cn('flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all',
              i === 0 ? 'border-red-600/30 bg-red-600/10 text-red-400' : 'border-white/[0.08] text-white/40 hover:text-white/60')}>
              {lang}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <button onClick={save} disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-all shadow-[0_0_20px_rgba(220,20,60,0.3)]">
          <Save className="w-4 h-4" />
          {saving ? 'Сохранение...' : 'Сохранить настройки'}
        </button>
      </motion.div>
    </div>
  )
}
