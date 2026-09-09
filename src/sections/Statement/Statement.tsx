'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PixelGrid from '@/components/PixelGrid/PixelGrid';
import styles from './Statement.module.css';

export default function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.set(textRef.current, { scale: 1, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Scrub-driven scaling and opacity on statement
      gsap.fromTo(
        textRef.current,
        {
          scale: 0.82,
          opacity: 0.15,
        },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'center center',
            scrub: true,
          },
        }
      );

      // 2. Parallax on radial glow
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          y: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="statement" className={styles.statementSection}>
      <PixelGrid variant="statement" showParticles={true} particleCount={24} />
      <div ref={glowRef} className={styles.radialGlow} />

      <div className={styles.contentContainer}>
        <h2 ref={textRef} className={styles.statementText}>
          BUILDING DIGITAL <span className={styles.highlightWord}>EXPERIENCES</span> THAT MATTER.
        </h2>
      </div>
    </section>
  );
}
