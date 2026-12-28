import React, { useState } from 'react';
import { Download, Copy, Check, ArrowUpRight, X } from 'lucide-react';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog';
import { toast } from '@/components/liquid-glass/glass-toast';
import {
  certifications,
  educationList,
  experienceList,
  personalInfo,
  projects,
  skillCategories,
} from '@/data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyText = () => {
    const resumeText = [
      personalInfo.fullName.toUpperCase(),
      personalInfo.title,
      `${personalInfo.location} | ${personalInfo.phone} | ${personalInfo.email} | ${personalInfo.github}`,
      '',
      'SUMMARY',
      personalInfo.shortBio,
      '',
      'EXPERIENCE',
      ...experienceList.map(
        (exp) =>
          `${exp.role} — ${exp.company} (${exp.period}, ${exp.arrangement})\n${exp.responsibilities
            .map((r) => `  - ${r}`)
            .join('\n')}`
      ),
      '',
      'PROJECTS',
      ...projects.map(
        (p) =>
          `${p.title} (${p.year})${p.liveDemoUrl ? ` | ${p.liveDemoUrl}` : ''}\n  Stack: ${p.techStack.join(', ')}\n  ${p.description}`
      ),
      '',
      'EDUCATION',
      ...educationList.map((e) => `- ${e.degree} — ${e.institution} (${e.period})`),
      '',
      'CERTIFICATIONS',
      ...certifications.map((c) => `- ${c.title} — ${c.issuer}`),
    ].join('\n');

    navigator.clipboard
      .writeText(resumeText)
      .then(() => {
        setCopied(true);
        toast.success('Resume copied', { description: 'Plain-text summary copied to clipboard.' });
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        toast.error('Copy failed', { description: 'Download the PDF instead.' });
      });
  };

  return (
    <GlassDialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <GlassDialogContent
        tint={0.9}
        className="w-[min(52rem,calc(100%-2rem))] max-h-[88vh] rounded-[32px] p-5 sm:p-7 text-[#1F1E1C]"
      >
        <div className="flex flex-col max-h-[calc(88vh-3.5rem)] gap-4">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 shrink-0 pb-3 border-b border-[#E5E0D8]">
            <div className="space-y-0.5">
              <GlassDialogTitle className="font-serif-display text-[28px] leading-[1.1] font-normal text-[#1F1E1C]">
                Curriculum Vitae
              </GlassDialogTitle>
              <GlassDialogDescription className="mt-0! text-[14px] text-[#6B6760] opacity-100">
                {personalInfo.fullName} · Updated with Kaalstrike internship &amp; projects
              </GlassDialogDescription>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyText}
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F6F3EE] hover:bg-[#EDE8E0] border border-[#E5E0D8] px-3.5 text-[13px] font-medium text-[#1F1E1C] transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#3B6B56]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy text'}</span>
              </button>

              <a
                href={personalInfo.resumeUrl}
                download="Bhavneet_Resume.pdf"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#4F5D75] hover:bg-[#435066] px-4 text-[13px] font-medium text-white transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>

              <GlassDialogClose
                aria-label="Close resume preview"
                className="h-9! w-9! px-0! shrink-0 bg-[#1F1E1C]/[0.06] text-[#1F1E1C]"
              >
                <X className="h-4 w-4" />
              </GlassDialogClose>
            </div>
          </div>

          {/* Scrollable Printable Sheet */}
          <div className="min-h-0 flex-1 overflow-y-auto pr-2 space-y-6 text-[14px] leading-[1.6] text-[#1F1E1C]">
            <div className="space-y-1">
              <h3 className="font-serif-display text-[32px] leading-tight font-normal text-[#1F1E1C]">
                {personalInfo.fullName}
              </h3>
              <p className="text-[14px] font-medium text-[#4F5D75]">{personalInfo.title}</p>
              <p className="text-[13px] text-[#6B6760] font-mono">
                {personalInfo.location} · {personalInfo.phone} · {personalInfo.email}
              </p>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4F5D75] border-b border-[#E5E0D8] pb-1">
                Summary
              </h4>
              <p className="text-[#6B6760]">{personalInfo.shortBio}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4F5D75] border-b border-[#E5E0D8] pb-1">
                Experience
              </h4>
              {experienceList.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-wrap justify-between gap-2">
                    <strong className="text-[#1F1E1C]">
                      {exp.role} — {exp.company}
                    </strong>
                    <span className="text-[12px] font-mono text-[#6B6760]">{exp.period}</span>
                  </div>
                  <p className="text-[13px] text-[#6B6760]">{exp.summary}</p>
                  <ul className="list-disc pl-5 space-y-0.5 text-[13px] text-[#6B6760]">
                    {exp.responsibilities.slice(0, 4).map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4F5D75] border-b border-[#E5E0D8] pb-1">
                Projects
              </h4>
              {projects.map((p) => (
                <div key={p.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-[#1F1E1C]">{p.title}</strong>
                      {p.liveDemoUrl && (
                        <a
                          href={p.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[12px] text-[#4F5D75] hover:underline"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <span className="text-[12px] font-mono text-[#6B6760]">{p.year}</span>
                  </div>
                  <p className="text-[12px] font-mono text-[#6B6760]">
                    {p.techStack.slice(0, 7).join(', ')}
                  </p>
                  <p className="text-[13px] text-[#6B6760]">{p.description}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4F5D75] border-b border-[#E5E0D8] pb-1">
                Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px]">
                {skillCategories.map((cat) => (
                  <div key={cat.category}>
                    <strong className="text-[#1F1E1C]">{cat.category}:</strong>{' '}
                    <span className="text-[#6B6760]">
                      {cat.skills.map((s) => s.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4F5D75] border-b border-[#E5E0D8] pb-1">
                Education &amp; Certifications
              </h4>
              {educationList.map((edu) => (
                <div key={edu.degree} className="flex flex-wrap justify-between gap-2 text-[13px]">
                  <div>
                    <strong className="text-[#1F1E1C]">{edu.degree}</strong>
                    <span className="block text-[#6B6760]">{edu.institution}</span>
                  </div>
                  <span className="font-mono text-[12px] text-[#6B6760]">{edu.period}</span>
                </div>
              ))}
              <p className="text-[13px] text-[#6B6760] pt-1">
                <strong className="text-[#1F1E1C]">Certifications:</strong>{' '}
                {certifications.map((c) => `${c.title} (${c.issuer})`).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
};
