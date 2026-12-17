import { Check, Copy, ExternalLink, FileText } from 'lucide-react';
import { useState } from 'react';
import { GlassButton } from '../components/liquid-glass';
import { PageBreadcrumbs } from '../components/PageBreadcrumbs';
import { PAPER_DATA, PROJECT_LINKS } from '../data/openAssemblerData';
import type { RoutePath } from '../utils/router';

interface PaperPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function PaperPage({ onNavigate }: PaperPageProps) {
  const [copiedBib, setCopiedBib] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(PAPER_DATA.bibtex);
      setCopiedBib(true);
      window.setTimeout(() => setCopiedBib(false), 1800);
    } catch {
      setCopiedBib(true);
      window.setTimeout(() => setCopiedBib(false), 1800);
    }
  };

  return (
    <div className="space-y-14">
      {/* Paper Header */}
      <section className="space-y-6">
        <PageBreadcrumbs path="/paper" onNavigate={onNavigate} />

        <div className="max-w-4xl space-y-4">
          <p className="text-xs font-mono text-sky-300/90">
            {PAPER_DATA.arxivId} · {PAPER_DATA.submittedDate} · {PAPER_DATA.categories}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
            {PAPER_DATA.title}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 font-medium">
            {PAPER_DATA.author}
          </p>
        </div>

        {/* Direct Links: arXiv Abstract, arXiv PDF, GitHub Repo (spaced 12px apart per liquidglass layout spec) */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <GlassButton
            asChild
            material="tinted"
            size="md"
            className="bg-sky-500/85 text-white hover:bg-sky-400/90 whitespace-nowrap shrink-0"
            icon={<ExternalLink className="h-4 w-4" />}
          >
            <a href={PROJECT_LINKS.arxiv} target="_blank" rel="noopener noreferrer">
              View on arXiv
            </a>
          </GlassButton>
          <GlassButton
            asChild
            material="clear"
            size="md"
            className="text-neutral-200 whitespace-nowrap shrink-0"
            icon={<FileText className="h-4 w-4" />}
          >
            <a href={PROJECT_LINKS.arxivPdf} target="_blank" rel="noopener noreferrer">
              Download PDF
            </a>
          </GlassButton>
          <GlassButton
            asChild
            material="clear"
            size="md"
            className="text-neutral-200 whitespace-nowrap shrink-0"
            icon={<ExternalLink className="h-4 w-4" />}
          >
            <a href={PROJECT_LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub Repository
            </a>
          </GlassButton>
        </div>
      </section>

      {/* Abstract */}
      <section aria-labelledby="abstract-heading" className="obsidian-panel rounded-[26px] p-6 sm:p-8 space-y-5">
        <h2 id="abstract-heading" className="font-display text-xl font-semibold text-white">
          Abstract
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-4xl">
          {PAPER_DATA.abstractParagraphs.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}
        </div>
      </section>

      {/* Black-Box SM80 Recovery Substrate Figures */}
      <section aria-labelledby="substrate-heading" className="space-y-5">
        <div className="space-y-1.5">
          <p className="text-xs text-neutral-400">Hardware Recovery &amp; Verification Numbers</p>
          <h2 id="substrate-heading" className="font-display text-2xl font-semibold text-white">
            SM80 Substrate at a Glance
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PAPER_DATA.substrateMetrics.map((m) => (
            <div key={m.label} className="obsidian-panel rounded-2xl p-5 space-y-2">
              <p className="font-display text-3xl font-semibold tracking-tight text-white tabular-nums">
                {m.figure}
              </p>
              <p className="text-sm font-medium text-neutral-200">{m.label}</p>
              <p className="text-xs text-neutral-400">{m.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BibTeX Citation */}
      <section aria-labelledby="citation-heading" className="obsidian-panel rounded-[26px] p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 id="citation-heading" className="font-display text-xl font-semibold text-white">
              Cite OpenAssembler
            </h2>
            <p className="text-xs text-neutral-400 font-mono">
              https://arxiv.org/abs/2612.18701v1
            </p>
          </div>
          <GlassButton
            material="tinted"
            size="sm"
            className="bg-white/[0.10] text-white whitespace-nowrap shrink-0"
            onClick={handleCopyBibtex}
            icon={copiedBib ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          >
            {copiedBib ? 'Copied' : 'Copy BibTeX'}
          </GlassButton>
        </div>

        <pre className="obsidian-inset rounded-2xl p-5 font-mono text-xs sm:text-sm text-neutral-200 leading-relaxed overflow-x-auto">
          <code>{PAPER_DATA.bibtex}</code>
        </pre>
      </section>
    </div>
  );
}
