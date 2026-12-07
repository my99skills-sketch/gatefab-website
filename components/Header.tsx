'use client'
import Link from 'next/link'
import { useState } from 'react'
import { siteConfig, telLink, whatsappLink } from '@/lib/site-config'

const nav = [
  { label: 'Services', href: '/services' },
  { label: 'Maintenance', href: '/maintenance' },
  { label: 'Projects', href: '/projects' },
  { label: 'For Professionals', href: '/architects-builders' },
  { label: 'About', href: '/about' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-stone/95 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link href="/" className="font-display text-2xl tracking-tight" onClick={() => setMenuOpen(false)}>GATEFAB</Link>
        <nav className="hidden items-center gap-7 font-body text-sm lg:flex" aria-label="Main navigation">
          {nav.map((item) => <Link key={item.href} href={item.href} className="transition-colors hover:text-bronze">{item.label}</Link>)}
          <a href="/#how-it-works" className="transition-colors hover:text-bronze">How it works</a>
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <a href={telLink()} className="text-sm font-mono text-ink/70 hover:text-bronze">{siteConfig.phone}</a>
          <Link href="/get-started" className="btn-primary px-5 py-3 text-xs">Get started</Link>
        </div>
        <button type="button" className="inline-flex items-center border border-ink/20 px-3 py-2 text-sm md:hidden" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      </div>
      {menuOpen && (
        <nav id="mobile-menu" className="border-t border-ink/10 bg-paper px-6 py-5 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-4">
            {nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="text-sm">{item.label}</Link>)}
            <Link href="/get-started" onClick={() => setMenuOpen(false)} className="btn-primary">Start a request</Link>
            <a href={whatsappLink('Hi Gatefab, I would like help with a fabrication or maintenance requirement.')} className="btn-whatsapp">WhatsApp Gatefab</a>
          </div>
        </nav>
      )}
    </header>
  )
}
