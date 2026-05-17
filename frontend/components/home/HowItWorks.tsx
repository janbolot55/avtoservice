'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CalendarCheck, ClipboardList, Wrench, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    icon: CalendarCheck,
    number: '01',
    title: 'Запись онлайн',
    description: 'Выбираете услугу, удобную дату и время. Добавляете информацию об автомобиле.',
    status: 'INIT',
  },
  {
    icon: ClipboardList,
    number: '02',
    title: 'Диагностика',
    description: 'Мастер осматривает автомобиль и согласовывает план работ с вами.',
    status: 'SCAN',
  },
  {
    icon: Wrench,
    number: '03',
    title: 'Ремонт',
    description: 'Выполняем работы. Уведомления о ходе ремонта в реальном времени.',
    status: 'EXEC',
  },
  {
    icon: CheckCircle2,
    number: '04',
    title: 'Готово',
    description: 'Получаете цифровой чек, фотоотчёт и гарантию на все выполненные работы.',
    status: 'DONE',
  },
]

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 relative border-t border-white/[0.04]" ref={ref}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.012]"
          style={{ backgroundImage: 'repeating-linear-gradient(-60deg, #dc143c, #dc143c 1px, transparent 1px, transparent 80px)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-8 bg-red-600/60" />
            <span className="font-mono text-[10px] text-red-500/80 tracking-[0.35em] uppercase">Как это работает</span>
          </div>
          <h2 className="font-display font-bold text-[clamp(2.2rem,4.5vw,3.5rem)] text-white leading-tight">
            Просто. Прозрачно.<br />
            <span className="text-gradient-red">Надёжно.</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Animated progress connector */}
          <div className="hidden lg:block absolute top-[52px] left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-px z-0">
            <div className="absolute inset-0 bg-white/[0.06]" />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.4, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 origin-left"
              style={{ background: 'linear-gradient(90deg, rgba(220,20,60,0.7), rgba(220,20,60,0.3))' }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative group flex flex-col items-center text-center"
              >
                {/* Icon container */}
                <div className="relative z-10 mb-8">
                  <motion.div
                    whileHover={{ scale: 1.06 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="w-[104px] h-[104px] rounded-2xl border border-white/[0.08] bg-[#0c0c0c] flex items-center justify-center relative overflow-hidden"
                    style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.03) inset' }}
                  >
                    {/* Corner brackets */}
                    <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-red-600/40" />
                    <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-red-600/40" />
                    <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-red-600/25" />
                    <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-red-600/25" />

                    {/* Hover glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.12) 0%, transparent 70%)' }} />

                    <step.icon className="w-8 h-8 text-red-500/80 group-hover:text-red-400 transition-colors relative z-10" strokeWidth={1.5} />

                    {/* Step badge */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center border border-red-500/50"
                      style={{ boxShadow: '0 0 15px rgba(220,20,60,0.5)' }}>
                      <span className="font-orbitron font-bold text-[10px] text-white">{i + 1}</span>
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="font-mono text-[9px] text-red-600/50 tracking-[0.3em] mb-2">
                  STEP_{step.number} · {step.status}
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-3">{step.title}</h3>
                <p className="text-sm text-white/35 leading-relaxed max-w-[200px] group-hover:text-white/55 transition-colors">
                  {step.description}
                </p>

                {/* Status dot */}
                <div className="mt-5 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-600/60 group-hover:bg-red-500 transition-colors" />
                  <span className="font-mono text-[9px] text-white/20 tracking-[0.25em]">ACTIVE</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
