import { useCallback, useEffect, useState } from 'react';
import { IntroLoader } from './components/IntroLoader';
import { GlobalBackground } from './components/GlobalBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndEducation } from './components/AboutAndEducation';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsAndGithub } from './components/SkillsAndGithub';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CommandPalette } from './components/CommandPalette';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <div className="relative min-h-screen">
      <GlobalBackground theme={theme} />
      {!introDone && <IntroLoader onComplete={handleIntroComplete} />}

      <div className="relative z-10">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <main>
          <Hero />
          <AboutAndEducation />
          <ProjectsSection />
          <SkillsAndGithub />
          <CertificationsSection />
          <ContactSection />
        </main>
      </div>

      <CommandPalette
        open={commandOpen}
        theme={theme}
        onClose={() => setCommandOpen(false)}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}

export default App;

