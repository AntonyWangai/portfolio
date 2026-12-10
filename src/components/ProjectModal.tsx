import { ArrowUpRight, Layers, Lock, ShieldCheck, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-in max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#E6E4DD] bg-[#FAF9F6] p-6 shadow-2xl dark:border-[#262930] dark:bg-[#121417] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6E4DD] pb-5 dark:border-[#262930]">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#14533C]/10 px-3 py-0.5 font-mono text-xs font-medium text-[#14533C] dark:bg-[#5EC295]/15 dark:text-[#5EC295]">
                {project.contextLabel}
              </span>
              <span className="font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]">
                {project.category}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="text-2xl font-semibold tracking-tight text-[#141413] dark:text-[#F3F2EE]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E6E4DD] bg-white text-[#57554E] transition-colors hover:text-[#141413] dark:border-[#262930] dark:bg-[#16181C] dark:text-[#A1A1AA] dark:hover:text-[#F3F2EE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-7">
          <div>
            <p className="text-base leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
              {project.overview}
            </p>
            {project.confidentialityNote ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#E6E4DD] bg-[#F2F0EA] p-3.5 text-xs leading-relaxed text-[#57554E] dark:border-[#262930] dark:bg-[#1A1D22] dark:text-[#A1A1AA]">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#14533C] dark:text-[#5EC295]" />
                <span>{project.confidentialityNote}</span>
              </div>
            ) : null}
          </div>

          <div>
            <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
              <Layers className="h-3.5 w-3.5 text-[#14533C] dark:text-[#5EC295]" />
              System Architecture Breakdown
            </h4>
            <div className="space-y-2.5">
              {project.architecture.map((layer) => (
                <div
                  key={layer.layer}
                  className="rounded-lg border border-[#E6E4DD] bg-white p-3.5 dark:border-[#262930] dark:bg-[#16181C]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#141413] dark:text-[#F3F2EE]">
                      {layer.layer}
                    </span>
                    <span className="font-mono text-xs text-[#14533C] dark:text-[#5EC295]">
                      {layer.tech}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#57554E] dark:text-[#A1A1AA]">
                    {layer.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="mb-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
                Key Capabilities
              </h4>
              <ul className="space-y-2">
                {project.capabilities.map((cap, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141413] dark:text-[#E5E4DE]"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#14533C] dark:text-[#5EC295]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
                Engineering Takeaways
              </h4>
              <ul className="space-y-2">
                {project.engineeringTakeaways.map((takeaway, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#57554E] dark:text-[#A1A1AA]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14533C] dark:bg-[#5EC295]"
                    />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-[#E6E4DD] pt-5 dark:border-[#262930]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#E6E4DD] bg-white px-2 py-0.5 font-mono text-xs text-[#141413] dark:border-[#262930] dark:bg-[#16181C] dark:text-[#E5E4DE]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#141413] px-3.5 py-2 text-xs font-medium text-[#FAF9F6] dark:bg-[#F3F2EE] dark:text-[#0E0F11]"
                  >
                    Repository
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : project.repoName ? (
                  <span className="rounded-md border border-[#E6E4DD] bg-white px-3 py-1.5 font-mono text-xs text-[#57554E] dark:border-[#262930] dark:bg-[#16181C] dark:text-[#A1A1AA]">
                    Repo: {project.repoName} (Private / PFE)
                  </span>
                ) : project.isCurrentSite ? (
                  <span className="rounded-md border border-[#E6E4DD] bg-white px-3 py-1.5 font-mono text-xs text-[#14533C] dark:border-[#262930] dark:bg-[#16181C] dark:text-[#5EC295]">
                    Active Site
                  </span>
                ) : (
                  <span className="rounded-md border border-dashed border-[#C8C4B8] px-3 py-1.5 font-mono text-xs text-[#57554E] dark:border-[#3A3E48] dark:text-[#A1A1AA]">
                    Repository link pending
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
