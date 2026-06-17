'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Stay', href: '#stay' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setScrolled(scrollY > 80)
      setPastHero(scrollY > window.innerHeight - 120)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  useEffect(() => {
    const sectionIds = navLinks.map(l => l.href.replace('#', ''))
    const observers: IntersectionObserver[] = []

    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (el) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActiveSection(id)
            }
          },
          { rootMargin: '-40% 0px -55% 0px' }
        )
        observer.observe(el)
        observers.push(observer)
      }
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  const scrollTo = useCallback((href: string) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileOpen(false)
  }, [])

  const textColor = pastHero ? 'text-charcoal' : 'text-coconut-cream'
  const bgClass = pastHero
    ? 'glass-light'
    : scrolled
      ? 'glass-dark'
      : 'bg-transparent'

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 lg:px-16 transition-all duration-500 ${bgClass} ${
        scrolled ? 'border-t border-coconut-cream/10' : 'border-t border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20 md:h-24">
        <button
          onClick={() => scrollTo('#home')}
          className={`font-heading text-2xl md:text-3xl font-bold tracking-wide transition-colors duration-500 ${textColor}`}
        >
          Bagayatdar
        </button>

        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map(link => {
            const isActive = activeSection === link.href.replace('#', '')
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`relative font-body text-sm tracking-widest uppercase transition-colors duration-300 ${
                  isActive ? 'text-terracotta' : `${textColor}/80 hover:text-terracotta`
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-terracotta rounded-full"
                  />
                )}
              </button>
            )
          })}
          <button
            onClick={() => scrollTo('#book')}
            className="font-body text-sm font-semibold bg-terracotta text-coconut-cream px-6 py-2.5 rounded-full hover:bg-terracotta/90 transition-all duration-300 shadow-lg hover:shadow-terracotta/25 hover:-translate-y-0.5"
          >
            Book Now
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(true)}
          className={`md:hidden p-2 transition-colors duration-500 ${textColor}`}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-forest-dark/95 backdrop-blur-xl"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 right-6 text-coconut-cream p-2"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                onClick={() => scrollTo(link.href)}
                className="font-heading text-3xl text-coconut-cream/80 hover:text-terracotta transition-colors duration-300"
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.08 + 0.05, duration: 0.3 }}
              onClick={() => scrollTo('#book')}
              className="font-body font-semibold bg-terracotta text-coconut-cream px-8 py-3 rounded-full hover:bg-terracotta/90 transition-all duration-300 mt-4"
            >
              Book Now
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

