'use client'

import { motion } from 'framer-motion'
import { Users, Home, CheckCircle } from 'lucide-react'

const roomTypes = [
  { value: 'cottage', label: 'Konkan Cottage' },
  { value: 'family', label: 'Family Room' },
  { value: 'dormitory', label: 'Dormitory' },
] as const

const experiences = [
  { value: 'village-walk', label: 'Village Walk' },
  { value: 'forest-trek', label: 'Forest Trek' },
  { value: 'cooking-class', label: 'Cooking Class' },
  { value: 'wildlife-photography', label: 'Wildlife Photography' },
  { value: 'stargazing', label: 'Stargazing' },
  { value: 'monsoon-trek', label: 'Monsoon Trek' },
] as const

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
}

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function Booking() {
  return (
    <section id="book" className="relative bg-forest-dark py-20 lg:py-28 px-6 lg:px-16">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
        className="font-accent text-sm tracking-[0.15em] uppercase text-center text-coconut-cream/60 mb-4"
      >
        RESERVE YOUR STAY
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
        className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-center text-coconut-cream mb-14 lg:mb-18"
      >
        Book Your Stay
      </motion.h2>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Booking Form */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="lg:col-span-3"
          >
            <motion.div
              variants={childVariants}
              className="glass-dark p-8 rounded-2xl"
            >
              <div className="space-y-6">
                {/* Date inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="check-in"
                      className="font-body text-xs font-medium text-coconut-cream/60 uppercase tracking-wider block mb-2"
                    >
                      Check-in
                    </label>
                    <input
                      type="date"
                      id="check-in"
                      className="w-full bg-white/10 border border-white/20 rounded-xl p-3 font-body text-sm text-coconut-cream focus:outline-none focus:border-terracotta/60 focus:ring-1 focus:ring-terracotta/30 transition-all duration-300 [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="check-out"
                      className="font-body text-xs font-medium text-coconut-cream/60 uppercase tracking-wider block mb-2"
                    >
                      Check-out
                    </label>
                    <input
                      type="date"
                      id="check-out"
                      className="w-full bg-white/10 border border-white/20 rounded-xl p-3 font-body text-sm text-coconut-cream focus:outline-none focus:border-terracotta/60 focus:ring-1 focus:ring-terracotta/30 transition-all duration-300 [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Guest count + Room type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="guests"
                      className="font-body text-xs font-medium text-coconut-cream/60 uppercase tracking-wider block mb-2"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={12} />
                        Guests
                      </span>
                    </label>
                    <select
                      id="guests"
                      defaultValue=""
                      className="w-full bg-white/10 border border-white/20 rounded-xl p-3 font-body text-sm text-coconut-cream focus:outline-none focus:border-terracotta/60 focus:ring-1 focus:ring-terracotta/30 transition-all duration-300 appearance-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23F5F3E7' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e")`,
                        backgroundPosition: 'right 12px center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '12px',
                      }}
                    >
                      <option value="" disabled className="bg-forest-dark text-coconut-cream/50">
                        Select guests
                      </option>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n} className="bg-forest-dark text-coconut-cream">
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="room-type"
                      className="font-body text-xs font-medium text-coconut-cream/60 uppercase tracking-wider block mb-2"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Home size={12} />
                        Room Type
                      </span>
                    </label>
                    <select
                      id="room-type"
                      defaultValue=""
                      className="w-full bg-white/10 border border-white/20 rounded-xl p-3 font-body text-sm text-coconut-cream focus:outline-none focus:border-terracotta/60 focus:ring-1 focus:ring-terracotta/30 transition-all duration-300 appearance-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23F5F3E7' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e")`,
                        backgroundPosition: 'right 12px center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '12px',
                      }}
                    >
                      <option value="" disabled className="bg-forest-dark text-coconut-cream/50">
                        Select room type
                      </option>
                      {roomTypes.map((room) => (
                        <option key={room.value} value={room.value} className="bg-forest-dark text-coconut-cream">
                          {room.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Experience interests */}
                <div>
                  <p className="font-body text-xs font-medium text-coconut-cream/60 uppercase tracking-wider block mb-3">
                    Experience Interests
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {experiences.map((exp) => (
                      <label
                        key={exp.value}
                        className="flex items-center gap-3 p-3 rounded-xl border border-white/20 bg-white/10 cursor-pointer transition-all duration-300 has-[:checked]:border-terracotta/40 has-[:checked]:bg-terracotta/10 hover:bg-white/20"
                      >
                        <input
                          type="checkbox"
                          value={exp.value}
                          className="w-4 h-4 rounded border-white/20 bg-white/5 accent-terracotta text-terracotta focus:ring-terracotta/30 focus:outline-none"
                        />
                        <span className="font-body text-sm text-coconut-cream/80">
                          {exp.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Special requests */}
                <div>
                  <label
                    htmlFor="requests"
                    className="font-body text-xs font-medium text-coconut-cream/60 uppercase tracking-wider block mb-2"
                  >
                    Special Requests
                  </label>
                  <textarea
                    id="requests"
                    rows={4}
                    placeholder="Any dietary requirements, allergies, or special occasions?"
                    className="w-full bg-white/10 border border-white/20 rounded-xl p-3 font-body text-sm text-coconut-cream placeholder-coconut-cream/30 focus:outline-none focus:border-terracotta/60 focus:ring-1 focus:ring-terracotta/30 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit button */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full font-body font-semibold bg-terracotta text-coconut-cream py-3 rounded-full hover:bg-terracotta/80 transition-all duration-300 text-base shadow-xl hover:shadow-terracotta/25 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Check Availability
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            className="lg:col-span-2"
          >
            <div className="glass p-6 rounded-2xl sticky top-28">
              <h3 className="font-heading text-2xl font-semibold text-coconut-cream mb-6">
                Why Book Direct?
              </h3>

              <ul className="space-y-4">
                {[
                  { title: 'Best Price Guarantee', desc: 'Direct bookings get the lowest rates available.' },
                  { title: 'Free Cancellation', desc: 'Cancel up to 48 hours before check-in, no questions asked.' },
                  { title: 'Customized Experiences', desc: 'Tailor your itinerary — we build it around your interests.' },
                  { title: 'Direct Support', desc: 'Reach us anytime via call or WhatsApp for instant assistance.' },
                ].map((benefit) => (
                  <li
                    key={benefit.title}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle size={20} className="text-terracotta flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-heading text-base font-semibold text-coconut-cream">
                        {benefit.title}
                      </p>
                      <p className="font-body text-xs text-coconut-cream/50 mt-0.5 leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-white/10 text-center">
                <p className="font-body text-xs text-coconut-cream/40 mb-1">
                  Questions? Call or WhatsApp
                </p>
                <a
                  href="tel:+919876543210"
                  className="font-heading text-lg text-terracotta hover:text-terracotta/80 transition-colors duration-300"
                >
                  +91 98765 43210
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

