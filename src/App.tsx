import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CvSummaryModal } from './components/CvSummaryModal';
import { EducationAchievementsSection } from './components/EducationAchievementsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { portfolioData } from './data/portfolio';

const currentYear = new Date().getFullYear();

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413] transition-colors duration-200 dark:bg-[#0E0F11] dark:text-[#F3F2EE]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero onOpenCvModal={() => setCvModalOpen(true)} />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationAchievementsSection />
        <ContactSection onOpenCvModal={() => setCvModalOpen(true)} />
      </main>

      <footer className="border-t border-[#E6E4DD] py-8 print:hidden dark:border-[#262930]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-[#57554E] dark:text-[#A1A1AA] sm:flex-row sm:items-center sm:px-8">
          <p>
            © {currentYear} {portfolioData.identity.fullName}. Built with React,
            TypeScript &amp; Tailwind CSS.
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono">
            {portfolioData.links.github ? (
              <a
                href={portfolioData.links.github}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#141413] dark:hover:text-[#F3F2EE]"
              >
                GitHub
              </a>
            ) : null}
            {portfolioData.links.linkedin ? (
              <a
                href={portfolioData.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#141413] dark:hover:text-[#F3F2EE]"
              >
                LinkedIn
              </a>
            ) : null}
            <span>{portfolioData.identity.location}</span>
          </div>
        </div>
      </footer>

      <CvSummaryModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}

export default App;
