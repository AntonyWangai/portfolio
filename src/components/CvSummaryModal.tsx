import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { portfolioData } from '../data/portfolio';

interface CvSummaryModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvSummaryModal({ open, onClose }: CvSummaryModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const { identity, experience, education, skillGroups, achievements, links } = portfolioData;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-in max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#E6E4DD] bg-white p-6 shadow-2xl print:max-h-none print:border-none print:shadow-none dark:border-[#262930] dark:bg-[#121417] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6E4DD] pb-5 dark:border-[#262930]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#14533C] dark:text-[#5EC295]">
              Curriculum Vitae Summary
            </p>
            <h3
              id="cv-modal-title"
              className="mt-1 text-2xl font-semibold text-[#141413] dark:text-[#F3F2EE]"
            >
              {identity.fullName}
            </h3>
            <p className="mt-1 text-sm text-[#57554E] dark:text-[#A1A1AA]">
              {identity.role} · {identity.location}
              {links.email ? ` · ${links.email}` : ''}
              {links.phone ? ` · ${links.phone}` : ''}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 print:hidden">
            {links.cvUrl ? (
              <a
                href={links.cvUrl}
                download="Antony-Wangai-CV.pdf"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#141413] px-3 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#2C2C2A] dark:bg-[#F3F2EE] dark:text-[#0E0F11]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E6E4DD] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#141413] transition-colors hover:border-[#14533C]/50 dark:border-[#262930] dark:bg-[#16181C] dark:text-[#F3F2EE]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV summary"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E6E4DD] bg-[#FAF9F6] text-[#57554E] dark:border-[#262930] dark:bg-[#16181C] dark:text-[#A1A1AA]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6 text-sm">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
              Profile
            </h4>
            <p className="mt-2 leading-relaxed text-[#141413] dark:text-[#E5E4DE]">
              {identity.intro}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
              Experience
            </h4>
            {experience.map((exp) => (
              <div key={exp.id} className="mt-2">
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#141413] dark:text-[#F3F2EE]">
                  <span>
                    {exp.role} — {exp.company} ({exp.location})
                  </span>
                  <span className="font-mono text-xs font-normal text-[#57554E] dark:text-[#A1A1AA]">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[#57554E] dark:text-[#A1A1AA]">
                  {exp.contributions.slice(0, 4).map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
              Education
            </h4>
            <div className="mt-2 space-y-2.5">
              {education.map((edu) => (
                <div key={edu.id} className="flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#141413] dark:text-[#F3F2EE]">
                      {edu.institution}
                    </p>
                    <p className="text-[#57554E] dark:text-[#A1A1AA]">
                      {edu.degree} · {edu.status}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
                Core Technical Stack
              </h4>
              <p className="mt-2 leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
                {skillGroups
                  .slice(0, 4)
                  .flatMap((g) => g.items)
                  .join(' · ')}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
                Languages &amp; Recognition
              </h4>
              <ul className="mt-2 space-y-1 text-[#57554E] dark:text-[#A1A1AA]">
                {identity.languages.map((l) => (
                  <li key={l.name}>
                    {l.name}: {l.level}
                  </li>
                ))}
                <li>{achievements[0]?.title}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
