'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LoadingScreen.module.css';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(true);
  const hasCompletedRef = useRef(false);
  useEffect(() => {
    const notifyComplete = () => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;
      onComplete();
    };

    let hasLoaded = false;
    try {
      hasLoaded = sessionStorage.getItem('mh_has_loaded') === 'true';
    } catch {
      hasLoaded = false;
    }

    if (hasLoaded) {
      if (containerRef.current) {
        containerRef.current.style.display = 'none';
      }
      queueMicrotask(() => {
        setShouldRender(false);
        notifyComplete();
      });
      return;
    }

    const ctx = gsap.context(() => {
      const counterObj = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem('mh_has_loaded', 'true');
          } catch {
            // Safari private mode safe
          }
          setShouldRender(false);
          notifyComplete();
        },
      });

      // 1. Logo reveal
      tl.to(logoRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.15,
      });

      // 2. Counter reveal
      tl.to(
        counterRef.current,
        {
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
        },
        '-=0.2'
      );

      // 3. Counter count-up 000 -> 100
      tl.to(
        counterObj,
        {
          val: 100,
          duration: 1.0,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (counterRef.current) {
              const formatted = Math.floor(counterObj.val).toString().padStart(3, '0');
              counterRef.current.textContent = `${formatted}%`;
            }
          },
        },
        '<'
      );

      // 4. Slide up container
      tl.to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.8,
          ease: 'expo.inOut',
        },
        '+=0.2'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (!shouldRender) return null;

  return (
    <div ref={containerRef} className={styles.loadingScreen}>
      <div className={styles.contentWrapper}>
        <div ref={logoRef} className={styles.logo}>
          MH.
        </div>
        <div ref={counterRef} className={styles.counter}>
          000%
        </div>
      </div>
    </div>
  );
}
