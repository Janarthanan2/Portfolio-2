import { useState } from 'react';
import { ArrowUpRight, BarChart3, BrainCircuit } from 'lucide-react';
import { projects, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectVisuals } from './ProjectVisuals';
import { ProjectModal } from './ProjectModal';

type FilterOption = 'All' | ProjectCategory;

const filterOptions: FilterOption[] = ['All', 'Power BI & Analytics', 'Machine Learning'];

export function Projects() {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="border-y border-[#DFCCF5] bg-white/65 py-16 sm:py-20 dark:border-[#3A1959] dark:bg-[#170B24]/55"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-medium tracking-wider text-[#9333EA] uppercase dark:text-[#E879F9]">
              02 / Projects
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#220D33] dark:text-[#FAF5FF]">
              Analytics &amp; Predictive Modeling Work
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#DFCCF5] bg-[#F2E9FF] p-1 dark:border-[#3A1959] dark:bg-[#10071A]"
          >
            {filterOptions.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'uv-glow-sm bg-gradient-to-r from-[#7C1DF2] via-[#9D17FF] to-[#C026D3] text-white dark:from-[#8B1CF6] dark:via-[#B026FF] dark:to-[#D946EF]'
                      : 'text-[#573B70] hover:text-[#7C1DF2] dark:text-[#CFB8E8] dark:hover:text-[#E879F9]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const isMl = project.category === 'Machine Learning';
            return (
              <article
                key={project.id}
                className="uv-card-hover flex flex-col justify-between rounded-2xl border border-[#DFCCF5] bg-white p-6 shadow-xs hover:-translate-y-0.5 hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#C026D3]/35 bg-[#D946EF]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-[#7C1DF2] dark:border-[#E879F9]/40 dark:bg-[#D946EF]/15 dark:text-[#E879F9]">
                      {isMl ? (
                        <BrainCircuit className="h-3.5 w-3.5" />
                      ) : (
                        <BarChart3 className="h-3.5 w-3.5" />
                      )}
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#220D33] dark:text-[#FAF5FF]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#573B70] dark:text-[#CFB8E8]">
                    {project.summary}
                  </p>

                  <div className="mt-4">
                    <ProjectVisuals type={project.visualType} />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#DFCCF5] bg-[#F2E9FF]/75 px-2 py-0.5 font-mono text-[11px] text-[#573B70] dark:border-[#3A1959] dark:bg-[#10071A] dark:text-[#CFB8E8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#DFCCF5] pt-4 dark:border-[#3A1959]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C1DF2] transition-colors hover:underline dark:text-[#E879F9]"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-[#573B70] transition-colors hover:text-[#7C1DF2] dark:text-[#CFB8E8] dark:hover:text-[#E879F9]"
                  >
                    GitHub →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
