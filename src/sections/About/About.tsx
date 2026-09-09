'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.css';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p2Ref = useRef<HTMLParagraphElement>(null);
  const metaGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (labelRef.current) gsap.set(labelRef.current, { opacity: 1, x: 0 });
      if (lineRef.current) gsap.set(lineRef.current, { scaleY: 1 });
      if (imageCardRef.current) gsap.set(imageCardRef.current, { opacity: 1, y: 0 });
      if (headlineRef.current) gsap.set(headlineRef.current, { opacity: 1, y: 0 });
      if (p1Ref.current) gsap.set(p1Ref.current, { opacity: 1, y: 0 });
      if (p2Ref.current) gsap.set(p2Ref.current, { opacity: 1, y: 0 });
      if (metaGridRef.current) {
        gsap.set(metaGridRef.current.querySelectorAll(`.${styles.metaItem}`), {
          opacity: 1,
          y: 0,
        });
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const metaItems = metaGridRef.current?.querySelectorAll(`.${styles.metaItem}`);

      // 1. Entrance choreography
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out' },
      });

      entranceTl
        .to(labelRef.current, {
          opacity: 1,
          x: 0,
          duration: 0.6,
        })
        .to(
          lineRef.current,
          {
            scaleY: 1,
            duration: 0.8,
            ease: 'expo.out',
          },
          '-=0.4'
        )
        .to(
          imageCardRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'expo.out',
          },
          '-=0.5'
        )
        .to(
          headlineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'expo.out',
          },
          '-=0.6'
        )
        .to(
          p1Ref.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          '-=0.5'
        )
        .to(
          p2Ref.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          '-=0.5'
        )
        .to(
          metaItems || [],
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.4'
        );

      // 2. Parallax depth effect during section scroll
      if (imageCardRef.current) {
        gsap.to(imageCardRef.current, {
          y: -35,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.to(headlineRef.current, {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(metaGridRef.current, {
        y: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className={styles.about}>
      <div className={styles.container}>
        {/* Left Column */}
        <div className={styles.leftCol}>
          <p ref={labelRef} className={styles.label}>
            / About
          </p>
          <div ref={lineRef} className={styles.verticalLine} />

          {/* Editorial Portrait Card */}
          <div ref={imageCardRef} className={styles.imageCard}>
            <div className={styles.imageFrame}>
              <Image
                src="/images/profile.jpg"
                alt="M Harys Rusty Wibawa"
                width={360}
                height={480}
                className={styles.profileImage}
                priority
              />
              <div className={styles.imageOverlay} />
            </div>
            <div className={styles.imageMeta}>
              <span className={styles.metaBadge}>
                <span className={styles.metaDot} />
                AVAILABLE FOR WORK
              </span>
              <span className={styles.metaLocation}>MH — 2026</span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.rightCol}>
          <div className={styles.headlineWrapper}>
            <h2 ref={headlineRef} className={styles.headline}>
              I craft digital experiences that feel alive.
            </h2>
          </div>

          <div className={styles.bodyWrapper}>
            <p ref={p1Ref} className={styles.bodyParagraph}>
              I&apos;m a Frontend Developer based in Indonesia. I focus on building interactive,
              performant web experiences with modern technologies.
            </p>
            <p ref={p2Ref} className={styles.bodyParagraph}>
              With a background in React, Next.js, and creative development, I bring ideas to life
              through clean code, robust architectures, and thoughtful motion design.
            </p>
          </div>

          {/* Metadata Grid */}
          <div ref={metaGridRef} className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Focus</span>
              <span className={styles.metaValue}>Interactive Web Dev</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Location</span>
              <span className={styles.metaValue}>Indonesia</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Experience</span>
              <span className={styles.metaValue}>3+ Years</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Availability</span>
              <span className={styles.metaValue}>Open to Work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
