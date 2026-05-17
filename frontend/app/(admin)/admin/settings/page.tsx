'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Bell, Shield, Mail, Clock, DollarSign, Save, Database } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export default function AdminSettingsPage() {
  const [general, setGeneral] = useState({ name: 'AutoService PRO', phone: '+7 (999) 000-00-00', address: 'г. Алматы, ул. Абая 1' })
  const [work, setWork] = useState({ startTime: '08:00', endTime: '20:00', slotDuration: '60', maxBookingsPerSlot: '4' })
  const [prices, setPrices] = useState({ currency: '₸', vatRate: '12', minOrderAmount: '5000' })
  const [notif, setNotif] = useState({ emailEnabled: true, smsEnabled: false, adminEmail: 'admin@autoservice.com' })
  const [saving, setSaving] = useState(false)

  const save = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setSaving(false)
    toast.success('Настройки системы сохранены')
  }

  const inp = 'w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm'

  return (
    <div className="space-y-6 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Настройки системы</h1>
        <p className="text-white/40 text-sm">Конфигурация платформы AutoService PRO</p>
      </motion.div>

      {/* General */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2 mb-5">
          <Settings className="w-4 h-4 text-red-400" strokeWidth={1.75} />
          <h2 className="font-display font-semibold text-lg text-white">Общая информация</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-white/40 mb-1.5">Название сервиса</label>
            <input value={general.name} onChange={e => setGeneral(g => ({ ...g, name: e.target.value }))} className={inp} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-white/40 mb-1.5">Телефон</label>
              <input value={general.phone} onChange={e => setGeneral(g => ({ ...g, phone: e.target.value }))} className={inp} />
            </div>
            <div>
              <label className="block text-xs text-white/40 mb-1.5">Адрес</label>
              <input value={general.address} onChange={e => setGeneral(g => ({ ...g, address: e.target.value }))} className={inp} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Working hours */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2 mb-5">
          <Clock className="w-4 h-4 text-red-400" strokeWidth={1.75} />
          <h2 className="font-display font-semibold text-lg text-white">График работы</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-white/40 mb-1.5">Начало работы</label>
            <input type="time" value={work.startTime} onChange={e => setWork(w => ({ ...w, startTime: e.target.value }))} className={inp} />
          </div>
          <div>
            <label className="block text-xs text-white/40 mb-1.5">Конец работы</label>
            <input type="time" value={work.endTime} onChange={e => setWork(w => ({ ...w, endTime: e.target.value }))} className={inp} />
          </div>
          <div>
            <label className="block text-xs text-white/40 mb-1.5">Длительность слота (мин)</label>
            <select value={work.slotDuration} onChange={e => setWork(w => ({ ...w, slotDuration: e.target.value }))}
              className={inp}>
              {['30', '60', '90', '120'].map(v => <option key={v} value={v}>{v} мин</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-white/40 mb-1.5">Макс. записей на слот</label>
            <input type="number" min={1} max={20} value={work.maxBookingsPerSlot}
              onChange={e => setWork(w => ({ ...w, maxBookingsPerSlot: e.target.value }))} className={inp} />
          </div>
        </div>
      </motion.div>

      {/* Pricing */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2 mb-5">
          <DollarSign className="w-4 h-4 text-red-400" strokeWidth={1.75} />
          <h2 className="font-display font-semibold text-lg text-white">Финансы</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-white/40 mb-1.5">Валюта</label>
            <select value={prices.currency} onChange={e => setPrices(p => ({ ...p, currency: e.target.value }))} className={inp}>
              {['₸', '₽', '$', '€'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-white/40 mb-1.5">НДС (%)</label>
            <input type="number" min={0} max={100} value={prices.vatRate}
              onChange={e => setPrices(p => ({ ...p, vatRate: e.target.value }))} className={inp} />
          </div>
          <div>
            <label className="block text-xs text-white/40 mb-1.5">Мин. сумма заказа</label>
            <input type="number" min={0} value={prices.minOrderAmount}
              onChange={e => setPrices(p => ({ ...p, minOrderAmount: e.target.value }))} className={inp} />
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2 mb-5">
          <Bell className="w-4 h-4 text-red-400" strokeWidth={1.75} />
          <h2 className="font-display font-semibold text-lg text-white">Уведомления</h2>
        </div>
        <div className="space-y-4">
          {[
            { key: 'emailEnabled', label: 'Email уведомления', desc: 'Отправка писем клиентам' },
            { key: 'smsEnabled', label: 'SMS уведомления', desc: 'Отправка SMS (требует интеграции)' },
          ].map(item => (
            <div key={item.key} className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/80 font-medium">{item.label}</p>
                <p className="text-xs text-white/35">{item.desc}</p>
              </div>
              <button
                onClick={() => setNotif(n => ({ ...n, [item.key]: !n[item.key as keyof typeof notif] }))}
                className={cn('relative w-10 h-[22px] rounded-full transition-all duration-200',
                  notif[item.key as keyof typeof notif] ? 'bg-red-600' : 'bg-white/10')}>
                <div className={cn('absolute top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-all duration-200',
                  notif[item.key as keyof typeof notif] ? 'left-[calc(100%-20px)]' : 'left-0.5')} />
              </button>
            </div>
          ))}
          <div>
            <label className="block text-xs text-white/40 mb-1.5">Email администратора</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
              <input value={notif.adminEmail} onChange={e => setNotif(n => ({ ...n, adminEmail: e.target.value }))}
                className={`${inp} pl-9`} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Security */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2 mb-5">
          <Shield className="w-4 h-4 text-red-400" strokeWidth={1.75} />
          <h2 className="font-display font-semibold text-lg text-white">Безопасность</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { label: 'Rate Limiting', value: '100 req/15мин', status: 'active' },
            { label: 'CORS защита', value: 'localhost:3000', status: 'active' },
            { label: 'JWT токены', value: '15мин / 7 дней', status: 'active' },
            { label: 'Bcrypt хеш', value: 'rounds: 12', status: 'active' },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <div>
                <p className="text-sm text-white/70 font-medium">{item.label}</p>
                <p className="text-xs text-white/30 font-mono">{item.value}</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-green-400" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* DB info */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.01] flex items-center gap-3">
        <Database className="w-4 h-4 text-white/30" strokeWidth={1.75} />
        <div className="flex-1">
          <p className="text-sm text-white/50">База данных</p>
          <p className="text-xs text-white/25 font-mono">PostgreSQL 16 · Prisma ORM · autoservice_db</p>
        </div>
        <div className="w-2 h-2 rounded-full bg-green-400" />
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
