import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-[#E6E4DD] py-16 dark:border-[#262930] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          label="Technical Skills"
          title="Technologies I work with"
          description="Organized to distinguish my primary C#/.NET specialization from web, database, industrial tooling, and exploratory areas."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skillGroups.map((group) => {
            const isPrimary = group.id === 'backend';
            return (
              <div
                key={group.id}
                className={`flex flex-col justify-between rounded-xl border p-5 ${
                  isPrimary
                    ? 'border-[#14533C]/35 bg-white dark:border-[#5EC295]/35 dark:bg-[#16181C]'
                    : 'border-[#E6E4DD] bg-white dark:border-[#262930] dark:bg-[#16181C]'
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        isPrimary
                          ? 'bg-[#14533C]/10 text-[#14533C] dark:bg-[#5EC295]/15 dark:text-[#5EC295]'
                          : 'bg-[#F2F0EA] text-[#57554E] dark:bg-[#1E2126] dark:text-[#A1A1AA]'
                      }`}
                    >
                      {group.proficiencyLabel}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-[#141413] dark:text-[#F3F2EE]">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
                    {group.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E6E4DD] pt-4 dark:border-[#262930]">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-[#E6E4DD] bg-[#FAF9F6] px-2.5 py-1 font-mono text-xs text-[#141413] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#E5E4DE]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
