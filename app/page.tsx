'use client'

import { useRef } from 'react'
import type { Variants } from 'framer-motion'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import {
  FileText, Download, Eye, Star, ChevronRight,
  Sparkles, Palette, Shield, Check, ArrowRight,
  Globe, Zap,
} from 'lucide-react'
import Navbar from '@/components/Navbar'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
}
const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} variants={staggerContainer} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  )
}

function CVMockup() {
  return (
    <div className="relative select-none">
      <div className="absolute -inset-6 rounded-3xl blur-3xl opacity-20" style={{ background: 'radial-gradient(circle, #7C3AED, transparent 70%)' }} />
      <div className="relative rounded-2xl shadow-2xl overflow-hidden border" style={{ width: 280, background: '#fff', borderColor: '#E5E7EB' }}>
        <div className="flex items-end gap-3 px-5 pb-4 pt-5" style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
          <div className="w-14 h-14 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">MD</div>
          <div>
            <div className="h-3 w-28 bg-white/80 rounded-full" />
            <div className="h-2 w-20 bg-white/50 rounded-full mt-1.5" />
          </div>
        </div>
        <div className="p-5 space-y-4">
          {['Profil', 'Expériences', 'Compétences'].map((section, si) => (
            <div key={section}>
              <div className="h-2 rounded-full mb-2 w-20" style={{ background: '#7C3AED40' }} />
              <div className="space-y-1.5">
                {[...Array(si === 2 ? 2 : 3)].map((_, i) => (
                  <div key={i} className="h-1.5 rounded-full bg-gray-100" style={{ width: `${90 - i * 15}%` }} />
                ))}
              </div>
              {si === 2 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {['React', 'TypeScript', 'Node.js'].map((t) => (
                    <span key={t} className="rounded-full px-2 py-0.5 font-semibold" style={{ fontSize: 9, background: '#7C3AED15', color: '#7C3AED' }}>{t}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg px-3 py-2 flex items-center gap-2 border" style={{ borderColor: '#E5E7EB' }}>
        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center"><Check size={11} className="text-green-600" /></div>
        <span className="text-xs font-semibold text-gray-700">PDF exporté !</span>
      </motion.div>
      <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg px-3 py-2 flex items-center gap-2 border" style={{ borderColor: '#E5E7EB' }}>
        <Sparkles size={13} className="text-yellow-500" />
        <span className="text-xs font-semibold text-gray-700">Template Modern</span>
      </motion.div>
    </div>
  )
}

const features = [
  { icon: Palette, title: '3 Templates Pros', desc: 'Modern, Classic, Creative — adaptés aux recruteurs et filtres ATS.', color: '#7C3AED', bg: '#7C3AED12' },
  { icon: Download, title: 'Export PDF 1 Clic', desc: 'Téléchargez en haute qualité, prêt à envoyer immédiatement.', color: '#2563EB', bg: '#2563EB12' },
  { icon: Eye, title: 'Aperçu Temps Réel', desc: 'Votre CV se met à jour au fur et à mesure que vous tapez.', color: '#059669', bg: '#05966912' },
  { icon: Zap, title: 'Rapide & Intuitif', desc: "Créez un CV complet en moins de 10 minutes, sans inscription.", color: '#D97706', bg: '#D9770612' },
  { icon: Shield, title: 'Données Privées', desc: 'Tout reste sur votre machine. Pas de compte, pas de tracking.', color: '#DC2626', bg: '#DC262612' },
  { icon: Sparkles, title: 'Personnalisation', desc: 'Couleurs, templates, sections — adaptez chaque détail.', color: '#DB2777', bg: '#DB277712' },
]

const steps = [
  { num: '01', icon: FileText, title: 'Remplissez vos infos', desc: "Expériences, formations, compétences — notre éditeur guide chaque étape." },
  { num: '02', icon: Palette, title: 'Choisissez un template', desc: 'Sélectionnez parmi 3 designs et personnalisez la couleur principale.' },
  { num: '03', icon: Download, title: 'Exportez en PDF', desc: 'Téléchargez votre CV en haute qualité en un seul clic.' },
]

const templates = [
  { name: 'Modern', desc: 'Sidebar colorée, design épuré', color: '#7C3AED', popular: true },
  { name: 'Classic', desc: 'Traditionnel et professionnel', color: '#1F2937', popular: false },
  { name: 'Creative', desc: 'Moderne avec accents colorés', color: '#0EA5E9', popular: false },
]

const plans = [
  { name: 'Gratuit', price: '0€', period: 'pour toujours', features: ['1 CV actif', '3 templates', 'Export PDF', 'Données locales', 'Aperçu temps réel'], cta: 'Commencer gratuitement', href: '/editor', highlight: false },
  { name: 'Pro', price: '9€', period: 'par mois', features: ['CV illimités', 'Tous les templates', 'Partage en ligne', 'Statistiques de vues', 'Support prioritaire'], cta: 'Passer à Pro', href: '#', highlight: true },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-32">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-10 left-1/4 w-80 h-80 rounded-full blur-3xl opacity-10" style={{ background: '#7C3AED' }} />
          <div className="absolute bottom-0 right-1/3 w-56 h-56 rounded-full blur-3xl opacity-10" style={{ background: '#7C3AED' }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div className="flex-1 text-center lg:text-left" initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75 }}>
              <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border mb-6"
                style={{ background: 'var(--background-secondary)', borderColor: 'var(--border)', color: 'var(--primary)' }}>
                <Sparkles size={13} /> Générateur de CV professionnel gratuit
              </motion.span>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6" style={{ color: 'var(--foreground)' }}>
                Créez votre CV{' '}
                <span style={{ background: 'linear-gradient(135deg, #7C3AED, #A78BFA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>professionnel</span>
                {' '}en minutes
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0" style={{ color: 'var(--muted)' }}>
                Templates modernes, aperçu temps réel et export PDF. Toutes vos données restent sur votre machine.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/editor" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
                  Créer mon CV <ArrowRight size={18} />
                </Link>
                <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold border transition-all hover:scale-[1.03]"
                  style={{ color: 'var(--foreground)', borderColor: 'var(--border)', background: 'var(--card)' }}>
                  Mes CVs <ChevronRight size={18} />
                </Link>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                className="mt-8 flex flex-wrap items-center gap-5 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {['#7C3AED', '#8B5CF6', '#A78BFA', '#C4B5FD'].map((c, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white" style={{ background: c }} />
                  ))}
                </div>
                <span className="text-sm" style={{ color: 'var(--muted)' }}>
                  <strong style={{ color: 'var(--foreground)' }}>2 400+</strong> CV créés cette semaine
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#F59E0B" className="text-yellow-400" />)}
                  <span className="text-sm font-semibold ml-1" style={{ color: 'var(--foreground)' }}>4.9</span>
                </div>
              </motion.div>
            </motion.div>
            <motion.div className="hidden lg:block flex-shrink-0" initial={{ opacity: 0, x: 32, rotate: -4 }} animate={{ opacity: 1, x: 0, rotate: 2 }} transition={{ duration: 0.75, delay: 0.2 }}>
              <CVMockup />
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24" style={{ background: 'var(--background-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section className="text-center mb-14">
            <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-3" style={{ color: 'var(--foreground)' }}>Comment ça marche ?</motion.h2>
            <motion.p variants={fadeUp} className="text-lg max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>3 étapes, 10 minutes, un CV qui fait la différence.</motion.p>
          </Section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <Section key={i}>
                <motion.div variants={fadeUp} className="relative p-8 rounded-2xl border text-center" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
                  <div className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center" style={{ background: '#7C3AED18' }}>
                    <step.icon size={26} style={{ color: '#7C3AED' }} />
                  </div>
                  <div className="text-5xl font-black mb-2 leading-none" style={{ background: 'linear-gradient(135deg, #7C3AED 0%, transparent 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', opacity: 0.25 }}>{step.num}</div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--foreground)' }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{step.desc}</p>
                </motion.div>
              </Section>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/editor" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white" style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
              Commencer maintenant <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section className="text-center mb-14">
            <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-3" style={{ color: 'var(--foreground)' }}>Tout ce dont vous avez besoin</motion.h2>
            <motion.p variants={fadeUp} className="text-lg max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>Des outils pensés pour créer des CVs qui font vraiment la différence.</motion.p>
          </Section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <Section key={i}>
                <motion.div variants={fadeUp} whileHover={{ y: -5, scale: 1.01 }} className="p-6 rounded-2xl border transition-all cursor-default" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: f.bg }}>
                    <f.icon size={20} style={{ color: f.color }} />
                  </div>
                  <h3 className="font-semibold text-base mb-1.5" style={{ color: 'var(--foreground)' }}>{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{f.desc}</p>
                </motion.div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* TEMPLATES */}
      <section className="py-24" style={{ background: 'var(--background-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section className="text-center mb-14">
            <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-3" style={{ color: 'var(--foreground)' }}>3 Templates Professionnels</motion.h2>
            <motion.p variants={fadeUp} className="text-lg max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>Chaque design est optimisé pour passer les filtres ATS.</motion.p>
          </Section>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {templates.map((t, i) => (
              <Section key={i}>
                <motion.div variants={fadeUp} whileHover={{ y: -6 }} className="relative rounded-2xl border-2 overflow-hidden cursor-pointer group transition-all" style={{ borderColor: 'var(--border)', background: '#fff' }}>
                  {t.popular && <div className="absolute top-2 right-2 z-10 text-xs font-semibold text-white px-2 py-0.5 rounded-full" style={{ background: '#7C3AED' }}>Populaire</div>}
                  <div className="h-40 relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 w-12" style={{ background: t.color }} />
                    <div className="absolute top-4 left-2.5 w-7 h-7 rounded-full bg-white/30 border border-white/60" />
                    <div className="absolute inset-0 pl-16 pr-3 pt-3 space-y-2">
                      <div className="h-2 w-20 rounded-full" style={{ background: `${t.color}50` }} />
                      {[1, 2, 3].map(j => <div key={j} className="h-1.5 rounded-full bg-gray-100" style={{ width: `${85 - j * 12}%` }} />)}
                    </div>
                  </div>
                  <div className="p-3 border-t" style={{ borderColor: '#E5E7EB' }}>
                    <div className="font-semibold text-sm text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{t.desc}</div>
                  </div>
                  <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              </Section>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/editor" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium border transition-all hover:scale-[1.03]"
              style={{ color: 'var(--foreground)', borderColor: 'var(--border)', background: 'var(--card)' }}>
              Explorer les templates <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section className="text-center mb-14">
            <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-3" style={{ color: 'var(--foreground)' }}>Tarification Simple</motion.h2>
            <motion.p variants={fadeUp} className="text-lg max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>Commencez gratuitement, passez à Pro quand vous êtes prêt.</motion.p>
          </Section>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {plans.map((plan, i) => (
              <Section key={i}>
                <motion.div variants={fadeUp} className="relative p-8 rounded-2xl border"
                  style={{ background: plan.highlight ? 'linear-gradient(135deg, #7C3AED0A, #5B21B60A)' : 'var(--card)', borderColor: plan.highlight ? '#7C3AED' : 'var(--border)', boxShadow: plan.highlight ? '0 20px 50px #7C3AED15' : 'none' }}>
                  {plan.highlight && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <div className="px-4 py-1 rounded-full text-sm font-semibold text-white" style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>Recommandé</div>
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--foreground)' }}>{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-black" style={{ color: plan.highlight ? '#7C3AED' : 'var(--foreground)' }}>{plan.price}</span>
                    <span className="text-sm" style={{ color: 'var(--muted)' }}>/ {plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: plan.highlight ? '#7C3AED1A' : '#F3F4F6' }}>
                          <Check size={11} style={{ color: plan.highlight ? '#7C3AED' : '#6B7280' }} />
                        </div>
                        <span className="text-sm" style={{ color: 'var(--foreground)' }}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={plan.href} className="w-full inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all hover:scale-[1.02]"
                    style={plan.highlight ? { background: 'linear-gradient(135deg, #7C3AED, #5B21B6)', color: 'white' } : { background: 'var(--background-secondary)', color: 'var(--foreground)' }}>
                    {plan.cta}
                  </Link>
                </motion.div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t" style={{ borderColor: 'var(--border)', background: 'var(--background-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
                <FileText size={15} className="text-white" />
              </div>
              <span className="font-bold text-lg" style={{ color: 'var(--foreground)' }}>CV Generator Pro</span>
            </div>
            <div className="flex items-center gap-6 text-sm" style={{ color: 'var(--muted)' }}>
              {[{ href: '/editor', label: 'Éditeur' }, { href: '/dashboard', label: 'Dashboard' }, { href: '#pricing', label: 'Tarifs' }].map(link => (
                <Link key={link.href} href={link.href} className="hover:text-purple-500 transition-colors">{link.label}</Link>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {['GitHub', 'Twitter', 'LinkedIn'].map((label, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl border flex items-center justify-center transition-all hover:border-purple-400 hover:scale-110" style={{ borderColor: 'var(--border)' }} title={label}>
                  <Globe size={15} style={{ color: 'var(--muted)' }} />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-6 border-t text-center text-sm" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            © 2024 CV Generator Pro. Fait avec ❤️ pour les chercheurs d&apos;emploi.
          </div>
        </div>
      </footer>
    </div>
  )
}
