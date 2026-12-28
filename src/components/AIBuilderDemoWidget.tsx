import React, { useState } from 'react';
import {
  Sparkles,
  Code,
  Eye,
  CreditCard,
  RefreshCw,
  ExternalLink,
  Github,
} from 'lucide-react';

interface PresetPrompt {
  label: string;
  prompt: string;
  theme: string;
  generatedHtml: string;
}

const PRESET_PROMPTS: PresetPrompt[] = [
  {
    label: 'AI SaaS Landing',
    prompt:
      'Build a clean landing page for an AI code assistant with hero CTA, feature metrics, and clear hierarchy.',
    theme: 'Warm Editorial',
    generatedHtml: `
      <div class="p-6 bg-[#FBF9F6] text-[#1F1E1C] rounded-xl space-y-5 font-sans border border-[#E5E0D8]">
        <div class="flex justify-between items-center border-b border-[#E5E0D8] pb-3">
          <div class="font-semibold text-[#1F1E1C] text-base">SynapseAI</div>
          <span class="px-3 py-1 bg-[#4F5D75] rounded-full text-white text-xs font-medium">Get Started</span>
        </div>
        <div class="text-center py-5 space-y-2.5">
          <span class="text-[11px] font-medium uppercase tracking-widest text-[#4F5D75]">Code Agent</span>
          <h1 class="text-2xl sm:text-3xl font-semibold text-[#1F1E1C]">Ship Faster with Calm AI Tooling</h1>
          <p class="text-[#6B6760] text-xs max-w-md mx-auto">Describe features in plain language, inspect generated code, and deploy cleanly.</p>
          <div class="pt-2 flex justify-center gap-2">
            <span class="px-4 py-2 bg-[#4F5D75] rounded-full text-xs font-medium text-white">Try Free</span>
            <span class="px-4 py-2 bg-[#F6F3EE] border border-[#E5E0D8] rounded-full text-xs font-medium text-[#1F1E1C]">Live Demo</span>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-2 pt-3 border-t border-[#E5E0D8] text-center">
          <div class="p-3 bg-[#F6F3EE] rounded-lg"><div class="font-semibold text-[#1F1E1C] text-sm">React + TS</div><div class="text-[10px] text-[#6B6760]">Output</div></div>
          <div class="p-3 bg-[#F6F3EE] rounded-lg"><div class="font-semibold text-[#1F1E1C] text-sm">Tailwind v4</div><div class="text-[10px] text-[#6B6760]">Styling</div></div>
          <div class="p-3 bg-[#F6F3EE] rounded-lg"><div class="font-semibold text-[#1F1E1C] text-sm">Vercel</div><div class="text-[10px] text-[#6B6760]">Deploy</div></div>
        </div>
      </div>
    `,
  },
  {
    label: 'Coffee Roastery',
    prompt:
      'Design an understated storefront for an organic coffee roaster with daily single-origin roasts.',
    theme: 'Warm Espresso',
    generatedHtml: `
      <div class="p-6 bg-[#EFEAE1] text-[#1F1E1C] rounded-xl space-y-5 border border-[#DDD5C7]">
        <div class="flex justify-between items-center border-b border-[#DDD5C7] pb-3">
          <div class="font-semibold tracking-widest text-[#1F1E1C] text-xs uppercase">Aroma &amp; Oak Roasters</div>
          <div class="text-xs text-[#6B6760] font-mono">Est. 2024</div>
        </div>
        <div class="text-center py-3 space-y-2">
          <h2 class="text-2xl font-semibold text-[#1F1E1C]">Single-Origin Handcrafted Brews</h2>
          <p class="text-xs text-[#6B6760] max-w-sm mx-auto">Ethically sourced high-altitude beans roasted in small batches every morning.</p>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="p-3 bg-[#FBF9F6] border border-[#DDD5C7] rounded-lg space-y-1">
            <div class="font-semibold text-xs text-[#1F1E1C]">Ethiopian Yirgacheffe</div>
            <div class="text-[11px] text-[#6B6760]">Floral, Bergamot, Citrus</div>
            <div class="font-mono text-xs font-semibold text-[#4F5D75] pt-1">$18.50 / bag</div>
          </div>
          <div class="p-3 bg-[#FBF9F6] border border-[#DDD5C7] rounded-lg space-y-1">
            <div class="font-semibold text-xs text-[#1F1E1C]">Guatemala Antigua</div>
            <div class="text-[11px] text-[#6B6760]">Cocoa, Caramel, Nutty</div>
            <div class="font-mono text-xs font-semibold text-[#4F5D75] pt-1">$17.00 / bag</div>
          </div>
        </div>
        <div class="w-full py-2.5 text-center bg-[#1F1E1C] text-[#FBF9F6] text-xs font-medium rounded-full">Order Fresh Roast</div>
      </div>
    `,
  },
  {
    label: 'Research Publication',
    prompt:
      'Create a minimal editorial archive page for engineering notes, essays, and case studies.',
    theme: 'Paper Slate',
    generatedHtml: `
      <div class="p-6 bg-[#FBF9F6] text-[#1F1E1C] rounded-xl space-y-4 border border-[#E5E0D8]">
        <div class="flex justify-between items-center border-b border-[#E5E0D8] pb-3">
          <div class="font-semibold text-sm text-[#1F1E1C]">Field Notes</div>
          <div class="text-[11px] font-mono text-[#6B6760]">Issue 04 · 2026</div>
        </div>
        <div class="space-y-3">
          <div class="p-3.5 bg-[#F6F3EE] rounded-lg flex justify-between items-baseline gap-3">
            <div><div class="text-xs font-semibold text-[#1F1E1C]">Integer Arithmetic in Billing Engines</div><div class="text-[11px] text-[#6B6760]">Avoiding float drift with paise units</div></div>
            <span class="text-[10px] font-mono text-[#4F5D75] shrink-0">6 min</span>
          </div>
          <div class="p-3.5 bg-[#F6F3EE] rounded-lg flex justify-between items-baseline gap-3">
            <div><div class="text-xs font-semibold text-[#1F1E1C]">Streaming Buffers at 60fps</div><div class="text-[11px] text-[#6B6760]">Batching high-frequency WebSocket updates</div></div>
            <span class="text-[10px] font-mono text-[#4F5D75] shrink-0">5 min</span>
          </div>
        </div>
      </div>
    `,
  },
];

export const AIBuilderDemoWidget: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<PresetPrompt>(PRESET_PROMPTS[0]);
  const [customPrompt, setCustomPrompt] = useState<string>(PRESET_PROMPTS[0].prompt);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [credits, setCredits] = useState(48);
  const [currentHtml, setCurrentHtml] = useState(PRESET_PROMPTS[0].generatedHtml);
  const [generationStep, setGenerationStep] = useState('');

  const handleGenerate = (promptText: string, preset?: PresetPrompt) => {
    if (isGenerating || credits <= 0) return;

    setIsGenerating(true);
    setCredits((prev) => Math.max(0, prev - 1));
    setGenerationStep('Connecting OpenRouter API & analyzing prompt...');

    const safeSnippet = promptText
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .slice(0, 60);

    const targetHtml = preset
      ? preset.generatedHtml
      : `
      <div class="p-6 bg-[#FBF9F6] text-[#1F1E1C] rounded-xl space-y-4 font-sans border border-[#E5E0D8]">
        <div class="flex justify-between items-center border-b border-[#E5E0D8] pb-2">
          <span class="text-xs font-semibold text-[#4F5D75]">Generated Draft</span>
          <span class="text-[10px] font-mono text-[#6B6760]">Preview Ready</span>
        </div>
        <h2 class="text-xl font-semibold text-[#1F1E1C]">${safeSnippet}</h2>
        <p class="text-xs text-[#6B6760] leading-relaxed">Synthesized responsive layout with semantic HTML and Tailwind CSS tokens ready for export.</p>
        <div class="p-3 bg-[#F6F3EE] border border-[#E5E0D8] rounded-lg text-xs font-mono text-[#4F5D75]">
          Pipeline: Prompt → OpenRouter LLM → Sandboxed Preview → Vercel
        </div>
      </div>
    `;

    setTimeout(() => {
      setGenerationStep('Synthesizing Tailwind layout & DOM structure...');
    }, 550);

    setTimeout(() => {
      setGenerationStep('Applying responsive spacing & typography...');
    }, 1050);

    setTimeout(() => {
      setCurrentHtml(targetHtml);
      setIsGenerating(false);
      setGenerationStep('');
    }, 1500);
  };

  return (
    <div className="bg-[#FBF9F6] border border-[#E5E0D8] rounded-[24px] p-5 sm:p-6 space-y-6 text-[#1F1E1C]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D8]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] font-mono text-[#4F5D75]">
            <span>Prompt-to-Site Simulator</span>
            <span aria-hidden="true" className="text-[#C8C0B4]">·</span>
            <span className="text-[#6B6760]">OpenRouter &amp; Stripe Credits</span>
          </div>
          <h3 className="text-[20px] font-semibold text-[#1F1E1C] mt-1 tracking-[-0.01em]">
            AI Website Builder
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://ai-site-builder-2tq6.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#4F5D75] hover:bg-[#435066] text-white text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Website</span>
          </a>
          <a
            href="https://github.com/bhavneetkapasiya23-web/ai-site-builder"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F3EE] hover:bg-[#EDE8E0] text-[#1F1E1C] border border-[#E5E0D8] text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Source Code</span>
          </a>
          <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#F6F3EE] border border-[#E5E0D8] text-[12px] font-mono text-[#1F1E1C]">
            <CreditCard className="w-3.5 h-3.5 text-[#4F5D75]" />
            <span className="tabular-nums">{credits}/50 credits</span>
          </div>
          <button
            type="button"
            onClick={() => setCredits(50)}
            className="text-[12px] text-[#4F5D75] hover:underline cursor-pointer px-1"
          >
            Refill
          </button>
        </div>
      </div>

      {/* Presets */}
      <div className="space-y-2">
        <span className="text-[13px] text-[#6B6760] block">Choose a preset or enter a prompt:</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PRESET_PROMPTS.map((preset) => {
            const isSelected = selectedPreset.label === preset.label;
            return (
              <button
                type="button"
                key={preset.label}
                onClick={() => {
                  setSelectedPreset(preset);
                  setCustomPrompt(preset.prompt);
                  handleGenerate(preset.prompt, preset);
                }}
                className={`p-3.5 rounded-2xl text-left border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#4F5D75]/[0.08] border-[#4F5D75]'
                    : 'bg-[#F6F3EE] border-[#E5E0D8] hover:border-[#C8C0B4]'
                }`}
              >
                <div className="text-[13px] font-semibold text-[#1F1E1C]">{preset.label}</div>
                <p className="text-[12px] text-[#6B6760] line-clamp-1 mt-0.5">{preset.prompt}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prompt Input */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleGenerate(customPrompt)}
          placeholder="Describe a website layout..."
          className="flex-1 px-4 py-2.5 bg-[#F6F3EE] border border-[#E5E0D8] rounded-full text-[14px] text-[#1F1E1C] placeholder:text-[#6B6760]/70 focus:outline-none focus:border-[#4F5D75]"
        />
        <button
          type="button"
          onClick={() => handleGenerate(customPrompt)}
          disabled={isGenerating || credits <= 0}
          className="px-5 py-2.5 rounded-full bg-[#4F5D75] hover:bg-[#435066] disabled:opacity-50 text-white font-medium text-[13px] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Generate (1 Credit)</span>
            </>
          )}
        </button>
      </div>

      {isGenerating && (
        <div className="px-4 py-3 bg-[#F6F3EE] border border-[#E5E0D8] rounded-xl flex items-center gap-2.5 text-[13px] font-mono text-[#4F5D75]">
          <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
          <span>{generationStep}</span>
        </div>
      )}

      {/* Preview / Code */}
      <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#E5E0D8]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1 rounded-full text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'preview'
                  ? 'bg-[#4F5D75] text-white'
                  : 'text-[#6B6760] hover:text-[#1F1E1C]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={`px-3 py-1 rounded-full text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'code'
                  ? 'bg-[#4F5D75] text-white'
                  : 'text-[#6B6760] hover:text-[#1F1E1C]'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>HTML Source</span>
            </button>
          </div>

          <span className="text-[11px] font-mono text-[#6B6760]">
            React · Express · Neon PostgreSQL
          </span>
        </div>

        <div className="p-4">
          {activeTab === 'preview' ? (
            <div
              className="w-full rounded-xl overflow-hidden"
              dangerouslySetInnerHTML={{ __html: currentHtml }}
            />
          ) : (
            <pre className="p-4 bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl text-[12px] font-mono text-[#1F1E1C] overflow-x-auto max-h-72 leading-relaxed">
              <code>{currentHtml.trim()}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};
