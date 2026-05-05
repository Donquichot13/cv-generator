'use client'

import { Experience } from '@/lib/types'
import { generateId } from '@/lib/utils'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

interface Props {
  data: Experience[]
  onChange: (exps: Experience[]) => void
}

const empty = (): Experience => ({
  id: generateId(), company: '', position: '', location: '', startDate: '', endDate: '', current: false, description: '',
})

export default function ExperienceForm({ data, onChange }: Props) {
  const [expanded, setExpanded] = useState<string | null>(data[0]?.id ?? null)

  const add = () => {
    const e = empty()
    onChange([...data, e])
    setExpanded(e.id)
  }

  const remove = (id: string) => {
    onChange(data.filter(e => e.id !== id))
    if (expanded === id) setExpanded(null)
  }

  const update = (id: string, key: keyof Experience, value: string | boolean) =>
    onChange(data.map(e => e.id === id ? { ...e, [key]: value } : e))

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold" style={{ color: 'var(--foreground)' }}>Expériences</h2>
        <button onClick={add} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-[1.04]"
          style={{ background: '#7C3AED15', color: '#7C3AED' }}>
          <Plus size={13} />Ajouter
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 rounded-xl border-2 border-dashed" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>Aucune expérience ajoutée</p>
          <button onClick={add} className="mt-3 text-sm font-semibold" style={{ color: '#7C3AED' }}>+ Ajouter une expérience</button>
        </div>
      )}

      <div className="space-y-3">
        {data.map(exp => (
          <div key={exp.id} className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
            {/* Accordion header */}
            <div className="flex items-center justify-between px-4 py-3 cursor-pointer"
              style={{ background: 'var(--background-secondary)' }}
              onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}>
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate" style={{ color: 'var(--foreground)' }}>
                  {exp.position || 'Nouveau poste'}
                </div>
                {exp.company && <div className="text-xs truncate" style={{ color: 'var(--muted)' }}>{exp.company}</div>}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                <button onClick={e => { e.stopPropagation(); remove(exp.id) }}
                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-red-50 hover:text-red-500"
                  style={{ color: 'var(--muted)' }}>
                  <Trash2 size={13} />
                </button>
                {expanded === exp.id ? <ChevronUp size={15} style={{ color: 'var(--muted)' }} /> : <ChevronDown size={15} style={{ color: 'var(--muted)' }} />}
              </div>
            </div>

            {expanded === exp.id && (
              <div className="p-4 space-y-3 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="grid grid-cols-2 gap-3">
                  <FormInput label="Poste" value={exp.position} onChange={v => update(exp.id, 'position', v)} placeholder="Lead Developer" />
                  <FormInput label="Entreprise" value={exp.company} onChange={v => update(exp.id, 'company', v)} placeholder="TechStartup" />
                </div>
                <FormInput label="Ville / Pays" value={exp.location} onChange={v => update(exp.id, 'location', v)} placeholder="Paris, France" />
                <div className="grid grid-cols-2 gap-3">
                  <FormInput label="Date début (YYYY-MM)" value={exp.startDate} onChange={v => update(exp.id, 'startDate', v)} placeholder="2022-03" />
                  <FormInput label="Date fin" value={exp.endDate} onChange={v => update(exp.id, 'endDate', v)} placeholder="2024-12" disabled={exp.current} />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={exp.current} onChange={e => update(exp.id, 'current', e.target.checked)}
                    className="w-4 h-4 rounded" style={{ accentColor: '#7C3AED' }} />
                  <span className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>Poste actuel</span>
                </label>
                <FormTextarea label="Description" value={exp.description} onChange={v => update(exp.id, 'description', v)}
                  placeholder="Décrivez vos missions, responsabilités et réalisations..." />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function FormInput({ label, value, onChange, placeholder = '', disabled = false }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; disabled?: boolean
}) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--muted)' }}>{label}</label>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} disabled={disabled}
        className="w-full px-3 py-2 text-sm rounded-lg disabled:opacity-50"
        style={{ background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }} />
    </div>
  )
}

function FormTextarea({ label, value, onChange, placeholder = '' }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string
}) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--muted)' }}>{label}</label>
      <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} placeholder={placeholder}
        className="w-full px-3 py-2 text-sm rounded-lg resize-none"
        style={{ background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }} />
    </div>
  )
}
