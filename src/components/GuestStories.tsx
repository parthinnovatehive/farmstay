'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

interface Story {
  name: string
  location: string
  gradient: string
  initial: string
  quote: string
}

const stories: Story[] = [
  {
    name: 'Priya & Rahul',
    location: 'Mumbai',
    gradient: 'from-terracotta to-sunset-konkan',
    initial: 'P',
    quote: 'We came for a weekend and stayed for a week. The food, the people, the forest — everything felt like home. Our kids still ask when we\'re going back. A truly unforgettable family experience.',
  },
  {
    name: 'Sarah',
    location: 'London',
    gradient: 'from-konkan-leaf to-deep-forest',
    initial: 'S',
    quote: 'As a wildlife photographer, I\'ve traveled across India. The biodiversity around Bagayatdar is truly special. I spotted over 40 species of birds in just 3 days. Can\'t wait to return.',
  },
  {
    name: 'Amit & Family',
    location: 'Pune',
    gradient: 'from-monsoon-blue to-deep-forest',
    initial: 'A',
    quote: 'The monsoon retreat was magical. Sitting on the veranda, listening to the rain, eating hot bhajiyas — it\'s exactly what city life doesn\'t give you. Peaceful and rejuvenating.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function GuestStories() {
  return (
    <section id="stories" className="section-padding bg-forest-dark">
      <div className="container-premium">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-subtitle text-center"
          style={{ color: 'rgba(245, 243, 231, 0.6)' }}
        >
          TESTIMONIALS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-title-light text-center mb-4"
        >
          Guest Stories
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
          className="font-body text-base md:text-lg text-center max-w-2xl mx-auto mb-14 lg:mb-18"
          style={{ color: 'rgba(245, 243, 231, 0.7)' }}
        >
          Real experiences from guests who found their escape at Bagayatdar
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <motion.div
              key={story.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -8 }}
              className="bg-black/30 border border-white/10 backdrop-blur-md p-8 rounded-2xl flex flex-col"
            >
              <div className="flex items-center gap-4 mb-5">
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${story.gradient} flex items-center justify-center shrink-0`}
                >
                  <span className="font-heading text-xl font-bold text-coconut-cream">
                    {story.initial}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-coconut-cream">
                    {story.name}
                  </h3>
                  <p className="font-body text-sm" style={{ color: 'rgba(245, 243, 231, 0.6)' }}>
                    {story.location}
                  </p>
                </div>
              </div>

              <p className="font-body text-base leading-relaxed flex-1 italic" style={{ color: 'rgba(245, 243, 231, 0.8)' }}>
                &ldquo;{story.quote}&rdquo;
              </p>

              <div className="flex items-center gap-1 mt-6 pt-5" style={{ borderTop: '1px solid rgba(245, 243, 231, 0.1)' }}>
                {Array.from({ length: 5 }, (_, s) => (
                  <Star
                    key={s}
                    className="w-4 h-4"
                    fill="#BC6C25"
                    color="#BC6C25"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

