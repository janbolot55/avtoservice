'use client'

import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useEffect } from 'react'

const stats = [
  { value: 12500, suffix: '+', label: 'ВЫПОЛНЕННЫХ РАБОТ', sub: 'За 9 лет работы', code: 'JOBS_DONE' },
  { value: 4.9, suffix: '', label: 'СРЕДНИЙ РЕЙТИНГ', sub: 'По отзывам клиентов', code: 'AVG_RATING', decimals: 1 },
  { value: 98, suffix: '%', label: 'ДОВОЛЬНЫХ КЛИЕНТОВ', sub: 'Возвращаются снова', code: 'SATISFACTION' },
  { value: 24, suffix: '/7', label: 'ОНЛАЙН ПОДДЕРЖКА', sub: 'Мы всегда на связи', code: 'UPTIME' },
]

function Counter({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { duration: 2200, bounce: 0 })
  const display = useTransform(spring, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString('ru')
  )

  useEffect(() => {
    if (isInView) motionValue.set(value)
  }, [isInView, motionValue, value])

  return (
    <motion.span ref={ref} className="inline-flex items-baseline gap-0.5">
      <motion.span>{display}</motion.span>
      <span className="text-red-500">{suffix}</span>
    </motion.span>
  )
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-0 relative overflow-hidden">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(220,20,60,0.6) 30%, rgba(220,20,60,0.6) 70%, transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(220,20,60,0.3) 30%, rgba(220,20,60,0.3) 70%, transparent)' }} />
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(220,20,60,0.04) 0%, rgba(220,20,60,0.01) 50%, rgba(220,20,60,0.04) 100%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.code}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col items-center text-center py-12 px-6 border-r border-white/[0.05] last:border-r-0 overflow-hidden cursor-default"
            >
              {/* Hover fill */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: 'radial-gradient(ellipse at center 80%, rgba(220,20,60,0.07) 0%, transparent 70%)' }} />

              {/* Top red accent line on hover */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-3/4 transition-all duration-500 rounded-full"
                style={{ background: 'linear-gradient(90deg, transparent, #dc143c, transparent)' }} />

              {/* Code label */}
              <div className="font-mono text-[9px] text-red-600/40 tracking-[0.35em] uppercase mb-3 group-hover:text-red-500/60 transition-colors">
                {stat.code}
              </div>

              {/* Number */}
              <div className="font-orbitron font-bold text-[2.8rem] md:text-[3.5rem] text-white leading-none mb-2 group-hover:text-white transition-colors"
                style={{ textShadow: '0 0 40px rgba(220,20,60,0.2)' }}>
                <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
              </div>

              <div className="font-mono text-[10px] text-white/50 tracking-[0.18em] uppercase mb-1">{stat.label}</div>
              <div className="text-xs text-white/25">{stat.sub}</div>

              {/* Right divider except last */}
              {i < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/4 bottom-1/4 w-px"
                  style={{ background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.05) 50%, transparent)' }} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
