'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Search } from 'lucide-react'

interface GalleryItem {
  id: number
  title: string
  category: string
  src: string
  height: string
}

const categories = ['All', 'Rooms', 'Food', 'Wildlife', 'Forest', 'Events', 'Experiences']

const items: GalleryItem[] = [
  { id: 1, title: 'Cottage Interior', category: 'Rooms', src: 'https://images.unsplash.com/photo-1575403071235-5dcd06cbf169?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNvdHRhZ2V8ZW58MHx8MHx8fDA%3D', height: 'h-64' },
  { id: 2, title: 'Traditional Cooking', category: 'Food', src: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400', height: 'h-56' },
  { id: 3, title: 'Forest Canopy', category: 'Wildlife', src: 'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZvcmVzdHxlbnwwfHwwfHx8MA%3D%3D', height: 'h-72' },
  { id: 4, title: 'Misty Woodlands', category: 'Forest', src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400', height: 'h-80' },
  { id: 5, title: 'Camping Under Stars', category: 'Events', src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400', height: 'h-60' },
  { id: 6, title: 'Morning at the Farm', category: 'Experiences', src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400', height: 'h-64' },
  { id: 7, title: 'Modern Comfort Room', category: 'Rooms', src: 'https://images.unsplash.com/photo-1592990379716-aec6e89a6a69?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNvdHRhZ2UlMjBpbnRlcmlvcnxlbnwwfHwwfHx8MA%3D%3D', height: 'h-56' },
  { id: 8, title: 'Farm Fresh Feast', category: 'Food', src: 'data:image/jpeg;base64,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', height: 'h-48' },
  { id: 9, title: 'Butterfly in the Wild', category: 'Wildlife', src: 'https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=400', height: 'h-64' },
  { id: 10, title: 'Mountain Views', category: 'Forest', src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400', height: 'h-76' },
  { id: 11, title: 'Monsoon Skies', category: 'Events', src: 'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=400', height: 'h-56' },
  { id: 12, title: 'Sunset by the Shore', category: 'Experiences', src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400', height: 'h-60' },
]

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('All')

  const filteredItems = activeFilter === 'All'
    ? items
    : items.filter((item) => item.category === activeFilter)

  return (
    <section id="gallery" className="section-padding bg-coconut-cream">
      <div className="container-premium">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-subtitle text-center"
        >
          PHOTO GALLERY
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-title text-center mb-14 lg:mb-18"
        >
          Farmstay Gallery
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`font-accent text-xs tracking-widest uppercase px-5 py-2.5 rounded-full transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-deep-forest text-coconut-cream'
                  : 'bg-transparent border border-deep-forest/20 text-deep-forest hover:bg-deep-forest/5'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="masonry-grid"
          >
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
                className="masonry-item group relative rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className={`relative ${item.height} rounded-2xl overflow-hidden`}>
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
                  />

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 z-10" />

                  <div className="absolute top-0 left-0 z-20">
                    <span className="inline-block bg-white/90 text-deep-forest text-xs px-3 py-1 rounded-full m-3 font-accent uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Search className="w-5 h-5 text-coconut-cream" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

