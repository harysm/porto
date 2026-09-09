'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation/Navigation';
import LoadingScreen from '@/components/LoadingScreen/LoadingScreen';
import Hero from '@/sections/Hero/Hero';
import About from '@/sections/About/About';
import SelectedWork from '@/sections/SelectedWork/SelectedWork';
import Skills from '@/sections/Skills/Skills';
import Experience from '@/sections/Experience/Experience';
import styles from './page.module.css';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  const remainingSections = [
    { id: 'statement', label: '06 / MANIFESTO', title: 'VISUAL STATEMENT' },
    { id: 'contact', label: '07 / CONNECT', title: 'CONTACT' },
    { id: 'footer', label: '08 / ENDING', title: 'FOOTER' },
  ];

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoaded(true)} />
      <Navigation />
      <main className={styles.main}>
        <Hero isReady={isLoaded} />
        <About />
        <SelectedWork />
        <Skills />
        <Experience />

        {remainingSections.map((section) => (
          <section key={section.id} id={section.id} className={styles.placeholderSection}>
            <span className={styles.sectionLabel}>{section.label}</span>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
          </section>
        ))}
      </main>
    </>
  );
}
