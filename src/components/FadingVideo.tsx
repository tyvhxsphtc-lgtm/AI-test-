import { useEffect, useRef, useState, CSSProperties } from 'react';
import Hls from 'hls.js';

interface FadingVideoProps {
  src: string;
  className?: string;
  style?: CSSProperties;
}

const FADE_MS = 1200;
const FADE_OUT_LEAD = 1.2;

export function FadingVideo({ src, className, style }: FadingVideoProps) {
  const videoRefs = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)];
  const hlsRefs = [useRef<Hls | null>(null), useRef<Hls | null>(null)];
  const rAFRefs = [useRef<number | null>(null), useRef<number | null>(null)];
  const [shouldLoad, setShouldLoad] = useState(false);
  
  const activeIdx = useRef<0 | 1>(0);
  const fadingOutRef = useRef<boolean>(false);

  const fadeTo = (index: 0 | 1, targetOpacity: number, durationMs: number = FADE_MS) => {
    const video = videoRefs[index].current;
    if (!video) return;

    if (rAFRefs[index].current !== null) {
      cancelAnimationFrame(rAFRefs[index].current!);
    }

    const startOpacity = parseFloat(video.style.opacity || '0');
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      
      const currentOpacity = startOpacity + (targetOpacity - startOpacity) * progress;
      if (videoRefs[index].current) {
        videoRefs[index].current.style.opacity = currentOpacity.toString();
      }

      if (progress < 1) {
        rAFRefs[index].current = requestAnimationFrame(animate);
      } else {
        rAFRefs[index].current = null;
      }
    };

    rAFRefs[index].current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const video = videoRefs[0].current;
    if (!video) return undefined;

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const v0 = videoRefs[0].current;
    const v1 = videoRefs[1].current;
    if (!v0 || !v1 || !shouldLoad) return undefined;

    // Load sources
    const isM3U8 = src.includes('.m3u8');
    if (isM3U8) {
      [v0, v1].forEach((v, idx) => {
        if (Hls.isSupported()) {
          const hls = new Hls({ enableWorker: true });
          hls.loadSource(src);
          hls.attachMedia(v);
          hlsRefs[idx].current = hls;
        } else if (v.canPlayType('application/vnd.apple.mpegurl')) {
          v.src = src;
        }
      });
    } else {
      v0.src = src;
      v1.src = src;
    }

    v0.style.opacity = '0';
    v1.style.opacity = '0';

    const handleTimeUpdate = (index: 0 | 1) => {
      const video = videoRefs[index].current;
      if (!video || !video.duration) return;
      const timeLeft = video.duration - video.currentTime;
      
      if (timeLeft <= FADE_OUT_LEAD && timeLeft > 0 && index === activeIdx.current && !fadingOutRef.current) {
        fadingOutRef.current = true;
        const nextIdx = index === 0 ? 1 : 0;
        
        const nextVideo = videoRefs[nextIdx].current;
        if (nextVideo) {
          nextVideo.currentTime = 0;
          nextVideo.play().catch(() => {});
          fadeTo(nextIdx, 1);
        }
        
        fadeTo(index, 0);
      }
    };

    const handleEnded = (index: 0 | 1) => {
      const video = videoRefs[index].current;
      if (video) {
        video.style.opacity = '0';
      }
      if (index === activeIdx.current) {
        activeIdx.current = index === 0 ? 1 : 0;
        fadingOutRef.current = false;
      }
    };

    const handleLoadedData = (index: 0 | 1) => {
      if (index === activeIdx.current) {
        // Initial setup for the first active video
        const video = videoRefs[index].current;
        if (video) {
          video.play().catch(() => {});
          fadeTo(index, 1);
        }
      }
    };

    const tu0 = () => handleTimeUpdate(0);
    const tu1 = () => handleTimeUpdate(1);
    const e0 = () => handleEnded(0);
    const e1 = () => handleEnded(1);
    const ld0 = () => handleLoadedData(0);
    const ld1 = () => handleLoadedData(1);

    v0.addEventListener('timeupdate', tu0);
    v1.addEventListener('timeupdate', tu1);
    v0.addEventListener('ended', e0);
    v1.addEventListener('ended', e1);
    v0.addEventListener('loadeddata', ld0);
    v1.addEventListener('loadeddata', ld1);

    // Initial check in case it's already loaded
    if (v0.readyState >= 3) {
      handleLoadedData(0);
    }
    if (v1.readyState >= 3) {
      handleLoadedData(1);
    }

    return () => {
      v0.removeEventListener('timeupdate', tu0);
      v1.removeEventListener('timeupdate', tu1);
      v0.removeEventListener('ended', e0);
      v1.removeEventListener('ended', e1);
      v0.removeEventListener('loadeddata', ld0);
      v1.removeEventListener('loadeddata', ld1);
      if (rAFRefs[0].current !== null) cancelAnimationFrame(rAFRefs[0].current);
      if (rAFRefs[1].current !== null) cancelAnimationFrame(rAFRefs[1].current);
      
      hlsRefs.forEach(ref => {
        if (ref.current) {
          ref.current.destroy();
          ref.current = null;
        }
      });
    };
  }, [src, shouldLoad]);

  return (
    <>
      <video
        ref={videoRefs[0]}
        className={className}
        style={{ ...style, opacity: 0 }}
        muted
        playsInline
        preload="metadata"
      />
      <video
        ref={videoRefs[1]}
        className={className}
        style={{ ...style, opacity: 0 }}
        muted
        playsInline
        preload="metadata"
      />
    </>
  );
}
