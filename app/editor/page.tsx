'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Save, Eye, ArrowLeft, User, Briefcase, GraduationCap, Code2, Globe, FolderOpen, ChevronLeft, ChevronRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import { useCVContext } from '@/lib/cv-context'
import ModernTemplate from '@/components/templates/ModernTemplate'
import ClassicTemplate from '@/components/templates/ClassicTemplate'
import CreativeTemplate from '@/components/templates/CreativeTemplate'
import PersonalInfoForm from '@/components/editor/PersonalInfoForm'
import ExperienceForm from '@/components/editor/ExperienceForm'
import EducationForm from '@/components/editor/EducationForm'
import SkillsForm from '@/components/editor/SkillsForm'
import LanguagesForm from '@/components/editor/LanguagesForm'
import ProjectsForm from '@/components/editor/ProjectsForm'
import TemplateSelector from '@/components/editor/TemplateSelector'
import ColorPicker from '@/components/editor/ColorPicker'
import { CVData, PersonalInfo, Experience, Education, Skill, Language, Project, TemplateType } from '@/lib/types'

const SECTIONS = [
  { id: 'personal', label: 'Informations', icon: User },
  { id: 'experience', label: 'Expériences', icon: Briefcase },
  { id: 'education', label: 'Formation', icon: GraduationCap },
  { id: 'skills', label: 'Compétences', icon: Code2 },
  { id: 'languages', label: 'Langues', icon: Globe },
  { id: 'projects', label: 'Projets', icon: FolderOpen },
]

export default function EditorPage() {
  const { state, dispatch, saveToLocal } = useCVContext()
  const [activeSection, setActiveSection] = useState('personal')
  const [saved, setSaved] = useState(false)
  const [previewScale, setPreviewScale] = useState(0.55)

  const cv = state.currentCV

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth
      if (w >= 1280) setPreviewScale(0.62)
      else if (w >= 1024) setPreviewScale(0.52)
      else setPreviewScale(0.45)
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])

  const handleSave = () => {
    dispatch({ type: 'SAVE_CV' })
    saveToLocal()
    setSaved(true)
    setTimeout(() => setSaved(false), 2200)
  }

  const updateCV = useCallback(
    (updates: Partial<CVData>) => dispatch({ type: 'UPDATE_CURRENT_CV', payload: updates }),
    [dispatch]
  )

  const TemplateComp = cv.template === 'modern' ? ModernTemplate : cv.template === 'classic' ? ClassicTemplate : CreativeTemplate
  const sectionIdx = SECTIONS.findIndex(s => s.id === activeSection)

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--background)' }}>
      <Navbar />

      {/* ── Top Bar ── */}
      <div className="fixed top-16 inset-x-0 z-40 h-14 flex items-center px-4 gap-3 border-b"
        style={{ background: 'var(--background)', borderColor: 'var(--border)', backdropFilter: 'blur(12px)' }}>
        <Link href="/dashboard" className="flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-purple-500"
          style={{ color: 'var(--muted)' }}>
          <ArrowLeft size={14} />Retour
        </Link>

        <div className="h-4 w-px mx-1" style={{ background: 'var(--border)' }} />

        <input type="text" value={cv.title} onChange={e => updateCV({ title: e.target.value })}
          className="text-sm font-semibold bg-transparent border-none outline-none max-w-44"
          style={{ color: 'var(--foreground)' }} placeholder="Titre du CV..." />

        <div className="flex items-center gap-2 ml-auto">
          <TemplateSelector value={cv.template} onChange={(t: TemplateType) => updateCV({ template: t })} />
          <ColorPicker value={cv.primaryColor} onChange={(c: string) => updateCV({ primaryColor: c })} />

          <Link href="/preview" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all hover:border-purple-400"
            style={{ color: 'var(--foreground)', borderColor: 'var(--border)' }}>
            <Eye size={13} />Aperçu
          </Link>

          <motion.button onClick={handleSave} whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white transition-all"
            style={{ background: saved ? '#10B981' : 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
            <Save size={13} />
            {saved ? 'Sauvegardé !' : 'Sauvegarder'}
          </motion.button>
        </div>
      </div>

      {/* ── Main Layout ── */}
      <div className="flex flex-1 pt-[120px]">

        {/* Left: Form panel */}
        <div className="w-full lg:w-[42%] xl:w-[38%] flex flex-col border-r" style={{ borderColor: 'var(--border)' }}>

          {/* Section tabs */}
          <div className="flex overflow-x-auto border-b px-2 pt-1 gap-0.5 flex-shrink-0"
            style={{ borderColor: 'var(--border)', background: 'var(--background-secondary)' }}>
            {SECTIONS.map(sec => (
              <button key={sec.id} onClick={() => setActiveSection(sec.id)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-t-lg transition-all flex-shrink-0"
                style={{
                  color: activeSection === sec.id ? '#7C3AED' : 'var(--muted)',
                  background: activeSection === sec.id ? 'var(--background)' : 'transparent',
                  borderBottom: activeSection === sec.id ? '2px solid #7C3AED' : '2px solid transparent',
                }}>
                <sec.icon size={12} />
                {sec.label}
              </button>
            ))}
          </div>

          {/* Form content */}
          <div className="flex-1 overflow-y-auto p-5">
            <AnimatePresence mode="wait">
              <motion.div key={activeSection} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.18 }}>

                {activeSection === 'personal' && (
                  <PersonalInfoForm data={cv.personalInfo}
                    onChange={(info: PersonalInfo) => updateCV({ personalInfo: info })} />
                )}
                {activeSection === 'experience' && (
                  <ExperienceForm data={cv.experiences}
                    onChange={(exps: Experience[]) => updateCV({ experiences: exps })} />
                )}
                {activeSection === 'education' && (
                  <EducationForm data={cv.education}
                    onChange={(edu: Education[]) => updateCV({ education: edu })} />
                )}
                {activeSection === 'skills' && (
                  <SkillsForm data={cv.skills}
                    onChange={(skills: Skill[]) => updateCV({ skills })} />
                )}
                {activeSection === 'languages' && (
                  <LanguagesForm data={cv.languages}
                    onChange={(langs: Language[]) => updateCV({ languages: langs })} />
                )}
                {activeSection === 'projects' && (
                  <ProjectsForm data={cv.projects}
                    onChange={(projects: Project[]) => updateCV({ projects })} />
                )}

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev / Next navigation */}
          <div className="flex justify-between items-center px-4 py-3 border-t flex-shrink-0"
            style={{ borderColor: 'var(--border)', background: 'var(--background-secondary)' }}>
            <button onClick={() => sectionIdx > 0 && setActiveSection(SECTIONS[sectionIdx - 1].id)}
              disabled={sectionIdx === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border disabled:opacity-40 transition-all"
              style={{ borderColor: 'var(--border)', color: 'var(--foreground)', background: 'var(--card)' }}>
              <ChevronLeft size={13} />Précédent
            </button>
            <span className="text-xs" style={{ color: 'var(--muted)' }}>{sectionIdx + 1} / {SECTIONS.length}</span>
            <button onClick={() => sectionIdx < SECTIONS.length - 1 && setActiveSection(SECTIONS[sectionIdx + 1].id)}
              disabled={sectionIdx === SECTIONS.length - 1}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border disabled:opacity-40 transition-all"
              style={{ borderColor: 'var(--border)', color: 'var(--foreground)', background: 'var(--card)' }}>
              Suivant<ChevronRight size={13} />
            </button>
          </div>
        </div>

        {/* Right: Live preview */}
        <div className="hidden lg:flex flex-1 flex-col items-center overflow-auto py-8 px-4"
          style={{ background: 'var(--background-secondary)' }}>
          <p className="text-xs font-medium mb-5" style={{ color: 'var(--muted)' }}>
            Aperçu en temps réel — {cv.template}
          </p>
          <motion.div
            key={cv.template + cv.primaryColor}
            initial={{ opacity: 0.7, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            style={{
              transform: `scale(${previewScale})`,
              transformOrigin: 'top center',
              boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
              borderRadius: 6,
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <TemplateComp data={cv} />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
