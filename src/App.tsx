import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HomeSection } from './components/HomeSection';
import { Navbar } from './components/Navbar';
import { RosterSection } from './components/RosterSection';
import { NAV_ITEMS, PageId } from './data/teamData';

type Theme = 'light' | 'dark';

const VALID_PAGES = new Set<PageId>(NAV_ITEMS.map((item) => item.id));

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem('fracture-theme-preference');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '') as PageId;
  return VALID_PAGES.has(raw) ? raw : 'home';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);

  // Keep <html> class and localStorage synchronized
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('fracture-theme-preference', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  // Sync browser Back/Forward navigation with page state
  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageFromHash();
      setCurrentPage(nextPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNavigate = useCallback((pageId: PageId) => {
    setCurrentPage(pageId);
    if (window.location.hash !== `#${pageId}`) {
      window.history.pushState(null, '', `#${pageId}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-neutral-950 dark:bg-[#080808] dark:text-neutral-50 transition-colors duration-200">
        <Navbar
          currentPage={currentPage}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          {currentPage === 'home' && <HomeSection onNavigate={handleNavigate} />}
          {currentPage === 'about' && <AboutSection onNavigate={handleNavigate} />}
          {currentPage === 'roster' && <RosterSection onNavigate={handleNavigate} />}
          {currentPage === 'contact' && <ContactSection onNavigate={handleNavigate} />}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
