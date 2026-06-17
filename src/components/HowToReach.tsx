'use client'

import { motion } from 'framer-motion'
import { MapPin, Car, Train, Plane } from 'lucide-react'

interface RouteCard {
  from: string
  travelTime: string
  details: string[]
}

const routes: RouteCard[] = [
  {
    from: 'Mumbai',
    travelTime: '6 hours',
    details: [
      'via Mumbai-Goa Highway',
      'Nearest railway: Khed',
      'Nearest airport: Goa',
    ],
  },
  {
    from: 'Pune',
    travelTime: '4 hours',
    details: [
      'via Pune-Bengaluru Highway',
      'Scenic route through hills',
    ],
  },
  {
    from: 'Goa',
    travelTime: '2.5 hours',
    details: [
      'via NH-66',
      'Coastal drive',
    ],
  },
]

const transportIcons = [Car, Train, Plane]

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function HowToReach() {
  return (
    <section id="how-to-reach" className="bg-coconut-cream py-20 lg:py-28 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-subtitle text-center"
        >
          GETTING HERE
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-title text-center"
        >
          How To Reach
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
          className="font-body text-base md:text-lg text-center text-deep-forest/60 max-w-2xl mx-auto mb-14 lg:mb-18"
        >
          Bagayatdar Farmstay is nestled in the heart of the Konkan region, easily accessible from major cities.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14 lg:mb-18">
          {routes.map((route, i) => (
            <motion.div
              key={route.from}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="card-premium p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-2xl font-bold text-deep-forest">
                  From {route.from}
                </h3>
                <span className="font-heading text-4xl font-bold text-terracotta">
                  {route.travelTime}
                </span>
              </div>

              <div className="w-full h-px bg-deep-forest/10 mb-4" />

              <ul className="space-y-2.5 mb-5">
                {route.details.map((detail) => (
                  <li
                    key={detail}
                    className="font-body text-sm text-deep-forest/70 flex items-start gap-2.5"
                  >
                    <MapPin size={14} className="text-terracotta flex-shrink-0 mt-0.5" />
                    {detail}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3">
                {transportIcons.map((Icon, idx) => (
                  <span
                    key={idx}
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-konkan-leaf/10 text-konkan-leaf"
                  >
                    <Icon size={14} />
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Maps Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="bg-deep-forest/5 rounded-2xl h-64 flex flex-col items-center justify-center gap-3"
        >
          <MapPin size={40} className="text-terracotta/60" />
          <p className="font-heading text-xl text-deep-forest font-semibold">
            Google Maps Integration
          </p>
          <p className="font-body text-sm text-deep-forest/50">
            Konkan Region &mdash; 17.5&deg;N, 73.5&deg;E
          </p>
        </motion.div>
      </div>
    </section>
  )
}

