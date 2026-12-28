import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { GlassButton, GlassStyles } from '@/components/liquid-glass';
import { GlassToaster } from '@/components/liquid-glass/glass-toast';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { EducationSection } from '@/components/EducationSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ResumeModal } from '@/components/ResumeModal';
import { AIChatModal } from '@/components/AIChatModal';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [chatModalOpen, setChatModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F6F3EE] text-[#1F1E1C] overflow-x-clip">
      <GlassStyles />
      <GlassToaster side="bottom" align="start" />

      {/* Three soft, static greige/sand/slate shapes so Liquid Glass refracts subtly */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div
          className="absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(214,205,191,0.65) 0%, rgba(214,205,191,0) 72%)',
          }}
        />
        <div
          className="absolute top-[36%] -right-32 h-[520px] w-[520px] rounded-full opacity-50"
          style={{
            background:
              'radial-gradient(circle, rgba(79,93,117,0.18) 0%, rgba(79,93,117,0) 70%)',
          }}
        />
        <div
          className="absolute bottom-[-80px] left-[18%] h-[420px] w-[420px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(226,216,202,0.7) 0%, rgba(226,216,202,0) 70%)',
          }}
        />
      </div>

      {/* Floating Navigation */}
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <EducationSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer onOpenResume={() => setResumeModalOpen(true)} />

      {/* Small floating Ask AI GlassButton */}
      <div className="fixed bottom-5 right-5 z-30">
        <GlassButton
          size="md"
          material="tinted"
          onClick={() => setChatModalOpen(true)}
          icon={<MessageSquare />}
          iconPosition="start"
          aria-label="Ask AI about Bhavneet"
          className="bg-[#4F5D75] text-white hover:bg-[#435066] text-[13px] font-medium px-4 shadow-[0_12px_30px_rgba(31,30,28,0.16)]"
        >
          Ask AI
        </GlassButton>
      </div>

      {/* Glass Dialogs */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />

      <AIChatModal
        isOpen={chatModalOpen}
        onClose={() => setChatModalOpen(false)}
        onOpenResume={() => {
          setChatModalOpen(false);
          setResumeModalOpen(true);
        }}
      />
    </div>
  );
}
