'use client'

import { motion } from 'framer-motion'
import { Sun, Trees, Compass, Paintbrush, Wheat, PartyPopper } from 'lucide-react'

interface DayActivity {
  day: number
  title: string
  activities: { label: string; icon: typeof Sun }[]
}

const days: DayActivity[] = [
  {
    day: 1,
    title: 'Arrival & Orientation',
    activities: [
      { label: 'Welcome & Settling In', icon: Sun },
      { label: 'Nature Walk', icon: Trees },
      { label: 'Campfire Introduction', icon: Compass },
    ],
  },
  {
    day: 2,
    title: 'Forest Classroom',
    activities: [
      { label: 'Plant Identification', icon: Trees },
      { label: 'Bird Watching', icon: Compass },
      { label: 'Sketching Workshop', icon: Paintbrush },
    ],
  },
  {
    day: 3,
    title: 'Adventure Day',
    activities: [
      { label: 'Trekking Expedition', icon: Compass },
      { label: 'Stream Crossing', icon: Sun },
      { label: 'Team Building Games', icon: PartyPopper },
    ],
  },
  {
    day: 4,
    title: 'Creative Workshop',
    activities: [
      { label: 'Traditional Crafts', icon: Paintbrush },
      { label: 'Cooking Class', icon: Wheat },
      { label: 'Storytelling Circle', icon: Sun },
    ],
  },
  {
    day: 5,
    title: 'Farm Life',
    activities: [
      { label: 'Harvesting Crops', icon: Wheat },
      { label: 'Animal Care', icon: Trees },
      { label: 'Organic Farming', icon: Wheat },
    ],
  },
  {
    day: 6,
    title: 'Celebration & Departure',
    activities: [
      { label: 'Talent Show', icon: PartyPopper },
      { label: 'Farewell Campfire', icon: Sun },
      { label: 'Certificate Ceremony', icon: PartyPopper },
    ],
  },
]

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
}

const badgeVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: { delay: i * 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function SummerCamp() {
  return (
    <section id="summer-camp" className="bg-warm-beige py-20 lg:py-28 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-subtitle text-center"
        >
          SUMMER PROGRAM
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-title text-center"
        >
          Summer Camp Experience
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
          className="font-body text-base md:text-lg text-center text-deep-forest/60 max-w-2xl mx-auto mb-14 lg:mb-18"
        >
          A six-day immersive journey where children learn about nature, farming, and tradition through hands-on experiences
        </motion.p>

        {/* Mobile timeline (vertical) */}
        <div className="relative md:hidden">
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-terracotta via-konkan-leaf to-deep-forest/20" />
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="flex flex-col gap-8"
          >
            {days.map((day) => (
              <motion.div
                key={day.day}
                variants={itemVariants}
                className="relative flex items-start gap-5 pl-14"
              >
                <motion.div
                  custom={day.day - 1}
                  variants={badgeVariants}
                  className="absolute left-0 top-0 w-11 h-11 rounded-full bg-deep-forest shadow-lg shadow-deep-forest/30 flex items-center justify-center z-10"
                >
                  <span className="font-accent text-sm font-bold text-coconut-cream">
                    {String(day.day).padStart(2, '0')}
                  </span>
                </motion.div>
                <div className="card-premium p-6 flex-1">
                  <h3 className="font-heading text-lg font-semibold text-deep-forest mb-3">
                    {day.title}
                  </h3>
                  <ul className="space-y-2">
                    {day.activities.map((activity) => {
                      const Icon = activity.icon
                      return (
                        <li
                          key={activity.label}
                          className="font-body text-sm text-deep-forest/70 flex items-center gap-2"
                        >
                          <Icon size={14} className="text-terracotta flex-shrink-0" />
                          {activity.label}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Desktop timeline (horizontal) */}
        <div className="hidden md:block relative">
          <div className="absolute top-6 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-terracotta via-konkan-leaf to-deep-forest/20" />
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-6 gap-4"
          >
            {days.map((day) => (
              <motion.div
                key={day.day}
                variants={itemVariants}
                className="relative flex flex-col items-center pt-14"
              >
                <motion.div
                  custom={day.day - 1}
                  variants={badgeVariants}
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-deep-forest shadow-lg shadow-deep-forest/30 flex items-center justify-center z-10"
                >
                  <span className="font-accent text-sm font-bold text-coconut-cream">
                    {String(day.day).padStart(2, '0')}
                  </span>
                </motion.div>
                <div className="card-premium p-5 w-full">
                  <h3 className="font-heading text-lg font-semibold text-deep-forest mb-2 text-center leading-tight">
                    {day.title}
                  </h3>
                  <ul className="space-y-1.5">
                    {day.activities.map((activity) => {
                      const Icon = activity.icon
                      return (
                        <li
                          key={activity.label}
                          className="font-body text-xs lg:text-sm text-deep-forest/70 flex items-center gap-1.5"
                        >
                          <Icon size={12} className="text-terracotta flex-shrink-0" />
                          {activity.label}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Highlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
          className="glass-dark rounded-2xl p-8 lg:p-10 text-center max-w-3xl mx-auto mt-16 lg:mt-20"
        >
          <p className="font-body text-lg lg:text-xl text-coconut-cream font-medium mb-2">
            Next Camp: <span className="text-terracotta font-semibold">June 2026</span> | Ages 8&ndash;16 | Limited to{' '}
            <span className="text-terracotta font-semibold">20 participants</span>
          </p>
          <motion.a
            href="#book"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block mt-6 font-body font-semibold bg-terracotta text-coconut-cream px-10 py-3.5 rounded-full hover:bg-terracotta/80 transition-all duration-300 text-base shadow-xl hover:shadow-terracotta/30 hover:-translate-y-0.5 active:translate-y-0"
          >
            Register Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

