'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, Shield, RefreshCw } from 'lucide-react'
import { adminApi } from '@/lib/api'
import { cn } from '@/lib/utils'

interface ActivityLog {
  id: string
  action: string
  entity?: string
  entityId?: string
  details?: Record<string, unknown>
  ipAddress?: string
  createdAt: string
  user?: { firstName: string; lastName: string; role: string }
}

const roleColors: Record<string, string> = {
  ADMIN: 'text-red-400',
  MASTER: 'text-orange-400',
  CLIENT: 'text-blue-400',
}

export default function AdminLogsPage() {
  const [logs, setLogs] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await adminApi.getStats()
      setLogs((data as { data: { recentActivity: ActivityLog[] } }).data.recentActivity ?? [])
    } catch {} finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">Логи активности</h1>
          <p className="text-white/40 text-sm">Последние действия в системе</p>
        </div>
        <button onClick={load} className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[0.1] text-white/40 hover:text-white/80 hover:bg-white/[0.04] text-sm transition-all">
          <RefreshCw className={cn('w-4 h-4', loading && 'animate-spin')} />
          Обновить
        </button>
      </motion.div>

      {loading ? (
        <div className="space-y-2">{[...Array(8)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
      ) : logs.length === 0 ? (
        <div className="flex flex-col items-center py-16 gap-2">
          <Activity className="w-8 h-8 text-white/15" strokeWidth={1.5} />
          <p className="text-white/35">Нет данных о активности</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/[0.07] overflow-hidden">
          <div className="divide-y divide-white/[0.04]">
            {logs.map((log, i) => (
              <motion.div key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors">
                <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center flex-shrink-0">
                  <Shield className="w-3.5 h-3.5 text-white/25" strokeWidth={1.75} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm text-white/70">{log.action}</span>
                    {log.entity && <span className="text-xs text-white/30 bg-white/[0.04] px-1.5 py-0.5 rounded">{log.entity}</span>}
                  </div>
                  {log.user && (
                    <p className="text-xs text-white/30 mt-0.5">
                      <span className={cn('font-medium', roleColors[log.user.role] ?? 'text-white/40')}>
                        {log.user.firstName} {log.user.lastName}
                      </span>
                      {log.ipAddress && <span className="ml-2 font-mono">{log.ipAddress}</span>}
                    </p>
                  )}
                </div>
                <span className="text-xs text-white/20 font-mono flex-shrink-0">
                  {new Date(log.createdAt).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
