import { useEffect, useState } from 'react';
import { Moon, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenAi: (initialPrompt?: string) => void;
  onOpenCompliance: () => void;
}

export function Navbar({ isDark, onToggleTheme, onOpenAi, onOpenCompliance }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Projects', href: '#projects' },
    { label: 'Stack', href: '#stack' },
    { label: 'Experience', href: '#experience' },
    { label: 'Credentials', href: '#credentials' },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 rounded-full glass-surface hairline transition-all duration-300 ${
          scrolled ? 'shadow-pill' : 'shadow-soft'
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <span className="w-7 h-7 rounded-full bg-apple-ink text-white dark:bg-white dark:text-apple-ink flex items-center justify-center text-xs font-semibold tracking-tight">
            {PROFILE.initials}
          </span>
          <span className="hidden sm:inline text-sm font-semibold tracking-tight">
            Krishna Prasad
          </span>
        </a>

        <div className="hidden md:flex items-center gap-0.5 px-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 text-[13px] font-medium text-apple-muted dark:text-apple-darkMuted hover:text-apple-ink dark:hover:text-white rounded-full hover:bg-black/[0.04] dark:hover:bg-white/[0.08] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="h-4 w-px bg-black/10 dark:bg-white/15 mx-0.5 hidden md:block" />

        <button
          onClick={onOpenCompliance}
          title="Live Tech Engi / Nashedi AI compliance check"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 rounded-full transition-colors"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>0 Leaks</span>
        </button>

        <button
          onClick={() => onOpenAi()}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-medium rounded-full bg-apple-ink text-white dark:bg-white dark:text-apple-ink hover:opacity-90 active:scale-[0.98] transition-all shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
          <span>Ask AI</span>
          <kbd className="hidden lg:inline-block ml-1 px-1.5 py-0.5 text-[10px] font-mono rounded bg-white/15 dark:bg-black/10 text-white/80 dark:text-black/70">
            ⌘K
          </kbd>
        </button>

        <button
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="w-8 h-8 rounded-full flex items-center justify-center text-apple-muted dark:text-apple-darkMuted hover:text-apple-ink dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </nav>
    </header>
  );
}
