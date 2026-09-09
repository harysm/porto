'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '@/data/experience';
import styles from './Experience.module.css';

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current || !lineRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.set(lineRef.current, { scaleY: 1 });
      const cards = trackRef.current.querySelectorAll(`.${styles.card}`);
      const dots = trackRef.current.querySelectorAll(`.${styles.connectorDot}`);
      gsap.set(cards, { opacity: 1, x: 0 });
      gsap.set(dots, { scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Center Timeline Line Growth
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 65%',
            end: 'bottom 60%',
            scrub: true,
          },
        }
      );

      // 2. Animate each entry independently
      const entryItems = trackRef.current?.querySelectorAll<HTMLElement>(`.${styles.entryItem}`);

      entryItems?.forEach((item, index) => {
        const card = item.querySelector(`.${styles.card}`);
        const dot = item.querySelector(`.${styles.connectorDot}`);
        const isLeft = index % 2 === 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          card,
          {
            opacity: 0,
            x: isLeft ? -35 : 35,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.75,
            ease: 'expo.out',
          }
        ).to(
          dot,
          {
            scale: 1,
            duration: 0.4,
            ease: 'back.out(1.7)',
            onComplete: () => {
              dot?.classList.add(styles.active);
            },
          },
          '-=0.4'
        );
      });
    }, sectionRef);

    // Refresh ScrollTrigger after slight delay to ensure pinned spacers from SelectedWork are accounted for
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="experience" className={styles.experienceSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>05 / JOURNEY</span>
          <h2 className={styles.sectionTitle}>EXPERIENCE &amp; TIMELINE</h2>
        </div>

        <div ref={trackRef} className={styles.timelineTrack}>
          <div ref={lineRef} className={styles.centerLine} />

          <ul className={styles.timelineList}>
            {experience.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <li
                  key={`${item.year}-${item.company}`}
                  className={`${styles.entryItem} ${isLeft ? styles.entryLeft : styles.entryRight}`}
                >
                  <div className={styles.card}>
                    <span className={styles.year}>{item.year}</span>
                    <h3 className={styles.role}>{item.role}</h3>
                    <span className={styles.company}>{item.company}</span>
                    {item.description && (
                      <p className={styles.description}>{item.description}</p>
                    )}
                  </div>

                  <div className={styles.connectorDot} />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
