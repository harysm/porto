import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const EASING = {
  out: 'power2.out',
  expo: 'power3.out',
  inOut: 'power2.inOut',
  elastic: 'elastic.out(1, 0.3)',
};

export function isReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reusable image parallax utility
 */
export function createParallax(
  element: HTMLElement,
  options: {
    intensity?: number;
    trigger?: HTMLElement;
  } = {}
) {
  if (typeof window === 'undefined' || isReducedMotion()) return;

  const intensity = options.intensity || 40;
  const trigger = options.trigger || element;

  return gsap.fromTo(
    element,
    { y: -intensity },
    {
      y: intensity,
      ease: 'none',
      scrollTrigger: {
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    }
  );
}
