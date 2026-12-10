import {ComponentType} from 'react';
import {Code2, GraduationCap, PenTool, Server, Wrench} from 'lucide-react';
import {DoingItem, PROFILE, WHAT_IM_DOING} from '../data/portfolioData';

const DOING_ICON_MAP: Record<
  DoingItem['icon'],
  {Icon: ComponentType<{className?: string}>; colorClass: string}
> = {
  code: {Icon: Code2, colorClass: 'text-[#b45309] dark:text-[#ffdb70]'},
  wrench: {Icon: Wrench, colorClass: 'text-[#0f766e] dark:text-[#0fd6ab]'},
  server: {Icon: Server, colorClass: 'text-[#b45309] dark:text-[#ffdb70]'},
  pen: {Icon: PenTool, colorClass: 'text-[#0f766e] dark:text-[#0fd6ab]'},
};

export function AboutSection() {
  return (
    <article className="animate-view-in space-y-[clamp(1.75rem,3vw,2.5rem)] flex-1 h-full flex flex-col justify-between min-w-0">
      <header>
        <h2 className="text-[clamp(1.5rem,3vw,1.875rem)] font-semibold text-slate-900 dark:text-white tracking-tight article-title-underline inline-block">
          About me
        </h2>
      </header>

      <section className="space-y-4 text-slate-700 dark:text-[#d6d6d6] text-[clamp(0.875rem,1.4vw,0.9375rem)] leading-relaxed font-normal">
        {PROFILE.bioParagraphs.map((paragraph, index) => (
          <p key={index} className="break-words">
            {paragraph}
          </p>
        ))}

        <div className="bg-slate-50 dark:bg-[#242426]/80 border border-slate-200 dark:border-[#383838] p-[clamp(1rem,2vw,1.25rem)] rounded-xl space-y-2.5 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 min-w-0">
            <div className="flex items-start sm:items-center gap-2 text-slate-900 dark:text-white font-medium text-[clamp(0.8125rem,1.3vw,0.875rem)] min-w-0">
              <GraduationCap className="w-4 h-4 text-[#b45309] dark:text-[#ffdb70] shrink-0 mt-0.5 sm:mt-0" />
              <a
                href={PROFILE.university.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0f766e] dark:hover:text-[#ffdb70] hover:underline transition-colors break-words"
              >
                {PROFILE.university.name}
              </a>
            </div>
            <span className="text-xs font-mono text-[#0f766e] dark:text-[#0fd6ab] shrink-0">
              {PROFILE.university.batch}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600 dark:text-[#a0a0a0]">
            <a
              href={PROFILE.university.departmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0f766e] dark:hover:text-[#ffdb70] hover:underline transition-colors"
            >
              {PROFILE.university.department}
            </a>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span>Based in {PROFILE.location}</span>
          </div>
        </div>
      </section>

      <section className="min-w-0 flex-1 flex flex-col justify-between">
        <h3 className="text-[clamp(1.15rem,2.2vw,1.5rem)] font-semibold text-slate-900 dark:text-white tracking-tight mb-[clamp(0.875rem,1.8vw,1.25rem)]">
          What I'm doing
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-[clamp(0.875rem,1.8vw,1.25rem)] flex-1">
          {WHAT_IM_DOING.map((item) => {
            const {Icon, colorClass} = DOING_ICON_MAP[item.icon];
            return (
              <div
                key={item.id}
                className="card-surface rounded-[18px] p-[clamp(0.95rem,1.8vw,1.4rem)] flex flex-col justify-center min-w-0 h-full"
              >
                <div className="flex items-start gap-3.5 w-full">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#2a2a2c] border border-slate-200 dark:border-[#383838] flex items-center justify-center shrink-0">
                    <Icon className={`w-5 h-5 ${colorClass}`} />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h4 className="text-slate-900 dark:text-white text-[clamp(0.875rem,1.4vw,1rem)] font-medium tracking-tight leading-snug break-words">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 dark:text-[#a0a0a0] text-[clamp(0.75rem,1.15vw,0.8125rem)] leading-relaxed break-words">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </article>
  );
}
