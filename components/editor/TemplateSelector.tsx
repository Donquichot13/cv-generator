'use client'

import { TemplateType } from '@/lib/types'
import { useState, useRef, useEffect } from 'react'
import { Layers, ChevronDown } from 'lucide-react'

interface Props {
  value: TemplateType
  onChange: (t: TemplateType) => void
}

const options: { value: TemplateType; label: string; color: string }[] = [
  { value: 'modern', label: 'Modern', color: '#7C3AED' },
  { value: 'classic', label: 'Classic', color: '#1F2937' },
  { value: 'creative', label: 'Creative', color: '#0EA5E9' },
]

export default function TemplateSelector({ value, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = options.find(o => o.value === value)!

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
        <Layers size={13} style={{ color: current.color }} />
        {current.label}
        <ChevronDown size={12} style={{ color: 'var(--muted)' }} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 w-36 rounded-xl border shadow-xl z-50 overflow-hidden"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          {options.map(opt => (
            <button key={opt.value} onClick={() => { onChange(opt.value); setOpen(false) }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-left transition-colors"
              style={{
                background: opt.value === value ? `${opt.color}12` : 'transparent',
                color: opt.value === value ? opt.color : 'var(--foreground)',
              }}>
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: opt.color }} />
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
