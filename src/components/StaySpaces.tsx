'use client'

import { motion } from 'framer-motion'
import { Users, Check } from 'lucide-react'

interface Room {
  type: string
  category: string
  capacity: number
  price: string
  image: string
  amenities: string[]
}

const rooms: Room[] = [
  {
    type: 'Konkan Cottage',
    category: 'COTTAGE',
    capacity: 4,
    price: '$80 /night',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOA694ZfmUC4A-GC5HPyHtKkcoDFy4IROz2Q&s',
    amenities: ['Private attached bathroom', 'King-size bed', 'Veranda with forest view', 'Mosquito nets', 'Ceiling fan'],
  },
  {
    type: 'Family Room',
    category: 'FAMILY',
    capacity: 6,
    price: '$120 /night',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTRNwbKL01RsPTbaRkXxOay8jpgzoWPhtCDA&s',
    amenities: ['Shared living area', 'Two bedrooms', 'Traditional seating', 'Garden access', 'Indoor fireplace'],
  },
  {
    type: 'Dormitory',
    category: 'GROUP',
    capacity: 10,
    price: '$30 /night/person',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxNanMI6GwrnCWgzD_lq79b2e7PYIJsf3FdBBHttpUSQ&s',
    amenities: ['Bunk beds', 'Common area', 'Shared bathroom', 'Ideal for groups', 'Campfire access'],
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

export default function StaySpaces() {
  return (
    <section id="stay" className="section-padding bg-warm-beige">
      <div className="container-premium">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-subtitle text-center"
        >
          ACCOMMODATION
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-title text-center mb-4"
        >
          Stay Spaces
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
          className="font-body text-base md:text-lg text-center text-charcoal/70 max-w-2xl mx-auto mb-14 lg:mb-18"
        >
          Comfortable accommodations surrounded by nature, designed for relaxation
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <motion.div
              key={room.type}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="card-premium overflow-hidden"
            >
              <div
                className="relative h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${room.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute top-3 left-3 font-accent text-[10px] uppercase tracking-widest bg-white/90 backdrop-blur-sm text-deep-forest px-3 py-1 rounded-full">
                  {room.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-deep-forest mb-3">
                  {room.type}
                </h3>

                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-4 h-4 text-deep-forest/60" />
                  <span className="font-body text-sm text-deep-forest/70">Sleeps {room.capacity}</span>
                </div>

                <ul className="space-y-2 mb-6">
                  {room.amenities.map((amenity) => (
                    <li key={amenity} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-konkan-leaf shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-charcoal/70">{amenity}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-black/5">
                  <p className="font-heading text-2xl font-bold text-terracotta mb-4">
                    {room.price}
                  </p>

                  <button
                    type="button"
                    className="w-full font-body font-semibold border border-deep-forest text-deep-forest px-6 py-3 rounded-full hover:bg-deep-forest hover:text-coconut-cream transition-all duration-300 text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

