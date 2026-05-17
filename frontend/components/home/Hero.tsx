'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { useRef, useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'

const TICKER_ITEMS = ['ДИАГНОСТИКА', 'РЕМОНТ ДВИГАТЕЛЯ', 'ЗАМЕНА МАСЛА', 'КУЗОВНЫЕ РАБОТЫ', 'ЭЛЕКТРИКА', 'ПОДВЕСКА', 'ТОРМОЗА', 'КОНДИЦИОНЕР']

function Ticker() {
  return (
    <div className="overflow-hidden border-y border-red-600/20 bg-red-600/[0.04] py-2.5">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="flex gap-0 whitespace-nowrap w-max"
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-8 font-mono text-[11px] tracking-[0.3em] text-red-500/70 uppercase">
            {item}
            <span className="w-1 h-1 rounded-full bg-red-600/40" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

function Counter({ end, suffix, decimals = 0 }: { end: number; suffix: string; decimals?: number }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const dur = 1800
        const steps = 60
        const inc = end / steps
        let cur = 0
        const t = setInterval(() => {
          cur = Math.min(cur + inc, end)
          setVal(cur)
          if (cur >= end) clearInterval(t)
        }, dur / steps)
      }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end])

  return (
    <div ref={ref} className="font-orbitron font-bold text-3xl md:text-4xl text-white tabular-nums">
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString('ru')}{suffix}
    </div>
  )
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <>
      <section ref={containerRef} className="relative min-h-screen flex flex-col overflow-hidden">

        {/* ─── Background Layers ─── */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
          {/* Base grid */}
          <div className="absolute inset-0 bg-grid opacity-30" />

          {/* Diagonal racing stripes */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'repeating-linear-gradient(60deg, #dc143c, #dc143c 1px, transparent 1px, transparent 40px)' }} />

          {/* Main red orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] blur-[140px] pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, rgba(220,20,60,0.14) 0%, rgba(220,20,60,0.04) 50%, transparent 70%)' }} />

          {/* Top-right accent */}
          <div className="absolute -top-32 right-0 w-[500px] h-[500px] blur-[100px]"
            style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.08) 0%, transparent 60%)' }} />

          {/* Horizontal scan lines */}
          {[20, 40, 60, 80].map(p => (
            <div key={p} className="absolute left-0 right-0 h-px"
              style={{ top: `${p}%`, background: 'linear-gradient(90deg, transparent, rgba(220,20,60,0.06) 30%, rgba(220,20,60,0.06) 70%, transparent)' }} />
          ))}
        </motion.div>

        {/* ─── Floating Particles ─── */}
        {[...Array(8)].map((_, i) => (
          <motion.div key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: i % 3 === 0 ? 3 : 2,
              height: i % 3 === 0 ? 3 : 2,
              background: '#dc143c',
              left: `${10 + i * 11}%`,
              top: `${15 + (i % 4) * 20}%`,
              opacity: 0.3 + (i % 3) * 0.15,
            }}
            animate={{ y: [0, -(12 + i * 4), 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 3 + i * 0.7, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
          />
        ))}

        {/* ─── Live Scan Line ─── */}
        <motion.div
          className="absolute left-0 right-0 h-[2px] pointer-events-none z-10"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(220,20,60,0.5) 30%, rgba(220,20,60,0.8) 50%, rgba(220,20,60,0.5) 70%, transparent)' }}
          animate={{ top: ['-2px', '100vh'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
        />

        {/* ─── MAIN CONTENT ─── */}
        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 flex flex-col min-h-screen">

          {/* Top Status Bar */}
          <div className="pt-24 px-6 md:px-12">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-red-600/25 bg-red-600/6 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              <span className="text-red-400 text-xs font-mono tracking-[0.2em] uppercase">Принимаем заказы сегодня</span>
            </motion.div>
          </div>

          {/* Main Hero Text */}
          <div className="flex-1 flex flex-col justify-center px-6 md:px-12 pt-8 pb-8 max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-[1fr_360px] gap-12 items-center">

              {/* LEFT: Headline */}
              <div>
                {/* Big brand label */}
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-px w-8 bg-red-600/60 flex-shrink-0" />
                    <span className="font-mono text-[10px] tracking-[0.35em] text-red-500/80 uppercase">AutoService PRO · Est. 2015</span>
                  </div>
                </motion.div>

                <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-bold leading-[0.95] tracking-tight mb-8">
                  <span className="block text-[clamp(4rem,9vw,8rem)] text-white/95">Ваш</span>
                  <span className="block text-[clamp(4rem,9vw,8rem)] text-white/95">автомобиль</span>
                  <span className="block text-[clamp(4rem,9vw,8rem)] relative">
                    <span className="text-gradient-red">заслуживает</span>
                    {/* Underline accent */}
                    <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 1.0 }}
                      className="absolute bottom-0 left-0 h-1 w-full origin-left"
                      style={{ background: 'linear-gradient(90deg, #dc143c, rgba(220,20,60,0.2))' }} />
                  </span>
                  <span className="block text-[clamp(4rem,9vw,8rem)] text-white/95">лучшего</span>
                </motion.h1>

                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}
                  className="text-white/40 text-lg leading-relaxed max-w-xl mb-10">
                  Профессиональный ремонт и обслуживание любых марок. Онлайн запись, прозрачные цены, гарантия на все работы.
                </motion.p>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 }}
                  className="flex flex-wrap items-center gap-4">
                  <Link href="/booking">
                    <motion.button whileHover={{ scale: 1.03, boxShadow: '0 0 50px rgba(220,20,60,0.55)' }} whileTap={{ scale: 0.97 }}
                      className="group relative flex items-center gap-3 px-8 py-4 bg-red-600 rounded-xl text-white font-semibold text-base overflow-hidden"
                      style={{ boxShadow: '0 0 30px rgba(220,20,60,0.35)' }}>
                      <span className="relative z-10">Записаться онлайн</span>
                      <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    </motion.button>
                  </Link>
                  <Link href="/services">
                    <button className="flex items-center gap-2.5 px-8 py-4 rounded-xl border border-white/[0.1] text-white/60 hover:text-white hover:border-white/20 font-semibold text-base transition-all duration-300 backdrop-blur-sm hover:bg-white/[0.04]">
                      Наши услуги
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </motion.div>
              </div>

              {/* RIGHT: HUD Panel */}
              <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="hidden lg:block">
                <div className="relative p-6 rounded-2xl border border-white/[0.07] bg-[rgba(10,10,10,0.8)] backdrop-blur-xl overflow-hidden">
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-red-600/60 rounded-tl-xl" />
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-red-600/60 rounded-tr-xl" />
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-red-600/40 rounded-bl-xl" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-red-600/40 rounded-br-xl" />

                  <div className="text-[10px] font-mono text-red-500/60 tracking-[0.3em] uppercase mb-5">Статистика сервиса</div>

                  <div className="space-y-5">
                    {[
                      { label: 'Выполненных работ', end: 12500, suffix: '+' },
                      { label: 'Лет на рынке', end: 9, suffix: '' },
                      { label: 'Довольных клиентов %', end: 98, suffix: '%' },
                    ].map((s, i) => (
                      <div key={s.label}>
                        <div className="text-xs text-white/30 font-mono mb-1">{s.label}</div>
                        <Counter end={s.end} suffix={s.suffix} />
                        <div className="mt-2 h-px bg-white/[0.04]" />
                      </div>
                    ))}

                    <div>
                      <div className="text-xs text-white/30 font-mono mb-1">Средний рейтинг</div>
                      <Counter end={4.9} suffix=" ★" decimals={1} />
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                    </span>
                    <span className="text-[11px] font-mono text-white/30">Онлайн · Принимаем запись</span>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

          {/* Bottom scroll cue */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
            className="flex justify-center pb-10">
            <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-2">
              <div className="w-5 h-8 border border-white/15 rounded-full flex items-start justify-center pt-1.5">
                <div className="w-1 h-2.5 bg-red-500/60 rounded-full" />
              </div>
              <span className="text-[10px] font-mono text-white/20 tracking-[0.3em] uppercase">Прокрутить</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── Ticker ─── */}
      <Ticker />
    </>
  )
}
