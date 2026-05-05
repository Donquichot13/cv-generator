'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Download, Edit3, Share2, Printer } from 'lucide-react'
import Navbar from '@/components/Navbar'
import { useCVContext } from '@/lib/cv-context'
import ModernTemplate from '@/components/templates/ModernTemplate'
import ClassicTemplate from '@/components/templates/ClassicTemplate'
import CreativeTemplate from '@/components/templates/CreativeTemplate'

export default function PreviewPage() {
  const { state, dispatch } = useCVContext()
  const [downloading, setDownloading] = useState(false)
  const [copied, setCopied] = useState(false)
  const cvRef = useRef<HTMLDivElement>(null)
  const cv = state.currentCV

  const TemplateComp = cv.template === 'modern' ? ModernTemplate : cv.template === 'classic' ? ClassicTemplate : CreativeTemplate

  const handlePrint = () => {
    window.print()
    dispatch({ type: 'UPDATE_CURRENT_CV', payload: { downloads: cv.downloads + 1 } })
  }

  const handleDownloadPDF = async () => {
    setDownloading(true)
    try {
      // Utilise l'API print du navigateur pour générer le PDF
      // Dans une version production, on utiliserait @react-pdf/renderer
      const style = document.createElement('style')
      style.innerHTML = `
        @media print {
          body * { visibility: hidden !important; }
          #cv-print-area, #cv-print-area * { visibility: visible !important; }
          #cv-print-area { position: fixed !important; top: 0 !important; left: 0 !important; width: 100% !important; z-index: 9999 !important; }
          @page { size: A4; margin: 0; }
        }
      `
      document.head.appendChild(style)
      window.print()
      document.head.removeChild(style)
      dispatch({ type: 'UPDATE_CURRENT_CV', payload: { downloads: cv.downloads + 1 } })
    } finally {
      setDownloading(false)
    }
  }

  const handleShare = async () => {
    const url = window.location.href
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const fullName = [cv.personalInfo.firstName, cv.personalInfo.lastName].filter(Boolean).join(' ') || 'CV'

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Navbar />

      {/* Top bar */}
      <div className="fixed top-16 inset-x-0 z-40 h-14 flex items-center px-4 gap-3 border-b"
        style={{ background: 'var(--background)', borderColor: 'var(--border)' }}>
        <Link href="/editor" className="flex items-center gap-1.5 text-xs font-medium hover:text-purple-500 transition-colors"
          style={{ color: 'var(--muted)' }}>
          <ArrowLeft size={14} />Retour à l&apos;éditeur
        </Link>

        <div className="h-4 w-px mx-1" style={{ background: 'var(--border)' }} />

        <div className="flex-1 min-w-0">
          <span className="text-sm font-semibold truncate block" style={{ color: 'var(--foreground)' }}>
            {fullName} — {cv.title}
          </span>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <Link href="/editor"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all hover:border-purple-400"
            style={{ color: 'var(--foreground)', borderColor: 'var(--border)' }}>
            <Edit3 size={13} />Modifier
          </Link>

          <button onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
            style={{ color: 'var(--foreground)', borderColor: 'var(--border)' }}>
            <Share2 size={13} />
            {copied ? 'Copié !' : 'Partager'}
          </button>

          <button onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all hover:border-purple-400"
            style={{ color: 'var(--foreground)', borderColor: 'var(--border)' }}>
            <Printer size={13} />Imprimer
          </button>

          <motion.button onClick={handleDownloadPDF} disabled={downloading} whileTap={{ scale: 0.96 }}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white transition-all disabled:opacity-70"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
            <Download size={13} />
            {downloading ? 'Génération...' : 'Télécharger PDF'}
          </motion.button>
        </div>
      </div>

      {/* CV Preview area */}
      <div className="pt-28 pb-16 flex flex-col items-center" style={{ background: 'var(--background-secondary)', minHeight: '100vh' }}>
        {/* Stats bar */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-6 mb-8 px-6 py-3 rounded-2xl border text-xs"
          style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--muted)' }}>
          <div>Template : <strong style={{ color: 'var(--foreground)' }} className="capitalize">{cv.template}</strong></div>
          <div className="w-px h-3" style={{ background: 'var(--border)' }} />
          <div>Sections : <strong style={{ color: 'var(--foreground)' }}>
            {[
              cv.personalInfo.summary && 'Profil',
              cv.experiences.length > 0 && `${cv.experiences.length} exp.`,
              cv.education.length > 0 && `${cv.education.length} form.`,
              cv.skills.length > 0 && `${cv.skills.length} compét.`,
              cv.languages.length > 0 && `${cv.languages.length} langues`,
              cv.projects.length > 0 && `${cv.projects.length} projets`,
            ].filter(Boolean).join(', ')}
          </strong></div>
          <div className="w-px h-3" style={{ background: 'var(--border)' }} />
          <div>Téléchargements : <strong style={{ color: 'var(--foreground)' }}>{cv.downloads}</strong></div>
        </motion.div>

        {/* The CV */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          id="cv-print-area"
          ref={cvRef}
          style={{
            boxShadow: '0 32px 80px rgba(0,0,0,0.2)',
            borderRadius: 6,
            overflow: 'hidden',
            maxWidth: '100%',
          }}
        >
          <TemplateComp data={cv} />
        </motion.div>

        {/* Action buttons below */}
        <div className="flex items-center gap-4 mt-8">
          <button onClick={handleDownloadPDF}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.03]"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
            <Download size={16} />Télécharger en PDF
          </button>
          <Link href="/editor"
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border transition-all hover:scale-[1.03]"
            style={{ color: 'var(--foreground)', borderColor: 'var(--border)', background: 'var(--card)' }}>
            <Edit3 size={16} />Modifier le CV
          </Link>
        </div>

        <p className="mt-4 text-xs" style={{ color: 'var(--muted)' }}>
          Utilisez Ctrl+P ou le bouton Imprimer pour générer un PDF via votre navigateur
        </p>
      </div>
    </div>
  )
}
