import {ComponentType, MouseEvent, TouchEvent, useEffect, useRef, useState} from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Facebook,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Twitter,
} from 'lucide-react';
import {useTheme} from '../context/ThemeContext';
import {
  ContactIconType,
  PROFILE,
  SIDEBAR_CONTACTS,
} from '../data/portfolioData';

function CodeforcesIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="9" width="4.5" height="12" rx="1.5" fill="#4B90E2" />
      <rect x="9.75" y="4" width="4.5" height="17" rx="1.5" fill="#F5A623" />
      <rect x="17" y="12" width="4.5" height="9" rx="1.5" fill="#D0021B" />
    </svg>
  );
}

function DiscordIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function TelegramIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.77-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
    </svg>
  );
}

const CONTACT_ICON_MAP: Record<
  ContactIconType,
  {
    Icon: ComponentType<{className?: string}>;
    colorClass: string;
    hoverTextClass: string;
    activeTextClass: string;
  }
> = {
  mail: {
    Icon: Mail,
    colorClass: 'text-[#b45309] dark:text-[#ffdb70]',
    hoverTextClass:
      'group-hover/item:text-emerald-600 dark:group-hover/item:text-emerald-400',
    activeTextClass: 'text-emerald-600 dark:text-emerald-400',
  },
  github: {
    Icon: Github,
    colorClass: 'text-[#b45309] dark:text-[#ffdb70]',
    hoverTextClass: 'group-hover/item:text-[#181717] dark:group-hover/item:text-white',
    activeTextClass: 'text-[#181717] dark:text-white',
  },
  codeforces: {
    Icon: CodeforcesIcon,
    colorClass: '',
    hoverTextClass: 'group-hover/item:text-[#1F8ACB] dark:group-hover/item:text-[#38BDF8]',
    activeTextClass: 'text-[#1F8ACB] dark:text-[#38BDF8]',
  },
  linkedin: {
    Icon: Linkedin,
    colorClass: 'text-[#b45309] dark:text-[#ffdb70]',
    hoverTextClass: 'group-hover/item:text-[#0A66C2] dark:group-hover/item:text-[#4DA3FF]',
    activeTextClass: 'text-[#0A66C2] dark:text-[#4DA3FF]',
  },
  discord: {
    Icon: DiscordIcon,
    colorClass: 'text-[#b45309] dark:text-[#ffdb70]',
    hoverTextClass: 'group-hover/item:text-[#5865F2] dark:group-hover/item:text-[#7983F5]',
    activeTextClass: 'text-[#5865F2] dark:text-[#7983F5]',
  },
  telegram: {
    Icon: TelegramIcon,
    colorClass: 'text-[#0f766e] dark:text-[#0fd6ab]',
    hoverTextClass: 'group-hover/item:text-[#0088CC] dark:group-hover/item:text-[#38BDF8]',
    activeTextClass: 'text-[#0088CC] dark:text-[#38BDF8]',
  },
  twitter: {
    Icon: Twitter,
    colorClass: 'text-[#b45309] dark:text-[#ffdb70]',
    hoverTextClass: 'group-hover/item:text-slate-950 dark:group-hover/item:text-white',
    activeTextClass: 'text-slate-950 dark:text-white',
  },
  facebook: {
    Icon: Facebook,
    colorClass: 'text-[#b45309] dark:text-[#ffdb70]',
    hoverTextClass: 'group-hover/item:text-[#1877F2] dark:group-hover/item:text-[#4EA8FF]',
    activeTextClass: 'text-[#1877F2] dark:text-[#4EA8FF]',
  },
  instagram: {
    Icon: Instagram,
    colorClass: 'text-[#b45309] dark:text-[#ffdb70]',
    hoverTextClass: 'group-hover/item:text-[#E1306C] dark:group-hover/item:text-[#FF5C93]',
    activeTextClass: 'text-[#E1306C] dark:text-[#FF5C93]',
  },
  globe: {
    Icon: Globe,
    colorClass: 'text-[#0f766e] dark:text-[#0fd6ab]',
    hoverTextClass: 'group-hover/item:text-teal-600 dark:group-hover/item:text-teal-300',
    activeTextClass: 'text-teal-600 dark:text-teal-300',
  },
};

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [touchedId, setTouchedId] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);
  const [contentHeight, setContentHeight] = useState(560);
  const listWrapperRef = useRef<HTMLDivElement>(null);
  const {isDark, toggleTheme} = useTheme();

  useEffect(() => {
    const syncHeight = () => {
      if (listWrapperRef.current) {
        setContentHeight(listWrapperRef.current.scrollHeight);
      }
    };
    syncHeight();
    window.addEventListener('resize', syncHeight);
    return () => window.removeEventListener('resize', syncHeight);
  }, []);

  const toggleContacts = () => {
    if (listWrapperRef.current) {
      setContentHeight(listWrapperRef.current.scrollHeight);
    }
    setIsOpen((prev) => !prev);
  };

  const copyContactValue = (e: MouseEvent, value: string, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(value);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 2000);
  };

  const handleTouchStart = (e: TouchEvent<HTMLUListElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    const targetEl = document.elementFromPoint(touch.clientX, touch.clientY);
    const itemEl = targetEl?.closest<HTMLElement>('[data-contact-id]');
    setTouchedId(itemEl?.dataset.contactId ?? null);
  };

  const handleTouchMove = (e: TouchEvent<HTMLUListElement>) => {
    const touch = e.touches[0];
    if (!touch) return;

    const targetEl = document.elementFromPoint(touch.clientX, touch.clientY);
    const itemEl = targetEl?.closest<HTMLElement>('[data-contact-id]');
    const nextId = itemEl?.dataset.contactId ?? null;

    if (nextId !== touchedId) {
      setTouchedId(nextId);
    }
  };

  const clearTouchHighlight = () => {
    setTouchedId(null);
  };

  return (
    <aside
      aria-label="Sidebar"
      className="section-surface bg-white dark:bg-[#1e1e1f] border border-[#cbd5e1] dark:border-[#383838] rounded-2xl md:rounded-[20px] p-3 sm:p-4 md:p-[clamp(1rem,2vw,1.5rem)] shadow-lg dark:shadow-2xl relative w-full h-auto shrink-0 z-30 md:shrink md:h-full flex flex-col justify-between overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#1c1917] to-[#27272a]/60 dark:via-[#f5f5f4] dark:to-[#e7e5e4]/60 opacity-80 pointer-events-none"
      />

      <div className="flex md:flex-col items-center gap-3 md:gap-[clamp(0.875rem,2vw,1.25rem)] relative shrink-0">
        <div className="relative shrink-0">
          <figure
            role="button"
            tabIndex={0}
            onClick={toggleTheme}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleTheme();
              }
            }}
            title={
              isDark
                ? 'Click avatar to switch to Light Mode'
                : 'Click avatar to switch to Dark Mode'
            }
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-1 md:p-1.5 rounded-full border border-[#cbd5e1] dark:border-[#383838] bg-gradient-to-br from-white to-slate-100 dark:from-[#2a2a2c] dark:to-[#121212] hover:border-[#1c1917]/75 dark:hover:border-[#f5f5f4]/75 shadow-sm md:shadow-md shrink-0 cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1917] dark:focus-visible:ring-[#f5f5f4]"
          >
            {!imgError ? (
              <img
                src={PROFILE.avatarUrl}
                alt={`${PROFILE.name} — Click avatar to toggle theme`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-[clamp(6.25rem,9.5vw,8.5rem)] md:h-[clamp(6.25rem,9.5vw,8.5rem)] object-cover object-top bg-slate-50 dark:bg-[#252528] rounded-full select-none"
              />
            ) : (
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-[clamp(6.25rem,9.5vw,8.5rem)] md:h-[clamp(6.25rem,9.5vw,8.5rem)] rounded-full bg-slate-100 dark:bg-[#2a2a2c] flex items-center justify-center text-sm md:text-lg font-semibold text-[#0f766e] dark:text-[#ffdb70]">
                YA
              </div>
            )}
          </figure>
        </div>

        <div className="text-left md:text-center min-w-0 flex-1 md:w-full pr-10 min-[480px]:pr-24 md:pr-0">
          <h1
            className="text-slate-900 dark:text-white text-[15px] sm:text-base md:text-[clamp(1.1rem,1.6vw,1.35rem)] font-semibold tracking-tight leading-tight mb-1 md:mb-2 truncate md:whitespace-normal"
            title={PROFILE.name}
          >
            {PROFILE.name}
          </h1>
          <div className="inline-block w-auto md:w-full bg-slate-100 dark:bg-[#2b2b2c] text-[#b45309] dark:text-[#ffdb70] text-[10px] md:text-[clamp(0.625rem,1.1vw,0.6875rem)] font-medium tracking-wide md:tracking-wider px-2 py-0.5 md:px-2.5 md:py-1.5 rounded-md md:rounded-lg border border-slate-200 dark:border-[#383838] text-center leading-snug">
            {PROFILE.shortRole}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-[#8e8e8e] mt-2 hidden md:flex items-center justify-center gap-1">
            <MapPin className="w-3 h-3 text-[#0f766e] dark:text-[#0fd6ab] shrink-0" />
            <span className="truncate">Nilphamari, Bangladesh</span>
          </p>
        </div>

        <button
          type="button"
          onClick={toggleContacts}
          aria-expanded={isOpen}
          aria-label="Toggle contacts information"
          className="md:hidden absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-slate-100 dark:bg-[#2b2b2c] hover:bg-slate-200 dark:hover:bg-[#383838] text-[#1c1917] dark:text-[#f5f5f4] border-b border-l border-slate-300 dark:border-[#383838] rounded-bl-xl rounded-tr-[15px] p-2 min-[480px]:px-3 min-[480px]:py-1.5 text-[11px] font-semibold flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <span className="hidden min-[480px]:inline mr-1 whitespace-nowrap">
            {isOpen ? 'Hide' : 'Connect'}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
          />
        </button>
      </div>

      <div
        ref={listWrapperRef}
        style={{maxHeight: isOpen ? `min(${contentHeight}px, 44dvh)` : '0px'}}
        className={`flex flex-col justify-between transition-[max-height,opacity,margin] duration-300 md:flex-1 md:!max-h-none md:opacity-100 md:pointer-events-auto md:mt-4 md:overflow-visible ${
          isOpen
            ? 'opacity-100 pointer-events-auto mt-2.5 overflow-y-auto overscroll-contain pr-0.5'
            : 'opacity-0 pointer-events-none mt-0 overflow-hidden'
        }`}
      >
        <div
          aria-hidden="true"
          className="h-[1px] bg-slate-200 dark:bg-[#383838] my-2.5 md:my-3.5 shrink-0"
        />

        <ul
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={clearTouchHighlight}
          onTouchCancel={clearTouchHighlight}
          className="grid grid-cols-1 min-[420px]:grid-cols-2 md:flex md:flex-col md:justify-between gap-2.5 md:gap-3.5 md:flex-1 md:min-h-0 md:overflow-y-auto pr-1"
        >
          {SIDEBAR_CONTACTS.map((item) => {
            const {Icon, colorClass, hoverTextClass, activeTextClass} =
              CONTACT_ICON_MAP[item.icon];
            const isTouched = touchedId === item.id;

            return (
              <li
                key={item.id}
                data-contact-id={item.id}
                className="flex items-center gap-2.5 md:gap-3 group group/item min-w-0"
              >
                <div
                  aria-hidden="true"
                  className={`w-7 h-7 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-slate-100 dark:bg-[#262628] border border-slate-200 dark:border-[#383838] flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover/item:scale-105 ${
                    isTouched ? 'scale-105' : ''
                  }`}
                >
                  <Icon className={`w-4 h-4 ${colorClass}`} />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[9px] md:text-[10px] tracking-wider truncate transition-all duration-200 group-hover/item:font-bold ${hoverTextClass} ${
                      isTouched
                        ? `font-bold ${activeTextClass}`
                        : 'text-slate-500 dark:text-[#8e8e8e] font-semibold'
                    }`}
                  >
                    {item.title}
                  </p>
                  <div className="flex items-center gap-1 min-w-0">
                    <a
                      href={item.link}
                      target={item.link.startsWith('mailto:') ? '_self' : '_blank'}
                      rel="noopener noreferrer"
                      title={item.value}
                      className={`text-[11px] md:text-xs truncate hover:underline block flex-1 min-w-0 transition-all duration-200 group-hover/item:font-semibold ${hoverTextClass} ${
                        isTouched
                          ? `font-semibold underline ${activeTextClass}`
                          : item.highlight
                            ? 'text-[#0f766e] dark:text-[#0fd6ab] font-medium'
                            : 'text-slate-700 dark:text-[#d6d6d6]'
                      }`}
                    >
                      {item.value}
                    </a>
                    {item.link.startsWith('http') && (
                      <ExternalLink
                        className={`w-2.5 h-2.5 text-slate-400 dark:text-[#666] transition-opacity shrink-0 ${
                          isTouched ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}
                      />
                    )}
                  </div>
                </div>

                {item.copyable && (
                  <button
                    type="button"
                    onClick={(e) => copyContactValue(e, item.value, item.id)}
                    title={`Copy ${item.title}`}
                    aria-label={`Copy ${item.title}`}
                    className="p-1 md:p-1.5 text-slate-400 dark:text-[#777] hover:text-[#1c1917] dark:hover:text-[#f5f5f4] rounded-md transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#0f766e] dark:text-[#0fd6ab]" />
                    ) : (
                      <Copy className="w-3 h-3 opacity-70 hover:opacity-100" />
                    )}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <div className="shrink-0 mt-2.5 md:mt-3.5 pt-2.5 md:pt-3.5 pb-0.5 border-t border-slate-200 dark:border-[#383838]">
          <div className="flex items-center justify-center gap-2.5 md:gap-3 group min-w-0 max-w-full px-1">
            <div
              aria-hidden="true"
              className="w-7 h-7 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-slate-100 dark:bg-[#262628] border border-slate-200 dark:border-[#383838] flex items-center justify-center shrink-0 shadow-xs"
            >
              <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#0f766e] dark:text-[#0fd6ab]" />
            </div>
            <div className="min-w-0 flex flex-col justify-center gap-0.5 text-left">
              <p className="text-[9px] md:text-[10px] leading-tight text-slate-500 dark:text-[#8e8e8e] font-semibold tracking-wider truncate">
                Location
              </p>
              <a
                href="https://maps.google.com/?q=Nilphamari,Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                title="Nilphamari, Bangladesh"
                className="text-[11px] md:text-xs leading-tight text-slate-700 dark:text-[#d6d6d6] hover:text-[#1c1917] dark:hover:text-[#f5f5f4] hover:underline truncate block"
              >
                Nilphamari, Bangladesh
              </a>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
