'use client'

import { motion } from 'framer-motion'
import { Leaf, Star, Users, Sprout, TreePine, Sun, ChevronDown } from 'lucide-react'

interface HeroProps {
  onExplore?: () => void
}

const badgeItems = [
  { icon: Leaf, label: 'Eco Retreat', value: '' },
  { icon: Star, label: '4.9 Rating', value: '' },
  { icon: Users, label: '500+ Guests', value: '' },
]

const trustItems = [
  { icon: Sprout, label: 'Organic Farm' },
  { icon: TreePine, label: 'Wildlife Sanctuary' },
  { icon: Sun, label: 'Konkan Culture' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const childVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const badgeVariants = {
  hidden: { opacity: 0, y: -20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

export default function Hero({ onExplore }: HeroProps) {
  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden min-h-[600px]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-forest-dark via-deep-forest to-forest-dark" />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920)',
        }}
      />
      <div className="absolute inset-0 gradient-overlay" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          variants={badgeVariants}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mb-8 sm:mb-12"
        >
          {badgeItems.map((item) => (
            <div
              key={item.label}
              className="glass-light flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm"
            >
              <item.icon size={14} className="text-konkan-leaf shrink-0" />
              <span className="font-body text-charcoal/80 font-medium">
                {item.value ? `${item.label} ${item.value}` : item.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.h1
          variants={childVariants}
          className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold gradient-text leading-tight max-w-5xl text-shadow-lg"
        >
          Experience the Real Konkan
        </motion.h1>

        <motion.p
          variants={childVariants}
          className="font-body text-base sm:text-lg md:text-xl text-coconut-cream/80 max-w-2xl mt-6 leading-relaxed"
        >
          Escape crowded resorts. Live amidst forests, farms, wildlife, and
          authentic Konkan culture.
        </motion.p>

        <motion.div
          variants={childVariants}
          className="flex flex-col sm:flex-row gap-4 sm:gap-5 mt-10"
        >
          <a
            href="#book"
            className="font-body font-semibold bg-terracotta text-coconut-cream px-8 py-3.5 rounded-full hover:bg-terracotta/90 transition-all duration-300 text-sm sm:text-base shadow-xl hover:shadow-terracotta/30 hover:-translate-y-0.5 active:translate-y-0"
          >
            Book Your Stay
          </a>
          <button
            type="button"
            onClick={onExplore}
            className="font-body font-semibold border-2 border-coconut-cream/40 text-coconut-cream px-8 py-3.5 rounded-full hover:bg-coconut-cream/10 transition-all duration-300 text-sm sm:text-base hover:border-coconut-cream/70 hover:-translate-y-0.5 active:translate-y-0"
          >
            Explore Experiences
          </button>
        </motion.div>

        <motion.div
          variants={childVariants}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mt-12 sm:mt-16"
        >
          {trustItems.map(item => (
            <div
              key={item.label}
              className="glass-light flex items-center gap-2 px-4 py-2 rounded-lg"
            >
              <item.icon size={14} className="text-terracotta shrink-0" />
              <span className="font-body text-xs text-charcoal/70 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={24} className="text-coconut-cream/50" />
      </motion.div>
    </section>
  )
}

