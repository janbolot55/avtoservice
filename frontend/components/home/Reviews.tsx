'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Андрей К.',
    car: 'BMW 5 Series',
    rating: 5,
    text: 'Отличный сервис! Быстро нашли проблему с подвеской, сделали всё качественно. Цены честные, никаких сюрпризов. Слежу за статусом ремонта через приложение — очень удобно.',
    date: '2 недели назад',
    avatar: 'АК',
    id: 'CLT-0847',
    tag: 'ПОДВЕСКА',
  },
  {
    name: 'Мария В.',
    car: 'Mercedes-Benz GLE',
    rating: 5,
    text: 'Записалась онлайн за 5 минут. Мастер позвонил, уточнил детали. Сделали ТО точно в срок, прислали фото всех выполненных работ. Очень довольна сервисом!',
    date: '1 месяц назад',
    avatar: 'МВ',
    id: 'CLT-1203',
    tag: 'ТО',
  },
  {
    name: 'Дмитрий Л.',
    car: 'Porsche Cayenne',
    rating: 5,
    text: 'Ремонтировал двигатель — сложная работа. Мастера профессионалы, объяснили всё понятно, дали гарантию. Уже год езжу без проблем. Рекомендую!',
    date: '3 месяца назад',
    avatar: 'ДЛ',
    id: 'CLT-0521',
    tag: 'ДВИГАТЕЛЬ',
  },
]

export function Reviews() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 relative border-t border-white/[0.04]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px w-8 bg-red-600/60" />
              <span className="font-mono text-[10px] text-red-500/80 tracking-[0.35em] uppercase">Отзывы клиентов</span>
            </div>
            <h2 className="font-display font-bold text-[clamp(2.2rem,4.5vw,3.5rem)] text-white leading-tight">
              Нам доверяют<br />
              <span className="text-gradient-red">тысячи</span>
            </h2>
          </div>

          {/* Rating HUD */}
          <div className="flex-shrink-0 p-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] flex items-center gap-4">
            <div className="font-orbitron font-bold text-4xl text-white" style={{ textShadow: '0 0 30px rgba(220,20,60,0.3)' }}>4.9</div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                ))}
              </div>
              <div className="font-mono text-[9px] text-white/30 tracking-[0.2em]">1,200+ ОТЗЫВОВ</div>
            </div>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative p-6 rounded-2xl border border-white/[0.07] bg-[#0c0c0c] hover:border-white/[0.12] transition-all duration-400 overflow-hidden cursor-default"
            >
              {/* Corner brackets */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-red-600/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-red-600/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600"
                style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(220,20,60,0.05) 0%, transparent 70%)' }} />

              {/* Top row */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[8px] text-red-600/50 border border-red-600/15 px-2 py-0.5 rounded-sm tracking-wider">
                    {review.tag}
                  </span>
                </div>
              </div>

              {/* Review text */}
              <p className="text-white/50 text-sm leading-relaxed mb-6 group-hover:text-white/65 transition-colors">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.05]">
                <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-red-400 font-display">{review.avatar}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white font-display">{review.name}</div>
                  <div className="text-xs text-white/30 font-mono truncate">{review.car}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[8px] text-white/20 tracking-[0.2em]">{review.id}</div>
                  <div className="font-mono text-[9px] text-white/25 mt-0.5">{review.date}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
