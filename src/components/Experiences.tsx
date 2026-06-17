'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Home, TreePine, Binoculars, UtensilsCrossed, Tent, CloudRain, Star } from 'lucide-react'

interface Experience {
  icon: React.ElementType
  title: string
  description: string
  image: string
}

const experiences: Experience[] = [
  {
    icon: Home,
    title: 'Village Experience',
    description: 'Traditional lifestyle immersion in local villages',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600',
  },
  {
    icon: TreePine,
    title: 'Forest Walks',
    description: 'Guided biodiversity exploration',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600',
  },
  {
    icon: Binoculars,
    title: 'Wildlife',
    description: 'Birds, reptiles, insects, nature photography',
    image: 'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d2lsZGxpZmV8ZW58MHx8MHx8fDA%3D',
  },
  {
    icon: UtensilsCrossed,
    title: 'Cooking',
    description: 'Learn authentic Konkan recipes',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600',
  },
  {
    icon: Tent,
    title: 'Summer Camps',
    description: 'Nature-based learning for all ages',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600',
  },
  {
    icon: CloudRain,
    title: 'Monsoon Retreats',
    description: 'Rain-soaked forest stays',
    image: 'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=600',
  },
  // {
  //   icon: Star,
  //   title: 'Stargazing',
  //   description: 'Incredible night skies, zero light pollution',
  //   image: 'https://images.unsplash.com/photo-1470071459604-8b3f0b61b62a?w=600',
  // },
]

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export default function Experiences() {
  return (
    <section id="experiences" className="relative bg-coconut-cream py-20 lg:py-28 px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-subtitle text-center"
        >
          Curated Experiences
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-title text-center mb-4"
        >
          Experiences
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
          className="font-body text-base md:text-lg text-center text-forest-dark/70 max-w-2xl mx-auto mb-14 lg:mb-18"
        >
          Every moment at Bagayatdar is an experience. Choose your own adventure
          from our curated activities.
        </motion.p>

        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {experiences.map((exp) => {
            return (
              <motion.div
                key={exp.title}
                variants={cardVariants}
                className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${exp.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="relative h-full flex flex-col justify-end p-6 lg:p-7">
                  <div className="w-10 h-10 rounded-full bg-coconut-cream/20 backdrop-blur-sm flex items-center justify-center mb-3">
                    {React.createElement(exp.icon, { className: 'w-5 h-5 text-coconut-cream' })}
                  </div>
                  <h3 className="font-heading text-2xl lg:text-3xl font-semibold text-coconut-cream mb-2">
                    {exp.title}
                  </h3>
                  <p className="font-body text-sm lg:text-base text-coconut-cream/80 leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="mt-4 overflow-hidden max-h-0 group-hover:max-h-12 transition-all duration-500 ease-out">
                    <button
                      type="button"
                      className="font-body text-xs font-semibold text-forest-dark bg-coconut-cream/90 backdrop-blur-sm px-5 py-2.5 rounded-full hover:bg-coconut-cream transition-all duration-300 uppercase tracking-wider"
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

