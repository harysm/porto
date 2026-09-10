'use client';

import { useEffect, useRef } from 'react';
import styles from './Cursor.module.css';

export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Support desktop pointer devices; adapt gracefully if user touches screen
    const isMobileViewport = window.innerWidth <= 768;
    if (isMobileViewport) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId: number;
    let isDesktopMouseActive = false;

    const activateCustomCursor = () => {
      if (!isDesktopMouseActive) {
        isDesktopMouseActive = true;
        document.documentElement.classList.add('customCursorActive');
      }
    };

    const deactivateCustomCursor = () => {
      isDesktopMouseActive = false;
      document.documentElement.classList.remove('customCursorActive');
      setVisible(false);
    };

    let currentType: 'default' | 'pointer' | 'view' = 'default';
    let isVisible = false;

    const setVisible = (visible: boolean) => {
      if (isVisible === visible) return;
      isVisible = visible;
      if (visible) {
        ringRef.current?.classList.remove(styles.cursorHidden);
        dotRef.current?.classList.remove(styles.cursorHidden);
      } else {
        ringRef.current?.classList.add(styles.cursorHidden);
        dotRef.current?.classList.add(styles.cursorHidden);
      }
    };

    const updateCursorType = (type: 'default' | 'pointer' | 'view') => {
      if (currentType === type) return;
      currentType = type;

      const ring = ringRef.current;
      const dot = dotRef.current;
      if (!ring || !dot) return;

      ring.classList.remove(styles.cursorPointer, styles.cursorView);
      dot.classList.remove(styles.cursorDotHidden);

      if (type === 'pointer') {
        ring.classList.add(styles.cursorPointer);
      } else if (type === 'view') {
        ring.classList.add(styles.cursorView);
        dot.classList.add(styles.cursorDotHidden);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      activateCustomCursor();
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      // Instant update for center precision dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      // Event delegation for cursor hover types
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const viewEl = target.closest('[data-cursor="view"]');
      if (viewEl) {
        updateCursorType('view');
        return;
      }

      const pointerEl = target.closest(
        'button, a, [data-cursor="pointer"], [role="button"], input, textarea'
      );
      if (pointerEl) {
        updateCursorType('pointer');
        return;
      }

      updateCursorType('default');
    };

    const handleTouchStart = () => {
      deactivateCustomCursor();
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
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
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.classList.remove('customCursorActive');
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Outer Trailing Ring */}
      <div
        ref={ringRef}
        className={`${styles.cursorContainer} ${styles.cursorHidden}`}
        aria-hidden="true"
      >
        <span className={styles.cursorText}>VIEW</span>
      </div>

      {/* Center Precision Point Dot */}
      <div
        ref={dotRef}
        className={`${styles.cursorDot} ${styles.cursorHidden}`}
        aria-hidden="true"
      />
    </>
  );
}
