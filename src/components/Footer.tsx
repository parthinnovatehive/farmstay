'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const contactInfo = [
  { label: 'Phone', value: '+91 98765 43210', icon: Phone },
  { label: 'Email', value: 'hello@bagayatdar.com', icon: Mail },
  { label: 'Location', value: 'Ratnagiri, Maharashtra, India', icon: MapPin },
]

const socialLinks = ['Instagram', 'Facebook', 'YouTube', 'TripAdvisor']

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-deep-forest relative">
      <div className="h-px bg-gradient-to-r from-transparent via-coconut-cream/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold text-coconut-cream mb-4">
              Bagayatdar Farmstay
            </h3>
            <p className="font-body text-sm text-coconut-cream/60 leading-relaxed">
              Nestled in the heart of the Konkan region, Bagayatdar offers an
              authentic eco-retreat experience amidst lush forests, organic farms,
              and the vibrant culture of coastal Maharashtra.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-accent text-sm text-terracotta mb-5 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-coconut-cream/70 hover:text-coconut-cream transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-accent text-sm text-terracotta mb-5 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-4">
              {contactInfo.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="flex items-start gap-3">
                    <Icon size={14} className="text-terracotta flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-body text-xs text-coconut-cream/40 uppercase tracking-wider block">
                        {item.label}
                      </span>
                      <span className="font-body text-sm text-coconut-cream/70">
                        {item.value}
                      </span>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-accent text-sm text-terracotta mb-5 uppercase tracking-wider">
              Social
            </h4>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="font-body text-sm text-coconut-cream/70 hover:text-coconut-cream transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-coconut-cream/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-6 text-center">
          <p className="font-body text-sm text-coconut-cream/50">
            &copy; {year} Bagayatdar Farmstay. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

