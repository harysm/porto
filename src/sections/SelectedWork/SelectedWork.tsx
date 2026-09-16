'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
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
      const innerContainer = innerContainerRef.current;
      const outerWrapper = outerWrapperRef.current;

      const getScrollValues = () => {
        const cards = track.querySelectorAll<HTMLElement>(`.${styles.projectCard}`);
        if (!cards.length) return { travelDistance: 0, dwellDistance: 0, totalScroll: 0 };

        const lastCard = cards[cards.length - 1];
        const innerPaddingLeft = parseFloat(window.getComputedStyle(innerContainer).paddingLeft) || 48;

        // Exactly center the last card (Four.a Coffee) in the viewport
        const centerOffset = (window.innerWidth - lastCard.offsetWidth) / 2;
        const travelDistance = Math.max(0, lastCard.offsetLeft + innerPaddingLeft - centerOffset);

        // Generous dwell runway (~60vh) so Card 3 rests stationary at center while user scrolls before unpinning
        const dwellDistance = Math.max(350, Math.min(650, window.innerHeight * 0.65));
        const totalScroll = travelDistance + dwellDistance;

        return { travelDistance, dwellDistance, totalScroll };
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outerWrapper,
          pin: innerContainer,
          start: 'top top',
          end: () => `+=${getScrollValues().totalScroll}`,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1: Smooth horizontal slide until Card 3 is perfectly centered
      tl.to(track, {
        x: () => -getScrollValues().travelDistance,
        ease: 'none',
        duration: 1,
      });

      // Phase 2: Dwell hold — Card 3 stays locked at center while user continues scrolling
      tl.to({}, {
        duration: () => {
          const { travelDistance, dwellDistance } = getScrollValues();
          return travelDistance > 0 ? dwellDistance / travelDistance : 0.4;
        },
        ease: 'none',
      });

      // Subtle scale and focus as cards glide into center stage
      const cards = track.querySelectorAll<HTMLElement>(`.${styles.projectCard}`);
      cards.forEach((card, index) => {
        // Card 1 is already in view from start
        if (index === 0) return;

        gsap.fromTo(
          card,
          { scale: 0.95, opacity: 0.8 },
          {
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tl,
              start: 'left 90%',
              end: 'left 45%',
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
            {projects.map((project) => {
              const CardComponent = project.link ? 'a' : 'div';
              const linkProps = project.link
                ? {
                    href: project.link,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    'aria-label': `View live project ${project.title} (opens in a new tab)`,
                  }
                : {};

              return (
                <CardComponent
                  key={project.id}
                  {...linkProps}
                  className={styles.projectCard}
                  data-cursor="view"
                >
                  <div className={styles.visualArea}>
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 65vw"
                        className={styles.projectImage}
                        priority={project.id === '01'}
                      />
                    ) : (
                      <div
                        className={styles.visualBg}
                        style={{
                          background: `radial-gradient(circle at 60% 40%, ${project.color} 0%, #080808 100%)`,
                        }}
                      />
                    )}
                    <div className={styles.visualOverlay} />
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
                      <span className={styles.arrowIcon}>
                        {project.link ? '↗' : '→'}
                      </span>
                    </div>
                  </div>
                </CardComponent>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Vertical Stack Experience */}
      <div ref={mobileStackRef} className={styles.mobileVerticalStack}>
        {projects.map((project) => {
          const CardComponent = project.link ? 'a' : 'div';
          const linkProps = project.link
            ? {
                href: project.link,
                target: '_blank',
                rel: 'noopener noreferrer',
                'aria-label': `View live project ${project.title} (opens in a new tab)`,
              }
            : {};

          return (
            <CardComponent
              key={`mob-${project.id}`}
              {...linkProps}
              className={styles.mobileProjectCard}
            >
              <div className={styles.visualArea}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 65vw"
                    className={styles.projectImage}
                  />
                ) : (
                  <div
                    className={styles.visualBg}
                    style={{
                      background: `radial-gradient(circle at 60% 40%, ${project.color} 0%, #080808 100%)`,
                    }}
                  />
                )}
                <div className={styles.visualOverlay} />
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
                  <span className={styles.arrowIcon}>
                    {project.link ? '↗' : '→'}
                  </span>
                </div>
              </div>
            </CardComponent>
          );
        })}
      </div>
    </section>
  );
}
