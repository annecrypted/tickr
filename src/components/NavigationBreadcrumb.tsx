import React from 'react';
import { ArrowLeft, Home, ChevronRight } from 'lucide-react';
import { BreadcrumbItem } from '../types';

interface NavigationBreadcrumbProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
  onGoBack: () => void;
  onGoHome: () => void;
  canGoBack: boolean;
  showHomeButton?: boolean;
}

export const NavigationBreadcrumb: React.FC<NavigationBreadcrumbProps> = ({
  breadcrumbs,
  onNavigate,
  onGoBack,
  onGoHome,
  canGoBack,
  showHomeButton = true
}) => {
  return (
    <div className="flex items-center gap-2 mb-4 p-3 bg-[var(--bg-secondary)] border-2 border-[var(--text-primary)] rounded-lg">
      {/* Back Button */}
      {canGoBack && (
        <button
          onClick={onGoBack}
          className="neobrutalist-button p-2 rounded-lg flex items-center gap-1"
          title="Go back"
        >
          <ArrowLeft size={16} />
        </button>
      )}

      {/* Home Button */}
      {showHomeButton && (
        <button
          onClick={onGoHome}
          className="neobrutalist-button p-2 rounded-lg flex items-center gap-1"
          title="Go to home"
        >
          <Home size={16} />
        </button>
      )}

      {/* Breadcrumb Path */}
      <div className="flex items-center gap-1 flex-1 min-w-0">
        <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)] bg-[var(--bg-primary)] px-3 py-1 rounded-lg border border-[var(--border)] font-mono">
          <span className="text-[var(--accent)]">tickr/</span>
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {crumb.isClickable ? (
                <button
                  onClick={() => onNavigate(crumb.path)}
                  className="hover:text-[var(--accent)] transition-colors underline"
                >
                  {crumb.label}
                </button>
              ) : (
                <span className="text-[var(--text-primary)] font-medium">
                  {crumb.label}
                </span>
              )}
              {index < breadcrumbs.length - 1 && (
                <span className="text-[var(--text-secondary)]">/</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Maximize/Minimize Button */}
      <button
        className="neobrutalist-button p-2 rounded-lg"
        title="Maximize view"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
        </svg>
      </button>
    </div>
  );
};