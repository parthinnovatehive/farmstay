'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface LeafConfig {
  id: number
  left: number
  top: number
  size: number
  rotateStart: number
  duration: number
  delay: number
  color: string
  drift: number
}

const colors = ['#2D6A4F', '#1B4332', '#BC6C25', '#6F4E37', '#FF7B00', '#F5F3E7']

const leafPaths = [
  'M10 2C7 8 4 13 3 17c3-2 6-4 9-4s4 2 7 4c-1-4-4-9-9-15z',
  'M12 2C8 7 5 12 4 16c4-2 7-3 10-3s6 1 10 3c-1-4-4-9-8-14z',
  'M11 3C7 9 5 14 4 18c3-1 6-3 8-3s5 2 8 3c-1-4-3-9-7-15z',
]

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 127.1) * 43758.5453
  return x - Math.floor(x)
}

function generateLeaves(): LeafConfig[] {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: pseudoRandom(i * 7 + 1) * 100,
    top: pseudoRandom(i * 13 + 3) * 100,
    size: 14 + pseudoRandom(i * 23 + 5) * 22,
    rotateStart: pseudoRandom(i * 31 + 7) * 360,
    duration: 15 + pseudoRandom(i * 37 + 11) * 25,
    delay: pseudoRandom(i * 41 + 13) * 20,
    color: colors[Math.floor(pseudoRandom(i * 53 + 17) * colors.length)],
    drift: -50 + pseudoRandom(i * 59 + 19) * 100,
  }))
}

function LeafSVG({ color, pathIndex }: { color: string; pathIndex: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path d={leafPaths[pathIndex]} fill={color} />
    </svg>
  )
}

export default function FloatingLeaves() {
  const [leaves] = useState<LeafConfig[]>(generateLeaves)

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute"
          style={{
            left: `${leaf.left}%`,
            top: `${leaf.top}%`,
            width: leaf.size,
            height: leaf.size * 1.2,
          }}
          animate={{
            y: [0, -150, -350, -600],
            x: [0, leaf.drift * 0.3, leaf.drift * 0.6, leaf.drift],
            rotate: [leaf.rotateStart, leaf.rotateStart + 180, leaf.rotateStart + 360],
            opacity: [0, 0.7, 0.5, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            delay: leaf.delay,
            ease: 'easeInOut',
          }}
        >
          <LeafSVG color={leaf.color} pathIndex={leaf.id % leafPaths.length} />
        </motion.div>
      ))}
    </div>
  )
}

