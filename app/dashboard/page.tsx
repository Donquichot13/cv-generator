'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Plus, FileText, Eye, Download, Trash2, Edit3, Clock } from 'lucide-react'
import Navbar from '@/components/Navbar'
import { useCVContext } from '@/lib/cv-context'
import { CVData } from '@/lib/types'

const templateColors: Record<string, string> = {
  modern: '#7C3AED',
  classic: '#1F2937',
  creative: '#0EA5E9',
}

function CVCard({ cv, onDelete, onEdit }: { cv: CVData; onDelete: (id: string) => void; onEdit: (cv: CVData) => void }) {
  const color = templateColors[cv.template] ?? '#7C3AED'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="rounded-2xl border overflow-hidden hover:shadow-xl transition-all group"
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Mini preview */}
      <div className="h-28 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${color}18, ${color}06)` }} />
        <div className="absolute inset-y-0 left-0 w-12" style={{ background: `${color}30` }} />
        <div className="absolute top-3 left-2 w-8 h-8 rounded-full" style={{ background: `${color}40`, border: `2px solid ${color}30` }} />
        <div className="absolute inset-0 pl-16 pr-3 pt-3 space-y-1.5">
          <div className="h-2 rounded-full w-24" style={{ background: `${color}50` }} />
          <div className="h-1.5 rounded-full w-16" style={{ background: `${color}30` }} />
          {[1, 2].map(i => <div key={i} className="h-1.5 rounded-full bg-gray-200/80" style={{ width: `${80 - i * 15}%` }} />)}
        </div>
        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-semibold capitalize"
          style={{ background: `${color}18`, color }}>
          {cv.template}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold mb-0.5 truncate" style={{ color: 'var(--foreground)' }}>{cv.title}</h3>
        {cv.personalInfo.firstName && (
          <p className="text-sm mb-3 truncate" style={{ color: 'var(--muted)' }}>
            {cv.personalInfo.firstName} {cv.personalInfo.lastName}
            {cv.personalInfo.jobTitle && ` — ${cv.personalInfo.jobTitle}`}
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--muted)' }}>
            <Eye size={11} /><span>{cv.views}</span>
          </div>
          <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--muted)' }}>
            <Download size={11} /><span>{cv.downloads}</span>
          </div>
          <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--muted)' }}>
            <Clock size={11} /><span>{new Date(cv.updatedAt).toLocaleDateString('fr-FR')}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button onClick={() => onEdit(cv)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-[1.02]"
            style={{ background: `${color}15`, color }}>
            <Edit3 size={13} />Éditer
          </button>
          <Link href="/preview"
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-all hover:scale-[1.02]"
            style={{ color: 'var(--foreground)', borderColor: 'var(--border)' }}>
            <Eye size={13} />Aperçu
          </Link>
          <button onClick={() => onDelete(cv.id)}
            className="w-9 h-9 rounded-lg flex items-center justify-center border transition-all hover:border-red-400 hover:bg-red-50 hover:text-red-500"
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function DashboardPage() {
  const router = useRouter()
  const { state, dispatch, saveToLocal } = useCVContext()

  const handleCreate = () => {
    dispatch({ type: 'CREATE_CV' })
    router.push('/editor')
  }

  const handleEdit = (cv: CVData) => {
    dispatch({ type: 'SET_CURRENT_CV', payload: cv })
    router.push('/editor')
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Supprimer ce CV définitivement ?')) {
      dispatch({ type: 'DELETE_CV', payload: id })
      saveToLocal()
    }
  }

  const totalViews = state.cvList.reduce((s, cv) => s + cv.views, 0)
  const totalDownloads = state.cvList.reduce((s, cv) => s + cv.downloads, 0)

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold" style={{ color: 'var(--foreground)' }}>
              Mes CV
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
              className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
              {state.cvList.length} CV{state.cvList.length > 1 ? 's' : ''} créé{state.cvList.length > 1 ? 's' : ''}
            </motion.p>
          </div>

          <motion.button initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            onClick={handleCreate}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
            <Plus size={18} />Nouveau CV
          </motion.button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'CV Créés', value: state.cvList.length, icon: FileText, color: '#7C3AED' },
            { label: 'Vues Totales', value: totalViews, icon: Eye, color: '#0EA5E9' },
            { label: 'Téléchargements', value: totalDownloads, icon: Download, color: '#10B981' },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15` }}>
                  <stat.icon size={18} style={{ color: stat.color }} />
                </div>
                <div>
                  <div className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>{stat.value}</div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>{stat.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CV Grid */}
        {state.cvList.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-center py-24 rounded-2xl border-2 border-dashed" style={{ borderColor: 'var(--border)' }}>
            <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: '#7C3AED15' }}>
              <FileText size={28} style={{ color: '#7C3AED' }} />
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>Aucun CV créé</h3>
            <p className="mb-6 text-sm" style={{ color: 'var(--muted)' }}>Créez votre premier CV professionnel en quelques minutes.</p>
            <button onClick={handleCreate}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
              <Plus size={18} />Créer mon premier CV
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {state.cvList.map((cv) => (
              <CVCard key={cv.id} cv={cv} onDelete={handleDelete} onEdit={handleEdit} />
            ))}

            {/* Add new card */}
            <motion.button whileHover={{ y: -5 }} onClick={handleCreate}
              className="min-h-[200px] flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed transition-all hover:border-purple-400"
              style={{ borderColor: 'var(--border)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: '#7C3AED15' }}>
                <Plus size={22} style={{ color: '#7C3AED' }} />
              </div>
              <span className="text-sm font-medium" style={{ color: 'var(--muted)' }}>Nouveau CV</span>
            </motion.button>
          </div>
        )}
      </main>
    </div>
  )
}
