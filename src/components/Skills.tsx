import { useState } from 'react';
import { Search } from 'lucide-react';
import { skillCategories, type SkillGroupFilter } from '../data/portfolioData';

const groupTabs: SkillGroupFilter[] = [
  'All',
  'AI & ML',
  'Data & BI',
  'Engineering & Cloud',
  'CS & Soft Skills',
];

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<SkillGroupFilter>('All');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = skillCategories
    .filter((category) => activeGroup === 'All' || category.group === activeGroup)
    .map((category) => {
      if (!normalizedQuery) return category;
      const matchingItems = category.items.filter((item) =>
        item.toLowerCase().includes(normalizedQuery),
      );
      if (category.name.toLowerCase().includes(normalizedQuery)) {
        return category;
      }
      return { ...category, items: matchingItems };
    })
    .filter((category) => category.items.length > 0);

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-medium tracking-wider text-[#9333EA] uppercase dark:text-[#E879F9]">
              03 / Technical Matrix
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#220D33] dark:text-[#FAF5FF]">
              Skills &amp; Capabilities
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#573B70] dark:text-[#CFB8E8]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter skills (e.g. Power BI, PyTorch)..."
                aria-label="Filter skills by keyword"
                className="w-full rounded-xl border border-[#DFCCF5] bg-white py-2 pr-3 pl-8 text-xs text-[#220D33] placeholder:text-[#573B70]/70 focus:border-[#9D17FF] focus:shadow-[0_0_0_3px_rgba(157,23,255,0.15)] focus:outline-none sm:w-64 dark:border-[#3A1959] dark:bg-[#170B24] dark:text-[#FAF5FF] dark:placeholder:text-[#CFB8E8]/70 dark:focus:border-[#E879F9] dark:focus:shadow-[0_0_0_3px_rgba(232,121,249,0.2)]"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {groupTabs.map((tab) => {
            const active = activeGroup === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveGroup(tab)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'uv-glow-sm border-transparent bg-gradient-to-r from-[#7C1DF2] via-[#9D17FF] to-[#C026D3] text-white dark:from-[#8B1CF6] dark:via-[#B026FF] dark:to-[#D946EF]'
                    : 'border-[#DFCCF5] bg-white text-[#573B70] hover:border-[#B026FF]/60 hover:text-[#7C1DF2] dark:border-[#3A1959] dark:bg-[#170B24] dark:text-[#CFB8E8] dark:hover:border-[#D946EF]/75 dark:hover:text-[#E879F9]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {filteredCategories.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#DFCCF5] bg-white/65 p-8 text-center text-sm text-[#573B70] dark:border-[#3A1959] dark:bg-[#170B24]/60 dark:text-[#CFB8E8]">
            No skills matched “{query}”. Try clearing the filter.
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="uv-card-hover rounded-2xl border border-[#DFCCF5] bg-white p-5 shadow-2xs hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-[#220D33] dark:text-[#FAF5FF]">
                    {category.name}
                  </h3>
                  <span className="rounded-md border border-[#C026D3]/35 bg-[#D946EF]/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#7C1DF2] dark:border-[#E879F9]/40 dark:bg-[#D946EF]/15 dark:text-[#E879F9]">
                    {category.items.length}
                  </span>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#DFCCF5] bg-[#F2E9FF]/75 px-2.5 py-1 font-mono text-[11px] text-[#220D33] dark:border-[#3A1959] dark:bg-[#10071A] dark:text-[#FAF5FF]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
