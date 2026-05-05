import { CVData } from '@/lib/types'
import { formatDate } from '@/lib/utils'

interface Props {
  data: CVData
}

export default function CreativeTemplate({ data }: Props) {
  const { personalInfo: info, experiences, education, skills, languages, projects, primaryColor } = data
  const fullName = [info.firstName, info.lastName].filter(Boolean).join(' ') || 'Votre Nom'

  return (
    <div style={{ width: 794, minHeight: 1123, fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif", fontSize: 12, background: '#fff' }}>

      {/* HEADER with gradient */}
      <div style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}CC)`, padding: '36px 36px 28px', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', right: -20, top: -20, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', right: 40, bottom: -30, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 20, position: 'relative' }}>
          {info.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={info.photoUrl} alt={fullName} style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '3px solid rgba(255,255,255,0.4)', flexShrink: 0 }} />
          ) : (
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, color: 'rgba(255,255,255,0.85)', flexShrink: 0 }}>
              {(info.firstName?.[0] ?? '') + (info.lastName?.[0] ?? '') || '?'}
            </div>
          )}
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: '#fff', margin: '0 0 3px', letterSpacing: '-0.3px' }}>{fullName}</h1>
            {info.jobTitle && <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.78)', margin: '0 0 12px', fontWeight: 500 }}>{info.jobTitle}</p>}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px 16px' }}>
              {info.email && <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.8)' }}>✉ {info.email}</span>}
              {info.phone && <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.8)' }}>☎ {info.phone}</span>}
              {info.location && <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.8)' }}>⌖ {info.location}</span>}
              {info.linkedin && <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.8)' }}>in {info.linkedin}</span>}
              {info.github && <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.8)' }}>⌥ {info.github}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div style={{ display: 'flex', gap: 0 }}>

        {/* Left main */}
        <div style={{ flex: 1, padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>

          {experiences.length > 0 && (
            <div>
              <CreativeSectionTitle color={primaryColor}>Expériences Professionnelles</CreativeSectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {experiences.map(exp => (
                  <div key={exp.id} style={{ display: 'flex', gap: 12 }}>
                    {/* Timeline dot */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: primaryColor, border: `2px solid ${primaryColor}40`, flexShrink: 0 }} />
                      <div style={{ flex: 1, width: 1, background: `${primaryColor}20`, marginTop: 4 }} />
                    </div>
                    <div style={{ paddingBottom: 12, flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 }}>
                        <h3 style={{ fontSize: 12, fontWeight: 700, color: '#111827', margin: 0 }}>{exp.position}</h3>
                        <span style={{ fontSize: 9, color: '#fff', background: primaryColor, padding: '2px 8px', borderRadius: 10, whiteSpace: 'nowrap', flexShrink: 0, marginLeft: 8, fontWeight: 600 }}>
                          {formatDate(exp.startDate)} — {exp.current ? 'Présent' : formatDate(exp.endDate)}
                        </span>
                      </div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: primaryColor, marginBottom: 4 }}>
                        {exp.company}{exp.location && ` · ${exp.location}`}
                      </div>
                      {exp.description && <p style={{ fontSize: 10, color: '#4B5563', lineHeight: 1.65, margin: 0 }}>{exp.description}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {education.length > 0 && (
            <div>
              <CreativeSectionTitle color={primaryColor}>Formation</CreativeSectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {education.map(edu => (
                  <div key={edu.id} style={{ display: 'flex', gap: 12 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 3, background: primaryColor, flexShrink: 0, marginTop: 3 }} />
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 }}>
                        <h3 style={{ fontSize: 12, fontWeight: 700, color: '#111827', margin: 0 }}>
                          {edu.degree}{edu.field && ` en ${edu.field}`}
                        </h3>
                        <span style={{ fontSize: 9, color: '#6B7280', marginLeft: 8, whiteSpace: 'nowrap', flexShrink: 0 }}>
                          {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                        </span>
                      </div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: primaryColor }}>
                        {edu.institution}{edu.grade && ` · ${edu.grade}`}
                      </div>
                      {edu.description && <p style={{ fontSize: 10, color: '#4B5563', lineHeight: 1.65, margin: '3px 0 0' }}>{edu.description}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div style={{ width: 220, padding: '24px 18px 24px 0', paddingLeft: 20, borderLeft: `2px dashed ${primaryColor}18`, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>

          {info.summary && (
            <div>
              <CreativeSectionTitle color={primaryColor}>À Propos</CreativeSectionTitle>
              <p style={{ fontSize: 10, lineHeight: 1.7, color: '#4B5563', margin: 0 }}>{info.summary}</p>
            </div>
          )}

          {skills.length > 0 && (
            <div>
              <CreativeSectionTitle color={primaryColor}>Compétences</CreativeSectionTitle>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {skills.map(skill => (
                  <div key={skill.id} style={{ fontSize: 9, padding: '3px 9px', borderRadius: 12, background: `${primaryColor}14`, color: primaryColor, fontWeight: 700, border: `1px solid ${primaryColor}25` }}>
                    {skill.name}
                    {' · '}
                    {'■'.repeat(skill.level) + '□'.repeat(5 - skill.level)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {languages.length > 0 && (
            <div>
              <CreativeSectionTitle color={primaryColor}>Langues</CreativeSectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {languages.map(lang => (
                  <div key={lang.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: primaryColor, flexShrink: 0 }} />
                    <div>
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>{lang.name}</span>
                      <span style={{ fontSize: 9, color: '#6B7280', marginLeft: 4 }}>{lang.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div>
              <CreativeSectionTitle color={primaryColor}>Projets</CreativeSectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {projects.map(proj => (
                  <div key={proj.id} style={{ padding: '8px 10px', borderRadius: 8, background: `${primaryColor}08`, border: `1px solid ${primaryColor}18` }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: '#111827', marginBottom: 2 }}>{proj.name}</div>
                    {proj.url && <div style={{ fontSize: 8, color: primaryColor, marginBottom: 2 }}>↗ {proj.url}</div>}
                    {proj.description && <p style={{ fontSize: 9, color: '#6B7280', lineHeight: 1.55, margin: '0 0 4px' }}>{proj.description}</p>}
                    {proj.technologies.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                        {proj.technologies.map(tech => (
                          <span key={tech} style={{ fontSize: 8, padding: '1px 5px', borderRadius: 3, background: `${primaryColor}20`, color: primaryColor, fontWeight: 700 }}>{tech}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function CreativeSectionTitle({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 3, height: 14, background: color, borderRadius: 2 }} />
        <h2 style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#111827', margin: 0 }}>
          {children}
        </h2>
      </div>
    </div>
  )
}
