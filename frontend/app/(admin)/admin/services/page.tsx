'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Plus, Edit3, Trash2, X, Search, Star } from 'lucide-react'
import { toast } from 'sonner'
import { serviceApi } from '@/lib/api'
import { cn } from '@/lib/utils'

const categoryLabels: Record<string, string> = {
  ENGINE: 'Двигатель', TRANSMISSION: 'КПП', BRAKES: 'Тормоза', SUSPENSION: 'Подвеска',
  ELECTRICAL: 'Электрика', BODYWORK: 'Кузов', DIAGNOSTICS: 'Диагностика',
  MAINTENANCE: 'ТО', TIRES: 'Шины', AC: 'Кондиционер', EXHAUST: 'Выхлоп', FUEL_SYSTEM: 'Топливная система',
}

interface Service {
  id: string
  name: string
  slug: string
  description?: string
  category: string
  price: string | number
  duration: number
  isActive: boolean
  isPopular: boolean
}

const defaultForm = { name: '', slug: '', description: '', category: 'MAINTENANCE', price: '', duration: '60', isPopular: false }

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editService, setEditService] = useState<Service | null>(null)
  const [form, setForm] = useState(defaultForm)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const params: Record<string, unknown> = { limit: 100, isActive: undefined }
      if (search) params.search = search
      const { data } = await serviceApi.getAll({ limit: 100 })
      setServices((data as { data: Service[] }).data ?? [])
    } catch {
      toast.error('Не удалось загрузить услуги')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const openAdd = () => { setEditService(null); setForm(defaultForm); setShowModal(true) }
  const openEdit = (s: Service) => {
    setEditService(s)
    setForm({ name: s.name, slug: s.slug, description: s.description ?? '', category: s.category, price: String(Number(s.price)), duration: String(s.duration), isPopular: s.isPopular })
    setShowModal(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.price || !form.duration) { toast.error('Заполните обязательные поля'); return }
    setSaving(true)
    try {
      const payload = { ...form, price: Number(form.price), duration: Number(form.duration) }
      if (editService) {
        await serviceApi.update(editService.id, payload)
        toast.success('Услуга обновлена')
      } else {
        await serviceApi.create(payload)
        toast.success('Услуга создана')
      }
      setShowModal(false)
      load()
    } catch {
      toast.error('Ошибка сохранения')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить услугу?')) return
    try {
      await serviceApi.delete(id)
      toast.success('Услуга удалена')
      setServices(s => s.filter(x => x.id !== id))
    } catch { toast.error('Ошибка удаления') }
  }

  const filtered = services.filter(s =>
    !search || s.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">Услуги</h1>
          <p className="text-white/40 text-sm">Управление каталогом услуг</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded-xl transition-all shadow-[0_0_20px_rgba(220,20,60,0.3)]">
          <Plus className="w-4 h-4" /> Добавить
        </button>
      </motion.div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" strokeWidth={1.75} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск услуг..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/25 focus:border-red-600/40 focus:outline-none text-sm" />
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-36 rounded-2xl" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center py-16 gap-2">
          <Package className="w-8 h-8 text-white/15" strokeWidth={1.5} />
          <p className="text-white/35">Услуги не найдены</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 hover:border-white/[0.11] transition-all group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-white/40">
                    {categoryLabels[s.category] ?? s.category}
                  </span>
                  {s.isPopular && <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />}
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg hover:bg-white/[0.07] text-white/30 hover:text-white/70 transition-colors">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(s.id)} className="p-1.5 rounded-lg hover:bg-red-600/10 text-white/30 hover:text-red-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <h3 className="font-display font-semibold text-white mb-1">{s.name}</h3>
              {s.description && <p className="text-xs text-white/35 mb-3 line-clamp-2">{s.description}</p>}
              <div className="flex items-center justify-between mt-auto">
                <span className="font-orbitron text-sm font-semibold text-white">{Number(s.price).toLocaleString('ru')} ₸</span>
                <span className="text-xs text-white/30">{s.duration} мин</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay"
            onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-2xl border border-white/[0.1] bg-[#0f0f0f] p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-xl text-white">
                  {editService ? 'Редактировать услугу' : 'Новая услуга'}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-white/[0.07] text-white/40 hover:text-white/80 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Название *</label>
                  <input value={form.name} onChange={e => {
                    const slug = e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                    setForm(f => ({ ...f, name: e.target.value, slug: f.slug || slug }))
                  }} placeholder="Замена масла" required
                    className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Slug *</label>
                  <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} placeholder="zamena-masla" required
                    className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm font-mono" />
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Описание</label>
                  <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={2}
                    className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/40 mb-1.5">Категория *</label>
                    <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm">
                      {Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k} className="bg-[#1a1a1a]">{v}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 mb-1.5">Длительность (мин) *</label>
                    <input type="number" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} min="15" required
                      className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Цена (₸) *</label>
                  <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} min="0" required
                    className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none text-sm" />
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.isPopular} onChange={e => setForm(f => ({ ...f, isPopular: e.target.checked }))} className="accent-red-600 w-4 h-4" />
                  <span className="text-sm text-white/60">Популярная услуга</span>
                </label>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/[0.1] text-white/50 hover:text-white/80 text-sm font-medium transition-all">
                    Отмена
                  </button>
                  <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-semibold transition-all">
                    {saving ? 'Сохранение...' : editService ? 'Сохранить' : 'Создать'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
