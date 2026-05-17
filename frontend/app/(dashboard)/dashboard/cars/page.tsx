'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Car, Plus, Trash2, Edit3, X, Fuel, Settings2, Calendar, Hash } from 'lucide-react'
import { toast } from 'sonner'
import { userApi } from '@/lib/api'
import { cn } from '@/lib/utils'

interface CarData {
  id: string
  make: string
  model: string
  year: number
  vin?: string
  plateNumber?: string
  color?: string
  mileage?: number
  fuelType?: string
  transmission?: string
  engineSize?: string
  notes?: string
}

const defaultForm = { make: '', model: '', year: new Date().getFullYear(), vin: '', plateNumber: '', color: '', mileage: '', fuelType: '', transmission: '', engineSize: '', notes: '' }

export default function CarsPage() {
  const [cars, setCars] = useState<CarData[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editCar, setEditCar] = useState<CarData | null>(null)
  const [form, setForm] = useState(defaultForm)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    try {
      const { data } = await userApi.getCars()
      setCars((data as { data: CarData[] }).data ?? [])
    } catch {
      toast.error('Не удалось загрузить автомобили')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const openAdd = () => { setEditCar(null); setForm(defaultForm); setShowModal(true) }
  const openEdit = (car: CarData) => {
    setEditCar(car)
    setForm({ make: car.make, model: car.model, year: car.year, vin: car.vin ?? '', plateNumber: car.plateNumber ?? '', color: car.color ?? '', mileage: car.mileage?.toString() ?? '', fuelType: car.fuelType ?? '', transmission: car.transmission ?? '', engineSize: car.engineSize ?? '', notes: car.notes ?? '' })
    setShowModal(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.make || !form.model || !form.year) { toast.error('Заполните обязательные поля'); return }
    setSaving(true)
    try {
      const payload = { ...form, year: Number(form.year), mileage: form.mileage ? Number(form.mileage) : undefined }
      if (editCar) {
        await userApi.updateCar(editCar.id, payload)
        toast.success('Автомобиль обновлён')
      } else {
        await userApi.addCar(payload)
        toast.success('Автомобиль добавлен')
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
    if (!confirm('Удалить автомобиль?')) return
    try {
      await userApi.deleteCar(id)
      toast.success('Автомобиль удалён')
      setCars(c => c.filter(x => x.id !== id))
    } catch {
      toast.error('Ошибка удаления')
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">Мои автомобили</h1>
          <p className="text-white/40 text-sm">Управление вашим автопарком</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded-xl transition-all shadow-[0_0_20px_rgba(220,20,60,0.3)] hover:shadow-[0_0_30px_rgba(220,20,60,0.4)]">
          <Plus className="w-4 h-4" />
          Добавить
        </button>
      </motion.div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-48 rounded-2xl" />)}
        </div>
      ) : cars.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-20 gap-3">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center mb-2">
            <Car className="w-7 h-7 text-white/20" strokeWidth={1.5} />
          </div>
          <p className="text-white/50 font-medium">Нет автомобилей</p>
          <p className="text-white/25 text-sm">Добавьте свой первый автомобиль</p>
          <button onClick={openAdd} className="mt-3 px-5 py-2.5 bg-red-600/20 border border-red-600/30 text-red-400 text-sm font-medium rounded-xl hover:bg-red-600/30 transition-colors">
            Добавить автомобиль
          </button>
        </motion.div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cars.map((car, i) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 hover:border-white/[0.12] transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-600/20 flex items-center justify-center">
                  <Car className="w-5 h-5 text-blue-400" strokeWidth={1.75} />
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(car)} className="p-1.5 rounded-lg hover:bg-white/[0.07] text-white/30 hover:text-white/70 transition-colors">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(car.id)} className="p-1.5 rounded-lg hover:bg-red-600/10 text-white/30 hover:text-red-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="font-display font-bold text-xl text-white mb-0.5">{car.make} {car.model}</h3>
              <p className="text-white/40 text-sm mb-4">{car.year} год</p>

              <div className="space-y-2">
                {car.plateNumber && (
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Hash className="w-3 h-3" />
                    <span className="font-mono">{car.plateNumber}</span>
                  </div>
                )}
                {car.fuelType && (
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Fuel className="w-3 h-3" />
                    <span>{car.fuelType}</span>
                  </div>
                )}
                {car.transmission && (
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Settings2 className="w-3 h-3" />
                    <span>{car.transmission}</span>
                  </div>
                )}
                {car.mileage && (
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Calendar className="w-3 h-3" />
                    <span>{car.mileage.toLocaleString('ru')} км</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay"
            onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false) }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg rounded-2xl border border-white/[0.1] bg-[#0f0f0f] p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-xl text-white">
                  {editCar ? 'Редактировать автомобиль' : 'Добавить автомобиль'}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-white/[0.07] text-white/40 hover:text-white/80 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Марка *" value={form.make} onChange={v => setForm(f => ({ ...f, make: v }))} placeholder="Toyota" />
                  <Field label="Модель *" value={form.model} onChange={v => setForm(f => ({ ...f, model: v }))} placeholder="Camry" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Год *" value={form.year.toString()} onChange={v => setForm(f => ({ ...f, year: Number(v) }))} placeholder="2020" type="number" />
                  <Field label="Цвет" value={form.color} onChange={v => setForm(f => ({ ...f, color: v }))} placeholder="Белый" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Гос. номер" value={form.plateNumber} onChange={v => setForm(f => ({ ...f, plateNumber: v }))} placeholder="А123БВ77" />
                  <Field label="VIN" value={form.vin} onChange={v => setForm(f => ({ ...f, vin: v }))} placeholder="..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Пробег (км)" value={form.mileage} onChange={v => setForm(f => ({ ...f, mileage: v }))} placeholder="50000" type="number" />
                  <Field label="Объём двигателя" value={form.engineSize} onChange={v => setForm(f => ({ ...f, engineSize: v }))} placeholder="2.0" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <SelectField label="Тип топлива" value={form.fuelType} onChange={v => setForm(f => ({ ...f, fuelType: v }))}
                    options={['', 'Бензин', 'Дизель', 'Газ', 'Гибрид', 'Электро']} />
                  <SelectField label="Коробка передач" value={form.transmission} onChange={v => setForm(f => ({ ...f, transmission: v }))}
                    options={['', 'Автомат', 'Механика', 'Робот', 'Вариатор']} />
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Заметки</label>
                  <textarea
                    value={form.notes}
                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                    rows={2}
                    placeholder="Дополнительная информация..."
                    className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 focus:border-red-600/40 focus:outline-none focus:ring-1 focus:ring-red-600/20 text-sm resize-none transition-all"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/[0.1] text-white/50 hover:text-white/80 hover:bg-white/[0.04] text-sm font-medium transition-all">
                    Отмена
                  </button>
                  <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-semibold transition-all shadow-[0_0_20px_rgba(220,20,60,0.3)]">
                    {saving ? 'Сохранение...' : editCar ? 'Сохранить' : 'Добавить'}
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

function Field({ label, value, onChange, placeholder, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <div>
      <label className="block text-xs text-white/40 mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 placeholder-white/20 focus:border-red-600/40 focus:outline-none focus:ring-1 focus:ring-red-600/20 text-sm transition-all"
      />
    </div>
  )
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div>
      <label className="block text-xs text-white/40 mb-1.5">{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/80 focus:border-red-600/40 focus:outline-none focus:ring-1 focus:ring-red-600/20 text-sm transition-all"
      >
        {options.map(o => <option key={o} value={o} className="bg-[#1a1a1a]">{o || '— Выбрать —'}</option>)}
      </select>
    </div>
  )
}
