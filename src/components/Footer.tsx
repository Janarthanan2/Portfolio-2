import { ArrowUp, Download } from 'lucide-react';
import { profile } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#DFCCF5] bg-white/65 py-8 dark:border-[#3A1959] dark:bg-[#170B24]/55">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="font-display text-sm font-semibold text-[#220D33] dark:text-[#FAF5FF]">
            {profile.name}
          </div>
          <div className="mt-0.5 font-mono text-xs text-[#573B70] dark:text-[#CFB8E8]">
            {profile.role} · Built from verified resume data
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#573B70] dark:text-[#CFB8E8]">
          <a
            href={profile.resumePath}
            download={profile.resumeFilename}
            className="inline-flex items-center gap-1.5 font-medium text-[#7C1DF2] hover:underline dark:text-[#E879F9]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume (.docx)</span>
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-lg border border-[#DFCCF5] bg-white px-3 py-1.5 font-mono text-[11px] text-[#220D33] transition-colors hover:border-[#B026FF]/60 hover:text-[#7C1DF2] dark:border-[#3A1959] dark:bg-[#170B24] dark:text-[#FAF5FF] dark:hover:border-[#D946EF]/75 dark:hover:text-[#E879F9]"
          >
            <ArrowUp className="h-3 w-3" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
