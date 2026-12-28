import { useState } from 'react';
import { ArrowUp, Check, Copy, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { profile } from '@/data';

interface ContactFooterProps {
  onNavigate: (id: string) => void;
}

export function ContactFooter({ onNavigate }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted iframe contexts
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto w-full max-w-[975px] px-5 sm:px-6 pt-20 sm:pt-28 pb-14 border-t border-[#E4E0D8]"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#77736C]">
          CONTACT
        </p>
        <h2 className="mt-4 max-w-[600px] text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#1C1B19]">
          Let&apos;s build something together.
        </h2>
        <p className="mt-4 max-w-[50ch] text-[15.5px] leading-[1.65] text-[#77736C]">
          {profile.status}. Reach out directly via email or use the links below.
        </p>
      </motion.div>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 border-t border-b border-[#E4E0D8]"
      >
        {/* Email */}
        <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
          <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#77736C]">
            EMAIL
          </dt>
          <dd className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="text-[15px] font-medium text-[#1C1B19] hover:opacity-70 transition-opacity"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#77736C] hover:text-[#1C1B19] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={12} strokeWidth={2} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </dd>
        </div>
      </motion.dl>

      {/* Quiet footer bar with working logo icon buttons on the right */}
      <div className="mt-10 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3 font-mono text-[11px] text-[#77736C]">
          <p>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
          <span aria-hidden="true" className="hidden sm:inline text-[#CFCAC0]">
            ·
          </span>
          <p>{profile.location}</p>
        </div>

        <nav
          aria-label="Social and quick actions"
          className="flex items-center gap-5 sm:gap-6 text-[#77736C]"
        >
          <a
            href={`tel:${profile.phone.replace(/\s+/g, '')}`}
            aria-label={`Call ${profile.phone}`}
            title={`Phone: ${profile.phone}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#77736C] transition-colors duration-150 hover:text-[#1C1B19]"
          >
            <Phone size={18} strokeWidth={1.6} aria-hidden="true" />
          </a>

          <a
            href={profile.resumeUrl}
            download="Bhavneet_Resume.pdf"
            aria-label="Download Resume PDF"
            title="Download Resume"
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#77736C] transition-colors duration-150 hover:text-[#1C1B19]"
          >
            <Download size={18} strokeWidth={1.6} aria-hidden="true" />
          </a>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#77736C] transition-colors duration-150 hover:text-[#1C1B19]"
          >
            <Github size={19} strokeWidth={1.6} aria-hidden="true" />
          </a>

          {profile.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#77736C] transition-colors duration-150 hover:text-[#1C1B19]"
            >
              <Linkedin size={19} strokeWidth={1.6} aria-hidden="true" />
            </a>
          )}

          <a
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            title={`Email: ${profile.email}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#77736C] transition-colors duration-150 hover:text-[#1C1B19]"
          >
            <Mail size={19} strokeWidth={1.6} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onNavigate('top')}
            aria-label="Back to top"
            title="Back to top"
            className="group inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#77736C] transition-colors duration-150 hover:text-[#1C1B19] cursor-pointer"
          >
            <ArrowUp
              size={19}
              strokeWidth={1.6}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:-translate-y-0.5"
            />
          </button>
        </nav>
      </div>
    </footer>
  );
}
