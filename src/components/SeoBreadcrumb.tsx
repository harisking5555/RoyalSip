import { ChevronRight } from 'lucide-react';
import { PageId } from '../data/royalsipData';

interface SeoBreadcrumbProps {
  currentLabel: string;
  onNavigate: (page: PageId) => void;
}

export function SeoBreadcrumb({ currentLabel, onNavigate }: SeoBreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-3 flex items-center gap-1.5 text-xs font-medium text-slate-500"
    >
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('home');
        }}
        className="transition-colors hover:text-[#A67C1E]"
      >
        Home
      </a>
      <ChevronRight className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
      <span className="font-semibold text-[#241C24]" aria-current="page">
        {currentLabel}
      </span>
    </nav>
  );
}
