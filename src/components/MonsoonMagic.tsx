'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX, Droplets, Camera, TreePine, Coffee } from 'lucide-react'

interface Activity {
  icon: typeof Droplets
  title: string
  description: string
}

const activities: Activity[] = [
  { icon: Droplets, title: 'Waterfall Trekking', description: 'Hike to cascading waterfalls that roar to life during the monsoon.' },
  { icon: Camera, title: 'Rain Photography', description: 'Capture the dramatic skies, misty valleys, and rain-kissed foliage.' },
  { icon: TreePine, title: 'Farm Walks', description: 'Stroll through lush green paddy fields and smell the fresh earth.' },
  { icon: Coffee, title: 'Traditional Chai', description: 'Sip hot masala chai as the rain patters on the tiled roof above.' },
]

const rainDrops = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 3,
  duration: 1.2 + Math.random() * 1.5,
  opacity: 0.2 + Math.random() * 0.4,
  height: 20 + Math.random() * 20,
}))

const textBlocks = [
  'Monsoon transforms the landscape into a lush green paradise.',
  'The sound of rain on tiled roofs. The smell of wet earth.',
  'Waterfalls come alive. Rivers swell. The forest breathes.',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export default function MonsoonMagic() {
  const [audioOn, setAudioOn] = useState(false)

  const drops = useMemo(() => rainDrops, [])

  return (
    <section
      id="monsoon-magic"
      className="relative min-h-screen overflow-hidden bg-forest-dark"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=1920)',
        }}
      />
      <div className="absolute inset-0 bg-forest-dark/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/40 via-transparent to-forest-dark/80" />

      {drops.map((drop) => (
        <div
          key={drop.id}
          className="absolute top-0 w-[1px] bg-white/60"
          style={{
            left: `${drop.left}%`,
            height: `${drop.height}px`,
            opacity: drop.opacity,
            animation: `rain ${drop.duration}s linear ${drop.delay}s infinite`,
          }}
        />
      ))}

      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          top: '20%',
          height: '200px',
          opacity: 0.12,
          animation: 'fog-move 25s linear 0s infinite',
          background: 'linear-gradient(90deg, transparent, rgba(245,243,231,0.2), transparent)',
          filter: 'blur(50px)',
        }}
      />

      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          top: '55%',
          height: '180px',
          opacity: 0.08,
          animation: 'fog-move 35s linear 8s infinite',
          background: 'linear-gradient(90deg, transparent, rgba(245,243,231,0.15), transparent)',
          filter: 'blur(40px)',
        }}
      />

      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={() => setAudioOn(!audioOn)}
          className="glass-light flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 hover:bg-white/80"
          aria-label={audioOn ? 'Mute rain sound' : 'Play rain sound'}
        >
          {audioOn ? (
            <Volume2 className="w-4 h-4 text-deep-forest" />
          ) : (
            <VolumeX className="w-4 h-4 text-deep-forest" />
          )}
          <span className="font-body text-xs text-deep-forest/70 uppercase tracking-wider">
            {audioOn ? 'Sound On' : 'Sound Off'}
          </span>
        </button>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center mb-4"
        >
          <p className="font-accent text-sm tracking-[0.2em] text-coconut-cream/60 uppercase mb-4">
            The Monsoon Experience
          </p>
          <h2 className="section-title-light text-coconut-cream max-w-4xl mx-auto">
            Konkan is Most Beautiful When It Rains
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-4xl mx-auto mb-20 space-y-6 text-center"
        >
          {textBlocks.map((text, i) => (
            <motion.p
              key={i}
              variants={itemVariants}
              className={`font-body text-lg sm:text-xl lg:text-2xl leading-relaxed ${
                i === 1
                  ? 'font-accent italic text-coconut-cream/60'
                  : 'text-coconut-cream/80'
              }`}
            >
              {text}
            </motion.p>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {activities.map((activity) => {
            const Icon = activity.icon
            return (
              <motion.div
                key={activity.title}
                variants={itemVariants}
                className="glass p-6 rounded-2xl hover:bg-white/10 transition-all duration-500"
              >
                <Icon className="w-8 h-8 text-monsoon-blue mb-4" />
                <h3 className="font-heading text-xl font-bold text-coconut-cream mb-2">
                  {activity.title}
                </h3>
                <p className="font-body text-sm text-coconut-cream/70 leading-relaxed">
                  {activity.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

