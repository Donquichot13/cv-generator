'use client'

import { Project } from '@/lib/types'
import { generateId } from '@/lib/utils'
import { Plus, Trash2, X, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

interface Props {
  data: Project[]
  onChange: (projects: Project[]) => void
}

const empty = (): Project => ({ id: generateId(), name: '', description: '', url: '', technologies: [] })

export default function ProjectsForm({ data, onChange }: Props) {
  const [expanded, setExpanded] = useState<string | null>(data[0]?.id ?? null)
  const [techInput, setTechInput] = useState<Record<string, string>>({})

  const add = () => { const p = empty(); onChange([...data, p]); setExpanded(p.id) }
  const remove = (id: string) => { onChange(data.filter(p => p.id !== id)); if (expanded === id) setExpanded(null) }
  const update = (id: string, key: keyof Project, value: string | string[]) =>
    onChange(data.map(p => p.id === id ? { ...p, [key]: value } : p))

  const addTech = (id: string) => {
    const t = (techInput[id] ?? '').trim()
    if (!t) return
    const proj = data.find(p => p.id === id)
    if (proj && !proj.technologies.includes(t)) {
      update(id, 'technologies', [...proj.technologies, t])
    }
    setTechInput(prev => ({ ...prev, [id]: '' }))
  }

  const removeTech = (projId: string, tech: string) => {
    const proj = data.find(p => p.id === projId)
    if (proj) update(projId, 'technologies', proj.technologies.filter(t => t !== tech))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold" style={{ color: 'var(--foreground)' }}>Projets</h2>
        <button onClick={add} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
          style={{ background: '#7C3AED15', color: '#7C3AED' }}>
          <Plus size={13} />Ajouter
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 rounded-xl border-2 border-dashed" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>Aucun projet ajouté</p>
          <button onClick={add} className="mt-3 text-sm font-semibold" style={{ color: '#7C3AED' }}>+ Ajouter un projet</button>
        </div>
      )}

      <div className="space-y-3">
        {data.map(proj => (
          <div key={proj.id} className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between px-4 py-3 cursor-pointer"
              style={{ background: 'var(--background-secondary)' }}
              onClick={() => setExpanded(expanded === proj.id ? null : proj.id)}>
              <div className="text-sm font-semibold truncate" style={{ color: 'var(--foreground)' }}>
                {proj.name || 'Nouveau projet'}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                <button onClick={e => { e.stopPropagation(); remove(proj.id) }}
                  className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 hover:text-red-500"
                  style={{ color: 'var(--muted)' }}>
                  <Trash2 size={13} />
                </button>
                {expanded === proj.id ? <ChevronUp size={15} style={{ color: 'var(--muted)' }} /> : <ChevronDown size={15} style={{ color: 'var(--muted)' }} />}
              </div>
            </div>

            {expanded === proj.id && (
              <div className="p-4 space-y-3 border-t" style={{ borderColor: 'var(--border)' }}>
                <F label="Nom du projet" v={proj.name} onChange={v => update(proj.id, 'name', v)} placeholder="TaskFlow AI" />
                <F label="URL / Lien" v={proj.url} onChange={v => update(proj.id, 'url', v)} placeholder="github.com/mon-projet" />
                <F label="Description" v={proj.description} onChange={v => update(proj.id, 'description', v)}
                  placeholder="Décrivez le projet, son impact, les technologies utilisées..." textarea />

                {/* Technologies */}
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--muted)' }}>Technologies</label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {proj.technologies.map(tech => (
                      <span key={tech} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{ background: '#7C3AED15', color: '#7C3AED' }}>
                        {tech}
                        <button onClick={() => removeTech(proj.id, tech)} className="hover:text-red-500">
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input value={techInput[proj.id] ?? ''} onChange={e => setTechInput(prev => ({ ...prev, [proj.id]: e.target.value }))}
                      onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTech(proj.id))}
                      placeholder="Ex: React, puis Entrée" className="flex-1 px-3 py-1.5 text-sm rounded-lg"
                      style={{ background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }} />
                    <button onClick={() => addTech(proj.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                      style={{ background: '#7C3AED15', color: '#7C3AED' }}>
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function F({ label, v, onChange, placeholder = '', textarea = false }: { label: string; v: string; onChange: (v: string) => void; placeholder?: string; textarea?: boolean }) {
  const style = { background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }
  return (
    <div>
      <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--muted)' }}>{label}</label>
      {textarea
        ? <textarea value={v} onChange={e => onChange(e.target.value)} rows={3} placeholder={placeholder} className="w-full px-3 py-2 text-sm rounded-lg resize-none" style={style} />
        : <input value={v} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full px-3 py-2 text-sm rounded-lg" style={style} />
      }
    </div>
  )
}
