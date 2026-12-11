import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/portfolioData';

export function EducationAndCerts() {
  return (
    <section
      id="education"
      className="border-y border-[#DFCCF5] bg-white/65 py-16 sm:py-20 dark:border-[#3A1959] dark:bg-[#170B24]/55"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-mono text-xs font-medium tracking-wider text-[#9333EA] uppercase dark:text-[#E879F9]">
            04 / Credentials
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#220D33] dark:text-[#FAF5FF]">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
              <GraduationCap className="h-4 w-4 text-[#7C1DF2] dark:text-[#E879F9]" />
              <span>Academic Background</span>
            </div>

            <div className="relative mt-4 space-y-5 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-px before:bg-[#DFCCF5] dark:before:bg-[#3A1959]">
              {education.map((edu) => (
                <div key={edu.institution} className="relative pl-9">
                  <span className="absolute top-6 left-1.5 h-3 w-3 rounded-full border-2 border-[#9D17FF] bg-[#F8F4FF] shadow-[0_0_10px_rgba(157,23,255,0.5)] dark:border-[#E879F9] dark:bg-[#0D0614] dark:shadow-[0_0_10px_rgba(232,121,249,0.6)]" />
                  <div className="uv-card-hover rounded-2xl border border-[#DFCCF5] bg-white p-5 shadow-2xs hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[#7C1DF2] dark:text-[#E879F9]">
                        {edu.period}
                      </span>
                      <span className="text-xs text-[#573B70] dark:text-[#CFB8E8]">
                        {edu.highlight}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold text-[#220D33] dark:text-[#FAF5FF]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm text-[#573B70] dark:text-[#CFB8E8]">{edu.degree}</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {edu.scores.map((score) => (
                        <span
                          key={score}
                          className="uv-glow-sm rounded-lg border border-[#C026D3]/45 bg-[#D946EF]/12 px-2.5 py-1 font-mono text-xs font-medium text-[#7C1DF2] dark:border-[#E879F9]/45 dark:bg-[#D946EF]/15 dark:text-[#F5D0FE]"
                        >
                          {score}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Grid */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
              <Award className="h-4 w-4 text-[#7C1DF2] dark:text-[#E879F9]" />
              <span>Certifications</span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="uv-card-hover flex flex-col justify-between rounded-2xl border border-[#DFCCF5] bg-white p-5 shadow-2xs hover:-translate-y-0.5 hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md border border-[#C026D3]/35 bg-[#D946EF]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#7C1DF2] dark:border-[#E879F9]/40 dark:bg-[#D946EF]/15 dark:text-[#E879F9]">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[10px] text-[#573B70] dark:text-[#CFB8E8]">
                        {cert.tag}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-base font-semibold text-[#220D33] dark:text-[#FAF5FF]">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#573B70] dark:text-[#CFB8E8]">
                    {cert.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
