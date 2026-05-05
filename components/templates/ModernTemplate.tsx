import { CVData } from '@/lib/types'
import { formatDate } from '@/lib/utils'

interface Props {
  data: CVData
}

function SectionTitle({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <h2 style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#111827', margin: '0 0 4px' }}>
        {children}
      </h2>
      <div style={{ height: 2, width: 28, background: color, borderRadius: 1 }} />
    </div>
  )
}

export default function ModernTemplate({ data }: Props) {
  const { personalInfo: info, experiences, education, skills, languages, projects, primaryColor } = data
  const fullName = [info.firstName, info.lastName].filter(Boolean).join(' ') || 'Votre Nom'

  return (
    <div style={{ width: 794, minHeight: 1123, fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif", display: 'flex', fontSize: 12, background: '#fff' }}>

      {/* SIDEBAR */}
      <div style={{ width: 230, minHeight: '100%', background: primaryColor, padding: '32px 18px', display: 'flex', flexDirection: 'column', gap: 22, flexShrink: 0, color: '#fff' }}>

        {/* Avatar + Name */}
        <div style={{ textAlign: 'center' }}>
          {info.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={info.photoUrl} alt={fullName} style={{ width: 88, height: 88, borderRadius: '50%', objectFit: 'cover', border: '3px solid rgba(255,255,255,0.35)', margin: '0 auto 12px', display: 'block' }} />
          ) : (
            <div style={{ width: 88, height: 88, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 26, fontWeight: 800, color: 'rgba(255,255,255,0.85)' }}>
              {(info.firstName?.[0] ?? '') + (info.lastName?.[0] ?? '') || '?'}
            </div>
          )}
          <h1 style={{ fontSize: 16, fontWeight: 800, margin: 0, color: '#fff', lineHeight: 1.25 }}>{fullName}</h1>
          {info.jobTitle && <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.72)', margin: '5px 0 0', fontWeight: 500, lineHeight: 1.4 }}>{info.jobTitle}</p>}
        </div>

        {/* Contact */}
        {(info.email || info.phone || info.location || info.linkedin || info.github || info.website) && (
          <div>
            <h2 style={{ fontSize: 9, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.55)', margin: '0 0 10px' }}>Contact</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {info.email && <SidebarItem icon="✉" text={info.email} />}
              {info.phone && <SidebarItem icon="☎" text={info.phone} />}
              {info.location && <SidebarItem icon="⌖" text={info.location} />}
              {info.linkedin && <SidebarItem icon="in" text={info.linkedin} />}
              {info.github && <SidebarItem icon="⌥" text={info.github} />}
              {info.website && <SidebarItem icon="◉" text={info.website} />}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h2 style={{ fontSize: 9, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.55)', margin: '0 0 10px' }}>Compétences</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {skills.map(skill => (
                <div key={skill.id}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.9)', marginBottom: 3, fontWeight: 500 }}>{skill.name}</div>
                  <div style={{ height: 3, background: 'rgba(255,255,255,0.2)', borderRadius: 2 }}>
                    <div style={{ height: '100%', width: `${(skill.level / 5) * 100}%`, background: 'rgba(255,255,255,0.85)', borderRadius: 2 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <div>
            <h2 style={{ fontSize: 9, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.55)', margin: '0 0 10px' }}>Langues</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {languages.map(lang => (
                <div key={lang.id}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.92)', fontWeight: 600 }}>{lang.name}</div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.58)', marginTop: 1 }}>{lang.level}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, background: '#fff', padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {info.summary && (
          <div>
            <SectionTitle color={primaryColor}>Profil</SectionTitle>
            <p style={{ fontSize: 11, lineHeight: 1.75, color: '#374151', margin: 0 }}>{info.summary}</p>
          </div>
        )}

        {experiences.length > 0 && (
          <div>
            <SectionTitle color={primaryColor}>Expériences Professionnelles</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {experiences.map(exp => (
                <div key={exp.id} style={{ paddingLeft: 14, borderLeft: `2px solid ${primaryColor}28`, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: -5, top: 5, width: 8, height: 8, borderRadius: '50%', background: primaryColor }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 style={{ fontSize: 12, fontWeight: 700, color: '#111827', margin: 0 }}>{exp.position}</h3>
                    <span style={{ fontSize: 9, color: '#6B7280', whiteSpace: 'nowrap', marginLeft: 8, flexShrink: 0 }}>
                      {formatDate(exp.startDate)} — {exp.current ? 'Présent' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: primaryColor, margin: '2px 0 4px' }}>
                    {exp.company}{exp.location && ` · ${exp.location}`}
                  </div>
                  {exp.description && <p style={{ fontSize: 10, color: '#4B5563', lineHeight: 1.65, margin: 0 }}>{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {education.length > 0 && (
          <div>
            <SectionTitle color={primaryColor}>Formation</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {education.map(edu => (
                <div key={edu.id} style={{ paddingLeft: 14, borderLeft: `2px solid ${primaryColor}28`, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: -5, top: 5, width: 8, height: 8, borderRadius: '50%', background: primaryColor }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 style={{ fontSize: 12, fontWeight: 700, color: '#111827', margin: 0 }}>
                      {edu.degree}{edu.field && ` en ${edu.field}`}
                    </h3>
                    <span style={{ fontSize: 9, color: '#6B7280', whiteSpace: 'nowrap', marginLeft: 8, flexShrink: 0 }}>
                      {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                    </span>
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: primaryColor, margin: '2px 0' }}>
                    {edu.institution}{edu.grade && ` · ${edu.grade}`}
                  </div>
                  {edu.description && <p style={{ fontSize: 10, color: '#4B5563', lineHeight: 1.65, margin: '3px 0 0' }}>{edu.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <SectionTitle color={primaryColor}>Projets</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {projects.map(proj => (
                <div key={proj.id}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#111827' }}>{proj.name}</span>
                    {proj.url && <span style={{ fontSize: 9, color: primaryColor }}>↗ {proj.url}</span>}
                  </div>
                  {proj.description && <p style={{ fontSize: 10, color: '#4B5563', lineHeight: 1.65, margin: '0 0 4px' }}>{proj.description}</p>}
                  {proj.technologies.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                      {proj.technologies.map(tech => (
                        <span key={tech} style={{ fontSize: 9, padding: '1px 7px', borderRadius: 4, background: `${primaryColor}14`, color: primaryColor, fontWeight: 600 }}>{tech}</span>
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
  )
}

function SidebarItem({ icon, text }: { icon: string; text: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
      <span style={{ fontSize: 10, opacity: 0.65, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.85)', wordBreak: 'break-all', lineHeight: 1.4 }}>{text}</span>
    </div>
  )
}
