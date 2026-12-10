import { Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-[#E6E4DD] py-16 dark:border-[#262930] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          label="Experience"
          title="Professional experience"
          description="Practical software engineering experience delivering enterprise-oriented software in an industrial environment."
        />

        <div className="space-y-8">
          {portfolioData.experience.map((exp) => (
            <article
              key={exp.id}
              className="rounded-xl border border-[#E6E4DD] bg-white p-6 dark:border-[#262930] dark:bg-[#16181C] sm:p-8"
            >
              <div className="flex flex-col gap-4 border-b border-[#E6E4DD] pb-6 dark:border-[#262930] md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#14533C]/10 px-3 py-1 font-mono text-xs font-medium text-[#14533C] dark:bg-[#5EC295]/15 dark:text-[#5EC295]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {exp.type}
                  </div>
                  <h3 className="text-xl font-semibold text-[#141413] dark:text-[#F3F2EE] sm:text-2xl">
                    {exp.role}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#57554E] dark:text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#141413] dark:text-[#F3F2EE]">
                      <Building2 className="h-4 w-4 text-[#14533C] dark:text-[#5EC295]" />
                      {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <div className="rounded-lg border border-[#E6E4DD] bg-[#FAF9F6] px-4 py-2.5 dark:border-[#262930] dark:bg-[#0E0F11]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
                    Primary Project
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#141413] dark:text-[#F3F2EE]">
                    {exp.projectTitle}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="text-base leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
                    {exp.summary}
                  </p>

                  <h4 className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
                    Key Engineering Contributions
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {exp.contributions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#141413] dark:text-[#E5E4DE]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14533C] dark:bg-[#5EC295]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6 lg:col-span-4">
                  <div className="rounded-lg bg-[#F2F0EA] p-4 dark:bg-[#1E2126]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14533C] dark:text-[#5EC295]">
                      Professional Outcome
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
                      {exp.outcome}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
                      Core Stack Used
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#E6E4DD] bg-[#FAF9F6] px-2.5 py-1 font-mono text-xs text-[#141413] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#E5E4DE]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
