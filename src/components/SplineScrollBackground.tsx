'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SPLINE_RUNTIME_SRC = 'https://unpkg.com/@splinetool/runtime@1.12.90/build/runtime.js';
const SPLINE_SCENE_URL = 'https://prod.spline.design/0VjhvRyocoQTFkZ9/scene.splinecode';
const SCROLL_TARGET_NAME = 'Tunnel Scroll';

type SplineVector = {
  x: number;
  y: number;
  z: number;
};

type SplineObject = {
  name?: string;
  rotation?: SplineVector;
  scale?: SplineVector;
};

type SplineApplication = {
  load: (url: string) => Promise<void>;
  findObjectByName: (name: string) => SplineObject | undefined;
  requestRender?: () => void;
  dispose?: () => void;
  eventManager?: { pause?: () => void };
  _eventManager?: { pause?: () => void };
};

type SplineRuntimeModule = {
  Application: new (canvas: HTMLCanvasElement) => SplineApplication;
};

export function SplineScrollBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;

    if (!root || !canvas) return undefined;

    const section = root.closest('[data-spline-scroll-section]') ?? root;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let app: SplineApplication | undefined;
    let trigger: ScrollTrigger | undefined;
    let sceneRequested = false;
    let observer: IntersectionObserver | undefined;

    async function loadScene() {
      if (sceneRequested) return;
      sceneRequested = true;

      const { Application } = (await import(/* @vite-ignore */ SPLINE_RUNTIME_SRC)) as SplineRuntimeModule;

      if (disposed || !canvas) return;

      app = new Application(canvas);
      await app.load(SPLINE_SCENE_URL);

      if (disposed) {
        app.dispose?.();
        return;
      }

      app.eventManager?.pause?.();
      app._eventManager?.pause?.();

      const tunnel = app.findObjectByName(SCROLL_TARGET_NAME);

      if (!tunnel?.rotation || !tunnel.scale) {
        return;
      }

      const initialRotationZ = tunnel.rotation.z;
      const initialScale = {
        x: tunnel.scale.x,
        y: tunnel.scale.y,
        z: tunnel.scale.z,
      };

      const applyProgress = (progress: number) => {
        const clamped = gsap.utils.clamp(0, 1, progress);

        tunnel.rotation!.z = initialRotationZ + Math.PI * clamped;
        tunnel.scale!.x = gsap.utils.interpolate(initialScale.x, 2, clamped);
        tunnel.scale!.y = gsap.utils.interpolate(initialScale.y, 2, clamped);
        tunnel.scale!.z = gsap.utils.interpolate(initialScale.z, 2, clamped);
        app?.requestRender?.();
      };

      if (prefersReducedMotion) {
        applyProgress(0.35);
        return;
      }

      trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.22,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyProgress(self.progress),
        onLeave: () => applyProgress(1),
        onLeaveBack: () => applyProgress(0),
      });

      applyProgress(trigger.progress);
      ScrollTrigger.refresh();
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            void loadScene();
            observer.disconnect();
          }
        },
        { rootMargin: '360px 0px' }
      );

      observer.observe(root);
    } else {
      void loadScene();
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      trigger?.kill();
      app?.dispose?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="pointer-events-none relative h-full w-full overflow-hidden bg-black" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(56,189,248,0.12),transparent_38%),linear-gradient(180deg,rgba(0,0,0,0.03),rgba(0,0,0,0.24))]" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-screen w-screen"
        style={{ filter: 'brightness(1.55) saturate(1.24) contrast(1.08)' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_0%,rgba(0,0,0,0.04)_48%,rgba(0,0,0,0.5)_88%),linear-gradient(180deg,rgba(0,0,0,0.22),rgba(0,0,0,0.02)_44%,rgba(0,0,0,0.6))]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black via-black/72 to-transparent" />
    </div>
  );
}
