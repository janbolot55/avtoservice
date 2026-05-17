'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Wrench, Zap, ShieldCheck, Car, Settings, Gauge, Paintbrush2, Wind } from 'lucide-react'

const services = [
  {
    icon: Gauge,
    title: 'Компьютерная диагностика',
    description: 'Полная диагностика электронных систем. Считываем ошибки, анализируем датчики, выявляем скрытые неисправности.',
    price: 'от 1 500 ₽',
    duration: '30 мин',
    tag: 'Хит',
    color: '#dc143c',
  },
  {
    icon: Settings,
    title: 'Замена масла и ТО',
    description: 'Плановое техническое обслуживание. Замена масла, всех фильтров, проверка жидкостей и основных узлов.',
    price: 'от 1 800 ₽',
    duration: '45 мин',
    tag: 'Популярное',
    color: '#dc143c',
  },
  {
    icon: ShieldCheck,
    title: 'Ремонт тормозов',
    description: 'Замена тормозных колодок, дисков и суппортов. Прокачка и диагностика тормозной системы.',
    price: 'от 5 500 ₽',
    duration: '2 часа',
    tag: null,
    color: '#dc143c',
  },
  {
    icon: Wrench,
    title: 'Ремонт двигателя',
    description: 'Капремонт, замена цепи/ремня ГРМ, поршневой группы. Диагностика и устранение любых неисправностей.',
    price: 'от 8 000 ₽',
    duration: 'Расчёт',
    tag: null,
    color: '#dc143c',
  },
  {
    icon: Zap,
    title: 'Электрика и электроника',
    description: 'Ремонт проводки, замена генераторов, стартеров. Установка доп. оборудования.',
    price: 'от 3 500 ₽',
    duration: '1–4 часа',
    tag: null,
    color: '#dc143c',
  },
  {
    icon: Car,
    title: 'Ходовая часть',
    description: 'Замена амортизаторов, рычагов, шаровых, рулевых тяг. Полная диагностика подвески.',
    price: 'от 7 000 ₽',
    duration: '2–4 часа',
    tag: null,
    color: '#dc143c',
  },
  {
    icon: Paintbrush2,
    title: 'Кузовные работы',
    description: 'Рихтовка и покраска любой сложности. Полировка, химчистка, антикоррозийная обработка.',
    price: 'от 15 000 ₽',
    duration: 'Расчёт',
    tag: null,
    color: '#dc143c',
  },
  {
    icon: Wind,
    title: 'Кондиционер',
    description: 'Заправка фреоном, замена компрессора, диагностика и ремонт системы климат-контроля.',
    price: 'от 4 500 ₽',
    duration: '2 часа',
    tag: null,
    color: '#dc143c',
  },
]

export function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-red-600/60" />
              <span className="text-xs font-mono text-red-500 tracking-[0.25em] uppercase">Наши услуги</span>
            </div>
            <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,3.5rem)] leading-tight text-white">
              Всё для вашего
              <br />
              <span className="text-gradient-red">автомобиля</span>
            </h2>
          </div>
          <Link href="/services">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-6 py-3 border border-white/10 rounded-xl text-white/60 hover:text-white hover:border-white/20 transition-all duration-200 text-sm font-medium"
            >
              Все услуги
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.23, 1, 0.32, 1] }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service }: { service: typeof services[0] }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className="group relative flex flex-col h-full p-6 rounded-2xl border border-white/[0.07] bg-[#0d0d0d] hover:border-red-600/25 hover:bg-[#0f0f0f] transition-all duration-400 cursor-pointer overflow-hidden"
      style={{
        boxShadow: 'none',
        transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
      }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(220,20,60,0.06) 0%, transparent 70%)' }} />

      {/* Top border glow on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Tag */}
      {service.tag && (
        <div className="absolute top-4 right-4">
          <span className="px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase bg-red-600/15 text-red-400 border border-red-600/25 rounded-full">
            {service.tag}
          </span>
        </div>
      )}

      {/* Icon */}
      <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4 group-hover:bg-red-600/15 group-hover:border-red-500/35 transition-all duration-300">
        <service.icon className="w-5 h-5 text-red-500" strokeWidth={1.5} />
      </div>

      {/* Content */}
      <h3 className="font-display font-semibold text-white text-lg mb-2 leading-snug group-hover:text-white transition-colors">
        {service.title}
      </h3>
      <p className="text-sm text-white/40 leading-relaxed flex-1 mb-5 group-hover:text-white/55 transition-colors">
        {service.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
        <div>
          <div className="text-base font-bold text-white font-display">{service.price}</div>
          <div className="text-xs text-white/30 mt-0.5">{service.duration}</div>
        </div>
        <div className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-white/30 group-hover:text-red-500 group-hover:border-red-600/30 transition-all duration-300">
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  )
}
