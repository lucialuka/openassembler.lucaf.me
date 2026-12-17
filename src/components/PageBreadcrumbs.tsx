import { ChevronRight } from 'lucide-react';
import { getBreadcrumbs, type RoutePath } from '../utils/router';

interface PageBreadcrumbsProps {
  path: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export function PageBreadcrumbs({ path, onNavigate }: PageBreadcrumbsProps) {
  const crumbs = getBreadcrumbs(path);
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-neutral-400">
      {crumbs.map((crumb, idx) => {
        const isLast = idx === crumbs.length - 1;
        return (
          <span key={crumb.path} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-neutral-600" aria-hidden="true" />}
            {isLast ? (
              <span className="text-neutral-200 font-medium">{crumb.label}</span>
            ) : (
              <a
                href={crumb.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(crumb.path);
                }}
                className="hover:text-white transition-colors"
              >
                {crumb.label}
              </a>
            )}
          </span>
        );
      })}
    </nav>
  );
}
