import { ArrowRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { FluidOACanvas } from '../components/FluidOACanvas';
import { GlassButton, GlassCard } from '../components/liquid-glass';
import { VhsVideoPlayer } from '../components/VhsVideoPlayer';
import { HEADLINE_METRICS, PROJECT_LINKS } from '../data/openAssemblerData';
import type { OAPatternId } from '../utils/fluidOA';
import { SITE_TREE, type RoutePath } from '../utils/router';

interface OverviewPageProps {
  pattern: OAPatternId;
  onPatternChange: (next: OAPatternId) => void;
  onNavigate: (path: RoutePath) => void;
}

export function OverviewPage({ pattern, onPatternChange, onNavigate }: OverviewPageProps) {
  const [copiedCmd, setCopiedCmd] = useState(false);

  const installBlock = `${PROJECT_LINKS.brewTap}\n${PROJECT_LINKS.brewInstall}`;

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText(installBlock);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    }
  };

  const branches = SITE_TREE.filter((n) => n.path !== '/');

  return (
    <div className="space-y-20">
      {/* Hero Section: Fluid OA Canvas + Clear Proposition */}
      <section className="space-y-8">
        <FluidOACanvas pattern={pattern} onPatternChange={onPatternChange} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-2">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-medium text-neutral-400">
              SM80 Native Compiler &amp; Whole-Model Runtime · NVIDIA A100 · arXiv:2612.18701v1
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-white leading-[1.06]">
              Direct to 128-bit NVIDIA SASS. Zero ptxas fallbacks.
            </h1>
            <p className="text-base sm:text-lg text-neutral-400 max-w-2xl leading-relaxed">
              OpenAssembler compiles unmodified PyTorch model graphs, typed Python <code className="font-mono text-neutral-200 text-[0.92em]">@kernel</code> functions, CUDA C/C++, and PTX straight to native A100 machine code—handling instruction selection, register allocation, latency scheduling, and CUDA-graph execution in open source.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3">
            <GlassButton
              material="tinted"
              size="md"
              className="bg-sky-500/85 text-white hover:bg-sky-400/90 whitespace-nowrap shrink-0"
              onClick={() => onNavigate('/architecture')}
            >
              Explore Architecture
            </GlassButton>
            <GlassButton
              material="clear"
              size="md"
              className="text-neutral-200 whitespace-nowrap shrink-0"
              onClick={() => onNavigate('/paper')}
            >
              Read Paper
            </GlassButton>
          </div>
        </div>

        {/* Full-width 4-column KPI strip below hero */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {HEADLINE_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="obsidian-panel rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-3xl font-semibold tracking-tight text-white tabular-nums">
                  {metric.value}
                </span>
                <span className="font-mono text-xs text-sky-300/90 tabular-nums whitespace-nowrap shrink-0">
                  {metric.unit}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-neutral-100">{metric.label}</p>
                <p className="text-xs text-neutral-400 leading-relaxed">{metric.context}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live VHS CLI Demo & Quick Start */}
      <section aria-labelledby="demo-preview-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs text-neutral-400">Live CLI Walkthrough · Recorded with Charm VHS</p>
            <h2 id="demo-preview-heading" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Inspect, infer, and compile from one terminal shell.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/demo')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Open full demo &amp; demo.tape</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <VhsVideoPlayer compact />

        {/* Quick Install Bar */}
        <div className="obsidian-panel rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs text-neutral-400">Install via Homebrew · Linux &amp; macOS · Python 3.12+</p>
            <pre className="font-mono text-xs sm:text-sm text-neutral-200 overflow-x-auto leading-relaxed">
              <code>{installBlock}</code>
            </pre>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <GlassButton
              material="tinted"
              size="sm"
              className="bg-white/[0.10] text-white whitespace-nowrap shrink-0"
              onClick={handleCopyInstall}
              icon={copiedCmd ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            >
              {copiedCmd ? 'Copied' : 'Copy Install'}
            </GlassButton>
          </div>
        </div>
      </section>

      {/* Site Tree Directory: Clean Multi-Page Structure */}
      <section aria-labelledby="site-tree-heading" className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs text-neutral-400">openassembler.lucaf.me · Tree Directory</p>
          <h2 id="site-tree-heading" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Explore each subsystem in depth.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {branches.map((branch, idx) => (
            <GlassCard
              key={branch.path}
              material="tinted"
              className="group relative rounded-[24px] bg-white/[0.04] border border-white/[0.09] p-6 sm:p-7 transition-colors hover:bg-white/[0.07]"
            >
              <div className="flex flex-col h-full justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span className="font-mono tabular-nums">0{idx + 1} · {branch.path}</span>
                    <span>{branch.shortTitle}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {branch.label}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {branch.description}
                  </p>
                </div>

                {branch.children && (
                  <div className="space-y-2 pt-3 border-t border-white/[0.07]">
                    {branch.children.map((child) => (
                      <div key={child.id} className="flex items-baseline justify-between gap-4 text-xs">
                        <span className="text-neutral-200 font-medium whitespace-nowrap shrink-0">{child.label}</span>
                        <span className="text-neutral-500 truncate">{child.detail}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(branch.path)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 rounded"
                  >
                    <span>Open {branch.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
