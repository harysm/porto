'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollTo } from '@/lib/smoothScroll';
import MagneticButton from '@/components/MagneticButton/MagneticButton';
import PixelGrid from '@/components/PixelGrid/PixelGrid';
import CelestialOrbit from '@/components/CelestialOrbit/CelestialOrbit';
import styles from './Hero.module.css';

interface HeroProps {
  isReady: boolean;
}

export default function Hero({ isReady }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitWrapperRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);
  const verticalLineRef = useRef<HTMLDivElement>(null);
  const yearTextRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isReady || !sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (labelRef.current) gsap.set(labelRef.current, { opacity: 1, y: 0 });
      if (headlineRef.current) {
        gsap.set(headlineRef.current.querySelectorAll(`.${styles.headlineLine}`), {
          opacity: 1,
          y: 0,
        });
      }
      if (subTextRef.current) gsap.set(subTextRef.current, { opacity: 1, y: 0 });
      if (verticalLineRef.current) gsap.set(verticalLineRef.current, { scaleY: 1 });
      if (yearTextRef.current) gsap.set(yearTextRef.current, { opacity: 1 });
      if (scrollIndicatorRef.current) gsap.set(scrollIndicatorRef.current, { opacity: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const headlineLines = headlineRef.current?.querySelectorAll(`.${styles.headlineLine}`);

      // 1. Entrance Timeline
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      });

      tl.to(labelRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
      })
        .to(
          headlineLines || [],
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'expo.out',
          },
          '-=0.4'
        )
        .to(
          subTextRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          '-=0.4'
        )
        .to(
          verticalLineRef.current,
          {
            scaleY: 1,
            duration: 1.0,
            ease: 'expo.out',
          },
          '-=0.8'
        )
        .to(
          yearTextRef.current,
          {
            opacity: 1,
            duration: 0.6,
          },
          '-=0.6'
        )
        .to(
          scrollIndicatorRef.current,
          {
            opacity: 1,
            duration: 0.6,
          },
          '-=0.4'
        );

      // 2. Scroll-driven Transform
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      scrollTl
        .to(headlineRef.current, {
          y: -120,
          scale: 0.85,
          opacity: 0,
          ease: 'none',
        })
        .to(
          labelRef.current,
          {
            y: -60,
            opacity: 0,
            ease: 'none',
          },
          0
        )
        .to(
          subTextRef.current,
          {
            opacity: 0,
            ease: 'none',
          },
          0
        )
        .to(
          verticalLineRef.current,
          {
            scaleY: 0.3,
            opacity: 0.2,
            ease: 'none',
          },
          0
        )
        .to(
          scrollIndicatorRef.current,
          {
            opacity: 0,
            ease: 'none',
          },
          0
        )
        .to(
          orbitWrapperRef.current,
          {
            y: 80,
            opacity: 0.2,
            ease: 'none',
          },
          0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [isReady]);

  return (
    <section ref={sectionRef} id="hero" className={styles.hero}>
      <PixelGrid variant="hero" showSpotlight={true} showParticles={false} />
      <div ref={orbitWrapperRef} className={styles.orbitWrapper}>
        <CelestialOrbit />
      </div>
      <div className={styles.heroContent}>
        <div className={styles.leftCol}>
          <div ref={labelRef} className={styles.label}>
            <span className={styles.labelDot} />
            <span className={styles.labelName}>M Harys Rusty Wibawa</span>
            <span className={styles.labelSeparator}>—</span>
            <span className={styles.labelRole}>Frontend Developer</span>
          </div>

          <h1 ref={headlineRef} className={styles.headline}>
            <span className={styles.headlineLineWrapper}>
              <span className={styles.headlineLine}>BUILDING</span>
            </span>
            <span className={styles.headlineLineWrapper}>
              <span className={styles.headlineLine}>DIGITAL</span>
            </span>
            <span className={styles.headlineLineWrapper}>
              <span className={styles.headlineLine}>EXPERIENCES</span>
            </span>
          </h1>

          <p ref={subTextRef} className={styles.subText}>
            Based in Indonesia — Available for select opportunities
          </p>
        </div>

        <div className={styles.rightCol}>
          <div ref={verticalLineRef} className={styles.verticalLine} />
          <div ref={yearTextRef} className={styles.yearText}>
            © 2026
          </div>
        </div>
      </div>

      <MagneticButton className={styles.scrollIndicatorWrapper}>
        <div
          ref={scrollIndicatorRef}
          className={styles.scrollIndicator}
          onClick={() => scrollTo('#about')}
          role="button"
          tabIndex={0}
          aria-label="Scroll to About section"
          data-cursor="pointer"
        >
          <span className={styles.scrollDot} />
          <span className={styles.scrollText}>SCROLL</span>
        </div>
      </MagneticButton>
    </section>
  );
}
