'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/data/projects';
import styles from './SelectedWork.module.css';

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const outerWrapperRef = useRef<HTMLDivElement>(null);
  const innerContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileStackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (dividerRef.current) gsap.set(dividerRef.current, { scaleX: 1 });
      if (mobileStackRef.current) {
        gsap.set(mobileStackRef.current.querySelectorAll(`.${styles.mobileProjectCard}`), {
          opacity: 1,
          y: 0,
        });
      }
      return;
    }

    const mm = gsap.matchMedia();

    // 1. Header Divider Reveal (Common)
    gsap.to(dividerRef.current, {
      scaleX: 1,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
    });

    // 2. Desktop: Pinned Horizontal Scroll Gallery
    mm.add('(min-width: 769px)', () => {
      if (!trackRef.current || !outerWrapperRef.current || !innerContainerRef.current) return;

      const track = trackRef.current;
      const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const horizontalTween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: outerWrapperRef.current,
          pin: innerContainerRef.current,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Subtle scale and focus on cards as they pass through the viewport
      const cards = track.querySelectorAll<HTMLElement>(`.${styles.projectCard}`);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { scale: 0.94, opacity: 0.75 },
          {
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: 'left 80%',
              end: 'left 20%',
              scrub: true,
            },
          }
        );
      });
    });

    // 3. Mobile: Vertical Stack Scroll Animations
    mm.add('(max-width: 768px)', () => {
      if (!mobileStackRef.current) return;

      const mobileCards = mobileStackRef.current.querySelectorAll(`.${styles.mobileProjectCard}`);
      mobileCards.forEach((card) => {
        gsap.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className={styles.selectedWorkSection}>
      {/* Section Header */}
      <div className={styles.sectionHeader}>
        <span className={styles.headerLabel}>03 / GALLERY</span>
        <h2 className={styles.headerTitle}>SELECTED WORK</h2>
        <div ref={dividerRef} className={styles.headerDivider} />
      </div>

      {/* Desktop Horizontal Scroll Experience */}
      <div ref={outerWrapperRef} className={styles.outerWrapper}>
        <div ref={innerContainerRef} className={styles.innerContainer}>
          <div ref={trackRef} className={styles.horizontalTrack}>
            {projects.map((project) => (
              <div key={project.id} className={styles.projectCard} data-cursor="view">
                <div className={styles.visualArea}>
                  <div
                    className={styles.visualBg}
                    style={{
                      background: `radial-gradient(circle at 60% 40%, ${project.color} 0%, #080808 100%)`,
                    }}
                  />
                  <span className={styles.cardNumber}>{project.id}</span>
                  <div className={styles.visualOverlayDetails}>
                    <span className={styles.tagPill}>{project.category}</span>
                  </div>
                </div>

                <div className={styles.infoArea}>
                  <div className={styles.infoLeft}>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <div className={styles.cardMeta}>
                      <span className={styles.cardCategory}>{project.description}</span>
                    </div>
                  </div>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardYear}>{project.year}</span>
                    <span className={styles.arrowIcon}>→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Vertical Stack Experience */}
      <div ref={mobileStackRef} className={styles.mobileVerticalStack}>
        {projects.map((project) => (
          <div key={`mob-${project.id}`} className={styles.mobileProjectCard}>
            <div className={styles.visualArea}>
              <div
                className={styles.visualBg}
                style={{
                  background: `radial-gradient(circle at 60% 40%, ${project.color} 0%, #080808 100%)`,
                }}
              />
              <span className={styles.cardNumber}>{project.id}</span>
              <div className={styles.visualOverlayDetails}>
                <span className={styles.tagPill}>{project.category}</span>
              </div>
            </div>

            <div className={styles.infoArea}>
              <div className={styles.infoLeft}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <div className={styles.cardMeta}>
                  <span className={styles.cardCategory}>{project.description}</span>
                </div>
              </div>
              <div className={styles.cardMeta}>
                <span className={styles.cardYear}>{project.year}</span>
                <span className={styles.arrowIcon}>→</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
