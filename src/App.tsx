import { useCallback, useEffect, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { TopBar } from './components/TopBar';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { BenchmarksPage } from './pages/BenchmarksPage';
import { DemoPage } from './pages/DemoPage';
import { OverviewPage } from './pages/OverviewPage';
import { PaperPage } from './pages/PaperPage';
import type { OAPatternId } from './utils/fluidOA';
import { getTreeNode, normalizeRoute, type RoutePath } from './utils/router';

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));
  const [pattern, setPattern] = useState<OAPatternId>('monolith');

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const node = getTreeNode(route);
    document.title =
      route === '/'
        ? 'OpenAssembler — Native SM80 Compiler & Whole-Model Runtime'
        : `${node.label} — OpenAssembler`;
  }, [route]);

  const navigate = useCallback((next: RoutePath) => {
    if (next !== route) {
      window.history.pushState({}, '', next);
      setRoute(next);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route]);

  return (
    <div className="min-h-dvh bg-black text-neutral-100 flex flex-col">
      <TopBar currentPath={route} onNavigate={navigate} />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        {route === '/' && (
          <OverviewPage
            pattern={pattern}
            onPatternChange={setPattern}
            onNavigate={navigate}
          />
        )}
        {route === '/architecture' && <ArchitecturePage onNavigate={navigate} />}
        {route === '/benchmarks' && <BenchmarksPage onNavigate={navigate} />}
        {route === '/demo' && <DemoPage onNavigate={navigate} />}
        {route === '/paper' && <PaperPage onNavigate={navigate} />}
      </main>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
