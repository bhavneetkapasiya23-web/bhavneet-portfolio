import React, { useState } from 'react';
import { Github, Mail, Phone, MapPin, Copy, Check } from 'lucide-react';
import {
  GlassActionButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
} from '@/components/liquid-glass';
import { GlassInput } from '@/components/liquid-glass/glass-input';
import { GlassSelect } from '@/components/liquid-glass/glass-select';
import { toast } from '@/components/liquid-glass/glass-toast';
import { Reveal } from '@/components/Reveal';
import { personalInfo } from '@/data/portfolioData';

const ENQUIRY_OPTIONS = [
  { value: 'internship', label: 'Internship Opportunity' },
  { value: 'full-time', label: 'Full-Time Engineering Role' },
  { value: 'freelance', label: 'Freelance / Project Work' },
  { value: 'collaboration', label: 'Open-Source / Collaboration' },
  { value: 'other', label: 'General Hello' },
];

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState<string | null>('full-time');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const handleCopyEmail = () => {
    navigator.clipboard
      .writeText(personalInfo.email)
      .then(() => {
        setCopiedEmail(true);
        toast.success('Email copied', { description: personalInfo.email });
        setTimeout(() => setCopiedEmail(false), 2000);
      })
      .catch(() => {
        toast.error('Could not copy email', { description: personalInfo.email });
      });
  };

  const handleSend = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      toast.error('Missing details', {
        description: 'Please enter your name, email address, and message.',
      });
      throw new Error('Validation failed');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast.error('Invalid email', {
        description: 'Please enter a valid email address so I can reply.',
      });
      throw new Error('Invalid email');
    }

    await new Promise((resolve) => setTimeout(resolve, 650));

    toast.success('Message received', {
      description: `Thanks, ${trimmedName}. You can also reach me directly at ${personalInfo.email}.`,
    });

    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setResetKey((k) => k + 1), 2200);
  };

  return (
    <section
      id="contact"
      className="relative py-[72px] md:py-[120px] px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#4F5D75]">
                  Contact
                </p>
                <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-[#1F1E1C] font-normal">
                  Let&apos;s build something thoughtful.
                </h2>
                <p className="max-w-[46ch] text-[17px] leading-[1.65] text-[#6B6760]">
                  I&apos;m open to Software Engineer, Full-Stack Developer, and AI-focused
                  opportunities. Send a note or connect directly below.
                </p>
              </div>

              <div className="space-y-3 text-[15px] text-[#1F1E1C]">
                <div className="flex items-center justify-between gap-3 border-b border-[#E5E0D8] pb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="h-4 w-4 text-[#4F5D75] shrink-0" />
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="truncate hover:text-[#4F5D75] transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-1.5 rounded-full text-[#6B6760] hover:text-[#1F1E1C] hover:bg-[#EDE8E0] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-[#3B6B56]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2.5 border-b border-[#E5E0D8] pb-3">
                  <Phone className="h-4 w-4 text-[#4F5D75] shrink-0" />
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#4F5D75] transition-colors font-mono text-[14px]"
                  >
                    {personalInfo.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2.5 text-[#6B6760]">
                  <MapPin className="h-4 w-4 text-[#4F5D75] shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>

              {/* Liquid Glass Button Group for direct channels */}
              <div className="pt-2">
                <GlassButtonGroup
                  aria-label="Direct contact links"
                  size="md"
                  className="text-[#1F1E1C]"
                >
                  <GlassButtonGroupItem asChild>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github />
                      <span>GitHub</span>
                    </a>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem asChild>
                    <a href={`mailto:${personalInfo.email}`}>
                      <Mail />
                      <span>Email</span>
                    </a>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem asChild>
                    <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}>
                      <Phone />
                      <span>Phone</span>
                    </a>
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <GlassCard
                surface="frosted"
                tintAmount="tinted"
                className="rounded-[28px] border border-[#E5E0D8]/80 p-6 sm:p-8 text-[#1F1E1C]"
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                  className="space-y-5"
                  noValidate
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="text-[13px] font-medium text-[#1F1E1C] block"
                      >
                        Name
                      </label>
                      <GlassInput
                        id="contact-name"
                        size="lg"
                        placeholder="Your name"
                        value={name}
                        onValueChange={setName}
                        clearLabel="Clear name"
                        className="w-full text-[#1F1E1C]"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="text-[13px] font-medium text-[#1F1E1C] block"
                      >
                        Email
                      </label>
                      <GlassInput
                        id="contact-email"
                        type="email"
                        size="lg"
                        placeholder="you@company.com"
                        value={email}
                        onValueChange={setEmail}
                        clearLabel="Clear email"
                        className="w-full text-[#1F1E1C]"
                        required
                      />
                    </div>
                  </div>

                  <GlassSelect
                    label="Enquiry type"
                    placeholder="Select a topic"
                    options={ENQUIRY_OPTIONS}
                    value={enquiryType}
                    onValueChange={setEnquiryType}
                    className="w-full"
                  />

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="text-[13px] font-medium text-[#1F1E1C] block"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a bit about the role, project, or timeline..."
                      className="w-full rounded-[22px] border border-[#E5E0D8] bg-[#FBF9F6]/85 px-4 py-3 text-[15px] leading-[1.6] text-[#1F1E1C] placeholder:text-[#6B6760]/70 focus:outline-none focus:border-[#4F5D75] focus:ring-2 focus:ring-[#4F5D75]/20 resize-y"
                      required
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <GlassActionButton
                      material="tinted"
                      size="lg"
                      resetKey={resetKey}
                      onAction={handleSend}
                      pendingLabel="Sending"
                      successLabel="Sent"
                      errorLabel="Try again"
                      className="bg-[#4F5D75] text-white hover:bg-[#435066] text-[15px] font-medium"
                    >
                      Send Message
                    </GlassActionButton>

                    <span className="text-[13px] text-[#6B6760]">
                      Replies within a day
                    </span>
                  </div>
                </form>
              </GlassCard>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
