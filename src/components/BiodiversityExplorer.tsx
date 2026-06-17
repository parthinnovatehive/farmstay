'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bird, Bug, TreePine, Leaf } from 'lucide-react'

interface Species {
  name: string
  localName: string
  scientificName: string
  fact: string
}

interface CategoryData {
  id: string
  label: string
  icon: React.ElementType
  species: Species[]
}

const categories: CategoryData[] = [
  {
    id: 'birds',
    label: 'Birds',
    icon: Bird,
    species: [
      { name: 'Malabar Trogon', localName: 'Karumankanni', scientificName: 'Harpactes fasciatus', fact: 'The male\'s crimson belly and iridescent green back make it one of the Western Ghats\' most photogenic birds.' },
      { name: 'Indian Pitta', localName: 'Navrang', scientificName: 'Pitta brachyura', fact: 'Known locally as \'Navrang\' or nine colors, this migratory bird paints the forest floor with its vibrant plumage.' },
      { name: 'White-bellied Treepie', localName: 'Takachia', scientificName: 'Dendrocitta leucogastra', fact: 'A highly intelligent bird that moves in small family groups, known for its melodious calls at dawn.' },
      { name: 'Oriental Dwarf Kingfisher', localName: 'Chota Kilkila', scientificName: 'Ceyx erithaca', fact: 'A jewel of the forest, this tiny kingfisher shimmers like a rainbow as it darts through the canopy.' },
    ],
  },
  {
    id: 'butterflies',
    label: 'Butterflies',
    icon: Bug,
    species: [
      { name: 'Blue Mormon', localName: 'Neela Prapandu', scientificName: 'Papilio polymnestor', fact: 'The second-largest butterfly in India, its iridescent blue wings can span up to 6 inches.' },
      { name: 'Southern Birdwing', localName: 'Paxi Pakhya', scientificName: 'Troides minos', fact: 'India\'s largest butterfly, protected under the Wildlife Protection Act for its majestic beauty.' },
      { name: 'Common Rose', localName: 'Gulabi', scientificName: 'Pachliopta aristolochiae', fact: 'Its striking red spots warn predators of its toxicity, derived from the host plants it feeds on.' },
      { name: 'Malabar Banded Swallowtail', localName: 'Patti', scientificName: 'Papilio liomedon', fact: 'An endemic beauty of the Western Ghats, its black-and-yellow bands create stunning aerial displays.' },
    ],
  },
  {
    id: 'reptiles',
    label: 'Reptiles',
    icon: Bug,
    species: [
      { name: 'Indian Chameleon', localName: 'Sarad', scientificName: 'Chamaeleo zeylanicus', fact: 'Masters of camouflage, they can move each eye independently to scan for prey in all directions.' },
      { name: 'Malabar Pit Viper', localName: 'Ghonas', scientificName: 'Trimeresurus malabaricus', fact: 'Though venomous, this pit viper plays a crucial role in controlling rodent populations on farms.' },
      { name: 'Green Vine Snake', localName: 'Velvel', scientificName: 'Ahaetulla nasuta', fact: 'Its horizontal pupils give it a unique appearance, and it can glide between branches with precision.' },
      { name: 'Monitor Lizard', localName: 'Ghorpad', scientificName: 'Varanus bengalensis', fact: 'These intelligent reptiles are known to stand on their hind legs to survey their territory.' },
    ],
  },
  {
    id: 'trees',
    label: 'Trees',
    icon: TreePine,
    species: [
      { name: 'Teak', localName: 'Sag', scientificName: 'Tectona grandis', fact: 'Teak wood is naturally resistant to termites and weathering, making it prized for shipbuilding and furniture.' },
      { name: 'Rosewood', localName: 'Shisham', scientificName: 'Dalbergia latifolia', fact: 'Its rich, dark heartwood is among the most valuable timbers, used in fine furniture and musical instruments.' },
      { name: 'Jackfruit', localName: 'Phanas', scientificName: 'Artocarpus heterophyllus', fact: 'The largest tree-borne fruit in the world, a single jackfruit can weigh up to 50 kilograms.' },
      { name: 'Mango', localName: 'Amba', scientificName: 'Mangifera indica', fact: 'The Konkan region is famous for the Alphonso variety, often called the \'King of Mangoes\'.' },
    ],
  },
  {
    id: 'medicinal-plants',
    label: 'Medicinal Plants',
    icon: Leaf,
    species: [
      { name: 'Tulsi', localName: 'Tulsi', scientificName: 'Ocimum sanctum', fact: 'Revered in Ayurveda for thousands of years, Tulsi is a powerful adaptogen that helps the body cope with stress.' },
      { name: 'Giloy', localName: 'Guduchi', scientificName: 'Tinospora cordifolia', fact: 'Known as the \'root of immortality\' in Ayurveda, it boosts immunity and fights chronic fevers.' },
      { name: 'Ashwagandha', localName: 'Ashwagandha', scientificName: 'Withania somnifera', fact: 'This ancient herb reduces cortisol levels by up to 30%, promoting calm and vitality.' },
      { name: 'Neem', localName: 'Nimbay', scientificName: 'Azadirachta indica', fact: 'Every part of the neem tree has medicinal uses — its bark, leaves, seeds, and oil are natural healers.' },
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export default function BiodiversityExplorer() {
  const [activeTab, setActiveTab] = useState<string>('birds')
  const activeCategory = categories.find((c) => c.id === activeTab)!

  return (
    <section id="biodiversity" className="relative py-20 lg:py-28 px-6 lg:px-16 bg-warm-beige overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-subtitle text-center"
        >
          Wildlife & Nature
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="section-title text-center mb-4"
        >
          Biodiversity Explorer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
          className="font-body text-base md:text-lg text-center text-forest-dark/60 max-w-2xl mx-auto mb-12 lg:mb-14"
        >
          Discover the rich ecosystem of the Western Ghats
        </motion.p>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`font-accent text-sm tracking-wider uppercase px-5 py-2.5 rounded-full transition-all duration-300 ${
                activeTab === cat.id
                  ? 'bg-deep-forest text-coconut-cream'
                  : 'bg-transparent border border-deep-forest/20 text-deep-forest hover:bg-deep-forest/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {activeCategory.species.map((item) => (
              <motion.div
                key={item.name}
                variants={cardVariants}
                className="card-premium p-5"
              >
                <div className="w-10 h-10 rounded-lg bg-deep-forest/10 flex items-center justify-center mb-4">
                  {React.createElement(activeCategory.icon, { className: 'w-5 h-5 text-deep-forest' })}
                </div>
                <h3 className="font-heading text-lg font-bold text-deep-forest mb-1">
                  {item.name}
                </h3>
                <p className="font-body text-sm font-semibold text-terracotta mb-2">
                  {item.localName}
                </p>
                <p className="font-body text-xs italic text-charcoal/50 mb-3">
                  {item.scientificName}
                </p>
                <p className="font-body text-sm text-charcoal/60 leading-relaxed">
                  {item.fact}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

