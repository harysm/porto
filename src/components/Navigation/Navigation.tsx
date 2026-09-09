'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { scrollTo } from '@/lib/smoothScroll';
import styles from './Navigation.module.css';

interface NavItem {
  label: string;
  targetId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', targetId: '#about' },
  { label: 'Work', targetId: '#work' },
  { label: 'Experience', targetId: '#experience' },
  { label: 'Contact', targetId: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      setIsScrolled(scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Animate mobile overlay menu
  useEffect(() => {
    if (!overlayRef.current || !linksRef.current) return;

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const items = linksRef.current.querySelectorAll('li');
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0, pointerEvents: 'none' },
        { opacity: 1, pointerEvents: 'auto', duration: 0.35, ease: 'power2.out' }
      );
      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.1 }
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.25,
        ease: 'power2.in',
      });
    }
  }, [isOpen]);

  const handleNavClick = (targetId: string) => {
    setIsOpen(false);
    scrollTo(targetId);
  };

  return (
    <header className={`${styles.nav} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo} onClick={() => handleNavClick('#hero')}>
        MH.
      </div>

      {/* Desktop Links */}
      <nav aria-label="Main Navigation">
        <ul className={styles.linksDesktop}>
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className={styles.linkItem}>
              <button type="button" onClick={() => handleNavClick(item.targetId)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Hamburger Button */}
      <button
        type="button"
        className={`${styles.menuToggle} ${isOpen ? styles.menuOpen : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
      >
        <span className={`${styles.menuBar} ${styles.barTop}`} />
        <span className={`${styles.menuBar} ${styles.barBottom}`} />
      </button>

      {/* Mobile Menu Overlay */}
      <div
        ref={overlayRef}
        className={styles.mobileOverlay}
        style={{ opacity: 0, pointerEvents: 'none' }}
      >
        <ul ref={linksRef} className={styles.mobileLinks}>
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className={styles.mobileLinkItem}>
              <button type="button" onClick={() => handleNavClick(item.targetId)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
