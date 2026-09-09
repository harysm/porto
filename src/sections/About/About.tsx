'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.css';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p2Ref = useRef<HTMLParagraphElement>(null);
  const metaGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (labelRef.current) gsap.set(labelRef.current, { opacity: 1, x: 0 });
      if (lineRef.current) gsap.set(lineRef.current, { scaleY: 1 });
      if (imageCardRef.current) gsap.set(imageCardRef.current, { opacity: 1, y: 0 });
      if (headlineRef.current) gsap.set(headlineRef.current, { opacity: 1, y: 0 });
      if (p1Ref.current) gsap.set(p1Ref.current, { opacity: 1, y: 0 });
      if (p2Ref.current) gsap.set(p2Ref.current, { opacity: 1, y: 0 });
      if (metaGridRef.current) {
        gsap.set(metaGridRef.current.querySelectorAll(`.${styles.metaItem}`), {
          opacity: 1,
          y: 0,
        });
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const metaItems = metaGridRef.current?.querySelectorAll(`.${styles.metaItem}`);

      // 1. Entrance choreography
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out' },
      });

      entranceTl
        .to(labelRef.current, {
          opacity: 1,
          x: 0,
          duration: 0.6,
        })
        .to(
          lineRef.current,
          {
            scaleY: 1,
            duration: 0.8,
            ease: 'expo.out',
          },
          '-=0.4'
        )
        .to(
          imageCardRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'expo.out',
          },
          '-=0.5'
        )
        .to(
          headlineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'expo.out',
          },
          '-=0.6'
        )
        .to(
          p1Ref.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          '-=0.5'
        )
        .to(
          p2Ref.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          '-=0.5'
        )
        .to(
          metaItems || [],
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.4'
        );

      // 2. Parallax depth effect during section scroll
      if (imageCardRef.current) {
        gsap.to(imageCardRef.current, {
          y: -35,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.to(metaGridRef.current, {
        y: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className={styles.about}>
      <div className={styles.container}>
        {/* Left Column */}
        <div className={styles.leftCol}>
          <p ref={labelRef} className={styles.label}>
            / About
          </p>
          <div ref={lineRef} className={styles.verticalLine} />

          {/* System Specimen Card */}
          <div ref={imageCardRef} className={styles.manifestCard}>
            <div className={styles.terminalHeader}>
              <div className={styles.windowControls}>
                <span className={styles.controlDot} />
                <span className={styles.controlDot} />
                <span className={styles.controlDot} />
              </div>
              <span className={styles.terminalTitle}>engineer.manifest.ts</span>
              <span className={styles.terminalStatus}>
                <span className={styles.statusPing} />
                LIVE
              </span>
            </div>

            <div className={styles.codeBody}>
              <div className={styles.lineNumbers}>
                <span>01</span>
                <span>02</span>
                <span>03</span>
                <span>04</span>
                <span>05</span>
                <span>06</span>
                <span>07</span>
                <span>08</span>
                <span>09</span>
                <span>10</span>
                <span>11</span>
                <span>12</span>
              </div>
              <pre className={styles.codeContent}>
                <code>
                  <span className={styles.keyword}>const</span>{' '}
                  <span className={styles.identifier}>engineer</span> = &#123;{'\n'}
                  {'  '}<span className={styles.property}>name</span>:{' '}
                  <span className={styles.string}>&quot;M Harys Rusty W.&quot;</span>,{'\n'}
                  {'  '}<span className={styles.property}>origin</span>:{' '}
                  <span className={styles.string}>&quot;Robotics &amp; Arduino&quot;</span>,{'\n'}
                  {'  '}<span className={styles.property}>foundation</span>:{' '}
                  <span className={styles.string}>&quot;Software Eng. (RPL)&quot;</span>,{'\n'}
                  {'  '}<span className={styles.property}>craft</span>: [{'\n'}
                  {'    '}<span className={styles.string}>&quot;UI / UX Engineering&quot;</span>,{'\n'}
                  {'    '}<span className={styles.string}>&quot;Motion &amp; Interaction&quot;</span>,{'\n'}
                  {'    '}<span className={styles.string}>&quot;Applied AI Systems&quot;</span>{'\n'}
                  {'  '}],{'\n'}
                  {'  '}<span className={styles.property}>obsession</span>:{' '}
                  <span className={styles.string}>&quot;Web as Living Art&quot;</span>,{'\n'}
                  {'  '}<span className={styles.property}>status</span>:{' '}
                  <span className={styles.string}>&quot;Available for Work&quot;</span>{'\n'}
                  &#125;;
                </code>
              </pre>
            </div>

            <div className={styles.terminalFooter}>
              <span className={styles.footerBadge}>
                <span className={styles.metaDot} />
                AVAILABLE FOR WORK
              </span>
              <span className={styles.footerLocation}>MEDAN, ID</span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.rightCol}>
          <div className={styles.headlineWrapper}>
            <h2 ref={headlineRef} className={styles.headline}>
              Where technical engineering meets visual art.
            </h2>
          </div>

          <div className={styles.bodyWrapper}>
            <p ref={p1Ref} className={styles.bodyParagraph}>
              I&apos;m a Frontend Developer and UI/UX designer based in Indonesia, with a solid foundation
              in Software Engineering (RPL). Driven by a fascination with technology and systems, I treat
              the web as an open canvas to transform imaginative ideas into high-performance digital reality.
            </p>
            <p ref={p2Ref} className={styles.bodyParagraph}>
              To me, digital products are far more than functional utilities—they are interactive works
              of art. Whether shaping intuitive user journeys or writing clean, modular code, my mission is
              to craft experiences that users don&apos;t just navigate, but genuinely enjoy exploring.
            </p>
          </div>

          {/* Metadata Grid */}
          <div ref={metaGridRef} className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Focus</span>
              <span className={styles.metaValue}>Frontend &amp; UI/UX</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Background</span>
              <span className={styles.metaValue}>Software Eng. (RPL)</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Location</span>
              <span className={styles.metaValue}>Indonesia</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Availability</span>
              <span className={styles.metaValue}>Open to Work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
