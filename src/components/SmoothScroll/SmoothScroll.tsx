'use client';

import { useEffect } from 'react';
import { initSmoothScroll } from '@/lib/smoothScroll';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const cleanup = initSmoothScroll();
    return () => {
      cleanup();
    };
  }, []);

  return <>{children}</>;
}
