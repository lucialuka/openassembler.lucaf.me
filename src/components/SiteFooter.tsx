import { PROJECT_LINKS } from '../data/openAssemblerData';
import { SITE_TREE, type RoutePath } from '../utils/router';

interface SiteFooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="mt-24 border-t border-white/[0.08] bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-base font-semibold text-white">OpenAssembler</p>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Native SM80 GPU compiler and whole-model execution runtime. Compiling Python, CUDA C/C++, and PTX directly to 128-bit NVIDIA SASS.
            </p>
            <p className="text-xs text-neutral-500 font-mono">
              openassembler.lucaf.me · Apache 2.0
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-medium text-neutral-400">Site Tree</p>
            <ul className="space-y-2 text-sm">
              {SITE_TREE.map((node) => (
                <li key={node.path}>
                  <a
                    href={node.path}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey) return;
                      e.preventDefault();
                      onNavigate(node.path);
                    }}
                    className="inline-flex items-center gap-2 text-neutral-300 hover:text-white transition-colors"
                  >
                    <span>{node.label}</span>
                    <span className="text-xs font-mono text-neutral-500">{node.path}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-medium text-neutral-400">External Resources</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={PROJECT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href={PROJECT_LINKS.arxiv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  Paper arXiv:2612.18701v1
                </a>
              </li>
              <li>
                <a
                  href={PROJECT_LINKS.personalSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  Lucas Fang (lucaf.me)
                </a>
              </li>
              <li>
                <a
                  href={PROJECT_LINKS.liquidGlassDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  Liquid Glass UI Docs
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-neutral-500">
          <span>
            <a
              href={PROJECT_LINKS.personalSite}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-300 transition-colors"
            >
              Qingyang Lucas Fang
            </a>
            {' · OpenAssembler v0.4.0'}
          </span>
          <span>Python 3.12+ · Linux and macOS · NVIDIA A100 (SM80)</span>
        </div>
      </div>
    </footer>
  );
}
