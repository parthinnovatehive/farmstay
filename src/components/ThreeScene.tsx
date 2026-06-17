'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function Tree({ position, height, color }: { position: [number, number, number]; height: number; color: string }) {
  return (
    <mesh position={position} castShadow>
      <coneGeometry args={[0.8, height, 7]} />
      <meshStandardMaterial color={color} roughness={0.85} metalness={0.05} />
    </mesh>
  )
}

function CoconutTree({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.14, 3.6, 6]} />
        <meshStandardMaterial color="#5D4037" roughness={0.9} />
      </mesh>
      <mesh position={[0, 3.8, 0]} castShadow>
        <sphereGeometry args={[0.55, 7, 7]} />
        <meshStandardMaterial color="#2D6A4F" roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0.3, 3.6, 0.3]} castShadow>
        <sphereGeometry args={[0.15, 5, 5]} />
        <meshStandardMaterial color="#6F4E37" roughness={0.9} />
      </mesh>
      <mesh position={[-0.25, 3.7, -0.2]} castShadow>
        <sphereGeometry args={[0.12, 5, 5]} />
        <meshStandardMaterial color="#6F4E37" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Farmhouse({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2, 1, 1.5]} />
        <meshStandardMaterial color="#6F4E37" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[0.8, 0.1, 0.05]} />
        <meshStandardMaterial color="#F5F3E7" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.2, 0]} castShadow>
        <coneGeometry args={[1.5, 0.7, 4]} />
        <meshStandardMaterial color="#BC6C25" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.35, 0.76]}>
        <planeGeometry args={[0.3, 0.3]} />
        <meshStandardMaterial color="#F5F3E7" roughness={0.5} />
      </mesh>
    </group>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial color="#1B4332" roughness={0.95} metalness={0} />
    </mesh>
  )
}

function River() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.5, 0.01, -2]}>
      <planeGeometry args={[7, 1.2]} />
      <meshStandardMaterial color="#6DAEDB" transparent opacity={0.5} roughness={0.2} metalness={0.1} />
    </mesh>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[8, 12, 6]}
        intensity={0.9}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-4, 4, -6]} intensity={0.25} color="#6DAEDB" />
      <hemisphereLight args={['#2D6A4F', '#0D2B1D', 0.3]} />

      <Ground />
      <River />

      <Tree position={[-4, 0, -3]} height={3.2} color="#1B4332" />
      <Tree position={[-3, 0, -4.5]} height={2} color="#2D6A4F" />
      <Tree position={[-5.5, 0, -4]} height={2.8} color="#1B4332" />
      <Tree position={[-3.5, 0, -2]} height={1.6} color="#2D6A4F" />
      <Tree position={[-6, 0, -2.5]} height={2.2} color="#1B4332" />

      <CoconutTree position={[3.5, 0, 4]} />
      <CoconutTree position={[5, 0, 3]} />
      <CoconutTree position={[2, 0, 5.5]} />

      <Farmhouse position={[-1.5, 0, 1.5]} />

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={4}
        maxDistance={18}
        maxPolarAngle={Math.PI / 2.3}
        autoRotate
        autoRotateSpeed={0.4}
        target={[0, 1, 0]}
      />
    </>
  )
}

export default function ThreeScene() {
  return (
    <div className="w-full h-[600px] rounded-2xl overflow-hidden shadow-2xl">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center bg-forest-dark rounded-2xl">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-2 border-terracotta border-t-transparent rounded-full animate-spin" />
              <span className="font-heading text-xl text-coconut-cream/70 animate-pulse">
                Loading Konkan scene...
              </span>
            </div>
          </div>
        }
      >
        <Canvas
          camera={{ position: [7, 5, 8], fov: 42 }}
          gl={{ antialias: true }}
          shadows
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  )
}

