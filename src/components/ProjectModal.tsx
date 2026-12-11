import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisuals } from './ProjectVisuals';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0614]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#B026FF]/45 bg-white p-6 shadow-[0_0_45px_-10px_rgba(176,38,255,0.45)] sm:p-7 dark:border-[#D946EF]/45 dark:bg-[#170B24] dark:shadow-[0_0_50px_-8px_rgba(217,70,239,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-md border border-[#C026D3]/35 bg-[#D946EF]/12 px-2.5 py-1 font-mono text-xs font-medium text-[#7C1DF2] dark:border-[#E879F9]/40 dark:bg-[#D946EF]/15 dark:text-[#E879F9]">
              {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-2.5 font-display text-2xl font-bold text-[#220D33] dark:text-[#FAF5FF]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DFCCF5] text-[#573B70] transition-colors hover:border-[#B026FF]/60 hover:text-[#7C1DF2] dark:border-[#3A1959] dark:text-[#CFB8E8] dark:hover:border-[#D946EF]/75 dark:hover:text-[#E879F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#573B70] dark:text-[#CFB8E8]">
          {project.summary}
        </p>

        <div className="mt-5">
          <ProjectVisuals type={project.visualType} />
        </div>

        <div className="mt-6">
          <h4 className="font-mono text-xs font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
            Implementation Scope
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9333EA] dark:text-[#E879F9]" />
                <span className="text-sm leading-relaxed text-[#573B70] dark:text-[#CFB8E8]">
                  {detail}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="font-mono text-xs font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
            Tracked KPIs &amp; Analytical Drivers
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.metricsOrDrivers.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-[#C026D3]/45 bg-[#D946EF]/12 px-2.5 py-1 font-mono text-xs text-[#7C1DF2] dark:border-[#E879F9]/45 dark:bg-[#D946EF]/15 dark:text-[#F5D0FE]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DFCCF5] pt-5 dark:border-[#3A1959]">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#DFCCF5] bg-[#F2E9FF]/75 px-2.5 py-1 font-mono text-xs text-[#220D33] dark:border-[#3A1959] dark:bg-[#10071A] dark:text-[#FAF5FF]"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="uv-glow inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7C1DF2] via-[#9D17FF] to-[#C026D3] px-4 py-2 text-xs font-medium text-white transition-all hover:brightness-110 dark:from-[#8B1CF6] dark:via-[#B026FF] dark:to-[#D946EF]"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
