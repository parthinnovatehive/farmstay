'use client'

import { motion } from 'framer-motion'
import { Waves, TreePine, Droplets, Home, Mountain, Bird } from 'lucide-react'

interface Location {
  Icon: typeof Waves
  title: string
  description: string
  image: string
}

const locations: Location[] = [
  {
    Icon: Waves,
    title: 'Beaches',
    description: 'Pristine coastline stretching along the Arabian Sea',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
  },
  {
    Icon: TreePine,
    title: 'Forests',
    description: 'Dense tropical forests of the Western Ghats',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600',
  },
  {
    Icon: Droplets,
    title: 'Waterfalls',
    description: 'Spectacular cascades hidden in the hills',
    image:
      'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600',
  },
  {
    Icon: Home,
    title: 'Villages',
    description: 'Authentic rural communities with rich traditions',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600',
  },
  {
    Icon: Mountain,
    title: 'Treks',
    description: 'Trails through the Sahyadri mountain range',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600',
  },
  {
    Icon: Bird,
    title: 'Wildlife',
    description: 'Protected areas teeming with biodiversity',
    image:
      'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d2lsZGxpZmV8ZW58MHx8MHx8fDA%3D',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export default function DiscoverKonkan() {
  return (
    <section id="discover-konkan" className="section-padding bg-warm-beige">
      <div className="container-premium">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-subtitle text-center"
        >
          EXPLORE THE REGION
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-title gradient-text-dark text-center mb-14 lg:mb-18"
        >
          Discover Konkan
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {locations.map((loc) => (
            <motion.div
              key={loc.title}
              variants={cardVariants}
              className="image-zoom group relative h-72 rounded-2xl overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${loc.image})` }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <loc.Icon className="w-6 h-6 text-white mb-3" />
                <h3 className="font-heading text-xl font-semibold text-white mb-1">
                  {loc.title}
                </h3>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {loc.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

