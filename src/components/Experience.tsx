import { useState } from 'react';
import { Briefcase, Calendar, CheckCircle2, Cpu } from 'lucide-react';
import { experience } from '../data/portfolioData';

export function Experience() {
  const [selectedStageId, setSelectedStageId] = useState(experience.pipelineStages[0].id);
  const activeStage =
    experience.pipelineStages.find((stage) => stage.id === selectedStageId) ??
    experience.pipelineStages[0];

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-medium tracking-wider text-[#9333EA] uppercase dark:text-[#E879F9]">
              01 / Experience
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#220D33] dark:text-[#FAF5FF]">
              Applied Machine Learning Internship
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#573B70] dark:text-[#CFB8E8]">
            End-to-end NLP modeling on financial transaction data—from data cleaning and augmentation
            to fine-tuned transformer evaluation.
          </p>
        </div>

        <div className="uv-card-hover mt-8 rounded-2xl border border-[#DFCCF5] bg-white p-6 shadow-xs hover:border-[#B026FF]/60 sm:p-8 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DFCCF5] pb-6 md:flex-row md:items-center dark:border-[#3A1959]">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#C026D3]/35 bg-[#D946EF]/12 px-3 py-1 text-xs font-semibold text-[#7C1DF2] dark:border-[#E879F9]/40 dark:bg-[#D946EF]/15 dark:text-[#E879F9]">
                  <Briefcase className="h-3.5 w-3.5" />
                  {experience.role}
                </span>
                <span className="font-mono text-xs text-[#573B70] dark:text-[#CFB8E8]">
                  @ {experience.company}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#220D33] sm:text-2xl dark:text-[#FAF5FF]">
                {experience.projectTitle}
              </h3>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-lg border border-[#DFCCF5] bg-[#F2E9FF] px-3 py-1.5 font-mono text-xs text-[#573B70] md:self-auto dark:border-[#3A1959] dark:bg-[#10071A] dark:text-[#CFB8E8]">
              <Calendar className="h-3.5 w-3.5 text-[#7C1DF2] dark:text-[#E879F9]" />
              <span>{experience.period}</span>
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            {/* Highlights & Stack */}
            <div className="lg:col-span-6">
              <h4 className="font-mono text-xs font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
                Key Deliverables
              </h4>
              <ul className="mt-4 space-y-4">
                {experience.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9333EA] dark:text-[#E879F9]" />
                    <span className="text-sm leading-relaxed text-[#573B70] dark:text-[#CFB8E8]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
                  Core Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {experience.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#DFCCF5] bg-[#F2E9FF]/75 px-2.5 py-1 font-mono text-xs text-[#220D33] dark:border-[#3A1959] dark:bg-[#10071A] dark:text-[#FAF5FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive 4-stage NLP Pipeline Explorer */}
            <div className="rounded-xl border border-[#DFCCF5] bg-[#F2E9FF]/65 p-5 lg:col-span-6 dark:border-[#3A1959] dark:bg-[#10071A]/80">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#220D33] dark:text-[#FAF5FF]">
                  <Cpu className="h-3.5 w-3.5 text-[#7C1DF2] dark:text-[#E879F9]" />
                  Interactive NLP Pipeline Explorer
                </span>
                <span className="font-mono text-[11px] text-[#573B70] dark:text-[#CFB8E8]">
                  Select a stage
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {experience.pipelineStages.map((stage) => {
                  const isSelected = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                        isSelected
                          ? 'uv-glow border-transparent bg-gradient-to-r from-[#7C1DF2] via-[#9D17FF] to-[#C026D3] text-white dark:from-[#8B1CF6] dark:via-[#B026FF] dark:to-[#D946EF]'
                          : 'border-[#DFCCF5] bg-white text-[#573B70] hover:border-[#B026FF]/60 hover:text-[#220D33] dark:border-[#3A1959] dark:bg-[#170B24] dark:text-[#CFB8E8] dark:hover:border-[#D946EF]/75 dark:hover:text-[#FAF5FF]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-medium opacity-85">
                          STAGE {stage.step}
                        </span>
                        <span
                          className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'border border-[#C026D3]/35 bg-[#D946EF]/10 text-[#7C1DF2] dark:border-[#E879F9]/35 dark:bg-[#D946EF]/15 dark:text-[#F5D0FE]'
                          }`}
                        >
                          {stage.badgeLabel}
                        </span>
                      </div>
                      <div className="mt-1.5 text-xs leading-snug font-semibold">
                        {stage.title}
                      </div>
                      <div
                        className={`mt-0.5 font-mono text-[10px] ${
                          isSelected ? 'text-white/85' : 'text-[#573B70]/85 dark:text-[#CFB8E8]/80'
                        }`}
                      >
                        {stage.phaseLabel}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-[#DFCCF5] bg-white p-4 dark:border-[#3A1959] dark:bg-[#170B24]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#7C1DF2]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7C1DF2] dark:bg-[#D946EF]/18 dark:text-[#E879F9]">
                      STAGE {activeStage.step}
                    </span>
                    <span className="font-display text-sm font-semibold text-[#220D33] dark:text-[#FAF5FF]">
                      {activeStage.title}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-wide text-[#9333EA] uppercase dark:text-[#E879F9]">
                    PHASE: {activeStage.phaseLabel} · {activeStage.subtitle}
                  </span>
                </div>

                <div className="mt-3">
                  <div className="font-mono text-[10px] font-medium tracking-wider text-[#573B70]/85 uppercase dark:text-[#CFB8E8]/80">
                    Overview
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#573B70] dark:text-[#CFB8E8]">
                    {activeStage.description}
                  </p>
                </div>

                <div className="mt-3.5 grid gap-3 border-t border-[#DFCCF5] pt-3 sm:grid-cols-2 dark:border-[#3A1959]">
                  <div>
                    <div className="font-mono text-[10px] font-medium tracking-wider text-[#573B70]/85 uppercase dark:text-[#CFB8E8]/80">
                      Tools &amp; Techniques
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {activeStage.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md bg-[#F2E9FF] px-2 py-0.5 font-mono text-[11px] text-[#573B70] dark:bg-[#10071A] dark:text-[#CFB8E8]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-medium tracking-wider text-[#573B70]/85 uppercase dark:text-[#CFB8E8]/80">
                      Stage Outcome
                    </div>
                    <span className="uv-glow-sm mt-1.5 inline-block rounded-md border border-[#C026D3]/45 bg-[#D946EF]/12 px-2 py-0.5 font-mono text-[11px] font-medium text-[#7C1DF2] dark:border-[#E879F9]/45 dark:bg-[#D946EF]/15 dark:text-[#F5D0FE]">
                      {activeStage.outcome}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
