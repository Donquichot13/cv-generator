'use client'

import { Education } from '@/lib/types'
import { generateId } from '@/lib/utils'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

interface Props {
  data: Education[]
  onChange: (edu: Education[]) => void
}

const empty = (): Education => ({
  id: generateId(), institution: '', degree: '', field: '', startDate: '', endDate: '', grade: '', description: '',
})

export default function EducationForm({ data, onChange }: Props) {
  const [expanded, setExpanded] = useState<string | null>(data[0]?.id ?? null)

  const add = () => { const e = empty(); onChange([...data, e]); setExpanded(e.id) }
  const remove = (id: string) => { onChange(data.filter(e => e.id !== id)); if (expanded === id) setExpanded(null) }
  const update = (id: string, key: keyof Education, value: string) =>
    onChange(data.map(e => e.id === id ? { ...e, [key]: value } : e))

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold" style={{ color: 'var(--foreground)' }}>Formation</h2>
        <button onClick={add} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
          style={{ background: '#7C3AED15', color: '#7C3AED' }}>
          <Plus size={13} />Ajouter
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 rounded-xl border-2 border-dashed" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>Aucune formation ajoutée</p>
          <button onClick={add} className="mt-3 text-sm font-semibold" style={{ color: '#7C3AED' }}>+ Ajouter une formation</button>
        </div>
      )}

      <div className="space-y-3">
        {data.map(edu => (
          <div key={edu.id} className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between px-4 py-3 cursor-pointer"
              style={{ background: 'var(--background-secondary)' }}
              onClick={() => setExpanded(expanded === edu.id ? null : edu.id)}>
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate" style={{ color: 'var(--foreground)' }}>
                  {edu.degree || 'Nouveau diplôme'}
                </div>
                {edu.institution && <div className="text-xs truncate" style={{ color: 'var(--muted)' }}>{edu.institution}</div>}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                <button onClick={e => { e.stopPropagation(); remove(edu.id) }}
                  className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 hover:text-red-500"
                  style={{ color: 'var(--muted)' }}>
                  <Trash2 size={13} />
                </button>
                {expanded === edu.id ? <ChevronUp size={15} style={{ color: 'var(--muted)' }} /> : <ChevronDown size={15} style={{ color: 'var(--muted)' }} />}
              </div>
            </div>

            {expanded === edu.id && (
              <div className="p-4 space-y-3 border-t" style={{ borderColor: 'var(--border)' }}>
                <F label="Établissement" v={edu.institution} onChange={v => update(edu.id, 'institution', v)} placeholder="École 42" />
                <div className="grid grid-cols-2 gap-3">
                  <F label="Diplôme" v={edu.degree} onChange={v => update(edu.id, 'degree', v)} placeholder="Master" />
                  <F label="Spécialité" v={edu.field} onChange={v => update(edu.id, 'field', v)} placeholder="Informatique" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <F label="Début (YYYY-MM)" v={edu.startDate} onChange={v => update(edu.id, 'startDate', v)} placeholder="2020-09" />
                  <F label="Fin (YYYY-MM)" v={edu.endDate} onChange={v => update(edu.id, 'endDate', v)} placeholder="2022-06" />
                </div>
                <F label="Mention / Note" v={edu.grade} onChange={v => update(edu.id, 'grade', v)} placeholder="Mention Très Bien" />
                <F label="Description (optionnel)" v={edu.description} onChange={v => update(edu.id, 'description', v)} placeholder="Projets notables, activités..." textarea />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function F({ label, v, onChange, placeholder = '', textarea = false }: { label: string; v: string; onChange: (v: string) => void; placeholder?: string; textarea?: boolean }) {
  const cls = "w-full px-3 py-2 text-sm rounded-lg"
  const style = { background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }
  return (
    <div>
      <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--muted)' }}>{label}</label>
      {textarea
        ? <textarea value={v} onChange={e => onChange(e.target.value)} rows={2} placeholder={placeholder} className={cls + ' resize-none'} style={style} />
        : <input value={v} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={cls} style={style} />
      }
    </div>
  )
}
