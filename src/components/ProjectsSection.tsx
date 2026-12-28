import React, { useState } from 'react';
import { ArrowUpRight, Github, Play, X } from 'lucide-react';
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog';
import { Reveal } from '@/components/Reveal';
import { projects } from '@/data/portfolioData';
import { Project } from '@/types';
import { InvoiceFlowPreviewCard } from '@/components/InvoiceFlowPreviewCard';
import { StockDashboardWidget } from '@/components/StockDashboardWidget';
import { AIBuilderDemoWidget } from '@/components/AIBuilderDemoWidget';
import { GleanInsightsDemoWidget } from '@/components/GleanInsightsDemoWidget';
import { InvoiceFlowDemoWidget } from '@/components/InvoiceFlowDemoWidget';

type FilterValue = 'All' | 'Full-Stack' | 'Real-Time' | 'AI & ML';
export type DemoTabId = 'invoiceflow' | 'ai-builder' | 'stock' | 'glean';

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Full-Stack', label: 'Full-Stack' },
  { value: 'Real-Time', label: 'Real-Time' },
  { value: 'AI & ML', label: 'AI & ML' },
];

const DEMO_OPTIONS: { value: DemoTabId; label: string }[] = [
  { value: 'invoiceflow', label: 'InvoiceFlow' },
  { value: 'ai-builder', label: 'AI Builder' },
  { value: 'stock', label: 'Stock Stream' },
  { value: 'glean', label: 'GleanInsights' },
];

const PROJECT_TO_DEMO: Record<string, DemoTabId> = {
  'invoiceflow': 'invoiceflow',
  'ai-website-builder': 'ai-builder',
  'real-time-stock-dashboard': 'stock',
  'ai-observability-platform': 'glean',
};

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterValue>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeDemo, setActiveDemo] = useState<DemoTabId>('invoiceflow');

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const launchSimulator = (projectId: string) => {
    const demoId = PROJECT_TO_DEMO[projectId];
    if (!demoId) return;
    setActiveDemo(demoId);
    setSelectedProject(null);
    requestAnimationFrame(() => {
      document.getElementById('interactive-demos')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <section
      id="projects"
      className="relative py-[72px] md:py-[120px] px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1100px] space-y-16">
        {/* Header & Filter Tabs */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-3">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#4F5D75]">
                Selected Work
              </p>
              <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-[#1F1E1C] font-normal">
                Projects &amp; live sandboxes
              </h2>
              <p className="max-w-[60ch] text-[17px] leading-[1.65] text-[#6B6760]">
                Full-stack products, real-time data visualizers, and AI-enabled
                systems—deployed publicly with interactive in-browser simulators below.
              </p>
            </div>

            <div className="overflow-x-auto pb-1 -mx-1 px-1">
              <GlassTabs<FilterValue>
                aria-label="Filter projects by category"
                options={FILTER_OPTIONS}
                value={filter}
                onValueChange={setFilter}
                size="md"
                highlightClassName="bg-[#1F1E1C]/[0.08]"
                className="text-[#1F1E1C]"
              />
            </div>
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <GlassCard
                key={project.id}
                surface="frosted"
                tintAmount="tinted"
                className="group rounded-[24px] border border-[#E5E0D8]/80 p-5 sm:p-6 text-[#1F1E1C] flex flex-col h-full transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Visual Preview */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="block w-full aspect-[16/10] overflow-hidden rounded-[16px] border border-[#E5E0D8] bg-[#EDE8E0] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F5D75]"
                  aria-label={`View details for ${project.title}`}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <InvoiceFlowPreviewCard compact />
                  )}
                </button>

                {/* Content */}
                <div className="flex flex-col flex-1 pt-5 space-y-3">
                  <div className="flex items-center justify-between gap-3 text-[12px] font-mono text-[#6B6760]">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-[#1F1E1C]">
                      {project.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#6B6760]">
                      {project.description}
                    </p>
                  </div>

                  <p className="text-[12px] font-mono text-[#4F5D75] pt-1">
                    {project.techStack.slice(0, 5).join(' · ')}
                    {project.techStack.length > 5 ? ` · +${project.techStack.length - 5}` : ''}
                  </p>

                  {/* Actions */}
                  <div className="mt-auto pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <GlassButton
                        size="sm"
                        onClick={() => setSelectedProject(project)}
                        className="text-[#1F1E1C] border-[#E5E0D8] text-[13px] font-medium px-3.5"
                      >
                        Details
                      </GlassButton>
                      <GlassButton
                        size="sm"
                        material="tinted"
                        onClick={() => launchSimulator(project.id)}
                        icon={<Play />}
                        iconPosition="start"
                        className="bg-[#4F5D75] text-white hover:bg-[#435066] text-[13px] font-medium px-3.5"
                      >
                        Try Demo
                      </GlassButton>
                    </div>

                    <div className="flex items-center gap-3 text-[13px] font-medium text-[#6B6760]">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#1F1E1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F5D75] rounded"
                          aria-label={`${project.title} source code on GitHub`}
                        >
                          <Github className="h-4 w-4" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 hover:text-[#4F5D75] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F5D75] rounded"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </Reveal>

        {/* Embedded Interactive Live Demos (replaces separate LiveDemosSection) */}
        <Reveal delayMs={80}>
          <div
            id="interactive-demos"
            className="pt-8 border-t border-[#E5E0D8] space-y-6 scroll-mt-28"
          >
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#4F5D75]">
                  Interactive Demos
                </p>
                <h3 className="font-serif-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-[-0.015em] text-[#1F1E1C] font-normal">
                  Try the systems in-browser
                </h3>
              </div>

              <div className="overflow-x-auto pb-1 -mx-1 px-1">
                <GlassTabs<DemoTabId>
                  aria-label="Choose interactive project simulator"
                  options={DEMO_OPTIONS}
                  value={activeDemo}
                  onValueChange={setActiveDemo}
                  size="md"
                  highlightClassName="bg-[#1F1E1C]/[0.08]"
                  className="text-[#1F1E1C]"
                />
              </div>
            </div>

            <div>
              {activeDemo === 'invoiceflow' && <InvoiceFlowDemoWidget />}
              {activeDemo === 'ai-builder' && <AIBuilderDemoWidget />}
              {activeDemo === 'stock' && <StockDashboardWidget />}
              {activeDemo === 'glean' && <GleanInsightsDemoWidget />}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Project Detail GlassDialog */}
      <GlassDialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <GlassDialogContent
          tint={0.86}
          className="w-[min(46rem,calc(100%-2rem))] max-h-[88vh] rounded-[32px] p-6 sm:p-7 text-[#1F1E1C]"
        >
          {selectedProject && (
            <div className="flex flex-col max-h-[calc(88vh-3.5rem)] gap-4">
              <div className="flex items-start justify-between gap-4 shrink-0">
                <div className="space-y-1">
                  <div className="text-[12px] font-mono text-[#4F5D75]">
                    {selectedProject.category} · {selectedProject.year}
                  </div>
                  <GlassDialogTitle className="font-serif-display text-[30px] leading-[1.1] font-normal text-[#1F1E1C]">
                    {selectedProject.title}
                  </GlassDialogTitle>
                  <GlassDialogDescription className="mt-0! text-[15px] text-[#6B6760] opacity-100">
                    {selectedProject.subtitle}
                  </GlassDialogDescription>
                </div>

                <GlassDialogClose
                  aria-label="Close project details"
                  className="h-9! w-9! px-0! shrink-0 bg-[#1F1E1C]/[0.06] text-[#1F1E1C]"
                >
                  <X className="h-4 w-4" />
                </GlassDialogClose>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto pr-1 space-y-5">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E5E0D8] bg-[#EDE8E0]">
                  {selectedProject.image ? (
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <InvoiceFlowPreviewCard />
                  )}
                </div>

                <p className="text-[15px] leading-[1.65] text-[#1F1E1C]">
                  {selectedProject.longDescription}
                </p>

                <div className="space-y-2">
                  <h4 className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#4F5D75]">
                    Key Highlights
                  </h4>
                  <ul className="space-y-1.5 text-[14px] leading-[1.6] text-[#6B6760] list-disc pl-5 marker:text-[#4F5D75]">
                    {selectedProject.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#4F5D75]">
                    Tech Stack
                  </h4>
                  <p className="text-[13px] font-mono text-[#1F1E1C] leading-relaxed">
                    {selectedProject.techStack.join(' · ')}
                  </p>
                </div>
              </div>

              <GlassDialogFooter className="shrink-0 mt-1 pt-4 border-t border-[#E5E0D8] mx-0! flex-wrap">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1F1E1C]/[0.07] hover:bg-[#1F1E1C]/[0.12] text-[#1F1E1C] px-5 text-[14px] font-medium transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                )}
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#4F5D75] hover:bg-[#435066] text-white px-5 text-[14px] font-medium transition-colors"
                  >
                    <span>Open Live Site</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => launchSimulator(selectedProject.id)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1F1E1C] hover:bg-[#35332F] text-[#FBF9F6] px-5 text-[14px] font-medium transition-colors cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  <span>Launch Simulator</span>
                </button>
              </GlassDialogFooter>
            </div>
          )}
        </GlassDialogContent>
      </GlassDialog>
    </section>
  );
};
