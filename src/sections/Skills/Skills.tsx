'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '@/data/skills';
import PixelGrid from '@/components/PixelGrid/PixelGrid';
import styles from './Skills.module.css';

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (headerRef.current) gsap.set(headerRef.current, { opacity: 1, y: 0 });
      if (gridRef.current) {
        gsap.set(gridRef.current.querySelectorAll(`.${styles.skillItem}`), {
          opacity: 1,
          y: 0,
        });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const skillItems = gridRef.current?.querySelectorAll(`.${styles.skillItem}`);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out' },
      });

      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
      }).to(
        skillItems || [],
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power2.out',
        },
        '-=0.4'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className={styles.skillsSection}>
      <PixelGrid variant="subtle" showParticles={false} />
      <div className={styles.container}>
        {/* Header Row */}
        <div ref={headerRef} className={styles.headerRow}>
          <span className={styles.headerLeft}>/ Technologies</span>
          <span className={styles.headerRight}>Tools &amp; Stack I Work With</span>
        </div>

        {/* Skills Grid */}
        <div ref={gridRef} className={styles.skillsGrid}>
          {skills.map((skill, index) => (
            <div key={skill} className={styles.skillItem}>
              <span className={styles.skillName}>{skill}</span>
              <span className={styles.skillIndex}>
                {(index + 1).toString().padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
