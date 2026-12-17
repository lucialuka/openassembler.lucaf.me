import { ArrowRight, Check, Copy, Download } from 'lucide-react';
import { useState } from 'react';
import { GlassButton, GlassTabs } from '../components/liquid-glass';
import { PageBreadcrumbs } from '../components/PageBreadcrumbs';
import { VhsVideoPlayer } from '../components/VhsVideoPlayer';
import { DEMO_TAPE_SOURCE, TESTCASE_REPOS, type TestcaseRepo } from '../data/openAssemblerData';
import type { RoutePath } from '../utils/router';

interface DemoPageProps {
  onNavigate: (path: RoutePath) => void;
}

type RepoFilter = 'all' | TestcaseRepo['category'];

const REPO_FILTERS: readonly { value: RepoFilter; label: string }[] = [
  { value: 'all', label: 'All 10 Repos' },
  { value: 'verified-training', label: 'A100 Verified (01–05)' },
  { value: 'production-audit', label: 'Production Audit (06–10)' },
];

export function DemoPage({ onNavigate }: DemoPageProps) {
  const [copiedTape, setCopiedTape] = useState(false);
  const [repoFilter, setRepoFilter] = useState<RepoFilter>('all');

  const filteredRepos =
    repoFilter === 'all' ? TESTCASE_REPOS : TESTCASE_REPOS.filter((r) => r.category === repoFilter);

  const handleCopyTape = async () => {
    try {
      await navigator.clipboard.writeText(DEMO_TAPE_SOURCE);
      setCopiedTape(true);
      window.setTimeout(() => setCopiedTape(false), 1800);
    } catch {
      setCopiedTape(true);
      window.setTimeout(() => setCopiedTape(false), 1800);
    }
  };

  return (
    <div className="space-y-14">
      <div className="max-w-3xl space-y-3">
        <PageBreadcrumbs path="/demo" onNavigate={onNavigate} />
        <p className="text-xs text-neutral-400">
          Charm VHS Terminal Recording · Catppuccin Mocha · 21.2s · 636 KB
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
          CLI Walkthrough &amp; Testcases
        </h1>
        <p className="text-base text-neutral-400 leading-relaxed">
          Compiled directly with Charm’s <code className="font-mono text-neutral-200">vhs demo.tape</code> against the live <code className="font-mono text-neutral-200">openassembler</code> CLI. Jump to any chapter below to inspect static preflight, zero-TOML contract scaffolding, and the local ML discovery harness.
        </p>
      </div>

      {/* Full VHS Player + Synced Chapters */}
      <section aria-label="Full CLI walkthrough video">
        <VhsVideoPlayer showChapters />
      </section>

      {/* Reproducible demo.tape Source */}
      <section aria-labelledby="demo-tape-heading" className="obsidian-panel rounded-[26px] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 id="demo-tape-heading" className="font-display text-xl font-semibold text-white">
              Reproducible demo.tape
            </h2>
            <p className="text-xs text-neutral-400">
              Includes hidden setup and cleanup blocks so local repositories remain untouched.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <GlassButton
              material="tinted"
              size="sm"
              className="bg-white/[0.10] text-white whitespace-nowrap shrink-0"
              onClick={handleCopyTape}
              icon={copiedTape ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            >
              {copiedTape ? 'Copied' : 'Copy Tape'}
            </GlassButton>
            <GlassButton
              asChild
              material="clear"
              size="sm"
              className="text-neutral-200 whitespace-nowrap shrink-0"
              icon={<Download className="h-3.5 w-3.5" />}
            >
              <a href="/demo.mp4" download="openassembler-demo.mp4">
                Download MP4
              </a>
            </GlassButton>
          </div>
        </div>

        <pre className="obsidian-inset rounded-2xl p-5 font-mono text-xs text-neutral-200 leading-relaxed overflow-x-auto max-h-[360px]">
          <code>{DEMO_TAPE_SOURCE}</code>
        </pre>
      </section>

      {/* Interactive testcases/01-10 Repository Explorer */}
      <section aria-labelledby="testcases-heading" className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs text-neutral-400">testcases/01–10 · Empirical Repository Matrix</p>
            <h2 id="testcases-heading" className="font-display text-2xl font-semibold text-white">
              Real ML Repositories Tested with OpenAssembler
            </h2>
          </div>

          <GlassTabs
            aria-label="Filter testcase repositories"
            value={repoFilter}
            onValueChange={setRepoFilter}
            options={REPO_FILTERS}
            size="sm"
            className="bg-white/[0.06] border border-white/10 text-neutral-300"
            highlightClassName="bg-white/[0.15] text-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRepos.map((repo) => (
            <article
              key={repo.id}
              className="obsidian-panel rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-mono text-sm font-semibold text-white truncate">
                    {repo.folder}
                  </h3>
                  <span className="text-xs text-sky-300/90 whitespace-nowrap shrink-0">
                    {repo.discoveryStatus}
                  </span>
                </div>
                <p className="text-sm text-neutral-300">{repo.modelSummary}</p>
                <p className="text-xs text-neutral-400 leading-relaxed">{repo.customKernels}</p>
              </div>
              <div className="pt-3 border-t border-white/[0.07] space-y-1 text-xs">
                <p className="text-neutral-200 font-medium">{repo.verification}</p>
                <p className="text-neutral-400 leading-relaxed">{repo.highlights}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
        <p className="text-sm text-neutral-400">
          Read the research paper detailing black-box SM80 recovery, Z3 division proofs, and tensor-core modeling.
        </p>
        <GlassButton
          material="tinted"
          size="md"
          className="bg-white/[0.12] text-white whitespace-nowrap shrink-0"
          onClick={() => onNavigate('/paper')}
          icon={<ArrowRight className="h-4 w-4" />}
        >
          Read arXiv Paper
        </GlassButton>
      </div>
    </div>
  );
}
