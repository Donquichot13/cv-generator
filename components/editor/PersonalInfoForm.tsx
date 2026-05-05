'use client'

import { PersonalInfo } from '@/lib/types'

interface Props {
  data: PersonalInfo
  onChange: (info: PersonalInfo) => void
}

function Field({ label, id, value, onChange, type = 'text', placeholder = '' }: {
  label: string; id: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--muted)' }}>{label}</label>
      {type === 'textarea' ? (
        <textarea id={id} value={value} onChange={e => onChange(e.target.value)} rows={3} placeholder={placeholder}
          className="w-full px-3 py-2 text-sm resize-none rounded-lg" style={{ background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }} />
      ) : (
        <input id={id} type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className="w-full px-3 py-2 text-sm rounded-lg" style={{ background: 'var(--input-bg)', color: 'var(--foreground)', border: '1px solid var(--border)', outline: 'none' }} />
      )}
    </div>
  )
}

export default function PersonalInfoForm({ data, onChange }: Props) {
  const update = (key: keyof PersonalInfo, value: string) => onChange({ ...data, [key]: value })

  return (
    <div className="space-y-4">
      <h2 className="text-base font-bold mb-4" style={{ color: 'var(--foreground)' }}>Informations Personnelles</h2>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Prénom" id="firstName" value={data.firstName} onChange={v => update('firstName', v)} placeholder="Marie" />
        <Field label="Nom" id="lastName" value={data.lastName} onChange={v => update('lastName', v)} placeholder="Dupont" />
      </div>
      <Field label="Titre / Poste" id="jobTitle" value={data.jobTitle} onChange={v => update('jobTitle', v)} placeholder="Développeuse Full-Stack Senior" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Email" id="email" type="email" value={data.email} onChange={v => update('email', v)} placeholder="marie@example.com" />
        <Field label="Téléphone" id="phone" value={data.phone} onChange={v => update('phone', v)} placeholder="+33 6 12 34 56 78" />
      </div>
      <Field label="Ville / Pays" id="location" value={data.location} onChange={v => update('location', v)} placeholder="Paris, France" />

      <div className="pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="text-xs font-semibold mb-3" style={{ color: 'var(--muted)' }}>Liens & réseaux (optionnel)</p>
        <div className="space-y-3">
          <Field label="LinkedIn" id="linkedin" value={data.linkedin} onChange={v => update('linkedin', v)} placeholder="linkedin.com/in/marie-dupont" />
          <Field label="GitHub" id="github" value={data.github} onChange={v => update('github', v)} placeholder="github.com/marie-dupont" />
          <Field label="Site web" id="website" value={data.website} onChange={v => update('website', v)} placeholder="marie-dupont.dev" />
          <Field label="URL Photo" id="photoUrl" value={data.photoUrl} onChange={v => update('photoUrl', v)} placeholder="https://..." />
        </div>
      </div>

      <div className="pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
        <Field label="Résumé / Profil professionnel" id="summary" type="textarea" value={data.summary}
          onChange={v => update('summary', v)}
          placeholder="Décrivez votre profil professionnel en 2-3 phrases percutantes..." />
      </div>
    </div>
  )
}
