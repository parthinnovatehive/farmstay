'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import FloatingLeaves from '@/components/FloatingLeaves';
import WhyBagayatdar from '@/components/WhyBagayatdar';
import DiscoverKonkan from '@/components/DiscoverKonkan';
import Experiences from '@/components/Experiences';
import BiodiversityExplorer from '@/components/BiodiversityExplorer';
import MonsoonMagic from '@/components/MonsoonMagic';
import Gallery from '@/components/Gallery';
import GuestStories from '@/components/GuestStories';
import StaySpaces from '@/components/StaySpaces';
import KonkanCuisine from '@/components/KonkanCuisine';
import SummerCamp from '@/components/SummerCamp';
import HowToReach from '@/components/HowToReach';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';
import { useLenis } from '@/hooks/useLenis';

const ThreeScene = dynamic(() => import('@/components/ThreeScene'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-[600px] bg-forest-dark">
      <div className="w-12 h-12 border-2 border-terracotta border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

export default function Home() {
  useLenis();
  const threeRef = useRef<HTMLDivElement>(null);

  const scrollToExperiences = () => {
    const el = document.getElementById('experiences');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-screen bg-forest-dark overflow-x-hidden">
      <FloatingLeaves />
      <Navigation />

      <Hero onExplore={scrollToExperiences} />

      <section ref={threeRef} className="relative z-10 -mt-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <ThreeScene />
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <WhyBagayatdar />
        <DiscoverKonkan />
        <Experiences />
        <BiodiversityExplorer />
        <MonsoonMagic />
        <Gallery />
        <GuestStories />
        <StaySpaces />
        <KonkanCuisine />
        <SummerCamp />
        <HowToReach />
        <Booking />
      </div>

      <Footer />
    </main>
  );
}
