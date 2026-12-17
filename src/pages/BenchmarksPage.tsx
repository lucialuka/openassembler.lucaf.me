import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { GlassButton, GlassTabs } from '../components/liquid-glass';
import { PageBreadcrumbs } from '../components/PageBreadcrumbs';
import { BENCHMARK_SERIES, type BenchmarkSeries } from '../data/openAssemblerData';
import type { RoutePath } from '../utils/router';

interface BenchmarksPageProps {
  onNavigate: (path: RoutePath) => void;
}

type CategoryId = BenchmarkSeries['category'];

const CATEGORY_OPTIONS: readonly { value: CategoryId; label: string }[] = [
  { value: 'models', label: 'Whole-Model Scale' },
  { value: 'kernels', label: 'Fused Ops & Kernels' },
  { value: 'graphs', label: 'CUDA Graph & Runtime' },
  { value: 'discovery', label: 'Discovery Harness G55' },
];

export function BenchmarksPage({ onNavigate }: BenchmarksPageProps) {
  const [category, setCategory] = useState<CategoryId>('models');

  const items = BENCHMARK_SERIES.filter((b) => b.category === category);

  return (
    <div className="space-y-12">
      <div className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <PageBreadcrumbs path="/benchmarks" onNavigate={onNavigate} />
          <p className="text-xs text-neutral-400">
            NVIDIA A100-SXM4-40GB · Modal &amp; Local Runs · docs/STATUS.md
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Measured A100 Performance
          </h1>
          <p className="text-base text-neutral-400 leading-relaxed">
            Every figure below is taken directly from OpenAssembler’s audited A100 benchmark evidence. Both speedups over Inductor/Triton and current open gaps (such as dense large-scale FP32 and same-source <code className="font-mono text-neutral-200">ptxas</code> GEMMs) are reported side by side.
          </p>
        </div>

        <div className="overflow-x-auto pb-1">
          <GlassTabs
            aria-label="Benchmark category"
            value={category}
            onValueChange={setCategory}
            options={CATEGORY_OPTIONS}
            size="sm"
            className="bg-white/[0.06] border border-white/10 text-neutral-300"
            highlightClassName="bg-white/[0.15] text-white"
          />
        </div>
      </div>

      {/* Interactive Chart Grid */}
      <section aria-label="Benchmark measurements" className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {items.map((series) => {
          const maxVal = Math.max(...series.bars.map((b) => b.value), 0.001);
          return (
            <article
              key={series.id}
              className="obsidian-panel rounded-[24px] p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-lg font-semibold text-white leading-snug">
                    {series.title}
                  </h2>
                  <span className="font-mono text-xs text-sky-300 tabular-nums whitespace-nowrap shrink-0">
                    {series.highlight}
                  </span>
                </div>
                <p className="text-xs text-neutral-400">
                  {series.workload} · {series.metricUnit}
                </p>
              </div>

              {/* Clean Apple-style proportional bar visualization */}
              <div className="space-y-3.5">
                {series.bars.map((bar) => {
                  const pct = bar.value === 0 ? 2 : Math.max(4, Math.min(100, (bar.value / maxVal) * 100));
                  return (
                    <div key={bar.label} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3 text-xs">
                        <span className={bar.isOA ? 'font-medium text-white' : 'text-neutral-400'}>
                          {bar.label}
                        </span>
                        <span
                          className={`font-mono tabular-nums whitespace-nowrap shrink-0 ${
                            bar.isOA ? 'font-semibold text-white' : 'text-neutral-400'
                          }`}
                        >
                          {bar.display}
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            bar.isOA
                              ? 'bg-gradient-to-r from-sky-400 via-sky-300 to-white'
                              : 'bg-white/25'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-xs text-neutral-400 leading-relaxed pt-3 border-t border-white/[0.07]">
                {series.note}
              </p>
            </article>
          );
        })}
      </section>

      {/* Transparent 60-Case Sweep Summary Table */}
      <section aria-labelledby="sweep-table-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 id="sweep-table-heading" className="font-display text-2xl font-semibold text-white">
            Ten-Repository Whole-Model Sweep (A100-SXM4-40GB)
          </h2>
          <span className="text-xs text-neutral-400">
            54 / 60 candidate checks passed · FP32 with TF32 disabled
          </span>
        </div>

        <div className="obsidian-panel rounded-[24px] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs text-neutral-400">
                  <th className="py-3.5 px-5 font-medium">Model Scale</th>
                  <th className="py-3.5 px-5 font-medium text-right">Inference Passing</th>
                  <th className="py-3.5 px-5 font-medium text-right">Inference ≥ Inductor</th>
                  <th className="py-3.5 px-5 font-medium text-right">Training Passing</th>
                  <th className="py-3.5 px-5 font-medium text-right">Training ≥ Inductor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm font-mono tabular-nums">
                <tr>
                  <td className="py-3.5 px-5 font-sans font-medium text-white">Small</td>
                  <td className="py-3.5 px-5 text-right text-neutral-200">9 / 10</td>
                  <td className="py-3.5 px-5 text-right text-sky-300">9 / 10</td>
                  <td className="py-3.5 px-5 text-right text-neutral-200">10 / 10</td>
                  <td className="py-3.5 px-5 text-right text-sky-300">9 / 10</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-sans font-medium text-white">Standard</td>
                  <td className="py-3.5 px-5 text-right text-neutral-200">9 / 10</td>
                  <td className="py-3.5 px-5 text-right text-sky-300">9 / 10</td>
                  <td className="py-3.5 px-5 text-right text-neutral-200">10 / 10</td>
                  <td className="py-3.5 px-5 text-right text-sky-300">6 / 10</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-sans font-medium text-white">Large</td>
                  <td className="py-3.5 px-5 text-right text-neutral-200">9 / 10</td>
                  <td className="py-3.5 px-5 text-right text-neutral-400">2 / 10</td>
                  <td className="py-3.5 px-5 text-right text-neutral-200">7 / 10</td>
                  <td className="py-3.5 px-5 text-right text-neutral-400">3 / 10</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
        <p className="text-sm text-neutral-400">
          Watch OpenAssembler inspect and compile real repositories from testcases/ in the terminal.
        </p>
        <GlassButton
          material="tinted"
          size="md"
          className="bg-white/[0.12] text-white whitespace-nowrap shrink-0"
          onClick={() => onNavigate('/demo')}
          icon={<ArrowRight className="h-4 w-4" />}
        >
          Open CLI &amp; Demo
        </GlassButton>
      </div>
    </div>
  );
}
