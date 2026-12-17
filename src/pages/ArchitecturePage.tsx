import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { GlassButton } from '../components/liquid-glass';
import { PageBreadcrumbs } from '../components/PageBreadcrumbs';
import { ARCHITECTURE_STAGES } from '../data/openAssemblerData';
import type { RoutePath } from '../utils/router';

interface ArchitecturePageProps {
  onNavigate: (path: RoutePath) => void;
}

export function ArchitecturePage({ onNavigate }: ArchitecturePageProps) {
  const [selectedId, setSelectedId] = useState<string>(ARCHITECTURE_STAGES[0].id);
  const activeStage = ARCHITECTURE_STAGES.find((s) => s.id === selectedId) ?? ARCHITECTURE_STAGES[0];
  const activeIdx = ARCHITECTURE_STAGES.findIndex((s) => s.id === activeStage.id);

  return (
    <div className="space-y-12">
      <div>
        <PageBreadcrumbs path="/architecture" onNavigate={onNavigate} />
        <div className="max-w-3xl space-y-3">
          <p className="text-xs text-neutral-400">End-to-End Compilation Pipeline · SM80 Target</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Architecture &amp; Native Ownership
          </h1>
          <p className="text-base text-neutral-400 leading-relaxed">
            NVIDIA tools play strictly bounded roles: <code className="font-mono text-neutral-200">nvcc</code> parses CUDA C/C++ into PTX and <code className="font-mono text-neutral-200">ptxas</code> supplies an empty donor ELF shell whose <code className="font-mono text-neutral-200">.text</code> sections OpenAssembler completely overwrites. Every instruction executed on the A100 is emitted, scheduled, and encoded by OpenAssembler.
          </p>
        </div>
      </div>

      {/* Apple-style Interactive SVG Pipeline Diagram */}
      <section aria-label="Interactive compiler stage map" className="obsidian-panel rounded-[26px] p-5 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-white">
            Five-Stage Lowering Pipeline
          </h2>
          <span className="text-xs text-neutral-400">
            Select any stage to inspect modules, guarantees, and emitted artifacts
          </span>
        </div>

        {/* Interactive pipeline nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {ARCHITECTURE_STAGES.map((stage, idx) => {
            const isSelected = stage.id === activeStage.id;
            const isPast = idx < activeIdx;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(stage.id)}
                className={`relative text-left rounded-2xl p-4 border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-sky-400 ${
                  isSelected
                    ? 'border-sky-400/60 bg-sky-500/[0.12] text-white'
                    : isPast
                      ? 'border-white/15 bg-white/[0.05] text-neutral-200 hover:bg-white/[0.08]'
                      : 'border-white/[0.08] bg-white/[0.02] text-neutral-400 hover:bg-white/[0.05] hover:text-neutral-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className={isSelected ? 'text-sky-300' : 'text-neutral-500'}>{stage.index}</span>
                  <span className="text-[11px] text-neutral-500">
                    {idx < ARCHITECTURE_STAGES.length - 1 ? '→' : 'A100'}
                  </span>
                </div>
                <p className="mt-2 font-display text-sm font-semibold leading-snug text-white">
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Continuous pipeline progress visualizer */}
        <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 transition-all duration-300"
            style={{ width: `${((activeIdx + 1) / ARCHITECTURE_STAGES.length) * 100}%` }}
          />
        </div>

        {/* Stage Deep-Dive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 items-stretch">
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-sky-300/90">{activeStage.modules}</p>
              <h3 className="font-display text-2xl font-semibold text-white">
                {activeStage.index}. {activeStage.title}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              {activeStage.summary}
            </p>
            <ul className="space-y-2.5 pt-2">
              {activeStage.details.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-neutral-400 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 rounded-full bg-sky-400 shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="obsidian-inset rounded-2xl p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <p className="font-mono text-xs text-neutral-400">{activeStage.artifactTitle}</p>
                <pre className="font-mono text-xs text-neutral-200 leading-relaxed overflow-x-auto whitespace-pre">
                  <code>{activeStage.artifactCode}</code>
                </pre>
              </div>
              <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs text-neutral-500">
                <span>Stage {activeIdx + 1} of {ARCHITECTURE_STAGES.length}</span>
                <span>SM80 Native Contract</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Input Routes Matrix */}
      <section aria-labelledby="input-routes-heading" className="space-y-5">
        <h2 id="input-routes-heading" className="font-display text-2xl font-semibold text-white">
          Bounded Compiler Contracts
        </h2>
        <div className="obsidian-panel rounded-[24px] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs text-neutral-400">
                  <th className="py-4 px-5 font-medium">Input Frontend</th>
                  <th className="py-4 px-5 font-medium">Lowering Path</th>
                  <th className="py-4 px-5 font-medium">Verification Guarantee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                <tr>
                  <td className="py-4 px-5 font-medium text-white whitespace-nowrap">PyTorch Repositories</td>
                  <td className="py-4 px-5 text-neutral-300">Zero-TOML AST + 3-Gate CEGIS → CPU FX trace → OA kernels &amp; autograd</td>
                  <td className="py-4 px-5 text-neutral-400">Verified against CPU PyTorch reference over multi-step replay</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-medium text-white whitespace-nowrap">Typed Python @kernel</td>
                  <td className="py-4 px-5 text-neutral-300">pyfront numeric subset → PTX → SM80 native backend</td>
                  <td className="py-4 px-5 text-neutral-400">PTX interpreter + SASS emulator bit-exact cross-check</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-medium text-white whitespace-nowrap">CUDA C/C++ (.cu)</td>
                  <td className="py-4 px-5 text-neutral-300">cppfront host-block isolation → nvcc PTX → SM80 native backend</td>
                  <td className="py-4 px-5 text-neutral-400">Automatic torch/extension.h &amp; PYBIND11_MODULE isolation</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-medium text-white whitespace-nowrap">Admitted PTX &amp; Tensor GEMM</td>
                  <td className="py-4 px-5 text-neutral-300">Direct SM80 instruction selection, Z3 divconst, 42 audited GEMM policies</td>
                  <td className="py-4 px-5 text-neutral-400">100% OA-owned .text sections audited by native_ownership.py</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Next Branch Action */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
        <p className="text-sm text-neutral-400">
          Next in tree: measured NVIDIA A100-SXM4-40GB performance &amp; discovery harness benchmarks.
        </p>
        <GlassButton
          material="tinted"
          size="md"
          className="bg-white/[0.12] text-white whitespace-nowrap shrink-0"
          onClick={() => onNavigate('/benchmarks')}
          icon={<ArrowRight className="h-4 w-4" />}
        >
          View A100 Benchmarks
        </GlassButton>
      </div>
    </div>
  );
}
