'use client'

import { motion } from 'framer-motion'
import { Leaf, UtensilsCrossed, Bird, Sunset } from 'lucide-react'

interface Reason {
  Icon: typeof Leaf
  title: string
  description: string
}

const reasons: Reason[] = [
  {
    Icon: Leaf,
    title: 'Farm Living',
    description:
      'Wake up surrounded by spice plantations and fruit orchards. Breathe the fresh mountain air.',
  },
  {
    Icon: UtensilsCrossed,
    title: 'Konkan Cuisine',
    description:
      'Locally sourced meals cooked on traditional wood-fired stoves. Every meal tells a story.',
  },
  {
    Icon: Bird,
    title: 'Wildlife Encounters',
    description:
      'Birds, butterflies, reptiles, and biodiversity trails right outside your doorstep.',
  },
  {
    Icon: Sunset,
    title: 'Peaceful Rural Life',
    description:
      'Disconnect from screens and reconnect with nature. Find your inner peace.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export default function WhyBagayatdar() {
  return (
    <section
      id="why-bagayatdar"
      className="section-padding bg-coconut-cream"
    >
      <div className="container-premium">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-subtitle text-center"
        >
          WHY CHOOSE US
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-title text-center mb-4"
        >
          Why Bagayatdar Farmstay
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
          className="font-body text-base md:text-lg text-center text-charcoal/70 max-w-2xl mx-auto mb-14 lg:mb-18"
        >
          Immerse yourself in an authentic Konkan experience where every moment
          connects you with nature, culture, and tradition.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={cardVariants}
              className="bg-white rounded-2xl p-8 border border-black/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-full bg-deep-forest/10 flex items-center justify-center mb-5">
                <reason.Icon className="w-5 h-5 text-deep-forest" />
              </div>

              <h3 className="font-heading text-xl font-semibold text-deep-forest mb-3">
                {reason.title}
              </h3>

              <p className="font-body text-base text-charcoal/70 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

