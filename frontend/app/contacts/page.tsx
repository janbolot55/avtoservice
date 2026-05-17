'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/home/Footer'
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'

const contacts = [
  { icon: MapPin, label: 'Адрес', value: 'г. Алматы, ул. Абая 1', sub: 'Работаем ежедневно' },
  { icon: Phone, label: 'Телефон', value: '+7 (727) 123-45-67', sub: 'Звонки принимаем 24/7' },
  { icon: Mail, label: 'Email', value: 'info@autoservice.pro', sub: 'Ответим в течение часа' },
  { icon: Clock, label: 'Режим работы', value: 'Пн–Вс: 08:00–20:00', sub: 'Без выходных' },
]

export default function ContactsPage() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone) { toast.error('Заполните обязательные поля'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-[#080808]">
      <div className="fixed inset-0 bg-grid opacity-25 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.06) 0%, transparent 70%)' }} />
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-red-600/60" />
              <span className="text-xs font-mono text-red-500 tracking-[0.25em] uppercase">Контакты</span>
            </div>
            <h1 className="font-display font-bold text-[clamp(3rem,7vw,5.5rem)] leading-[1.0] text-white mb-6">
              Свяжитесь<br /><span className="text-gradient-red">с нами</span>
            </h1>
            <p className="text-white/40 text-lg max-w-xl leading-relaxed">
              Мы всегда готовы помочь. Выберите удобный способ связи или заполните форму.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Left: contacts + map placeholder */}
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {contacts.map((c, i) => (
                <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className="group p-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-red-600/20 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4 group-hover:bg-red-600/15 transition-all">
                    <c.icon className="w-4 h-4 text-red-400" strokeWidth={1.75} />
                  </div>
                  <div className="text-xs text-white/30 font-mono mb-1 uppercase tracking-wider">{c.label}</div>
                  <div className="text-sm font-medium text-white/80 mb-0.5">{c.value}</div>
                  <div className="text-xs text-white/30">{c.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Map placeholder */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="h-64 rounded-2xl border border-white/[0.07] bg-white/[0.02] flex items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 bg-grid opacity-40" />
              <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(220,20,60,0.05) 0%, transparent 60%)' }} />
              <div className="relative text-center">
                <MapPin className="w-10 h-10 text-red-500/60 mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-white/30 text-sm font-mono">г. Алматы, ул. Абая 1</p>
                <p className="text-white/20 text-xs mt-1">Ориентир: ТЦ Mega</p>
              </div>
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
            <div className="p-8 rounded-3xl border border-white/[0.07] bg-white/[0.02]">
              {sent ? (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2">Сообщение отправлено!</h3>
                  <p className="text-white/40 text-sm">Мы свяжемся с вами в ближайшее время</p>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-6">
                    <MessageSquare className="w-5 h-5 text-red-400" strokeWidth={1.75} />
                    <h2 className="font-display font-semibold text-xl text-white">Написать нам</h2>
                  </div>
                  <form onSubmit={submit} className="space-y-4">
                    {[
                      { key: 'name', label: 'Имя *', placeholder: 'Иван Иванов' },
                      { key: 'phone', label: 'Телефон *', placeholder: '+7 (777) 000-00-00' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider font-mono">{f.label}</label>
                        <input value={form[f.key as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                          placeholder={f.placeholder}
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 focus:border-red-600/50 focus:ring-1 focus:ring-red-600/20 focus:outline-none text-sm transition-all" />
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider font-mono">Сообщение</label>
                      <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                        placeholder="Опишите вашу проблему или вопрос..."
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 focus:border-red-600/50 focus:ring-1 focus:ring-red-600/20 focus:outline-none text-sm transition-all resize-none" />
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3.5 bg-red-600 hover:bg-red-500 disabled:opacity-50 rounded-xl text-white font-semibold text-sm transition-all shadow-[0_0_25px_rgba(220,20,60,0.3)] hover:shadow-[0_0_40px_rgba(220,20,60,0.5)]">
                      {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        : <><Send className="w-4 h-4" />Отправить сообщение</>}
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
