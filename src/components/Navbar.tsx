import { ArrowUpRight, Ellipsis, Share2 } from 'lucide-react';
import { GlassActionButton, GlassButton, GlassTabs } from '@/components/liquid-glass';
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu';
import { ProfilePhoto } from '@/components/ProfilePhoto';
import { profile } from '@/data';

export type NavTabValue = 'about' | 'work' | 'stack';

interface NavbarProps {
  activeTab: NavTabValue | null;
  activeSection: string;
  isScrolled: boolean;
  onNavigate: (id: string) => void;
  onTabSelect: (value: NavTabValue) => void;
  onNotify: (message: string) => void;
}

const TAB_OPTIONS = [
  { value: 'about', label: 'About' },
  { value: 'work', label: 'Work' },
  { value: 'stack', label: 'Stack' },
] as const;

function openExternalLink(url: string) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function downloadResume(): Promise<void> {
  const response = await fetch(profile.resumeUrl, { cache: 'no-store' });
  const contentType = response.headers.get('content-type') || '';

  if (!response.ok || contentType.includes('text/html')) {
    throw new Error(`Resume file not found at ${profile.resumeUrl}.`);
  }

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = 'Bhavneet_Kapasiya_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}

export function Navbar({
  activeTab,
  isScrolled,
  onNavigate,
  onTabSelect,
  onNotify,
}: NavbarProps) {
  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    onNavigate(id);
  };

  const handleSharePortfolio = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${profile.fullName} — ${profile.role}`,
      text: profile.tagline,
      url: shareUrl,
    };

    try {
      if (typeof navigator.share === 'function') {
        await navigator.share(shareData);
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      // Fall through to clipboard copy if share fails unexpectedly
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      onNotify('Portfolio link copied to clipboard.');
    } catch {
      onNotify('Could not copy link automatically.');
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#F4F1EA]/90 backdrop-blur-md transition-colors duration-200 ${
        isScrolled ? 'border-b border-[#E4E0D8]' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[975px] items-center justify-between gap-2 px-4 sm:px-6">
        {/* Left: Avatar + Name & Role */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3 shrink rounded-sm focus-visible:outline-2 focus-visible:outline-[#1C1B19]"
        >
          <ProfilePhoto
            src={profile.profileImage}
            alt={profile.profileAlt}
            initials={profile.initials}
            priority
            backdropClassName="bg-[#E8E4DC]"
            className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-full"
            initialsClassName="text-[11px] font-semibold tracking-wider"
          />
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[13px] font-semibold tracking-[-0.01em] text-[#1C1B19] whitespace-nowrap">
              <span className="sm:hidden">{profile.name}</span>
              <span className="hidden sm:inline">{profile.fullName}</span>
            </span>
            <span className="hidden sm:block truncate text-[11.5px] font-normal text-[#77736C] whitespace-nowrap">
              {profile.role}
            </span>
          </div>
        </a>

        {/* Right: Tabs (desktop), Resume Action Button, Contact Button (desktop), Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Desktop GlassTabs */}
          <GlassTabs<NavTabValue>
            aria-label="Portfolio sections"
            size="sm"
            value={activeTab}
            onValueChange={onTabSelect}
            options={TAB_OPTIONS}
            className="hidden md:inline-flex bg-[#E4E0D8]/60 border border-[#E4E0D8]"
            highlightClassName="bg-[#FBF9F6]"
          />

          <span
            className="hidden md:inline-block mx-0.5 h-4 w-px bg-[#E4E0D8]"
            aria-hidden="true"
          />

          {/* Resume GlassActionButton */}
          <GlassActionButton
            material="tinted"
            size="sm"
            className="bg-neutral-900 text-white"
            pendingLabel="Downloading"
            successLabel="Downloaded"
            errorLabel="Unavailable"
            resetAfter={3200}
            onAction={downloadResume}
            onActionError={() => onNotify('Resume file is currently unavailable.')}
          >
            Resume
          </GlassActionButton>

          {/* Desktop Contact GlassButton */}
          <div className="hidden md:inline-flex">
            <GlassButton
              asChild
              size="sm"
              className="border-[#E4E0D8] text-[#1C1B19] font-medium"
            >
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
                Contact
              </a>
            </GlassButton>
          </div>

          {/* GlassMenu (visible on desktop and mobile) */}
          <GlassMenu>
            <GlassMenuTrigger
              aria-label="Menu"
              className="h-9 w-9 sm:h-8 sm:w-8 px-0 border-[#E4E0D8] text-[#1C1B19]"
            >
              <Ellipsis size={17} strokeWidth={1.8} />
            </GlassMenuTrigger>
            <GlassMenuContent
              align="end"
              sideOffset={10}
              className="min-w-[208px] border border-[#E4E0D8] bg-[#FBF9F6]/90 text-[#1C1B19] backdrop-blur-xl"
            >
              <GlassMenuItem onSelect={() => onNavigate('about')}>About</GlassMenuItem>
              <GlassMenuItem onSelect={() => onNavigate('work')}>Work</GlassMenuItem>
              <GlassMenuItem onSelect={() => onNavigate('stack')}>Stack</GlassMenuItem>
              <GlassMenuItem onSelect={() => onNavigate('contact')}>Contact</GlassMenuItem>
              <GlassMenuSeparator />
              <GlassMenuItem onSelect={() => openExternalLink(profile.githubUrl)}>
                <span>GitHub</span>
                <ArrowUpRight size={14} className="ml-auto opacity-55" aria-hidden="true" />
              </GlassMenuItem>
              <GlassMenuItem
                disabled={!profile.linkedinUrl}
                onSelect={() => {
                  if (profile.linkedinUrl) {
                    openExternalLink(profile.linkedinUrl);
                  }
                }}
              >
                <span>{profile.linkedinUrl ? 'LinkedIn' : 'LinkedIn (Add URL)'}</span>
                {profile.linkedinUrl && (
                  <ArrowUpRight size={14} className="ml-auto opacity-55" aria-hidden="true" />
                )}
              </GlassMenuItem>
              <GlassMenuItem onSelect={handleSharePortfolio}>
                <Share2 size={14} className="opacity-70" aria-hidden="true" />
                <span>Share portfolio</span>
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        </div>
      </div>
    </header>
  );
}
