'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Instagram, Youtube, MessageCircle } from 'lucide-react'

const footerLinks = {
  services: [
    { label: 'Диагностика', href: '/services' },
    { label: 'Ремонт двигателя', href: '/services' },
    { label: 'Тормозная система', href: '/services' },
    { label: 'Подвеска', href: '/services' },
    { label: 'Кузовной ремонт', href: '/services' },
    { label: 'Все услуги', href: '/services' },
  ],
  company: [
    { label: 'О нас', href: '/about' },
    { label: 'Наша команда', href: '/about' },
    { label: 'Блог', href: '/blog' },
    { label: 'Вакансии', href: '/careers' },
    { label: 'Партнёрам', href: '/partners' },
  ],
  clients: [
    { label: 'Записаться онлайн', href: '/booking' },
    { label: 'Личный кабинет', href: '/dashboard' },
    { label: 'Статус заказа', href: '/dashboard' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Контакты', href: '/contacts' },
  ],
}

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: MessageCircle, label: 'Telegram', href: '#' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.05] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group w-fit">
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div className="absolute inset-0 bg-red-600 rounded-lg opacity-20" />
                <div className="absolute inset-0 border border-red-600/40 rounded-lg" />
                <span className="relative font-orbitron font-bold text-sm text-red-500">AS</span>
              </div>
              <div>
                <div className="font-display font-bold text-lg text-white">AutoService</div>
                <div className="font-mono text-[10px] text-red-500 tracking-[0.2em] uppercase">PRO</div>
              </div>
            </Link>

            <p className="text-sm text-white/35 leading-relaxed mb-6 max-w-xs">
              Профессиональное обслуживание и ремонт автомобилей с 2015 года. Доверьте свой автомобиль экспертам.
            </p>

            <div className="space-y-3">
              {[
                { icon: MapPin, text: 'ул. Автомобильная, 42, Москва' },
                { icon: Phone, text: '+7 800 123 45 67' },
                { icon: Mail, text: 'info@autoservice.pro' },
                { icon: Clock, text: 'Пн–Вс: 08:00–21:00' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2.5 text-sm text-white/40 hover:text-white/60 transition-colors">
                  <item.icon className="w-3.5 h-3.5 text-red-500/60 flex-shrink-0" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Услуги', links: footerLinks.services },
            { title: 'Компания', links: footerLinks.company },
            { title: 'Клиентам', links: footerLinks.clients },
          ].map((section) => (
            <div key={section.title}>
              <h4 className="font-display font-semibold text-white text-sm mb-4 tracking-wide">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/35 hover:text-white/70 transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25 font-body">
            © {new Date().getFullYear()} AutoService PRO. Все права защищены.
          </p>

          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-9 h-9 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/30 hover:text-white/70 hover:border-white/15 transition-all duration-200"
                title={social.label}
              >
                <social.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-xs text-white/25 hover:text-white/50 transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="text-xs text-white/25 hover:text-white/50 transition-colors">
              Условия использования
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
