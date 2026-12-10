import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolio';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E4DD]/90 bg-[#FAF9F6]/90 backdrop-blur-md print:hidden dark:border-[#262930]/90 dark:bg-[#0E0F11]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-[#141413] dark:text-[#F3F2EE]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E6E4DD] bg-white font-mono text-xs font-medium text-[#14533C] transition-colors group-hover:border-[#14533C] dark:border-[#262930] dark:bg-[#16181C] dark:text-[#5EC295] dark:group-hover:border-[#5EC295]">
            {portfolioData.identity.initials}
          </span>
          <span>{portfolioData.identity.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#57554E] transition-colors hover:text-[#141413] dark:text-[#A1A1AA] dark:hover:text-[#F3F2EE]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E6E4DD] bg-white text-[#57554E] transition-colors hover:border-[#141413]/30 hover:text-[#141413] dark:border-[#262930] dark:bg-[#16181C] dark:text-[#A1A1AA] dark:hover:border-[#F3F2EE]/30 dark:hover:text-[#F3F2EE]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E6E4DD] bg-white text-[#57554E] transition-colors hover:text-[#141413] md:hidden dark:border-[#262930] dark:bg-[#16181C] dark:text-[#A1A1AA] dark:hover:text-[#F3F2EE]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E6E4DD] bg-[#FAF9F6] px-5 py-4 md:hidden dark:border-[#262930] dark:bg-[#0E0F11]"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-[#57554E] transition-colors hover:bg-[#F2F0EA] hover:text-[#141413] dark:text-[#A1A1AA] dark:hover:bg-[#16181C] dark:hover:text-[#F3F2EE]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
