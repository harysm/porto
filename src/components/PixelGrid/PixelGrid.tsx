'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './PixelGrid.module.css';

interface PixelData {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
}

export default function PixelGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridPatternRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [pixels, setPixels] = useState<PixelData[]>([]);
  const [isSpotlightActive, setIsSpotlightActive] = useState(false);

  useEffect(() => {
    // Generate particles client-side to prevent SSR hydration mismatch
    const generated: PixelData[] = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      top: `${15 + Math.random() * 70}%`,
      left: `${10 + Math.random() * 80}%`,
      size: Math.random() > 0.6 ? 3 : 2,
      duration: 4 + Math.random() * 4,
      delay: Math.random() * 3,
    }));
    setPixels(generated);

    const isTouch = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mouse movement spotlight follower
    if (!isTouch && spotlightRef.current) {
      let targetX = -500;
      let targetY = -500;
      let currentX = -500;
      let currentY = -500;
      let rafId: number;

      const handleMouseMove = (e: MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        if (
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom &&
          e.clientX >= rect.left &&
          e.clientX <= rect.right
        ) {
          targetX = e.clientX - rect.left;
          targetY = e.clientY - rect.top;
          setIsSpotlightActive(true);
        } else {
          setIsSpotlightActive(false);
        }
      };

      const handleMouseLeave = () => {
        setIsSpotlightActive(false);
      };

      const updateSpotlight = () => {
        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;

        if (spotlightRef.current) {
          spotlightRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
        }

        rafId = requestAnimationFrame(updateSpotlight);
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
      rafId = requestAnimationFrame(updateSpotlight);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
        cancelAnimationFrame(rafId);
      };
    }

    // Parallax on Grid Pattern
    if (!prefersReducedMotion && gridPatternRef.current && containerRef.current) {
      gsap.registerPlugin(ScrollTrigger);

      const tween = gsap.to(gridPatternRef.current, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      return () => {
        tween.kill();
      };
    }
  }, []);

  return (
    <div ref={containerRef} className={styles.pixelGridContainer} aria-hidden="true">
      {/* Corner Ambient Glow */}
      <div className={styles.topAtmosphere} />

      {/* Repeating Digital Pixel Grid Pattern */}
      <div ref={gridPatternRef} className={styles.gridPattern} />

      {/* Mouse Spotlight */}
      <div
        ref={spotlightRef}
        className={`${styles.spotlightGlow} ${isSpotlightActive ? styles.spotlightActive : ''}`}
      />

      {/* Floating Ambient Micro-Pixels */}
      <div className={styles.particlesContainer}>
        {pixels.map((p) => (
          <div
            key={p.id}
            className={styles.microPixel}
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
