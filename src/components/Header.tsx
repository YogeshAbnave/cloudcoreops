import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useFirstVisit } from '../hooks/useFirstVisit';
import { Logo } from './Logo';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFirstVisit] = useFirstVisit();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-charcoal border-b border-brand-yellow border-opacity-10 backdrop-blur-sm">
      <div className="container-max flex items-center justify-between h-16 lg:h-20">
        <a href="#" className="flex items-center gap-3 group">
          <Logo className={`h-8 w-8 text-brand-yellow ${isFirstVisit ? 'animate-pulse' : ''}`} />
          <h1 className="text-lg lg:text-xl font-bold text-white tracking-tight">
            Cloud<span className="text-brand-yellow">Core</span>Ops
          </h1>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          <a href="#capabilities" className="text-sm font-medium text-brand-light-grey hover:text-brand-yellow transition-colors">
            Capabilities
          </a>
          <a href="#systems" className="text-sm font-medium text-brand-light-grey hover:text-brand-yellow transition-colors">
            Systems
          </a>
          <a href="#impact" className="text-sm font-medium text-brand-light-grey hover:text-brand-yellow transition-colors">
            Impact
          </a>
          <button className="btn-primary text-sm px-6 py-2 ai-lift-element">
            Engage
          </button>
        </nav>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-divider bg-brand-charcoal">
          <nav className="flex flex-col p-6 gap-4">
            <a href="#capabilities" className="text-sm font-medium text-brand-light-grey hover:text-brand-yellow transition-colors py-2">
              Capabilities
            </a>
            <a href="#systems" className="text-sm font-medium text-brand-light-grey hover:text-brand-yellow transition-colors py-2">
              Systems
            </a>
            <a href="#impact" className="text-sm font-medium text-brand-light-grey hover:text-brand-yellow transition-colors py-2">
              Impact
            </a>
            <button className="btn-primary w-full text-sm mt-4 ai-lift-element">
              Engage
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
