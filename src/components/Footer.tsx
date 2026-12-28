import React from 'react';
import { personalInfo } from '@/data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E0D8] px-4 sm:px-6 py-10">
      <div className="mx-auto max-w-[1100px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] text-[#6B6760]">
        <div className="flex items-baseline gap-3">
          <span className="font-serif-display text-[22px] text-[#1F1E1C] leading-none">
            {personalInfo.fullName}
          </span>
          <span>© {year}</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href="#home" className="hover:text-[#1F1E1C] transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-[#1F1E1C] transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-[#1F1E1C] transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-[#1F1E1C] transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-[#1F1E1C] transition-colors">
            Contact
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="text-[#4F5D75] font-medium hover:underline cursor-pointer"
          >
            Resume
          </button>
        </nav>
      </div>
    </footer>
  );
};
