'use client'

import { Skill } from '@/lib/types'
import { generateId } from '@/lib/utils'
import { Plus, Trash2 } from 'lucide-react'

interface Props {
  data: Skill[]
  onChange: (skills: Skill[]) => void
}

const levels = ['Débutant', 'Élémentaire', 'Intermédiaire', 'Avancé', 'Expert']

export default function SkillsForm({ data, onChange }: Props) {
  const add = () => onChange([...data, { id: generateId(), name: '', level: 3, category: '' }])
  const remove = (id: string) => onChange(data.filter(s => s.id !== id))
  const update = (id: string, key: keyof Skill, value: string | number) =>
    onChange(data.map(s => s.id === id ? { ...s, [key]: value } : s))

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold" style={{ color: 'var(--foreground)' }}>Compétences</h2>
        <button onClick={add} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
          style={{ background: '#7C3AED15', color: '#7C3AED' }}>
          <Plus size={13} />Ajouter
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 rounded-xl border-2 border-dashed" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>Aucune compétence ajoutée</p>
          <button onClick={add} className="mt-3 text-sm font-semibold" style={{ color: '#7C3AED' }}>+ Ajouter une compétence</button>
        </div>
      )}

      <div className="space-y-3">
        {data.map(skill => (
          <div key={skill.id} className="p-4 rounded-xl border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="flex items-start gap-3">
              <div className="flex-1 space-y-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--muted)' }}>Compétence</label>
                    <input value={skill.name} onChange={e => update(skill.id, 'name', e.target.value)}
                      placeholder="React.js / TypeScript" className="w-full px-3 py-2 text-sm rounded-lg"
                      style={{ background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--muted)' }}>Catégorie</label>
                    <input value={skill.category} onChange={e => update(skill.id, 'category', e.target.value)}
                      placeholder="Frontend" className="w-full px-3 py-2 text-sm rounded-lg"
                      style={{ background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }} />
                  </div>
                </div>

                {/* Level slider */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Niveau</label>
                    <span className="text-xs font-semibold" style={{ color: '#7C3AED' }}>{levels[skill.level - 1]}</span>
                  </div>
                  <input type="range" min="1" max="5" value={skill.level}
                    onChange={e => update(skill.id, 'level', parseInt(e.target.value))}
                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#7C3AED', background: `linear-gradient(to right, #7C3AED ${(skill.level - 1) * 25}%, var(--border) ${(skill.level - 1) * 25}%)` }} />
                  <div className="flex justify-between mt-1">
                    {levels.map((l, i) => (
                      <span key={l} className="text-xs" style={{ color: i + 1 <= skill.level ? '#7C3AED' : 'var(--muted)', fontWeight: i + 1 === skill.level ? 700 : 400 }}>•</span>
                    ))}
                  </div>
                </div>
              </div>

              <button onClick={() => remove(skill.id)}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-colors mt-5"
                style={{ color: 'var(--muted)' }}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
