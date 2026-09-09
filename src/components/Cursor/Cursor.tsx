'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Cursor.module.css';

export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'view'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on desktop pointer devices and when not reduced motion
    const isTouch = window.matchMedia('(max-width: 1024px), (pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || prefersReducedMotion) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setIsVisible(true);

      // Instant update for center precision dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      // Event delegation for cursor hover types
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const viewEl = target.closest('[data-cursor="view"]');
      if (viewEl) {
        setCursorType('view');
        return;
      }

      const pointerEl = target.closest(
        'button, a, [data-cursor="pointer"], [role="button"], input, textarea'
      );
      if (pointerEl) {
        setCursorType('pointer');
        return;
      }

      setCursorType('default');
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const render = () => {
      // Smooth lerp for outer ring follower
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Outer Trailing Ring */}
      <div
        ref={ringRef}
        className={`${styles.cursorContainer} ${
          cursorType === 'pointer'
            ? styles.cursorPointer
            : cursorType === 'view'
            ? styles.cursorView
            : ''
        } ${!isVisible ? styles.cursorHidden : ''}`}
        aria-hidden="true"
      >
        <span className={styles.cursorText}>VIEW</span>
      </div>

      {/* Center Precision Point Dot */}
      <div
        ref={dotRef}
        className={`${styles.cursorDot} ${!isVisible ? styles.cursorHidden : ''} ${
          cursorType === 'view' ? styles.cursorDotHidden : ''
        }`}
        aria-hidden="true"
      />
    </>
  );
}
