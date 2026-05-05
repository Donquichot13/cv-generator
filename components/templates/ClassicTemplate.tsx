import { CVData } from '@/lib/types'
import { formatDate } from '@/lib/utils'

interface Props {
  data: CVData
}

function Divider({ color }: { color: string }) {
  return <div style={{ height: 1, background: `${color}22`, margin: '4px 0' }} />
}

function SectionTitle({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
      <h2 style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color, margin: 0, whiteSpace: 'nowrap' }}>
        {children}
      </h2>
      <div style={{ flex: 1, height: 1, background: `${color}30` }} />
    </div>
  )
}

export default function ClassicTemplate({ data }: Props) {
  const { personalInfo: info, experiences, education, skills, languages, projects, primaryColor } = data
  const fullName = [info.firstName, info.lastName].filter(Boolean).join(' ') || 'Votre Nom'

  return (
    <div style={{ width: 794, minHeight: 1123, fontFamily: "'Inter','Georgia',serif", fontSize: 12, background: '#fff' }}>

      {/* HEADER */}
      <div style={{ background: primaryColor, padding: '28px 36px 24px' }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', margin: '0 0 4px', letterSpacing: '-0.5px' }}>{fullName}</h1>
        {info.jobTitle && <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', margin: '0 0 14px', fontWeight: 500 }}>{info.jobTitle}</p>}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px', marginTop: 6 }}>
          {info.email && <ContactItem icon="✉" text={info.email} />}
          {info.phone && <ContactItem icon="☎" text={info.phone} />}
          {info.location && <ContactItem icon="⌖" text={info.location} />}
          {info.linkedin && <ContactItem icon="in" text={info.linkedin} />}
          {info.github && <ContactItem icon="⌥" text={info.github} />}
          {info.website && <ContactItem icon="◉" text={info.website} />}
        </div>
      </div>

      {/* BODY */}
      <div style={{ display: 'flex', gap: 0, padding: '24px 36px', flex: 1 }}>

        {/* Main column */}
        <div style={{ flex: 1, paddingRight: 24 }}>

          {info.summary && (
            <div style={{ marginBottom: 20 }}>
              <SectionTitle color={primaryColor}>Profil Professionnel</SectionTitle>
              <p style={{ fontSize: 11, lineHeight: 1.75, color: '#374151', margin: 0 }}>{info.summary}</p>
            </div>
          )}

          {experiences.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <SectionTitle color={primaryColor}>Expériences</SectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {experiences.map((exp, i) => (
                  <div key={exp.id}>
                    {i > 0 && <Divider color={primaryColor} />}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 }}>
                      <h3 style={{ fontSize: 12, fontWeight: 700, color: '#111827', margin: 0 }}>{exp.position}</h3>
                      <span style={{ fontSize: 9, color: '#6B7280', whiteSpace: 'nowrap', marginLeft: 8, background: `${primaryColor}12`, padding: '2px 8px', borderRadius: 4, fontWeight: 500 }}>
                        {formatDate(exp.startDate)} — {exp.current ? 'Présent' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: primaryColor, marginBottom: 4 }}>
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
                {education.map((edu, i) => (
                  <div key={edu.id}>
                    {i > 0 && <Divider color={primaryColor} />}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 }}>
                      <h3 style={{ fontSize: 12, fontWeight: 700, color: '#111827', margin: 0 }}>
                        {edu.degree}{edu.field && ` en ${edu.field}`}
                      </h3>
                      <span style={{ fontSize: 9, color: '#6B7280', whiteSpace: 'nowrap', marginLeft: 8 }}>
                        {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                      </span>
                    </div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: primaryColor }}>
                      {edu.institution}{edu.grade && ` · ${edu.grade}`}
                    </div>
                    {edu.description && <p style={{ fontSize: 10, color: '#4B5563', lineHeight: 1.65, margin: '3px 0 0' }}>{edu.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div style={{ width: 200, paddingLeft: 20, borderLeft: `1px solid ${primaryColor}18`, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>

          {skills.length > 0 && (
            <div>
              <SectionTitle color={primaryColor}>Compétences</SectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {skills.map(skill => (
                  <div key={skill.id}>
                    <div style={{ fontSize: 10, fontWeight: 600, color: '#374151', marginBottom: 2 }}>{skill.name}</div>
                    <div style={{ height: 3, background: '#E5E7EB', borderRadius: 2 }}>
                      <div style={{ height: '100%', width: `${(skill.level / 5) * 100}%`, background: primaryColor, borderRadius: 2 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {languages.length > 0 && (
            <div>
              <SectionTitle color={primaryColor}>Langues</SectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {languages.map(lang => (
                  <div key={lang.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '3px 0', borderBottom: `1px solid ${primaryColor}10` }}>
                    <span style={{ fontSize: 10, fontWeight: 600, color: '#374151' }}>{lang.name}</span>
                    <span style={{ fontSize: 9, color: '#6B7280' }}>{lang.level}</span>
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
                    <div style={{ fontSize: 10, fontWeight: 700, color: '#111827', marginBottom: 2 }}>{proj.name}</div>
                    {proj.url && <div style={{ fontSize: 9, color: primaryColor, marginBottom: 2 }}>↗ {proj.url}</div>}
                    {proj.description && <p style={{ fontSize: 9, color: '#4B5563', lineHeight: 1.6, margin: '0 0 3px' }}>{proj.description}</p>}
                    {proj.technologies.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                        {proj.technologies.map(tech => (
                          <span key={tech} style={{ fontSize: 8, padding: '1px 5px', borderRadius: 3, background: `${primaryColor}14`, color: primaryColor, fontWeight: 600 }}>{tech}</span>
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

function ContactItem({ icon, text }: { icon: string; text: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>{icon}</span>
      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.88)' }}>{text}</span>
    </div>
  )
}
