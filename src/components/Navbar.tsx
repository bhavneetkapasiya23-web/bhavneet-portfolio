import React, { useEffect, useState } from 'react';
import { FileText, Menu } from 'lucide-react';
import { GlassButton, GlassTabs } from '@/components/liquid-glass';
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu';
import { personalInfo } from '@/data/portfolioData';

export type NavSectionId = 'home' | 'about' | 'projects' | 'skills' | 'contact';

const NAV_OPTIONS: { value: NavSectionId; label: string }[] = [
  { value: 'home', label: 'Home' },
  { value: 'about', label: 'About' },
  { value: 'projects', label: 'Projects' },
  { value: 'skills', label: 'Skills' },
  { value: 'contact', label: 'Contact' },
];

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [active, setActive] = useState<NavSectionId>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      let current: NavSectionId = 'home';

      for (const item of NAV_OPTIONS) {
        const el = document.getElementById(item.value);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.value;
        }
      }

      // Snap to Contact when scrolled near the bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = 'contact';
      }

      setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const navigateTo = (id: NavSectionId) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 pointer-events-none">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          className={`pointer-events-auto font-serif-display text-[26px] leading-none tracking-[-0.01em] text-[#1F1E1C] whitespace-nowrap rounded-full px-3 py-1.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F5D75] ${
            scrolled ? 'bg-[#F6F3EE]/75 backdrop-blur-md' : 'bg-transparent'
          }`}
        >
          {personalInfo.name}
        </a>

        {/* Desktop floating glass navigation */}
        <nav aria-label="Primary" className="hidden md:flex pointer-events-auto">
          <GlassTabs<NavSectionId>
            aria-label="Primary sections"
            options={NAV_OPTIONS}
            value={active}
            onValueChange={navigateTo}
            size="md"
            highlightClassName="bg-[#1F1E1C]/[0.08]"
            className="text-[#1F1E1C]"
          />
        </nav>

        {/* Right Resume button (desktop) & GlassMenu (mobile) */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="hidden md:block">
            <GlassButton
              size="md"
              material="tinted"
              onClick={onOpenResume}
              className="bg-[#4F5D75] text-white hover:bg-[#435066] text-[13px] font-medium px-4"
            >
              Resume
            </GlassButton>
          </div>

          <div className="md:hidden">
            <GlassMenu>
              <GlassMenuTrigger
                aria-label="Open navigation menu"
                className="h-10 w-10 px-0 bg-[#FBF9F6]/85 border-[#E5E0D8] text-[#1F1E1C]"
              >
                <Menu className="size-4" />
              </GlassMenuTrigger>
              <GlassMenuContent
                align="end"
                sideOffset={10}
                className="min-w-[200px] text-[#1F1E1C]"
              >
                {NAV_OPTIONS.map((item) => (
                  <GlassMenuItem
                    key={item.value}
                    onSelect={() => navigateTo(item.value)}
                    className={
                      active === item.value
                        ? 'text-[#4F5D75] font-semibold'
                        : 'text-[#1F1E1C]'
                    }
                  >
                    {item.label}
                  </GlassMenuItem>
                ))}
                <GlassMenuSeparator className="bg-[#E5E0D8]" />
                <GlassMenuItem
                  onSelect={onOpenResume}
                  className="text-[#4F5D75] font-semibold"
                >
                  <FileText className="size-4" />
                  <span>Resume</span>
                </GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </div>
        </div>
      </div>
    </header>
  );
};
