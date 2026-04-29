import { useEffect, useState } from 'react';

export const motionTiming = {
  section: {
    duration: 0.78,
    ease: 'power3.out',
    y: 24,
  },
  card: {
    duration: 0.62,
    ease: 'power3.out',
    y: 18,
    stagger: 0.045,
  },
  line: {
    duration: 1.2,
    ease: 'power2.out',
  },
};

export function isReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer() {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
}

export function isTouchViewport() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: none), (max-width: 767px)').matches;
}

export function useMotionPreferences() {
  const [preferences, setPreferences] = useState({
    reducedMotion: false,
    finePointer: true,
    touchViewport: false,
  });

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    const touchViewportQuery = window.matchMedia('(hover: none), (max-width: 767px)');

    const update = () => {
      setPreferences({
        reducedMotion: reducedMotionQuery.matches,
        finePointer: finePointerQuery.matches,
        touchViewport: touchViewportQuery.matches,
      });
    };

    update();
    reducedMotionQuery.addEventListener('change', update);
    finePointerQuery.addEventListener('change', update);
    touchViewportQuery.addEventListener('change', update);

    return () => {
      reducedMotionQuery.removeEventListener('change', update);
      finePointerQuery.removeEventListener('change', update);
      touchViewportQuery.removeEventListener('change', update);
    };
  }, []);

  return preferences;
}
