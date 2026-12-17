import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROJECT_LINKS } from '../data/openAssemblerData';
import { SITE_TREE, type RoutePath } from '../utils/router';
import { GlassButton } from './liquid-glass';

interface TopBarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

/**
 * Strictly adheres to the 3-zone Top Bar Contract:
 * [Brand title, single element] — [5 single-line nav links] — [1 primary CTA]
 */
export function TopBar({ currentPath, onNavigate }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-black/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded"
        >
          OpenAssembler
        </a>

        {/* Zone 2: 5 concise single-line tree navigation links */}
        <nav aria-label="Primary site tree" className="hidden md:flex items-center gap-7">
          {SITE_TREE.map((node) => {
            const active = currentPath === node.path;
            return (
              <a
                key={node.path}
                href={node.path}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, node.path)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded ${
                  active ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {node.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[1.5px] bg-white"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Liquid Glass button) + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <GlassButton
              asChild
              material="tinted"
              size="sm"
              className="bg-white/[0.12] text-white hover:bg-white/[0.18] whitespace-nowrap shrink-0"
            >
              <a
                href={PROJECT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </GlassButton>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-neutral-200 hover:bg-white/[0.12] transition-colors"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile tree navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile site tree"
          className="md:hidden border-t border-white/[0.08] bg-black/95 px-4 py-4 backdrop-blur-2xl"
        >
          <div className="flex flex-col gap-1">
            {SITE_TREE.map((node) => {
              const active = currentPath === node.path;
              return (
                <a
                  key={node.path}
                  href={node.path}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, node.path)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    active ? 'bg-white/[0.10] text-white' : 'text-neutral-400 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span>{node.label}</span>
                  <span className="text-xs text-neutral-500 font-mono">{node.path}</span>
                </a>
              );
            })}
            <a
              href={PROJECT_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center rounded-xl border border-white/12 bg-white/[0.08] px-4 py-3 text-sm font-medium text-white"
            >
              View on GitHub
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
