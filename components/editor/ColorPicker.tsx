'use client'

import { useState, useRef, useEffect } from 'react'
import { Palette } from 'lucide-react'

interface Props {
  value: string
  onChange: (c: string) => void
}

const PRESETS = ['#7C3AED', '#2563EB', '#0EA5E9', '#059669', '#D97706', '#DC2626', '#DB2777', '#0F172A']

export default function ColorPicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
        style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--foreground)' }}>
        <div className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ background: value }} />
        <Palette size={13} style={{ color: 'var(--muted)' }} />
        Couleur
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 p-3 rounded-xl border shadow-xl z-50 w-40"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <div className="text-xs font-semibold mb-2" style={{ color: 'var(--muted)' }}>Couleur principale</div>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {PRESETS.map(c => (
              <button key={c} onClick={() => { onChange(c); setOpen(false) }}
                className="w-7 h-7 rounded-lg transition-transform hover:scale-110"
                style={{ background: c, border: c === value ? '2px solid white' : '2px solid transparent', boxShadow: c === value ? `0 0 0 2px ${c}` : 'none' }} />
            ))}
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: 'var(--muted)' }}>Personnalisée</label>
            <input type="color" value={value} onChange={e => onChange(e.target.value)}
              className="w-full h-8 rounded-lg cursor-pointer border-0"
              style={{ padding: 2, background: 'var(--input-bg)' }} />
          </div>
        </div>
      )}
    </div>
  )
}
