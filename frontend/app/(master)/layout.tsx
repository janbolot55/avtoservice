'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { Sidebar } from '@/components/layout/Sidebar'

export default function MasterLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { isAuthenticated, user } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return }
    if (user?.role === 'CLIENT') { router.push('/dashboard'); return }
    if (user?.role === 'ADMIN') { router.push('/admin'); return }
  }, [isAuthenticated, user, router])

  if (!isAuthenticated || !user) return null

  return (
    <div className="flex h-screen bg-[#080808] overflow-hidden">
      <Sidebar role="MASTER" />
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
