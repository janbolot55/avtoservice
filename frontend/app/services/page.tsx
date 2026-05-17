'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/home/Footer'
import {
  Gauge, Settings, ShieldCheck, Wrench, Zap, Car, Paintbrush2, Wind,
  ArrowRight, Clock, Star, CheckCircle
} from 'lucide-react'

const categories = ['Все', 'Диагностика', 'Техобслуживание', 'Ремонт', 'Кузов', 'Электрика']

const services = [
  { icon: Gauge, title: 'Компьютерная диагностика', desc: 'Полная диагностика электронных систем. Считываем ошибки, анализируем датчики.', price: 'от 1 500 ₸', duration: '30 мин', category: 'Диагностика', popular: true, rating: 4.9, reviews: 312 },
  { icon: Settings, title: 'Замена масла и ТО', desc: 'Плановое ТО: замена масла, фильтров, проверка всех жидкостей и систем автомобиля.', price: 'от 1 800 ₸', duration: '45 мин', category: 'Техобслуживание', popular: true, rating: 4.8, reviews: 278 },
  { icon: ShieldCheck, title: 'Ремонт тормозов', desc: 'Замена колодок, дисков и суппортов. Прокачка тормозной системы.', price: 'от 5 500 ₸', duration: '2 часа', category: 'Ремонт', popular: false, rating: 4.9, reviews: 156 },
  { icon: Wrench, title: 'Ремонт двигателя', desc: 'Капремонт, замена ремня ГРМ, поршневой группы. Любые неисправности.', price: 'от 8 000 ₸', duration: 'Расчёт', category: 'Ремонт', popular: false, rating: 4.7, reviews: 98 },
  { icon: Zap, title: 'Электрика', desc: 'Ремонт проводки, замена генераторов, стартеров. Установка доп. оборудования.', price: 'от 3 500 ₸', duration: '1–4 часа', category: 'Электрика', popular: false, rating: 4.8, reviews: 134 },
  { icon: Car, title: 'Ходовая часть', desc: 'Замена амортизаторов, рычагов, шаровых, рулевых тяг. Полная диагностика.', price: 'от 7 000 ₸', duration: '2–4 часа', category: 'Ремонт', popular: false, rating: 4.8, reviews: 201 },
  { icon: Paintbrush2, title: 'Кузовные работы', desc: 'Рихтовка и покраска любой сложности. Полировка, антикоррозийная обработка.', price: 'от 15 000 ₸', duration: 'Расчёт', category: 'Кузов', popular: false, rating: 4.9, reviews: 87 },
  { icon: Wind, title: 'Кондиционер', desc: 'Заправка фреоном, замена компрессора, диагностика системы климат-контроля.', price: 'от 4 500 ₸', duration: '2 часа', category: 'Техобслуживание', popular: false, rating: 4.7, reviews: 165 },
]

export default function ServicesPage() {
  const [active, setActive] = useState('Все')
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  const filtered = active === 'Все' ? services : services.filter(s => s.category === active)

  return (
    <div className="min-h-screen bg-[#080808]">
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="fixed top-0 right-0 w-[600px] h-[600px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.08) 0%, transparent 70%)' }} />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-red-600/60" />
              <span className="text-xs font-mono text-red-500 tracking-[0.25em] uppercase">Прайс-лист</span>
            </div>
            <h1 className="font-display font-bold text-[clamp(3rem,7vw,5.5rem)] leading-[1.0] text-white mb-6">
              Наши <span className="text-gradient-red">услуги</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl leading-relaxed">
              Профессиональный ремонт и обслуживание автомобилей всех марок. Гарантия на все работы. Прозрачные цены без скрытых платежей.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
                  active === cat
                    ? 'bg-red-600 border-red-500 text-white shadow-[0_0_20px_rgba(220,20,60,0.35)]'
                    : 'border-white/[0.08] text-white/50 hover:text-white hover:border-white/20 bg-transparent'
                }`}>
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={ref} className="px-6 pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((s, i) => (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.06, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative flex flex-col p-6 rounded-2xl border border-white/[0.07] bg-[#0d0d0d] hover:border-red-600/30 hover:bg-[#0f0f0f] transition-all duration-400 overflow-hidden"
              >
                {/* Top glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                  style={{ background: 'radial-gradient(circle at 50% 0%, rgba(220,20,60,0.07) 0%, transparent 70%)' }} />
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-red-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {s.popular && (
                  <div className="absolute top-4 right-4 px-2 py-0.5 bg-red-600/20 border border-red-600/30 rounded-full text-[10px] font-bold text-red-400 uppercase tracking-wider">
                    Хит
                  </div>
                )}

                <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-5 group-hover:bg-red-600/18 group-hover:border-red-500/40 transition-all duration-300">
                  <s.icon className="w-5 h-5 text-red-500" strokeWidth={1.5} />
                </div>

                <h3 className="font-display font-semibold text-white text-lg leading-snug mb-2">{s.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed flex-1 mb-5">{s.desc}</p>

                <div className="flex items-center gap-1 mb-4">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-medium text-white/70">{s.rating}</span>
                  <span className="text-xs text-white/25 ml-1">({s.reviews})</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
                  <div>
                    <div className="text-base font-bold text-white font-display">{s.price}</div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-white/25" />
                      <span className="text-xs text-white/30">{s.duration}</span>
                    </div>
                  </div>
                  <Link href="/booking">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600/10 hover:bg-red-600/20 border border-red-600/20 hover:border-red-500/40 rounded-lg text-red-400 text-xs font-semibold transition-all duration-200">
                      Записаться
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative p-10 rounded-3xl border border-red-600/20 bg-gradient-to-br from-red-600/8 to-transparent overflow-hidden text-center">
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(220,20,60,0.12) 0%, transparent 60%)' }} />
            <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-red-600/60 to-transparent" />
            <div className="relative">
              <CheckCircle className="w-10 h-10 text-red-500 mx-auto mb-4 opacity-80" />
              <h2 className="font-display font-bold text-3xl text-white mb-3">Не нашли нужную услугу?</h2>
              <p className="text-white/40 mb-8">Свяжитесь с нами — мы возьмёмся за любую задачу</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <Link href="/booking">
                  <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="px-8 py-3.5 bg-red-600 hover:bg-red-500 rounded-xl text-white font-semibold text-sm transition-all shadow-[0_0_30px_rgba(220,20,60,0.35)] hover:shadow-[0_0_50px_rgba(220,20,60,0.55)]">
                    Записаться онлайн
                  </motion.button>
                </Link>
                <Link href="/contacts">
                  <button className="px-8 py-3.5 border border-white/[0.12] rounded-xl text-white/60 hover:text-white text-sm font-semibold transition-all">
                    Связаться
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
