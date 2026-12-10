import type { ReactNode } from 'react';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  aside?: ReactNode;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  aside,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 border-b border-[#E6E4DD] pb-6 dark:border-[#262930] sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <div className="mb-2 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#14533C] dark:text-[#5EC295]">
          <span>{index}</span>
          <span aria-hidden="true" className="text-[#A8A49B] dark:text-[#4B505C]">
            /
          </span>
          <span>{label}</span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#141413] dark:text-[#F3F2EE] sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-2.5 text-base leading-relaxed text-[#57554E] dark:text-[#A1A1AA]">
            {description}
          </p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
