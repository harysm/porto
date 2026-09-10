'use client';

import { useEffect, useRef } from 'react';
import styles from './ScrollProgress.module.css';

export default function ScrollProgress() {
  const topBarRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const railWrapperRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let scrollTimeout: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      if (maxScroll <= 0) return;

      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // 1. Update top bar
      if (topBarRef.current) {
        topBarRef.current.style.transform = `scaleX(${progress})`;
      }

      // 2. Update vertical floating rail thumb (track 140px - thumb 28px = 112px travel)
      if (thumbRef.current) {
        thumbRef.current.style.transform = `translateY(${progress * 112}px)`;
      }

      // 3. Update percentage text directly via DOM (zero React re-renders)
      if (percentRef.current) {
        percentRef.current.textContent = `${Math.round(progress * 100)}%`;
      }

      // 4. Update rail visibility directly via classList
      if (railWrapperRef.current) {
        railWrapperRef.current.classList.add(styles.scrolling);
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        if (railWrapperRef.current) {
          railWrapperRef.current.classList.remove(styles.scrolling);
        }
      }, 800);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <>
      {/* Top 2px Progress Bar */}
      <div ref={topBarRef} className={styles.topProgressBar} aria-hidden="true" />

      {/* Right-side Floating Vertical Progress Rail */}
      <div
        ref={railWrapperRef}
        className={styles.verticalRailWrapper}
        aria-hidden="true"
      >
        <span ref={percentRef} className={styles.railPercent}>0%</span>
        <div className={styles.railTrack}>
          <div ref={thumbRef} className={styles.railThumb} />
        </div>
      </div>
    </>
  );
}
