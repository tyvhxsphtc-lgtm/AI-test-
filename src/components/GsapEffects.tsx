import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isFinePointer, isReducedMotion, motionTiming } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export function GsapEffects() {
  const location = useLocation();

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const prefersReducedMotion = isReducedMotion();

    if (prefersReducedMotion) {
      gsap.set('[data-gsap-section], [data-gsap-reveal], [data-gsap-card]', {
        autoAlpha: 1,
        clearProps: 'transform,filter',
      });
      const reducedLines = gsap.utils.toArray<SVGPathElement>('[data-gsap-line]');
      const reducedBars = gsap.utils.toArray<HTMLElement>('[data-gsap-bar]');
      if (reducedLines.length > 0) {
        gsap.set(reducedLines, {
          strokeDashoffset: 0,
          clearProps: 'strokeDasharray',
        });
      }
      if (reducedBars.length > 0) {
        gsap.set(reducedBars, {
          autoAlpha: 1,
          scaleY: 1,
          transformOrigin: 'bottom',
        });
      }
      return undefined;
    }

    const media = gsap.matchMedia();

    const setupRevealAnimations = (isMobile = false) => {
      gsap.utils.toArray<HTMLElement>('[data-gsap-section]').forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0.88, y: isMobile ? 16 : motionTiming.section.y },
          {
            autoAlpha: 1,
            y: 0,
            duration: isMobile ? 0.58 : motionTiming.section.duration,
            ease: motionTiming.section.ease,
            scrollTrigger: {
              trigger: section,
              start: isMobile ? 'top 92%' : 'top 84%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: isMobile ? 16 : motionTiming.section.y },
          {
            autoAlpha: 1,
            y: 0,
            duration: isMobile ? 0.54 : motionTiming.section.duration,
            ease: motionTiming.section.ease,
            scrollTrigger: {
              trigger: element,
              start: isMobile ? 'top 92%' : 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-gsap-card]').forEach((card, index) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: isMobile ? 14 : motionTiming.card.y },
          {
            autoAlpha: 1,
            y: 0,
            duration: isMobile ? 0.5 : motionTiming.card.duration,
            delay: isMobile ? 0 : (index % 6) * motionTiming.card.stagger,
            ease: motionTiming.card.ease,
            scrollTrigger: {
              trigger: card,
              start: isMobile ? 'top 92%' : 'top 88%',
              once: true,
            },
          }
        );
      });
    };

    const setupGraphicAnimations = () => {
      gsap.utils.toArray<SVGPathElement>('[data-gsap-line]').forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: Number(path.dataset.gsapDuration ?? motionTiming.line.duration),
          ease: motionTiming.line.ease,
          scrollTrigger: {
            trigger: path.closest('[data-gsap-graphic]') ?? path,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-gsap-bar]').forEach((bar, index) => {
        gsap.fromTo(bar, {
          autoAlpha: 0.45,
          scaleY: 0.42,
        }, {
          autoAlpha: 1,
          scaleY: 1,
          transformOrigin: 'bottom',
          duration: 0.65,
          delay: index * 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bar.closest('[data-gsap-graphic]') ?? bar,
            start: 'top 86%',
            once: true,
          },
        });
      });
    };

    const setupTilt = () => {
      gsap.utils.toArray<HTMLElement>('[data-gsap-tilt]').forEach((card) => {
        const handleMove = (event: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateY: x * 3.5,
            rotateX: y * -3,
            transformPerspective: 900,
            transformOrigin: 'center',
            duration: 0.35,
            ease: 'power3.out',
          });
        };

        const handleLeave = () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.45,
            ease: 'power3.out',
          });
        };

        card.addEventListener('mousemove', handleMove);
        card.addEventListener('mouseleave', handleLeave);
        cleanups.push(() => {
          card.removeEventListener('mousemove', handleMove);
          card.removeEventListener('mouseleave', handleLeave);
        });
      });
    };

    const ctx = gsap.context(() => {
      media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        setupRevealAnimations(false);
        setupGraphicAnimations();
      });

      media.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-gsap-section], [data-gsap-reveal], [data-gsap-card]', {
          autoAlpha: 1,
          clearProps: 'transform,filter',
        });
        const mobileLines = gsap.utils.toArray<SVGPathElement>('[data-gsap-line]');
        const mobileBars = gsap.utils.toArray<HTMLElement>('[data-gsap-bar]');
        if (mobileLines.length > 0) {
          gsap.set(mobileLines, { strokeDashoffset: 0, clearProps: 'strokeDasharray' });
        }
        if (mobileBars.length > 0) {
          gsap.set(mobileBars, { autoAlpha: 1, scaleY: 1, transformOrigin: 'bottom' });
        }
      });
    });

    if (isFinePointer() && window.matchMedia('(min-width: 1024px)').matches) {
      setupTilt();
    }

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refresh);
      cleanups.forEach((cleanup) => cleanup());
      media.revert();
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [location.pathname]);

  return null;
}
