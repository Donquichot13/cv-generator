import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CVProvider } from '@/lib/cv-context'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'CV Generator Pro — Créez votre CV en quelques minutes',
  description:
    'Générateur de CV professionnel avec templates modernes, export PDF et aperçu en temps réel.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Applique le thème avant le rendu pour éviter le flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <CVProvider>{children}</CVProvider>
      </body>
    </html>
  )
}
