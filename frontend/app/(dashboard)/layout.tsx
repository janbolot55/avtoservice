'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { Sidebar } from '@/components/layout/Sidebar'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { isAuthenticated, user } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return }
    if (user?.role === 'ADMIN') { router.push('/admin'); return }
    if (user?.role === 'MASTER') { router.push('/master'); return }
  }, [isAuthenticated, user, router])

  if (!isAuthenticated || !user) return null

  return (
    <div className="flex h-screen bg-[#080808] overflow-hidden">
      <Sidebar role="CLIENT" />
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
