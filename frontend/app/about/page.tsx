'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/home/Footer'
import { Shield, Award, Users, Wrench, Star, Clock, TrendingUp, Heart } from 'lucide-react'
import Link from 'next/link'

const team = [
  { name: 'Александр Петров', role: 'Главный механик', exp: '15 лет', rating: 4.9, icon: '🔧' },
  { name: 'Дмитрий Козлов', role: 'Диагност', exp: '10 лет', rating: 4.8, icon: '🔬' },
  { name: 'Сергей Новиков', role: 'Электрик', exp: '12 лет', rating: 4.9, icon: '⚡' },
  { name: 'Андрей Смирнов', role: 'Кузовщик', exp: '8 лет', rating: 4.7, icon: '🎨' },
]

const values = [
  { icon: Shield, title: 'Качество без компромиссов', desc: 'Используем только оригинальные запчасти и сертифицированное оборудование.' },
  { icon: Clock, title: 'Точность в сроках', desc: 'Соблюдаем договорённости. Если задержка — сообщаем заранее.' },
  { icon: Heart, title: 'Забота о клиенте', desc: 'Доступная поддержка, понятные объяснения, честные цены.' },
  { icon: TrendingUp, title: 'Постоянный рост', desc: 'Регулярно обучаем мастеров и обновляем оборудование.' },
]

export default function AboutPage() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <div className="min-h-screen bg-[#080808]">
      <div className="fixed inset-0 bg-grid opacity-25 pointer-events-none" />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 60% 40%, rgba(220,20,60,0.08) 0%, transparent 60%)' }} />
        <div className="max-w-7xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-red-600/60" />
              <span className="text-xs font-mono text-red-500 tracking-[0.25em] uppercase">О нас</span>
            </div>
            <h1 className="font-display font-bold text-[clamp(3rem,7vw,5.5rem)] leading-[1.0] text-white mb-8">
              Сервис, которому<br /><span className="text-gradient-red">доверяют</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl leading-relaxed">
              С 2015 года мы помогаем автовладельцам Казахстана. За это время выполнили более 12 000 работ и заслужили репутацию одного из лучших автосервисов города.
            </p>
          </motion.div>

          {/* Stats row */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/[0.04] rounded-2xl overflow-hidden border border-white/[0.06] mt-16">
            {[
              { value: '9+', label: 'Лет опыта' },
              { value: '12K+', label: 'Выполненных работ' },
              { value: '98%', label: 'Довольных клиентов' },
              { value: '4.9★', label: 'Средний рейтинг' },
            ].map((s, i) => (
              <div key={s.label} className="bg-[#0a0a0a] px-6 py-8 text-center">
                <div className="font-orbitron font-bold text-3xl text-white mb-2">{s.value}</div>
                <div className="text-xs text-white/35 font-mono">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-red-600/60" />
              <span className="text-xs font-mono text-red-500 tracking-[0.2em] uppercase">История</span>
            </div>
            <h2 className="font-display font-bold text-4xl text-white mb-6">Как мы начинали</h2>
            <div className="space-y-4 text-white/40 leading-relaxed">
              <p>В 2015 году небольшая команда механиков открыла первый бокс. Главная идея была простой — делать качественно и честно.</p>
              <p>Сегодня у нас современный сервисный центр площадью 800 м² с профессиональным оборудованием и командой из 12 мастеров.</p>
              <p>Мы работаем с автомобилями любых марок и моделей, от бюджетных до премиальных.</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative">
            <div className="aspect-square rounded-3xl border border-white/[0.07] bg-gradient-to-br from-red-600/8 to-transparent overflow-hidden flex items-center justify-center">
              <div className="text-center p-12">
                <div className="font-orbitron font-black text-[120px] leading-none text-white/[0.04] select-none">AS</div>
                <div className="font-orbitron font-bold text-6xl text-red-600/60 -mt-8">PRO</div>
                <div className="mt-6 flex items-center justify-center gap-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  <span className="font-mono text-sm text-white/40">Лучший сервис 2023</span>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl border border-red-600/20 bg-red-600/5 flex items-center justify-center">
              <Star className="w-8 h-8 text-red-400" strokeWidth={1.5} />
            </div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-2xl border border-white/[0.06] bg-white/[0.02] flex items-center justify-center">
              <Shield className="w-6 h-6 text-white/30" strokeWidth={1.5} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section ref={ref} className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-red-600/60" />
              <span className="text-xs font-mono text-red-500 tracking-[0.2em] uppercase">Принципы</span>
            </div>
            <h2 className="font-display font-bold text-4xl text-white">Наши ценности</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 }}
                className="group p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-red-600/20 hover:bg-white/[0.04] transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-5 group-hover:bg-red-600/15 transition-all">
                  <v.icon className="w-5 h-5 text-red-400" strokeWidth={1.75} />
                </div>
                <h3 className="font-display font-semibold text-white text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-red-600/60" />
              <span className="text-xs font-mono text-red-500 tracking-[0.2em] uppercase">Команда</span>
            </div>
            <h2 className="font-display font-bold text-4xl text-white">Наши мастера</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {team.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-white/[0.12] transition-all duration-300 text-center">
                <div className="w-16 h-16 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center text-3xl mx-auto mb-4">
                  {m.icon}
                </div>
                <h3 className="font-display font-semibold text-white text-lg mb-1">{m.name}</h3>
                <p className="text-sm text-red-400/70 mb-3">{m.role}</p>
                <div className="flex items-center justify-center gap-4 text-xs text-white/35">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{m.exp}</span>
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />{m.rating}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display font-bold text-4xl text-white mb-4">Доверьте нам свой автомобиль</h2>
            <p className="text-white/40 mb-8">Записывайтесь онлайн — это займёт 2 минуты</p>
            <Link href="/booking">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="px-10 py-4 bg-red-600 hover:bg-red-500 rounded-xl text-white font-semibold transition-all shadow-[0_0_30px_rgba(220,20,60,0.35)] hover:shadow-[0_0_50px_rgba(220,20,60,0.55)]">
                Записаться онлайн
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
