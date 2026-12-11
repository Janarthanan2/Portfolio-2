import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { heroMetrics, profile } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="top"
      className="uv-hero-aura relative border-b border-[#DFCCF5] py-14 sm:py-20 lg:py-24 dark:border-[#3A1959]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: editorial intro */}
          <div className="animate-fade-up lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B026FF]/40 bg-white/90 px-3 py-1 font-mono text-xs font-medium text-[#7C1DF2] shadow-2xs dark:border-[#E879F9]/45 dark:bg-[#170B24] dark:text-[#E879F9]">
              <span className="h-2 w-2 rounded-full bg-[#D946EF] shadow-[0_0_10px_#D946EF]" />
              <span>{profile.availabilityBadge}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#220D33] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08] dark:text-[#FAF5FF]">
              {profile.name}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-[#7C1DF2] via-[#B026FF] to-[#D946EF] bg-clip-text font-display text-lg font-semibold text-transparent sm:text-xl dark:from-[#C084FC] dark:via-[#E879F9] dark:to-[#F0ABFC]">
              {profile.role} — NLP, Predictive Modeling &amp; BI Analytics
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#573B70] sm:text-[1.05rem] dark:text-[#CFB8E8]">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="uv-glow inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C1DF2] via-[#9D17FF] to-[#C026D3] px-5 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:brightness-110 dark:from-[#8B1CF6] dark:via-[#B026FF] dark:to-[#D946EF]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={profile.resumePath}
                download={profile.resumeFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-[#DFCCF5] bg-white px-5 py-3 text-sm font-medium text-[#220D33] transition-all hover:-translate-y-0.5 hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:text-[#FAF5FF] dark:hover:border-[#D946EF]/75"
              >
                <Download className="h-4 w-4 text-[#7C1DF2] dark:text-[#E879F9]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[#573B70] transition-colors hover:text-[#7C1DF2] dark:text-[#CFB8E8] dark:hover:text-[#E879F9]"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#DFCCF5] pt-6 text-sm text-[#573B70] dark:border-[#3A1959] dark:text-[#CFB8E8]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#7C1DF2] dark:hover:text-[#E879F9]"
              >
                <Github className="h-4 w-4" />
                <span className="font-mono text-xs">{profile.githubLabel}</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#7C1DF2] dark:hover:text-[#E879F9]"
              >
                <Linkedin className="h-4 w-4" />
                <span className="font-mono text-xs">{profile.linkedinLabel}</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#7C1DF2] dark:hover:text-[#E879F9]"
              >
                <Mail className="h-4 w-4" />
                <span className="font-mono text-xs">{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Right column: Verified Impact & Data-to-Insight Card */}
          <div className="animate-fade-up lg:col-span-5">
            <div className="uv-card-hover rounded-2xl border border-[#DFCCF5] bg-white p-6 shadow-sm hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75">
              <div className="flex items-center justify-between border-b border-[#DFCCF5] pb-3.5 dark:border-[#3A1959]">
                <span className="font-mono text-xs font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
                  Verified Highlights
                </span>
                <span className="uv-glow-sm rounded-md border border-[#C026D3]/45 bg-[#D946EF]/12 px-2 py-0.5 font-mono text-[11px] font-medium text-[#7C1DF2] dark:border-[#E879F9]/45 dark:bg-[#D946EF]/15 dark:text-[#F5D0FE]">
                  RESUME METRICS
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                {heroMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#DFCCF5] bg-[#F2E9FF]/75 p-4 dark:border-[#3A1959] dark:bg-[#10071A]/90"
                  >
                    <div className="uv-metric-glow font-mono text-2xl font-semibold tracking-tight text-[#7C1DF2] sm:text-[1.65rem] dark:text-[#F0ABFC]">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#220D33] dark:text-[#FAF5FF]">
                      {metric.label}
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#573B70] dark:text-[#CFB8E8]">
                      {metric.context}
                    </p>
                  </div>
                ))}
              </div>

              {/* Clean schematic data-to-insight pipeline */}
              <div className="mt-5 rounded-xl border border-[#DFCCF5] bg-[#F2E9FF]/65 p-3.5 dark:border-[#3A1959] dark:bg-[#10071A]/80">
                <div className="mb-2 font-mono text-[11px] text-[#573B70] dark:text-[#CFB8E8]">
                  CORE WORKFLOW
                </div>
                <div className="grid grid-cols-3 items-center gap-2 text-center font-mono text-[11px]">
                  <div className="rounded-lg border border-[#DFCCF5] bg-white px-2 py-2 font-medium text-[#220D33] dark:border-[#3A1959] dark:bg-[#170B24] dark:text-[#FAF5FF]">
                    Raw Data &amp; EDA
                  </div>
                  <div className="rounded-lg border border-[#9D17FF]/45 bg-[#9D17FF]/12 px-2 py-2 font-medium text-[#7C1DF2] dark:border-[#C084FC]/45 dark:bg-[#8B1CF6]/20 dark:text-[#C084FC]">
                    ML &amp; DistilBERT
                  </div>
                  <div className="uv-glow-sm rounded-lg border border-[#C026D3]/45 bg-[#D946EF]/15 px-2 py-2 font-medium text-[#7C1DF2] dark:border-[#E879F9]/50 dark:bg-[#D946EF]/20 dark:text-[#F5D0FE]">
                    Power BI Insights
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
