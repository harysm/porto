'use client';

import { useState, useCallback } from 'react';
import Navigation from '@/components/Navigation/Navigation';
import LoadingScreen from '@/components/LoadingScreen/LoadingScreen';
import Cursor from '@/components/Cursor/Cursor';
import ScrollProgress from '@/components/ScrollProgress/ScrollProgress';
import CinematicAtmosphere from '@/components/CinematicAtmosphere/CinematicAtmosphere';
import Hero from '@/sections/Hero/Hero';
import About from '@/sections/About/About';
import SelectedWork from '@/sections/SelectedWork/SelectedWork';
import Skills from '@/sections/Skills/Skills';
import Experience from '@/sections/Experience/Experience';
import Statement from '@/sections/Statement/Statement';
import Contact from '@/sections/Contact/Contact';
import Footer from '@/sections/Footer/Footer';
import { refreshScrollTriggers } from '@/lib/smoothScroll';
import styles from './page.module.css';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoaded = useCallback(() => {
    setIsLoaded(true);
    refreshScrollTriggers();
  }, []);

  return (
    <>
      <CinematicAtmosphere />
      <Cursor />
      <ScrollProgress />
      <LoadingScreen onComplete={handleLoaded} />
      <Navigation />
      <main id="main-content" className={styles.main}>
        <Hero isReady={isLoaded} />
        <About />
        <SelectedWork />
        <Skills />
        <Experience />
        <Statement />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
