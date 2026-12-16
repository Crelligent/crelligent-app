'use client'

import Link from 'next/link'
import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Live Bot', href: '#traders', id: 'traders' },
  { name: 'For Partners', href: '#partners', id: 'partners' },
  { name: 'The Data', href: '#data', id: 'data' },
  { name: 'Contact', href: '#contact', id: 'contact' },
]

export function CoreNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16)
      const viewportMid = window.scrollY + 180
      let current = ''
      for (const link of navLinks) {
        const el = document.getElementById(link.id)
        if (el && viewportMid >= el.offsetTop) {
          current = link.id
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        scrolled
          ? 'bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-[#050505]/85 lg:bg-[#050505]/70 backdrop-blur-md border-b border-white/[0.06] py-4'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Crelligent Core Logo */}
        <Link href="/core" className="flex items-center gap-2.5 group z-50">
          <Image
            src="/logo.png"
            alt="Crelligent Core"
            width={32}
            height={32}
            className="w-8 h-8 opacity-95 group-hover:opacity-100 transition-opacity"
          />
          <div className="flex flex-col" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <span className="text-white text-lg font-[400] tracking-tight leading-none">Crelligent</span>
            <span className="text-emerald-400 text-[10px] font-semibold tracking-[0.22em] uppercase mt-0.5">Core</span>
          </div>
        </Link>

        {/* Center: Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-[400] transition-colors relative py-1 ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-emerald-400 transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            )
          })}
        </div>

        {/* Right: Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
          <Link
            href="#contact"
            className="px-5 py-2 rounded-full border border-white/15 text-zinc-200 text-sm font-[400] hover:bg-white/[0.08] hover:text-white transition-colors"
          >
            Partner With Us
          </Link>
          <Link
            href="#traders"
            className="px-5 py-2 rounded-full bg-white hover:bg-zinc-100 text-[#050505] text-sm font-medium transition-colors"
          >
            Try Vitals Bot
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="lg:hidden p-2 text-white z-50"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#050505] border-b border-white/10 shadow-2xl py-6 px-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white text-base font-[400]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div
            className="flex flex-col gap-3 mt-2 pt-4 border-t border-white/10"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            <Link
              href="#contact"
              className="w-full text-center px-5 py-3 rounded-full border border-white/15 text-white text-sm font-[400]"
              onClick={() => setMobileOpen(false)}
            >
              Partner With Us
            </Link>
            <Link
              href="#traders"
              className="w-full text-center px-5 py-3 rounded-full bg-white text-[#050505] text-sm font-medium"
              onClick={() => setMobileOpen(false)}
            >
              Try Vitals Bot
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
