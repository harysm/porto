'use client';

import { useEffect, useRef, useMemo } from 'react';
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

interface PixelGridProps {
  variant?: 'hero' | 'subtle' | 'statement';
  showSpotlight?: boolean;
  showParticles?: boolean;
  particleCount?: number;
  className?: string;
}

export default function PixelGrid({
  variant = 'hero',
  showSpotlight = false,
  showParticles = true,
  particleCount = 16,
  className = '',
}: PixelGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridPatternRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const pixels = useMemo<PixelData[]>(() => {
    if (!showParticles) return [];
    return Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      top: `${12 + ((i * 17) % 76)}%`,
      left: `${8 + ((i * 23) % 84)}%`,
      size: i % 3 === 0 ? 3 : 2,
      duration: 4 + (i % 5),
      delay: (i % 4) * 0.7,
    }));
  }, [showParticles, particleCount]);

  useEffect(() => {

    const isTouch = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cleanupSpotlight = () => {};
    let cleanupParallax = () => {};

    // Mouse movement spotlight follower (if enabled)
    if (showSpotlight && !isTouch && spotlightRef.current && containerRef.current) {
      let targetX = -500;
      let targetY = -500;
      let currentX = -500;
      let currentY = -500;
      let rafId: number;
      let isInside = false;

      let rect = { left: 0, top: 0, right: 0, bottom: 0 };
      const updateRect = () => {
        if (!containerRef.current) return;
        const r = containerRef.current.getBoundingClientRect();
        rect = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
      };
      updateRect();

      const handleMouseMove = (e: MouseEvent) => {
        if (
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom &&
          e.clientX >= rect.left &&
          e.clientX <= rect.right
        ) {
          targetX = e.clientX - rect.left;
          targetY = e.clientY - rect.top;
          if (!isInside) {
            isInside = true;
            spotlightRef.current?.classList.add(styles.spotlightActive);
          }
        } else {
          if (isInside) {
            isInside = false;
            spotlightRef.current?.classList.remove(styles.spotlightActive);
          }
        }
      };

      const handleMouseLeave = () => {
        if (isInside) {
          isInside = false;
          spotlightRef.current?.classList.remove(styles.spotlightActive);
        }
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
      window.addEventListener('scroll', updateRect, { passive: true });
      window.addEventListener('resize', updateRect, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
      rafId = requestAnimationFrame(updateSpotlight);

      cleanupSpotlight = () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('scroll', updateRect);
        window.removeEventListener('resize', updateRect);
        document.removeEventListener('mouseleave', handleMouseLeave);
        cancelAnimationFrame(rafId);
      };
    }

    // Parallax on Grid Pattern
    if (!prefersReducedMotion && gridPatternRef.current && containerRef.current) {
      gsap.registerPlugin(ScrollTrigger);

      const tween = gsap.to(gridPatternRef.current, {
        y: variant === 'hero' ? -60 : -40,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      cleanupParallax = () => {
        tween.kill();
      };
    }

    return () => {
      cleanupSpotlight();
      cleanupParallax();
    };
  }, [showSpotlight, variant]);

  const patternClass =
    variant === 'subtle'
      ? styles.subtlePattern
      : variant === 'statement'
      ? styles.statementPattern
      : styles.gridPattern;

  return (
    <div
      ref={containerRef}
      className={`${styles.pixelGridContainer} ${className}`}
      aria-hidden="true"
    >
      {/* Corner Ambient Glow for Hero */}
      {variant === 'hero' && <div className={styles.topAtmosphere} />}

      {/* Repeating Digital Pixel Grid Pattern */}
      <div ref={gridPatternRef} className={`${styles.gridPattern} ${patternClass}`} />

      {/* Mouse Spotlight */}
      {showSpotlight && (
        <div
          ref={spotlightRef}
          className={styles.spotlightGlow}
        />
      )}

      {/* Floating Ambient Micro-Pixels */}
      {showParticles && (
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
      )}
    </div>
  );
}
