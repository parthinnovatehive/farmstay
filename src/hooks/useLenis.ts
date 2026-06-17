'use client';

import { useEffect } from 'react';

interface LenisInstance {
  raf: (time: number) => void;
  destroy: () => void;
}

export function useLenis() {
  useEffect(() => {
    let lenisInstance: LenisInstance | null = null;

    const initLenis = async () => {
      const LenisClass = (await import('lenis')).default;
      lenisInstance = new LenisClass({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      function raf(time: number) {
        lenisInstance!.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
    };

    initLenis();

    return () => {
      if (lenisInstance) {
        lenisInstance.destroy();
      }
    };
  }, []);
}
