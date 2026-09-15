'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './RotatingText.module.css';

interface RotatingTextProps {
  words: string[];
  interval?: number;
  className?: string;
}

export default function RotatingText({
  words,
  interval = 3000,
  className = '',
}: RotatingTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const currentIndexRef = useRef(0);
  const timerRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!words || words.length === 0 || !containerRef.current) return;

    // Accessibility check
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // 1. Initial State Setup
    wordRefs.current.forEach((el, index) => {
      if (!el) return;
      if (index === 0) {
        gsap.set(el, { yPercent: 0, opacity: 1 });
      } else {
        gsap.set(el, { yPercent: 100, opacity: 0 });
      }
    });

    const updateContainerWidth = (targetIdx: number) => {
      const activeEl = wordRefs.current[targetIdx];
      if (activeEl && containerRef.current) {
        gsap.set(containerRef.current, { width: activeEl.offsetWidth });
      }
    };

    // Set initial width
    updateContainerWidth(0);

    // Sync width once custom web fonts are fully loaded
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        updateContainerWidth(currentIndexRef.current);
      });
    }

    if (prefersReducedMotion || words.length <= 1) {
      return;
    }

    // 2. Rotation Animation Choreography
    const rotate = () => {
      const currIdx = currentIndexRef.current;
      const nextIdx = (currIdx + 1) % words.length;

      const currEl = wordRefs.current[currIdx];
      const nextEl = wordRefs.current[nextIdx];

      if (!currEl || !nextEl || !containerRef.current) return;

      const nextWidth = nextEl.offsetWidth;

      const tl = gsap.timeline({
        defaults: { ease: 'expo.out' },
        onComplete: () => {
          gsap.set(currEl, { yPercent: 100, opacity: 0 });
          currentIndexRef.current = nextIdx;
          scheduleNext();
        },
      });

      // Outgoing word rolls up & dissolves
      tl.to(
        currEl,
        {
          yPercent: -100,
          opacity: 0,
          duration: 0.65,
        },
        0
      );

      // Incoming word rolls in from bottom
      gsap.set(nextEl, { yPercent: 100, opacity: 0 });
      tl.to(
        nextEl,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.65,
        },
        0
      );

      // Container width smooth interpolation (Zero CLS)
      tl.to(
        containerRef.current,
        {
          width: nextWidth,
          duration: 0.65,
        },
        0
      );
    };

    const scheduleNext = () => {
      timerRef.current = gsap.delayedCall(interval / 1000, rotate);
    };

    // Initial dwell delay before first rotation kicks in
    timerRef.current = gsap.delayedCall((interval + 500) / 1000, rotate);

    // 3. Resize & Visibility Handlers
    const handleResize = () => {
      updateContainerWidth(currentIndexRef.current);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        timerRef.current?.pause();
      } else {
        timerRef.current?.resume();
      }
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      timerRef.current?.kill();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [words, interval]);

  return (
    <span
      ref={containerRef}
      className={`${styles.container} ${className}`}
      aria-label={words[0]}
      role="text"
    >
      {words.map((word, index) => (
        <span
          key={word}
          ref={(el) => {
            wordRefs.current[index] = el;
          }}
          className={styles.word}
          aria-hidden={index !== 0}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
