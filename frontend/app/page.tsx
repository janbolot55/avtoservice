import { Navbar } from '@/components/layout/Navbar'
import { Hero } from '@/components/home/Hero'
import { Services } from '@/components/home/Services'
import { Stats } from '@/components/home/Stats'
import { Features } from '@/components/home/Features'
import { HowItWorks } from '@/components/home/HowItWorks'
import { Reviews } from '@/components/home/Reviews'
import { CTASection } from '@/components/home/CTASection'
import { Footer } from '@/components/home/Footer'

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <div className="fixed inset-0 bg-[#080808] -z-20" />
      <div className="fixed inset-0 bg-grid opacity-50 -z-10" />
      <div className="fixed top-0 right-0 w-[800px] h-[800px] rounded-full bg-red-glow blur-[200px] opacity-20 -z-10 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.15) 0%, transparent 70%)' }} />
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] rounded-full -z-10 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.08) 0%, transparent 70%)' }} />

      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Features />
      <HowItWorks />
      <Reviews />
      <CTASection />
      <Footer />
    </main>
  )
}
