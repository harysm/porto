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
      if (textRef.current) {
        gsap.set(textRef.current.querySelectorAll(`.${styles.word}`), {
          color: '#FFFFFF',
          y: 0,
        });
      }
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Scrub-driven scaling on statement container
      gsap.fromTo(
        textRef.current,
        {
          scale: 0.9,
        },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'center center',
            scrub: true,
          },
        }
      );

      // 2. Sequential Word Fill Reveal
      const words = textRef.current?.querySelectorAll(`.${styles.word}`);
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          {
            color: 'rgba(255, 255, 255, 0.18)',
            y: 10,
          },
          {
            color: '#FFFFFF',
            y: 0,
            stagger: 0.2,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'center 45%',
              scrub: 0.8,
            },
          }
        );

        const highlightWord = textRef.current?.querySelector(`.${styles.highlightWord}`);
        if (highlightWord) {
          gsap.fromTo(
            highlightWord,
            { textShadow: '0 0 0px rgba(255, 255, 255, 0)' },
            {
              textShadow: '0 0 40px rgba(255, 255, 255, 0.5)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 65%',
                end: 'center center',
                scrub: 0.8,
              },
            }
          );
        }
      }

      // 3. Parallax on radial glow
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
          <span className={styles.word}>BUILDING</span>{' '}
          <span className={styles.word}>DIGITAL</span>{' '}
          <span className={`${styles.word} ${styles.highlightWord}`}>EXPERIENCES</span>{' '}
          <span className={styles.word}>THAT</span>{' '}
          <span className={styles.word}>MATTER.</span>
        </h2>
      </div>
    </section>
  );
}
