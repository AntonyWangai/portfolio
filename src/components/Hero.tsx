import { ArrowRight, Download, FileText, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface HeroProps {
  onOpenCvModal: () => void;
}

export function Hero({ onOpenCvModal }: HeroProps) {
  const { identity, links } = portfolioData;

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E6E4DD] bg-white px-3.5 py-1.5 text-xs font-medium text-[#57554E] dark:border-[#262930] dark:bg-[#16181C] dark:text-[#A1A1AA]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#14533C] dark:bg-[#5EC295]" />
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {identity.location}
            </span>
            <span aria-hidden="true" className="text-[#C8C4B8] dark:text-[#3A3E48]">
              ·
            </span>
            <span>Open to international opportunities</span>
          </div>

          <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-[#14533C] dark:text-[#5EC295]">
            {identity.role}
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-[#141413] dark:text-[#F3F2EE] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            {identity.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#57554E] dark:text-[#A1A1AA] sm:text-lg">
            {identity.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#141413] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#2C2C2A] dark:bg-[#F3F2EE] dark:text-[#0E0F11] dark:hover:bg-[#E2E0D8]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4" />
            </a>

            {links.cvUrl ? (
              <a
                href={links.cvUrl}
                download="Antony-Wangai-CV.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-[#E6E4DD] bg-white px-4 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:border-[#141413]/40 dark:border-[#262930] dark:bg-[#16181C] dark:text-[#F3F2EE] dark:hover:border-[#F3F2EE]/40"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-2 rounded-md border border-[#E6E4DD] bg-white px-4 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:border-[#141413]/40 dark:border-[#262930] dark:bg-[#16181C] dark:text-[#F3F2EE] dark:hover:border-[#F3F2EE]/40"
              >
                <FileText className="h-4 w-4" />
                View CV Summary
              </button>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md px-3.5 py-2.5 text-sm font-medium text-[#57554E] transition-colors hover:text-[#141413] dark:text-[#A1A1AA] dark:hover:text-[#F3F2EE]"
            >
              <Mail className="h-4 w-4" />
              Get In Touch
            </a>
          </div>
        </div>

        <aside
          aria-label="Engineering profile snapshot"
          className="rounded-xl border border-[#E6E4DD] bg-white p-6 dark:border-[#262930] dark:bg-[#16181C] lg:col-span-5"
        >
          <div className="mb-5 flex items-center gap-4 border-b border-[#E6E4DD] pb-5 dark:border-[#262930]">
            {identity.photoUrl ? (
              <img
                src={identity.photoUrl}
                alt={`Portrait of ${identity.fullName}`}
                className="h-20 w-20 shrink-0 rounded-xl border border-[#E6E4DD] object-cover object-[50%_18%] dark:border-[#262930]"
              />
            ) : null}
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#14533C] dark:text-[#5EC295]">
                Engineering Snapshot
              </p>
              <p className="mt-1 truncate text-lg font-semibold text-[#141413] dark:text-[#F3F2EE]">
                {identity.fullName}
              </p>
              <p className="mt-0.5 text-xs text-[#57554E] dark:text-[#A1A1AA]">
                {identity.specialization}
              </p>
            </div>
          </div>

          <dl className="divide-y divide-[#E6E4DD] dark:divide-[#262930]">
            {identity.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
              >
                <dt className="font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]">
                  {fact.label}
                </dt>
                <dd className="text-right text-sm font-medium text-[#141413] dark:text-[#F3F2EE]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 rounded-lg bg-[#F2F0EA] p-4 dark:bg-[#1E2126]">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14533C] dark:text-[#5EC295]">
              Focus Areas
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
              Enterprise .NET systems, REST APIs, database-backed workflows, fintech
              platforms, and industrial software integration.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
