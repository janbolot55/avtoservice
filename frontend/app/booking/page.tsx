'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/home/Footer'
import { CheckCircle, ArrowRight, ArrowLeft, Calendar, Clock, Car, Wrench, User, Phone, Mail } from 'lucide-react'
import { toast } from 'sonner'

const services = [
  { id: '1', name: 'Компьютерная диагностика', price: 1500, duration: 30 },
  { id: '2', name: 'Замена масла и ТО', price: 1800, duration: 45 },
  { id: '3', name: 'Ремонт тормозов', price: 5500, duration: 120 },
  { id: '4', name: 'Ремонт двигателя', price: 8000, duration: 240 },
  { id: '5', name: 'Электрика', price: 3500, duration: 90 },
  { id: '6', name: 'Ходовая часть', price: 7000, duration: 180 },
]

const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']

const steps = ['Услуга', 'Дата и время', 'Данные', 'Подтверждение']

function getNext7Days() {
  return Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i + 1)
    return d
  })
}

export default function BookingPage() {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string[]>([])
  const [date, setDate] = useState<Date | null>(null)
  const [time, setTime] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', email: '', make: '', model: '', year: '' })
  const [done, setDone] = useState(false)

  const days = getNext7Days()
  const chosenServices = services.filter(s => selected.includes(s.id))
  const total = chosenServices.reduce((a, s) => a + s.price, 0)

  const next = () => {
    if (step === 0 && selected.length === 0) { toast.error('Выберите хотя бы одну услугу'); return }
    if (step === 1 && (!date || !time)) { toast.error('Выберите дату и время'); return }
    if (step === 2 && (!form.name || !form.phone)) { toast.error('Заполните обязательные поля'); return }
    if (step === 3) { setDone(true); return }
    setStep(s => s + 1)
  }

  if (done) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center px-6">
        <Navbar />
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center max-w-lg">
          <div className="relative w-24 h-24 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full bg-green-500/20 animate-ping" />
            <div className="relative w-24 h-24 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-400" />
            </div>
          </div>
          <h1 className="font-display font-bold text-4xl text-white mb-4">Запись создана!</h1>
          <p className="text-white/40 text-lg mb-4">
            {date?.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })} в {time}
          </p>
          <p className="text-white/30 text-sm mb-10">Мы свяжемся с вами для подтверждения</p>
          <div className="flex gap-3 justify-center">
            <Link href="/">
              <button className="px-6 py-3 border border-white/[0.1] rounded-xl text-white/60 hover:text-white text-sm font-medium transition-all">На главную</button>
            </Link>
            <Link href="/login">
              <button className="px-6 py-3 bg-red-600 hover:bg-red-500 rounded-xl text-white text-sm font-semibold transition-all shadow-[0_0_20px_rgba(220,20,60,0.3)]">Личный кабинет</button>
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#080808]">
      <div className="fixed inset-0 bg-grid opacity-25 pointer-events-none" />
      <Navbar />

      <div className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        {/* Progress */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="font-display font-bold text-4xl text-white mb-8">Онлайн запись</h1>
          <div className="flex items-center gap-0">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-300 ${
                    i < step ? 'bg-green-500 border-green-400 text-white' :
                    i === step ? 'bg-red-600 border-red-500 text-white shadow-[0_0_12px_rgba(220,20,60,0.5)]' :
                    'border-white/[0.12] text-white/25 bg-transparent'
                  }`}>
                    {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className={`text-[10px] font-medium mt-1.5 whitespace-nowrap ${i === step ? 'text-white' : 'text-white/30'}`}>{s}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-px mx-2 mb-4 transition-all duration-500 ${i < step ? 'bg-green-500/60' : 'bg-white/[0.06]'}`} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Step 0: Service */}
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <Wrench className="w-5 h-5 text-red-400" strokeWidth={1.75} />
                <h2 className="font-display font-semibold text-xl text-white">Выберите услуги</h2>
              </div>
              {services.map((s, i) => (
                <motion.button key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  onClick={() => setSelected(p => p.includes(s.id) ? p.filter(x => x !== s.id) : [...p, s.id])}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left ${
                    selected.includes(s.id)
                      ? 'border-red-600/40 bg-red-600/8 shadow-[0_0_15px_rgba(220,20,60,0.12)]'
                      : 'border-white/[0.07] bg-white/[0.02] hover:border-white/[0.14] hover:bg-white/[0.04]'
                  }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${selected.includes(s.id) ? 'bg-red-600 border-red-600' : 'border-white/20'}`}>
                      {selected.includes(s.id) && <CheckCircle className="w-3 h-3 text-white" />}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white/90">{s.name}</div>
                      <div className="text-xs text-white/35 mt-0.5 flex items-center gap-2">
                        <Clock className="w-3 h-3" />{s.duration} мин
                      </div>
                    </div>
                  </div>
                  <span className="font-orbitron text-sm font-bold text-white/70">от {s.price.toLocaleString('ru')} ₸</span>
                </motion.button>
              ))}

              {selected.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] flex items-center justify-between">
                  <span className="text-sm text-white/50">Итого: {chosenServices.length} услуг</span>
                  <span className="font-orbitron font-bold text-white">от {total.toLocaleString('ru')} ₸</span>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 1: Date & Time */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-2 mb-6">
                <Calendar className="w-5 h-5 text-red-400" strokeWidth={1.75} />
                <h2 className="font-display font-semibold text-xl text-white">Дата и время</h2>
              </div>
              <div>
                <p className="text-xs text-white/40 mb-3 uppercase tracking-wider font-mono">Выберите дату</p>
                <div className="grid grid-cols-7 gap-2">
                  {days.map((d, i) => (
                    <button key={i} onClick={() => setDate(d)}
                      className={`flex flex-col items-center py-3 px-1 rounded-xl border transition-all ${
                        date?.toDateString() === d.toDateString()
                          ? 'border-red-600/40 bg-red-600/12 text-white shadow-[0_0_12px_rgba(220,20,60,0.2)]'
                          : 'border-white/[0.07] hover:border-white/[0.15] text-white/50 hover:text-white/80'
                      }`}>
                      <span className="text-[9px] uppercase font-mono">{d.toLocaleDateString('ru-RU', { weekday: 'short' })}</span>
                      <span className="font-orbitron font-bold text-lg">{d.getDate()}</span>
                      <span className="text-[9px] text-white/30">{d.toLocaleDateString('ru-RU', { month: 'short' })}</span>
                    </button>
                  ))}
                </div>
              </div>
              {date && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-xs text-white/40 mb-3 uppercase tracking-wider font-mono">Выберите время</p>
                  <div className="grid grid-cols-5 gap-2">
                    {timeSlots.map(t => (
                      <button key={t} onClick={() => setTime(t)}
                        className={`py-2.5 rounded-xl border text-sm font-mono font-medium transition-all ${
                          time === t
                            ? 'border-red-600/40 bg-red-600/12 text-white'
                            : 'border-white/[0.07] hover:border-white/20 text-white/50 hover:text-white/80'
                        }`}>{t}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 2: Contact */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <User className="w-5 h-5 text-red-400" strokeWidth={1.75} />
                <h2 className="font-display font-semibold text-xl text-white">Ваши данные</h2>
              </div>
              {[
                { key: 'name', label: 'Имя и фамилия *', placeholder: 'Иван Иванов', icon: User },
                { key: 'phone', label: 'Телефон *', placeholder: '+7 (777) 000-00-00', icon: Phone },
                { key: 'email', label: 'Email', placeholder: 'ivan@example.com', icon: Mail },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider font-mono">{f.label}</label>
                  <div className="relative">
                    <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
                    <input value={form[f.key as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 focus:border-red-600/50 focus:ring-1 focus:ring-red-600/20 focus:outline-none text-sm transition-all" />
                  </div>
                </div>
              ))}
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { key: 'make', label: 'Марка', placeholder: 'Toyota' },
                  { key: 'model', label: 'Модель', placeholder: 'Camry' },
                  { key: 'year', label: 'Год', placeholder: '2020' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider font-mono">{f.label}</label>
                    <div className="relative">
                      <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
                      <input value={form[f.key as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                        placeholder={f.placeholder}
                        className="w-full pl-10 pr-3 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 focus:border-red-600/50 focus:outline-none text-sm transition-all" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Confirm */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <CheckCircle className="w-5 h-5 text-red-400" strokeWidth={1.75} />
                <h2 className="font-display font-semibold text-xl text-white">Подтверждение</h2>
              </div>
              <div className="p-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] space-y-4">
                <Row label="Клиент" value={form.name} />
                <Row label="Телефон" value={form.phone} />
                {form.email && <Row label="Email" value={form.email} />}
                <div className="h-px bg-white/[0.05]" />
                <Row label="Дата" value={date?.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) ?? ''} />
                <Row label="Время" value={time} />
                {(form.make || form.model) && <Row label="Автомобиль" value={`${form.make} ${form.model} ${form.year}`.trim()} />}
                <div className="h-px bg-white/[0.05]" />
                <div className="space-y-2">
                  {chosenServices.map(s => (
                    <div key={s.id} className="flex justify-between">
                      <span className="text-sm text-white/60">{s.name}</span>
                      <span className="text-sm font-mono text-white/70">от {s.price.toLocaleString('ru')} ₸</span>
                    </div>
                  ))}
                </div>
                <div className="h-px bg-white/[0.05]" />
                <Row label="Итого" value={`от ${total.toLocaleString('ru')} ₸`} bold />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/[0.06]">
          {step > 0 ? (
            <button onClick={() => setStep(s => s - 1)}
              className="flex items-center gap-2 px-5 py-2.5 border border-white/[0.1] rounded-xl text-white/60 hover:text-white text-sm font-medium transition-all">
              <ArrowLeft className="w-4 h-4" /> Назад
            </button>
          ) : <div />}
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={next}
            className="flex items-center gap-2 px-7 py-2.5 bg-red-600 hover:bg-red-500 rounded-xl text-white text-sm font-semibold transition-all shadow-[0_0_25px_rgba(220,20,60,0.35)] hover:shadow-[0_0_40px_rgba(220,20,60,0.55)]">
            {step === 3 ? 'Подтвердить запись' : 'Далее'}
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
      <Footer />
    </div>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-white/35 uppercase tracking-wider font-mono">{label}</span>
      <span className={`text-sm ${bold ? 'font-bold text-white font-orbitron' : 'text-white/70'}`}>{value}</span>
    </div>
  )
}
