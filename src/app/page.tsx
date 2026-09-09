import styles from './page.module.css';

export default function Home() {
  const sections = [
    { id: 'hero', label: '01 / INTRO', title: 'HERO' },
    { id: 'about', label: '02 / STORY', title: 'ABOUT' },
    { id: 'work', label: '03 / GALLERY', title: 'SELECTED WORK' },
    { id: 'skills', label: '04 / STACK', title: 'SKILLS & TECHNOLOGIES' },
    { id: 'experience', label: '05 / JOURNEY', title: 'EXPERIENCE' },
    { id: 'statement', label: '06 / MANIFESTO', title: 'VISUAL STATEMENT' },
    { id: 'contact', label: '07 / CONNECT', title: 'CONTACT' },
    { id: 'footer', label: '08 / ENDING', title: 'FOOTER' },
  ];

  return (
    <main className={styles.main}>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className={styles.placeholderSection}>
          <span className={styles.sectionLabel}>{section.label}</span>
          <h2 className={styles.sectionTitle}>{section.title}</h2>
        </section>
      ))}
    </main>
  );
}
