'use client'

import { Language } from '@/lib/types'
import { generateId } from '@/lib/utils'
import { Plus, Trash2 } from 'lucide-react'

interface Props {
  data: Language[]
  onChange: (langs: Language[]) => void
}

const levelOptions = [
  'Notions (A1)', 'Élémentaire (A2)', 'Intermédiaire (B1)', 'Intermédiaire-avancé (B2)',
  'Avancé (C1)', 'Maîtrise (C2)', 'Langue maternelle', 'Courant', 'Bilingue',
]

export default function LanguagesForm({ data, onChange }: Props) {
  const add = () => onChange([...data, { id: generateId(), name: '', level: 'Intermédiaire (B1)' }])
  const remove = (id: string) => onChange(data.filter(l => l.id !== id))
  const update = (id: string, key: keyof Language, value: string) =>
    onChange(data.map(l => l.id === id ? { ...l, [key]: value } : l))

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold" style={{ color: 'var(--foreground)' }}>Langues</h2>
        <button onClick={add} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
          style={{ background: '#7C3AED15', color: '#7C3AED' }}>
          <Plus size={13} />Ajouter
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 rounded-xl border-2 border-dashed" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>Aucune langue ajoutée</p>
          <button onClick={add} className="mt-3 text-sm font-semibold" style={{ color: '#7C3AED' }}>+ Ajouter une langue</button>
        </div>
      )}

      <div className="space-y-3">
        {data.map(lang => (
          <div key={lang.id} className="flex items-center gap-3 p-3 rounded-xl border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="flex-1 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--muted)' }}>Langue</label>
                <input value={lang.name} onChange={e => update(lang.id, 'name', e.target.value)}
                  placeholder="Français" className="w-full px-3 py-2 text-sm rounded-lg"
                  style={{ background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--muted)' }}>Niveau</label>
                <select value={lang.level} onChange={e => update(lang.id, 'level', e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg"
                  style={{ background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }}>
                  {levelOptions.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>
            <button onClick={() => remove(lang.id)}
              className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-colors mt-4"
              style={{ color: 'var(--muted)' }}>
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
