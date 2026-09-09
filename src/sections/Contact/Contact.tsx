'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '@/components/MagneticButton/MagneticButton';
import PixelGrid from '@/components/PixelGrid/PixelGrid';
import ContactModal from '@/components/ContactModal/ContactModal';
import styles from './Contact.module.css';

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (line1Ref.current) gsap.set(line1Ref.current, { opacity: 1, y: 0 });
      if (line2Ref.current) gsap.set(line2Ref.current, { opacity: 1, y: 0 });
      if (subTextRef.current) gsap.set(subTextRef.current, { opacity: 1, y: 0 });
      if (rightColRef.current) {
        gsap.set(rightColRef.current.children, { opacity: 1, y: 0 });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const rightChildren = rightColRef.current?.children;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out' },
      });

      tl.to(line1Ref.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
      })
        .to(
          line2Ref.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          '-=0.55'
        )
        .to(
          subTextRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          '-=0.4'
        )
        .to(
          rightChildren || [],
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
          },
          '-=0.3'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className={styles.contactSection}>
      <PixelGrid variant="subtle" showParticles={true} particleCount={14} />
      <div className={styles.container}>
        {/* Left Column: Big Statement Headline */}
        <div className={styles.leftCol}>
          <h2>
            <span className={styles.headlineLineWrapper}>
              <span ref={line1Ref} className={styles.headlineLine}>
                LET&apos;S WORK
              </span>
            </span>
            <span className={styles.headlineLineWrapper}>
              <span ref={line2Ref} className={styles.headlineLine}>
                TOGETHER.
              </span>
            </span>
          </h2>
          <p ref={subTextRef} className={styles.subText}>
            Have an ambitious project in mind, an idea to bring to life, or just want to connect?
            Let&apos;s build something memorable.
          </p>
        </div>

        {/* Right Column: Direct Contacts & CTA */}
        <div ref={rightColRef} className={styles.rightCol}>
          <div className={styles.contactBlock}>
            <span className={styles.blockLabel}>Email</span>
            <a href="mailto:haryswork06@gmail.com" className={styles.emailLink}>
              haryswork06@gmail.com
            </a>
          </div>

          <div className={styles.contactBlock}>
            <span className={styles.blockLabel}>Social Profiles</span>
            <ul className={styles.socialRow}>
              <li>
                <a
                  href="https://github.com/harysm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/Harys_rusty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  X (Twitter)
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/harys_rusty/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.ctaWrapper}>
            <MagneticButton>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className={styles.ctaButton}
              >
                GET IN TOUCH →
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
