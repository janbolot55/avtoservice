'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Clock, Plus, Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
const SLOTS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']

type SlotStatus = 'available' | 'booked' | 'blocked' | 'off'

function getWeekDates() {
  const today = new Date()
  const mon = new Date(today)
  mon.setDate(today.getDate() - today.getDay() + 1)
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mon)
    d.setDate(mon.getDate() + i)
    return d
  })
}

export default function MasterSchedulePage() {
  const week = getWeekDates()
  const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1

  const [schedule, setSchedule] = useState<Record<string, Record<string, SlotStatus>>>(() => {
    const init: Record<string, Record<string, SlotStatus>> = {}
    week.forEach((d, di) => {
      const key = d.toISOString().slice(0, 10)
      init[key] = {}
      SLOTS.forEach(s => {
        if (di >= 5) init[key][s] = 'off'
        else if (Math.random() > 0.7) init[key][s] = 'booked'
        else init[key][s] = 'available'
      })
    })
    return init
  })

  const toggle = (dateKey: string, slot: string) => {
    setSchedule(prev => {
      const cur = prev[dateKey]?.[slot] ?? 'available'
      const next: SlotStatus = cur === 'available' ? 'blocked' : cur === 'blocked' ? 'available' : cur
      return { ...prev, [dateKey]: { ...prev[dateKey], [slot]: next } }
    })
  }

  const statusColor: Record<SlotStatus, string> = {
    available: 'bg-green-500/15 border-green-500/20 text-green-400 hover:bg-green-500/25 cursor-pointer',
    booked: 'bg-red-600/15 border-red-600/20 text-red-400 cursor-default',
    blocked: 'bg-white/[0.04] border-white/[0.08] text-white/20 hover:bg-white/[0.06] cursor-pointer',
    off: 'bg-transparent border-white/[0.04] text-white/10 cursor-default',
  }

  const statusLabel: Record<SlotStatus, string> = {
    available: 'Свободно',
    booked: 'Записан',
    blocked: 'Заблокировано',
    off: 'Выходной',
  }

  const save = () => toast.success('График сохранён')

  const totalBookings = Object.values(schedule).reduce((acc, day) =>
    acc + Object.values(day).filter(s => s === 'booked').length, 0)
  const totalFree = Object.values(schedule).reduce((acc, day) =>
    acc + Object.values(day).filter(s => s === 'available').length, 0)

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">График работы</h1>
          <p className="text-white/40 text-sm">Управление рабочим расписанием на неделю</p>
        </div>
        <button onClick={save}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded-xl transition-all shadow-[0_0_16px_rgba(220,20,60,0.3)]">
          <Check className="w-4 h-4" />
          Сохранить
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Записей на неделе', value: totalBookings, icon: CalendarDays, color: 'text-red-400' },
          { label: 'Свободных слотов', value: totalFree, icon: Clock, color: 'text-green-400' },
          { label: 'Рабочих дней', value: 5, icon: Plus, color: 'text-blue-400' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="p-4 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
            <s.icon className={`w-4 h-4 mb-2 ${s.color}`} strokeWidth={1.75} />
            <div className="font-orbitron font-bold text-2xl text-white">{s.value}</div>
            <div className="text-xs text-white/40 mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 flex-wrap">
        {Object.entries(statusLabel).map(([k, v]) => (
          <div key={k} className="flex items-center gap-1.5">
            <div className={cn('w-3 h-3 rounded border', statusColor[k as SlotStatus].split(' ').slice(0, 2).join(' '))} />
            <span className="text-xs text-white/40">{v}</span>
          </div>
        ))}
        <span className="text-xs text-white/25 ml-auto">Нажмите на слот чтобы заблокировать/открыть</span>
      </div>

      {/* Schedule grid */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="rounded-2xl border border-white/[0.07] bg-white/[0.02] overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-white/[0.06]">
              <th className="p-3 text-xs text-white/30 font-medium text-left w-16">Время</th>
              {week.map((d, i) => (
                <th key={i} className={cn('p-3 text-xs font-medium text-center', i === todayIdx ? 'text-red-400' : 'text-white/40')}>
                  <div>{DAYS[i]}</div>
                  <div className={cn('font-orbitron text-sm mt-0.5', i === todayIdx ? 'text-red-400' : 'text-white/60')}>
                    {d.getDate()}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SLOTS.map((slot) => (
              <tr key={slot} className="border-b border-white/[0.03] last:border-0">
                <td className="p-2 text-xs text-white/30 font-mono pl-3">{slot}</td>
                {week.map((d, di) => {
                  const dateKey = d.toISOString().slice(0, 10)
                  const status: SlotStatus = schedule[dateKey]?.[slot] ?? 'available'
                  return (
                    <td key={di} className="p-1">
                      <button
                        onClick={() => (status === 'available' || status === 'blocked') && toggle(dateKey, slot)}
                        className={cn('w-full h-8 rounded-lg border text-xs transition-all', statusColor[status])}
                        title={statusLabel[status]}
                      >
                        {status === 'booked' ? <X className="w-3 h-3 mx-auto" /> : null}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
