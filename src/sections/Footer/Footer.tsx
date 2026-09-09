'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Footer.module.css';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (statementRef.current) gsap.set(statementRef.current, { opacity: 0.45, y: 0 });
      if (bottomBarRef.current) gsap.set(bottomBarRef.current, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out' },
      });

      tl.to(statementRef.current, {
        opacity: 0.45,
        y: 0,
        duration: 0.8,
      }).to(
        bottomBarRef.current,
        {
          opacity: 1,
          duration: 0.6,
        },
        '-=0.3'
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} id="footer" className={styles.footerSection}>
      <div className={styles.container}>
        <p ref={statementRef} className={styles.endingStatement}>
          DESIGNED TO INSPIRE. ENGINEERED TO LAST.
        </p>

        <div ref={bottomBarRef} className={styles.bottomBar}>
          <span>&copy; 2026 M Harys Rusty Wibawa</span>
          <span className={styles.logoCenter}>MH.</span>
          <span>Crafted from creative ideas with an obsession for detail</span>
        </div>
      </div>
    </footer>
  );
}
