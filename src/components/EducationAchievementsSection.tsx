import { Award, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function EducationAchievementsSection() {
  return (
    <section
      id="education"
      className="border-t border-[#E6E4DD] py-16 dark:border-[#262930] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          label="Education & Milestones"
          title="Academic foundation & international experience"
          description="Computer Science education across Kenya and France, complemented by scholarship recognition and community engagement."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education Timeline */}
          <div className="space-y-5 lg:col-span-7">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
              <GraduationCap className="h-4 w-4 text-[#14533C] dark:text-[#5EC295]" />
              Education
            </h3>

            <div className="space-y-4">
              {portfolioData.education.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-xl border border-[#E6E4DD] bg-white p-5 dark:border-[#262930] dark:bg-[#16181C] sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-semibold text-[#141413] dark:text-[#F3F2EE]">
                        {edu.institution}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-[#14533C] dark:text-[#5EC295]">
                        {edu.degree}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]">
                      {edu.period}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#57554E] dark:text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {edu.location}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#141413] dark:text-[#E5E4DE]">
                      {edu.status}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-[#E6E4DD] pt-3.5 dark:border-[#262930]">
                    {edu.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#57554E] dark:text-[#A1A1AA]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#14533C] dark:bg-[#5EC295]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Achievements & International Exposure */}
          <div className="space-y-5 lg:col-span-5">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
              <Award className="h-4 w-4 text-[#14533C] dark:text-[#5EC295]" />
              Achievements &amp; International Exposure
            </h3>

            <div className="space-y-4">
              {portfolioData.achievements.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E6E4DD] bg-white p-5 dark:border-[#262930] dark:bg-[#16181C]"
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#14533C] dark:text-[#5EC295]">
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#57554E] dark:text-[#A1A1AA]">
                      {item.context}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-[#141413] dark:text-[#F3F2EE]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
                    {item.description}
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
