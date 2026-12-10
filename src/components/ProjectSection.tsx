import {CSSProperties, useCallback, useEffect, useRef, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  GitFork,
  Github,
  Loader2,
  Newspaper,
  RefreshCw,
  Star,
} from 'lucide-react';
import {
  FALLBACK_REPOS,
  GitHubRepo,
  LANGUAGE_COLORS,
  PROFILE,
} from '../data/portfolioData';

interface TechNewsItem {
  id: string;
  title: string;
  url: string;
  source: string;
}

function sanitizeHttpUrl(url: string | null): string | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  return trimmed.startsWith('https://') || trimmed.startsWith('http://')
    ? trimmed
    : null;
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'news.ycombinator.com';
  }
}

async function fetchTopTechNews(): Promise<TechNewsItem[]> {
  const hnResponse = await fetch(
    'https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=12',
  );
  if (hnResponse.ok) {
    const hnData: {
      hits?: Array<{objectID?: string; title?: string; url?: string | null}>;
    } = await hnResponse.json();
    const items = (hnData.hits || [])
      .map((hit) => {
        const title = typeof hit.title === 'string' ? hit.title.trim() : '';
        const discussionUrl = hit.objectID
          ? `https://news.ycombinator.com/item?id=${encodeURIComponent(hit.objectID)}`
          : null;
        const url = sanitizeHttpUrl(hit.url ?? null) || discussionUrl;
        if (!title || !url) return null;
        return {
          id: String(hit.objectID || url),
          title,
          url,
          source: getHostname(url),
        };
      })
      .filter((item): item is TechNewsItem => item !== null)
      .slice(0, 10);

    if (items.length > 0) return items;
  }

  const devResponse = await fetch('https://dev.to/api/articles?top=1&per_page=10');
  if (!devResponse.ok) return [];

  const devData: Array<{id?: number; title?: string; url?: string}> =
    await devResponse.json();
  return (Array.isArray(devData) ? devData : [])
    .map((article) => {
      const title = typeof article.title === 'string' ? article.title.trim() : '';
      const url = sanitizeHttpUrl(article.url ?? null);
      if (!title || !url) return null;
      return {
        id: String(article.id || url),
        title,
        url,
        source: getHostname(url),
      };
    })
    .filter((item): item is TechNewsItem => item !== null);
}

function RepoCard({
  repo,
  rank,
  isFeatured,
  hasMultiple,
}: {
  repo: GitHubRepo;
  rank: number;
  isFeatured: boolean;
  hasMultiple: boolean;
}) {
  const liveUrl = sanitizeHttpUrl(repo.homepage);
  const langColor = repo.language
    ? LANGUAGE_COLORS[repo.language] || '#0f766e'
    : null;

  return (
    <div
      className={`card-surface rounded-[20px] p-5 sm:p-6 flex flex-col justify-between h-full group relative ${
        isFeatured ? 'md:col-span-2' : ''
      }`}
    >
      <div className="absolute top-4 right-4 z-10">
        <span className="text-[10px] font-mono font-semibold text-slate-500 dark:text-[#888] bg-slate-100 dark:bg-[#141415] border border-slate-200 dark:border-[#2e2e30] px-2 py-0.5 rounded-md tabular-nums">
          #{rank}
        </span>
      </div>

      <div>
        <div className="flex items-start gap-3 mb-2.5 pr-8">
          <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#2a2a2b] border border-slate-200 dark:border-[#383838] flex items-center justify-center shrink-0 text-[#b45309] dark:text-[#ffdb70]">
            <FolderGit2 className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              title={repo.name}
              className="text-slate-900 dark:text-white text-base font-semibold tracking-tight hover:text-[#b45309] dark:hover:text-[#ffdb70] transition-colors truncate block"
            >
              {repo.name}
            </a>
            <p className="text-[10px] text-slate-500 dark:text-[#777]">
              Updated{' '}
              {new Date(repo.updated_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>

        <p
          className={`text-slate-600 dark:text-[#a0a0a0] text-xs sm:text-[13px] leading-relaxed line-clamp-3 mb-4 ${
            hasMultiple ? 'min-h-[44px]' : ''
          }`}
        >
          {repo.description || 'No description provided.'}
        </p>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          {repo.language && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-[#242426] border border-slate-200 dark:border-[#383838] text-slate-800 dark:text-white">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full shrink-0"
                style={{backgroundColor: langColor || '#0f766e'}}
              />
              <span>{repo.language}</span>
            </span>
          )}
          {repo.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-50 dark:bg-[#1a2824] text-[#0f766e] dark:text-[#0fd6ab] border border-emerald-200 dark:border-[#0fd6ab]/30"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 dark:border-[#2e2e30]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-auto">
        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-[#8e8e8e] tabular-nums">
          <span title="Stars" className="inline-flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-[#b45309] dark:text-[#ffdb70]" />
            <span className="font-mono">{repo.stargazers_count}</span>
          </span>
          <span title="Forks" className="inline-flex items-center gap-1">
            <GitFork className="w-3.5 h-3.5" />
            <span className="font-mono">{repo.forks_count}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#2a2a2c] hover:bg-slate-200 dark:hover:bg-[#383838] text-xs font-medium text-slate-900 dark:text-white border border-slate-200 dark:border-[#383838] transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-[#b45309] dark:text-[#ffdb70]" />
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3 text-slate-400 dark:text-[#777]" />
          </a>

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-[#0fd6ab]/15 hover:bg-emerald-100 dark:hover:bg-[#0fd6ab]/25 text-xs font-semibold text-[#0f766e] dark:text-[#0fd6ab] border border-emerald-200 dark:border-[#0fd6ab]/40 transition-colors"
            >
              <span>Live</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [techNews, setTechNews] = useState<TechNewsItem[]>([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [newsIndex, setNewsIndex] = useState(0);
  const [isNewsHovered, setIsNewsHovered] = useState(false);
  const [panDistance, setPanDistance] = useState(0);

  const headlineViewportRef = useRef<HTMLDivElement>(null);
  const headlineTextRef = useRef<HTMLSpanElement>(null);

  const loadTechNews = useCallback(async () => {
    setNewsLoading(true);
    try {
      const items = await fetchTopTechNews();
      setTechNews(items);
      setNewsIndex(0);
    } catch {
      setTechNews([]);
    } finally {
      setNewsLoading(false);
    }
  }, []);

  const fetchRepos = useCallback(async (isManual = false) => {
    if (isManual) setRefreshing(true);
    else setLoading(true);

    try {
      const response = await fetch(
        `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=30`,
      );
      if (!response.ok) throw new Error(`GitHub API HTTP ${response.status}`);

      const data: unknown = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        const sorted: GitHubRepo[] = [...data]
          .sort((a, b) => {
            const starDiff =
              (Number(b.stargazers_count) || 0) -
              (Number(a.stargazers_count) || 0);
            if (starDiff !== 0) return starDiff;
            return (
              new Date(b.updated_at || 0).getTime() -
              new Date(a.updated_at || 0).getTime()
            );
          })
          .slice(0, 4)
          .map((repo) => ({
            id: repo.id,
            name: repo.name,
            description:
              repo.description || 'No description provided for this repository.',
            html_url: repo.html_url,
            homepage: repo.homepage || null,
            stargazers_count: Number(repo.stargazers_count) || 0,
            forks_count: Number(repo.forks_count) || 0,
            language: repo.language || null,
            topics: Array.isArray(repo.topics) ? repo.topics : [],
            updated_at: repo.updated_at || new Date().toISOString(),
          }));
        setRepos(sorted);
      }
    } catch {
      setRepos(FALLBACK_REPOS);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadTechNews();
    fetchRepos(false);
  }, [loadTechNews, fetchRepos]);

  useEffect(() => {
    const measureOverflow = () => {
      const viewport = headlineViewportRef.current;
      const text = headlineTextRef.current;
      if (!viewport || !text) {
        setPanDistance(0);
        return;
      }
      const overflow = Math.ceil(text.scrollWidth - viewport.clientWidth);
      setPanDistance(overflow > 4 ? overflow + 12 : 0);
    };

    const rafId = window.requestAnimationFrame(measureOverflow);
    window.addEventListener('resize', measureOverflow);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measureOverflow);
    };
  }, [newsIndex, techNews]);

  const cycleDurationMs =
    panDistance > 0
      ? Math.max(7000, Math.round((panDistance / 36) * 1000) + 2600)
      : 6500;

  useEffect(() => {
    if (techNews.length <= 1) return;
    let elapsed = 0;
    const stepMs = 100;
    const timer = window.setInterval(() => {
      if (isNewsHovered) return;
      elapsed += stepMs;
      if (elapsed >= cycleDurationMs) {
        elapsed = 0;
        setNewsIndex((prev) => (prev + 1) % techNews.length);
      }
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [techNews.length, newsIndex, cycleDurationMs, isNewsHovered]);

  const currentNews = techNews[newsIndex] ?? techNews[0];

  return (
    <article className="animate-view-in space-y-6 flex-1 flex flex-col min-w-0">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-[clamp(1.5rem,3vw,1.875rem)] font-semibold text-slate-900 dark:text-white tracking-tight article-title-underline inline-block">
            Project
          </h2>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-end md:mt-8 shrink-0">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#242426] hover:bg-slate-200 dark:hover:bg-[#303033] border border-slate-200 dark:border-[#383838] text-xs font-medium text-slate-900 dark:text-white transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-[#b45309] dark:text-[#ffdb70]" />
            <span>@{PROFILE.githubUsername}</span>
          </a>

          <button
            type="button"
            onClick={() => fetchRepos(true)}
            disabled={loading || refreshing}
            title="Refresh Repositories"
            aria-label="Refresh Repositories"
            className="p-2 rounded-lg bg-slate-100 dark:bg-[#242426] hover:bg-slate-200 dark:hover:bg-[#303033] border border-slate-200 dark:border-[#383838] text-slate-600 dark:text-[#aaa] hover:text-[#b45309] dark:hover:text-[#ffdb70] cursor-pointer disabled:opacity-50 transition-colors"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${
                refreshing ? 'animate-spin text-[#0f766e] dark:text-[#0fd6ab]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#171718] border border-slate-200 dark:border-[#383838]">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-slate-900 dark:text-white">
            Top 4 Repositories
          </span>
        </div>

        <span
          className={`text-[11px] font-mono px-2 py-0.5 rounded-md border tabular-nums ${
            repos.length > 0
              ? 'text-[#0f766e] dark:text-[#0fd6ab] bg-emerald-50 dark:bg-[#0fd6ab]/10 border-emerald-200 dark:border-[#0fd6ab]/30'
              : 'text-[#b45309] dark:text-[#ffdb70] bg-amber-50 dark:bg-[#ffdb70]/10 border-amber-200 dark:border-[#ffdb70]/30'
          }`}
        >
          {repos.length} of 4 Available
        </span>
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-3 flex-1">
          <Loader2 className="w-8 h-8 text-[#b45309] dark:text-[#ffdb70] animate-spin" />
          <p className="text-xs text-slate-500 dark:text-[#999]">
            Fetching repositories from GitHub...
          </p>
        </div>
      ) : repos.length === 0 ? (
        <div className="card-surface rounded-[20px] p-8 sm:p-14 flex flex-col items-center justify-center text-center my-auto flex-1 min-h-[300px]">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-[#2a2a2b] border border-slate-200 dark:border-[#383838] flex items-center justify-center mb-4">
            <Github className="w-8 h-8 text-[#b45309] dark:text-[#ffdb70]" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            No public repositories available at the moment.
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#8e8e8e] max-w-sm mb-6">
            Check back later or visit my profile directly.
          </p>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ffdb70] to-[#ffa500] text-slate-950 font-semibold text-xs tracking-wider uppercase"
          >
            <Github className="w-4 h-4" />
            <span>View GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      ) : (
        <div
          className={`grid gap-5 sm:gap-6 items-stretch ${
            repos.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {repos.map((repo, index) => (
            <RepoCard
              key={repo.id}
              repo={repo}
              rank={index + 1}
              isFeatured={repos.length === 3 && index === 0}
              hasMultiple={repos.length > 1}
            />
          ))}
        </div>
      )}

      <div
        onMouseEnter={() => setIsNewsHovered(true)}
        onMouseLeave={() => setIsNewsHovered(false)}
        className="relative overflow-hidden bg-slate-50 dark:bg-[#181819] border border-slate-200 dark:border-[#2d2d2f] rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
      >
        {newsLoading ? (
          <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-[#8e8e8e]">
            <Newspaper className="w-4 h-4 text-[#b45309] dark:text-[#ffdb70] shrink-0" />
            <span>Loading top tech headlines...</span>
          </div>
        ) : currentNews ? (
          <>
            <a
              href={currentNews.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`${currentNews.title} (${currentNews.source})`}
              className="flex items-center gap-2.5 min-w-0 flex-1 group"
            >
              <Newspaper className="w-4 h-4 text-[#b45309] dark:text-[#ffdb70] shrink-0" />
              <div key={currentNews.id} className="min-w-0 flex-1 animate-news-enter">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#0f766e] dark:text-[#0fd6ab]">
                  <span>Tech News</span>
                  <span aria-hidden="true" className="text-slate-400 dark:text-[#666]">
                    ·
                  </span>
                  <span className="font-normal normal-case tracking-normal text-slate-500 dark:text-[#8e8e8e] truncate">
                    {currentNews.source}
                  </span>
                </div>
                <div ref={headlineViewportRef} className="w-full overflow-hidden">
                  <span
                    ref={headlineTextRef}
                    style={
                      {
                        '--news-pan-distance': `-${panDistance}px`,
                        '--news-pan-duration': `${cycleDurationMs}ms`,
                        animationPlayState: isNewsHovered ? 'paused' : 'running',
                      } as CSSProperties
                    }
                    className={`inline-block whitespace-nowrap text-xs sm:text-[13px] font-medium text-slate-800 dark:text-[#e5e5e5] group-hover:text-[#1c1917] dark:group-hover:text-[#f5f5f4] group-hover:underline leading-snug ${
                      panDistance > 0 ? 'animate-news-pan' : ''
                    }`}
                  >
                    {currentNews.title}
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 dark:text-[#777] group-hover:text-[#1c1917] dark:group-hover:text-[#f5f5f4] shrink-0 transition-colors" />
            </a>

            {techNews.length > 1 && (
              <>
                <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                  <span className="text-[10px] font-mono text-slate-500 dark:text-[#8e8e8e] tabular-nums mr-1">
                    {newsIndex + 1}/{techNews.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setNewsIndex(
                        (prev) => (prev - 1 + techNews.length) % techNews.length,
                      )
                    }
                    aria-label="Previous tech news headline"
                    title="Previous headline"
                    className="p-1 rounded-md border border-slate-200 dark:border-[#303033] bg-white dark:bg-[#222225] text-slate-600 dark:text-[#bbb] hover:text-[#1c1917] dark:hover:text-[#f5f5f4] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNewsIndex((prev) => (prev + 1) % techNews.length)
                    }
                    aria-label="Next tech news headline"
                    title="Next headline"
                    className="p-1 rounded-md border border-slate-200 dark:border-[#303033] bg-white dark:bg-[#222225] text-slate-600 dark:text-[#bbb] hover:text-[#1c1917] dark:hover:text-[#f5f5f4] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div
                  key={`progress-${currentNews.id}`}
                  aria-hidden="true"
                  style={
                    {
                      '--news-cycle-duration': `${cycleDurationMs}ms`,
                      animationPlayState: isNewsHovered ? 'paused' : 'running',
                    } as CSSProperties
                  }
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1c1917]/65 dark:bg-[#f5f5f4]/65 animate-news-progress pointer-events-none"
                />
              </>
            )}
          </>
        ) : (
          <div className="flex items-center justify-between gap-3 w-full text-xs text-slate-500 dark:text-[#8e8e8e]">
            <div className="flex items-center gap-2 min-w-0">
              <Newspaper className="w-4 h-4 text-[#b45309] dark:text-[#ffdb70] shrink-0" />
              <span className="truncate">
                Unable to load tech headlines right now.
              </span>
            </div>
            <button
              type="button"
              onClick={loadTechNews}
              className="text-xs font-medium text-[#0f766e] dark:text-[#0fd6ab] hover:underline shrink-0 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
