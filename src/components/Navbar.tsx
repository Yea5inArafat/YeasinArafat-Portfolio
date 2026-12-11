import {TabId} from '../data/portfolioData';

interface NavbarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  variant: 'desktop' | 'mobile';
}

const TABS: {id: TabId; label: string}[] = [
  {id: 'about', label: 'About'},
  {id: 'skills', label: 'Skills'},
  {id: 'project', label: 'Project'},
];

export function Navbar({activeTab, onTabChange, variant}: NavbarProps) {
  return (
    <>
      {variant === 'desktop' && (
        <nav
          aria-label="Main Navigation Desktop"
          className="hidden md:flex items-center absolute top-0 right-0 z-20 bg-slate-100/90 dark:bg-[#282829]/85 backdrop-blur-md border-b border-l border-slate-200 dark:border-[#383838] rounded-bl-[20px] rounded-tr-[20px] px-[clamp(1.25rem,2.5vw,1.75rem)] py-3.5 shadow-xs overflow-hidden max-w-full"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#1c1917]/80 via-[#27272a]/50 dark:from-[#f5f5f4]/80 dark:via-[#e7e5e4]/50 to-transparent pointer-events-none"
          />
          <ul className="flex items-center gap-[clamp(1.25rem,2.2vw,2rem)]">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`text-[clamp(0.8125rem,1.3vw,0.9375rem)] font-medium transition-colors duration-200 cursor-pointer relative py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1917] dark:focus-visible:ring-[#f5f5f4] rounded-xs ${
                      isActive
                        ? 'text-[#1c1917] dark:text-[#f5f5f4] font-semibold'
                        : 'text-slate-600 dark:text-[#d6d6d6]/75 hover:text-[#1c1917] dark:hover:text-[#f5f5f4]'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1c1917] dark:bg-[#f5f5f4] rounded-full"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {variant === 'mobile' && (
        <nav
          aria-label="Main Navigation Mobile"
          className="md:hidden shrink-0 w-full bg-white dark:bg-[#1e1e1f] border border-[#cbd5e1] dark:border-[#383838] rounded-2xl p-1 shadow-sm"
        >
          <ul className="grid grid-cols-3 gap-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full py-2 px-2 text-center text-xs font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1917] dark:focus-visible:ring-[#f5f5f4] ${
                      isActive
                        ? 'text-white dark:text-[#121212] bg-[#1c1917] dark:bg-[#f5f5f4] font-semibold shadow-xs'
                        : 'text-slate-600 dark:text-[#a0a0a0] hover:text-[#1c1917] dark:hover:text-[#f5f5f4] hover:bg-slate-100 dark:hover:bg-[#2a2a2c]'
                    }`}
                  >
                    {tab.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </>
  );
}
