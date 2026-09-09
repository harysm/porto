'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ScrollProgress.module.css';

export default function ScrollProgress() {
  const topBarRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const [percentText, setPercentText] = useState('0%');
  const [isScrolling, setIsScrolling] = useState(false);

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

      // 2. Update vertical floating rail thumb (track is 140px, thumb is 28px -> travel distance is 112px)
      if (thumbRef.current) {
        const travelDistance = 140 - 28;
        thumbRef.current.style.transform = `translateY(${progress * travelDistance}px)`;
      }

      setPercentText(`${Math.round(progress * 100)}%`);

      setIsScrolling(true);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 1000);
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
        className={`${styles.verticalRailWrapper} ${isScrolling ? styles.scrolling : ''}`}
        aria-hidden="true"
      >
        <span className={styles.railPercent}>{percentText}</span>
        <div className={styles.railTrack}>
          <div ref={thumbRef} className={styles.railThumb} />
        </div>
      </div>
    </>
  );
}
