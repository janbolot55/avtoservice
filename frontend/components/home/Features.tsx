'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Smartphone, MapPin, CreditCard, Bell, Camera, FileText, MessageSquare, History } from 'lucide-react'

const features = [
  { icon: Smartphone, title: 'Онлайн запись 24/7', description: 'Запишитесь в любое время через сайт или приложение за 2 минуты.', code: 'MOD_01', tag: 'BOOKING' },
  { icon: Bell, title: 'Уведомления в реальном времени', description: 'Push-уведомления на каждом этапе. Следите за статусом ремонта онлайн.', code: 'MOD_02', tag: 'ALERTS' },
  { icon: Camera, title: 'Фото до и после', description: 'Мастера фотографируют весь процесс. Видите, что именно было сделано.', code: 'MOD_03', tag: 'MEDIA' },
  { icon: MessageSquare, title: 'Онлайн чат с сервисом', description: 'Общайтесь напрямую с мастером или администратором внутри платформы.', code: 'MOD_04', tag: 'COMMS' },
  { icon: FileText, title: 'Цифровые чеки и счета', description: 'Все документы в электронном виде. Скачайте PDF в любое время.', code: 'MOD_05', tag: 'DOCS' },
  { icon: History, title: 'История обслуживания', description: 'Полная история всех ремонтов. Никогда не забудете, что уже сделано.', code: 'MOD_06', tag: 'HISTORY' },
  { icon: CreditCard, title: 'Прозрачные цены', description: 'Стоимость согласовывается до начала работ. Никаких скрытых доплат.', code: 'MOD_07', tag: 'FINANCE' },
  { icon: MapPin, title: 'Личный кабинет', description: 'Все ваши автомобили, записи, заказы и история в одном месте.', code: 'MOD_08', tag: 'PORTAL' },
]

export function Features() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, transparent, rgba(220,20,60,0.025) 50%, transparent)' }} />
        <div className="absolute inset-0 opacity-[0.015]"
          style={{ backgroundImage: 'repeating-linear-gradient(60deg, #dc143c, #dc143c 1px, transparent 1px, transparent 60px)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-8 bg-red-600/60" />
            <span className="font-mono text-[10px] text-red-500/80 tracking-[0.35em] uppercase">Возможности платформы</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-display font-bold text-[clamp(2.2rem,4.5vw,3.5rem)] text-white leading-tight">
              Система управления<br />
              <span className="text-gradient-red">нового поколения</span>
            </h2>
            <p className="text-white/35 max-w-xs text-sm leading-relaxed md:text-right">
              8 модулей. Один интерфейс. Полный контроль над вашим автомобилем.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04] border border-white/[0.06] rounded-2xl overflow-hidden">
          {features.map((feature, i) => (
            <motion.div
              key={feature.code}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative p-6 bg-[#090909] hover:bg-[#0e0e0e] transition-colors duration-300 overflow-hidden cursor-default"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(ellipse at 20% 20%, rgba(220,20,60,0.07) 0%, transparent 65%)' }} />

              {/* Left border accent */}
              <div className="absolute left-0 top-6 bottom-6 w-[2px] bg-red-600/0 group-hover:bg-red-600/60 transition-all duration-400 rounded-full" />

              {/* Top: code + tag */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[9px] text-white/20 tracking-[0.3em]">{feature.code}</span>
                <span className="font-mono text-[8px] text-red-600/50 tracking-[0.25em] px-2 py-0.5 border border-red-600/15 rounded-sm group-hover:border-red-600/30 group-hover:text-red-500/70 transition-all">
                  {feature.tag}
                </span>
              </div>

              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center mb-5 group-hover:border-red-600/20 group-hover:bg-red-600/5 transition-all duration-300">
                <feature.icon className="w-4.5 h-4.5 text-red-500/70 group-hover:text-red-400 transition-colors" strokeWidth={1.5} />
              </div>

              <h3 className="font-display font-semibold text-white/80 text-sm leading-tight mb-2 group-hover:text-white transition-colors">
                {feature.title}
              </h3>
              <p className="text-xs text-white/30 leading-relaxed group-hover:text-white/45 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
