'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Phone, Zap } from 'lucide-react'

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 relative overflow-hidden border-t border-white/[0.04]" ref={ref}>
      {/* Background racing stripes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'repeating-linear-gradient(60deg, #dc143c, #dc143c 2px, transparent 2px, transparent 50px)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden border border-red-600/20"
          style={{
            background: 'linear-gradient(135deg, rgba(100,0,20,0.2) 0%, rgba(12,12,12,0.95) 40%, rgba(12,12,12,0.95) 60%, rgba(100,0,20,0.15) 100%)',
          }}
        >
          {/* Corner HUD brackets */}
          <div className="absolute top-5 left-5 w-8 h-8 border-t-2 border-l-2 border-red-600/50 rounded-tl-xl" />
          <div className="absolute top-5 right-5 w-8 h-8 border-t-2 border-r-2 border-red-600/50 rounded-tr-xl" />
          <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-red-600/30 rounded-bl-xl" />
          <div className="absolute bottom-5 right-5 w-8 h-8 border-b-2 border-r-2 border-red-600/30 rounded-br-xl" />

          {/* Glow core */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] blur-[120px]"
              style={{ background: 'radial-gradient(ellipse, rgba(220,20,60,0.22) 0%, transparent 70%)' }} />
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(220,20,60,0.6) 50%, transparent)' }} />
            <div className="absolute bottom-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(220,20,60,0.3) 50%, transparent)' }} />
            <div className="absolute inset-0 bg-grid opacity-20" />
          </div>

          {/* Scan line */}
          <motion.div
            className="absolute left-0 right-0 h-[1px] pointer-events-none"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(220,20,60,0.4) 40%, rgba(220,20,60,0.6) 50%, rgba(220,20,60,0.4) 60%, transparent)' }}
            animate={{ top: ['-2px', '102%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
          />

          <div className="relative z-10 py-16 px-8 md:px-16 text-center">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full border border-red-600/25 bg-red-600/8"
            >
              <Zap className="w-3.5 h-3.5 text-red-400" />
              <span className="font-mono text-[10px] text-red-400/80 tracking-[0.25em] uppercase">Запись открыта · Осталось 3 слота</span>
            </motion.div>

            {/* Big discount */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6"
            >
              <div className="font-orbitron font-black text-[clamp(4rem,12vw,9rem)] leading-none text-transparent select-none"
                style={{ WebkitTextStroke: '2px rgba(220,20,60,0.5)', textShadow: '0 0 60px rgba(220,20,60,0.25)' }}>
                −10%
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 }}
              className="font-display font-bold text-[clamp(1.8rem,4vw,3rem)] text-white mb-4 leading-tight"
            >
              На первое посещение
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-white/40 text-base max-w-md mx-auto mb-10 leading-relaxed"
            >
              Диагностика в подарок. Без скрытых условий. Запишитесь за 2 минуты.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/booking">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 0 60px rgba(220,20,60,0.55)' }}
                  whileTap={{ scale: 0.97 }}
                  className="group flex items-center gap-3 px-9 py-4 bg-red-600 rounded-xl text-white font-semibold text-base transition-all duration-300 relative overflow-hidden"
                  style={{ boxShadow: '0 0 35px rgba(220,20,60,0.4)' }}
                >
                  <span className="relative z-10">Записаться со скидкой</span>
                  <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </motion.button>
              </Link>

              <a href="tel:+77271234567">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 px-9 py-4 rounded-xl border border-white/[0.12] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.2] text-white/70 hover:text-white font-semibold text-base transition-all duration-300"
                >
                  <Phone className="w-5 h-5" />
                  +7 (727) 123-45-67
                </motion.button>
              </a>
            </motion.div>

            {/* Disclaimer */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-8 font-mono text-[9px] text-white/20 tracking-[0.2em] uppercase"
            >
              PROMO_CODE: FIRST_VISIT · VALID UNTIL 2025-12-31
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
