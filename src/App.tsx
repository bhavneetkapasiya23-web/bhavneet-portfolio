import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ProjectItem } from '@/data';
import { Navbar, type NavTabValue } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Stack } from '@/components/Stack';
import { ContactFooter } from '@/components/ContactFooter';
import { ProjectDetailsModal } from '@/components/ProjectDetailsModal';

const TAB_SECTIONS: NavTabValue[] = ['about', 'work', 'stack'];
const ALL_SECTIONS = ['about', 'work', 'stack', 'contact'];
const NAVBAR_OFFSET = 72;

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTabValue | null>(null);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollLockTimeoutRef = useRef<number | null>(null);
  const noticeTimeoutRef = useRef<number | null>(null);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimeoutRef.current !== null) {
      window.clearTimeout(noticeTimeoutRef.current);
    }
    noticeTimeoutRef.current = window.setTimeout(() => {
      setNotice(null);
      noticeTimeoutRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollLockTimeoutRef.current !== null) {
        window.clearTimeout(scrollLockTimeoutRef.current);
      }
      if (noticeTimeoutRef.current !== null) {
        window.clearTimeout(noticeTimeoutRef.current);
      }
    };
  }, []);

  // Initialize Lenis smooth scrolling unless reduced motion is preferred
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause/resume Lenis when the project details modal opens or closes
  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProject]);

  // Track scrolled navbar border & active tab/section without causing scroll loops
  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);

      // Ignore scroll-spy updates while a tab/menu click is animating the scroll
      if (isProgrammaticScrollRef.current) return;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && y >= maxScroll - 48) {
        setActiveSection('contact');
        setActiveTab(null);
        return;
      }

      const probe = y + NAVBAR_OFFSET + 140;
      let current = '';
      for (const id of ALL_SECTIONS) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (probe >= element.offsetTop) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
      const nextTab = TAB_SECTIONS.includes(current as NavTabValue)
        ? (current as NavTabValue)
        : null;
      setActiveTab((prev) => (prev === nextTab ? prev : nextTab));
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const releaseProgrammaticLock = useCallback((delayMs: number) => {
    if (scrollLockTimeoutRef.current !== null) {
      window.clearTimeout(scrollLockTimeoutRef.current);
    }
    scrollLockTimeoutRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      scrollLockTimeoutRef.current = null;
    }, delayMs);
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      isProgrammaticScrollRef.current = true;

      if (id === 'top') {
        setActiveSection('');
        setActiveTab(null);
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, {
            onComplete: () => releaseProgrammaticLock(60),
          });
          releaseProgrammaticLock(1250);
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
          releaseProgrammaticLock(120);
        }
        return;
      }

      const target = document.getElementById(id);
      if (!target) {
        isProgrammaticScrollRef.current = false;
        return;
      }

      setActiveSection(id);
      setActiveTab(TAB_SECTIONS.includes(id as NavTabValue) ? (id as NavTabValue) : null);

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: -NAVBAR_OFFSET,
          onComplete: () => releaseProgrammaticLock(60),
        });
        releaseProgrammaticLock(1250);
      } else {
        const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET);
        window.scrollTo({ top, behavior: 'auto' });
        releaseProgrammaticLock(120);
      }
    },
    [releaseProgrammaticLock],
  );

  const handleTabSelect = useCallback(
    (value: NavTabValue) => {
      setActiveTab(value);
      handleNavigate(value);
    },
    [handleNavigate],
  );

  const handleSelectProject = useCallback((project: ProjectItem, trigger: HTMLButtonElement) => {
    modalTriggerRef.current = trigger;
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      modalTriggerRef.current?.focus();
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#F4F1EA] text-[#1C1B19] overflow-x-clip">
        <Navbar
          activeTab={activeTab}
          activeSection={activeSection}
          isScrolled={isScrolled}
          onNavigate={handleNavigate}
          onTabSelect={handleTabSelect}
          onNotify={showNotice}
        />

        <main>
          <Hero onNavigate={handleNavigate} />
          <About />
          <Projects onSelectProject={handleSelectProject} />
          <Stack />
        </main>

        <ContactFooter onNavigate={handleNavigate} />

        <ProjectDetailsModal project={selectedProject} onClose={handleCloseModal} />

        {/* Subtle status notification for clipboard share & download errors */}
        <AnimatePresence>
          {notice && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#E4E0D8] bg-[#1C1B19] px-4 py-2 text-[12.5px] font-medium text-[#F4F1EA] whitespace-nowrap"
            >
              {notice}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
