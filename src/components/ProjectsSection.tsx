import { ArrowRight, Code2, Lock } from 'lucide-react';
import { useState } from 'react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featuredProjects = portfolioData.projects.slice(0, 2);
  const secondaryProjects = portfolioData.projects.slice(2);

  return (
    <section
      id="projects"
      className="border-t border-[#E6E4DD] py-16 dark:border-[#262930] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          label="Projects"
          title="Selected engineering projects"
          description="Industrial enterprise software and full-stack fintech development demonstrating backend architecture, integration, and user-facing delivery."
        />

        {/* Primary Centrepieces: eXcent License Manager & SpreadCapital */}
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-[#E6E4DD] bg-white p-6 transition-colors hover:border-[#14533C]/45 dark:border-[#262930] dark:bg-[#16181C] dark:hover:border-[#5EC295]/45 sm:p-7"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14533C]/10 px-3 py-1 font-mono text-xs font-medium text-[#14533C] dark:bg-[#5EC295]/15 dark:text-[#5EC295]">
                    {project.contextType === 'professional' ? (
                      <Lock className="h-3 w-3" />
                    ) : (
                      <Code2 className="h-3 w-3" />
                    )}
                    {project.contextLabel}
                  </span>
                  <span className="font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]">
                    0{idx + 1}
                  </span>
                </div>

                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#57554E] dark:text-[#A1A1AA]">
                  {project.category}
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#141413] dark:text-[#F3F2EE]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#57554E] dark:text-[#A1A1AA] sm:text-base">
                  {project.summary}
                </p>

                {/* Concise architecture preview */}
                <div className="mt-5 space-y-2 rounded-lg border border-[#E6E4DD] bg-[#FAF9F6] p-3.5 dark:border-[#262930] dark:bg-[#0E0F11]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57554E] dark:text-[#A1A1AA]">
                    Architecture Layers
                  </p>
                  {project.architecture.map((layer) => (
                    <div
                      key={layer.layer}
                      className="flex items-baseline justify-between gap-3 text-xs"
                    >
                      <span className="font-medium text-[#141413] dark:text-[#E5E4DE]">
                        {layer.layer}
                      </span>
                      <span className="truncate font-mono text-[#14533C] dark:text-[#5EC295]">
                        {layer.tech}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E6E4DD] pt-5 dark:border-[#262930]">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#E6E4DD] bg-[#FAF9F6] px-2 py-0.5 font-mono text-xs text-[#57554E] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 7 ? (
                    <span className="rounded border border-[#E6E4DD] bg-[#FAF9F6] px-2 py-0.5 font-mono text-xs text-[#57554E] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#A1A1AA]">
                      +{project.stack.length - 7} more
                    </span>
                  ) : null}
                </div>

                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14533C] transition-colors hover:text-[#0E3A2B] dark:text-[#5EC295] dark:hover:text-[#84D8B2]"
                  >
                    Inspect Architecture &amp; Details
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {project.repoName ? (
                    <span className="font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]">
                      {project.repoName}
                    </span>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Portfolio / Web Project */}
        {secondaryProjects.length > 0 ? (
          <div className="mt-6 grid gap-6">
            {secondaryProjects.map((project, idx) => (
              <article
                key={project.id}
                className="flex flex-col justify-between gap-5 rounded-xl border border-[#E6E4DD] bg-white p-6 dark:border-[#262930] dark:bg-[#16181C] sm:flex-row sm:items-center sm:p-7"
              >
                <div className="max-w-2xl">
                  <div className="mb-2 flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]">
                      0{featuredProjects.length + idx + 1}
                    </span>
                    <span className="rounded-full border border-[#E6E4DD] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-xs text-[#57554E] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#A1A1AA]">
                      {project.contextLabel}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#141413] dark:text-[#F3F2EE]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
                    {project.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#E6E4DD] bg-[#FAF9F6] px-2 py-0.5 font-mono text-xs text-[#57554E] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#A1A1AA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-[#E6E4DD] bg-[#FAF9F6] px-4 py-2 text-sm font-medium text-[#141413] transition-colors hover:border-[#14533C]/50 dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#F3F2EE] dark:hover:border-[#5EC295]/50 sm:self-center"
                >
                  Architecture Notes
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        ) : null}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
