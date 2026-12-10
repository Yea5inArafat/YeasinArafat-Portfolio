import {Github, Globe, Linkedin} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

export function Footer({className = ''}: {className?: string}) {
  return (
    <footer
      className={`max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 border-t border-slate-200 dark:border-[#222223] text-center text-xs text-slate-500 dark:text-[#707070] flex flex-col sm:flex-row items-center justify-between gap-3 ${className}`}
    >
      <div className="text-xs font-medium text-slate-900 dark:text-white tracking-wide uppercase">
        {PROFILE.name}
      </div>

      <p className="text-[11px] sm:text-xs">{PROFILE.title}</p>

      <div className="flex items-center gap-4 text-xs">
        <a
          href={PROFILE.blogUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#0f766e] dark:hover:text-[#0fd6ab] flex items-center gap-1 transition-colors"
        >
          <Globe className="w-3.5 h-3.5 text-[#0f766e] dark:text-[#0fd6ab]" />
          <span>Blog</span>
        </a>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1 transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
          <span>GitHub</span>
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1 transition-colors"
        >
          <Linkedin className="w-3.5 h-3.5" />
          <span>LinkedIn</span>
        </a>
      </div>
    </footer>
  );
}
