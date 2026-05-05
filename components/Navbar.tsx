'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Menu, X, Sun, Moon } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/editor', label: 'Éditeur' },
  { href: '/dashboard', label: 'Mes CVs' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'var(--background)' : 'transparent',
        borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'transparent'}`,
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
      }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 font-bold text-lg group">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
          >
            <FileText size={15} className="text-white" />
          </div>
          <span style={{ color: 'var(--foreground)' }}>CV Generator</span>
          <span
            className="text-xs px-1.5 py-0.5 rounded font-semibold"
            style={{ background: '#7C3AED1A', color: '#7C3AED' }}
          >
            Pro
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  color: active ? 'var(--primary)' : 'var(--muted)',
                  background: active ? '#7C3AED12' : 'transparent',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl border flex items-center justify-center transition-all hover:scale-110"
            style={{ borderColor: 'var(--border)', background: 'var(--card)' }}
            aria-label="Changer le thème"
          >
            {dark ? (
              <Sun size={15} style={{ color: 'var(--muted)' }} />
            ) : (
              <Moon size={15} style={{ color: 'var(--muted)' }} />
            )}
          </button>

          <Link
            href="/editor"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
          >
            Créer un CV
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-xl border flex items-center justify-center"
            style={{ borderColor: 'var(--border)', background: 'var(--card)' }}
          >
            {mobileOpen ? (
              <X size={17} style={{ color: 'var(--foreground)' }} />
            ) : (
              <Menu size={17} style={{ color: 'var(--foreground)' }} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t overflow-hidden"
            style={{ background: 'var(--background)', borderColor: 'var(--border)' }}
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-xl text-sm font-medium transition-colors"
                  style={{
                    color: pathname === link.href ? 'var(--primary)' : 'var(--foreground)',
                    background: pathname === link.href ? '#7C3AED12' : 'transparent',
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/editor"
                onClick={() => setMobileOpen(false)}
                className="block text-center px-4 py-3 rounded-xl text-sm font-semibold text-white mt-2"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
              >
                Créer un CV
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
