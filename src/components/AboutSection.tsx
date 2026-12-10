import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const { about, identity } = portfolioData;

  return (
    <section
      id="about"
      className="border-t border-[#E6E4DD] py-16 dark:border-[#262930] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          label="About"
          title={about.heading}
          description={about.lead}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 text-base leading-relaxed text-[#57554E] dark:text-[#A1A1AA] lg:col-span-7">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="mt-6 flex flex-wrap gap-3 pt-2">
              {identity.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-md border border-[#E6E4DD] bg-white px-3.5 py-2 text-sm dark:border-[#262930] dark:bg-[#16181C]"
                >
                  <span className="font-medium text-[#141413] dark:text-[#F3F2EE]">
                    {lang.name}
                  </span>
                  <span className="mx-2 text-[#C8C4B8] dark:text-[#3A3E48]">·</span>
                  <span className="text-[#57554E] dark:text-[#A1A1AA]">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {about.strengths.map((strength) => (
              <div
                key={strength.title}
                className="rounded-lg border border-[#E6E4DD] bg-white p-4 dark:border-[#262930] dark:bg-[#16181C]"
              >
                <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F3F2EE]">
                  {strength.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
                  {strength.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
