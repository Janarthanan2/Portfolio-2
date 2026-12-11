import { useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeSection: string;
}

const navLinks = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFCCF5]/90 bg-[#F8F4FF]/88 backdrop-blur-md dark:border-[#3A1959]/90 dark:bg-[#0D0614]/88">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-mono text-base font-medium tracking-tight text-[#220D33] transition-colors hover:text-[#7C1DF2] dark:text-[#FAF5FF] dark:hover:text-[#E879F9]"
        >
          <span className="uv-glow-sm inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#7C1DF2] to-[#D946EF] text-xs font-semibold text-white">
            JV
          </span>
          <span>{profile.monogram}</span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#9D17FF]/12 text-[#7C1DF2] dark:bg-[#D946EF]/18 dark:text-[#E879F9]'
                    : 'text-[#573B70] hover:bg-[#9D17FF]/8 hover:text-[#220D33] dark:text-[#CFB8E8] dark:hover:bg-white/5 dark:hover:text-[#FAF5FF]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFCCF5] bg-white text-[#573B70] transition-colors hover:border-[#B026FF]/60 hover:text-[#7C1DF2] dark:border-[#3A1959] dark:bg-[#170B24] dark:text-[#CFB8E8] dark:hover:border-[#D946EF]/75 dark:hover:text-[#E879F9]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={profile.resumePath}
            download={profile.resumeFilename}
            className="uv-glow hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7C1DF2] via-[#9D17FF] to-[#C026D3] px-3.5 py-2 text-xs font-medium text-white transition-all hover:brightness-110 sm:inline-flex dark:from-[#8B1CF6] dark:via-[#B026FF] dark:to-[#D946EF]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFCCF5] bg-white text-[#220D33] md:hidden dark:border-[#3A1959] dark:bg-[#170B24] dark:text-[#FAF5FF]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DFCCF5] bg-[#F8F4FF] px-4 py-3 md:hidden dark:border-[#3A1959] dark:bg-[#0D0614]">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#573B70] transition-colors hover:bg-[#9D17FF]/8 hover:text-[#220D33] dark:text-[#CFB8E8] dark:hover:bg-white/5 dark:hover:text-[#FAF5FF]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.resumePath}
              download={profile.resumeFilename}
              onClick={() => setMobileOpen(false)}
              className="uv-glow mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7C1DF2] via-[#9D17FF] to-[#C026D3] px-4 py-2.5 text-sm font-medium text-white dark:from-[#8B1CF6] dark:via-[#B026FF] dark:to-[#D946EF]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (.docx)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
