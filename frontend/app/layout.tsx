import type { Metadata, Viewport } from 'next'
import { Rajdhani, DM_Sans, Orbitron, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { QueryProvider } from '@/components/providers/QueryProvider'
import { Toaster } from 'sonner'
import './globals.css'

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-orbitron',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: 'AutoService PRO — Премиальный автосервис', template: '%s | AutoService PRO' },
  description: 'Профессиональный сервис для вашего автомобиля. Онлайн запись, отслеживание ремонта, история обслуживания. Работаем с 2015 года.',
  keywords: ['автосервис', 'ремонт автомобилей', 'техническое обслуживание', 'диагностика', 'запись онлайн'],
  authors: [{ name: 'AutoService PRO' }],
  creator: 'AutoService PRO',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://autoservice.pro',
    title: 'AutoService PRO — Премиальный автосервис',
    description: 'Профессиональный сервис для вашего автомобиля',
    siteName: 'AutoService PRO',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
    { media: '(prefers-color-scheme: light)', color: '#f8f8f8' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${rajdhani.variable} ${dmSans.variable} ${orbitron.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background antialiased">
        <ThemeProvider>
          <QueryProvider>
            {children}
            <Toaster
              theme="dark"
              position="top-right"
              richColors
              closeButton
              toastOptions={{
                style: {
                  background: 'rgba(15,15,15,0.95)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(20px)',
                  color: 'rgba(255,255,255,0.95)',
                  fontFamily: 'var(--font-dm-sans)',
                },
              }}
            />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
