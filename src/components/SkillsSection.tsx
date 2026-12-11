import {useState} from 'react';
import {BookOpen} from 'lucide-react';
import {LEARNING_FOCUS, SKILLS} from '../data/portfolioData';

const RADAR_CENTER = {x: 140, y: 130};
const RADAR_MAX_RADIUS = 82;
const RADAR_LABEL_RADIUS = 104;
const RADAR_RINGS = [25, 50, 75, 100];
const GAUGE_RADIUS = 21;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;

const RADAR_SHORT_LABELS: Record<string, string> = {
  C: 'C',
  'C++': 'C++',
  Java: 'Java',
  JavaScript: 'JS',
  'Data Structures & Algorithms': 'DSA',
  'Object-Oriented Programming (OOP)': 'OOP',
};

function getRadarPoint(index: number, radius: number) {
  const angleRad = (-90 + (index * 360) / SKILLS.length) * (Math.PI / 180);
  return {
    x: RADAR_CENTER.x + radius * Math.cos(angleRad),
    y: RADAR_CENTER.y + radius * Math.sin(angleRad),
  };
}

export function SkillsSection() {
  const [activeSkillIndex, setActiveSkillIndex] = useState(1);
  const activeSkill = SKILLS[activeSkillIndex] ?? SKILLS[0];

  const dataPolygonPoints = SKILLS.map((skill, index) => {
    const pt = getRadarPoint(index, (skill.percentage / 100) * RADAR_MAX_RADIUS);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  return (
    <article className="animate-view-in space-y-10 flex-1 h-full flex flex-col justify-between min-w-0">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 md:pt-6">
        <div className="min-w-0">
          <h2 className="text-[clamp(1.5rem,3vw,1.875rem)] font-semibold text-slate-900 dark:text-white tracking-tight article-title-underline inline-block">
            Skills
          </h2>
        </div>
      </header>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#b45309] dark:text-[#ffdb70]" />
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">
            Current Learning Focus
          </h4>
        </div>

        <div className="card-surface rounded-2xl p-5 flex flex-wrap gap-2">
          {LEARNING_FOCUS.map((topic) => (
            <span
              key={topic}
              className="text-xs bg-slate-100 dark:bg-[#242426] text-slate-800 dark:text-[#e0e0e0] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#383838]"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">
            My skills & Proficiencies
          </h3>
          <span className="text-xs text-slate-500 dark:text-[#888]">
            Problem Solving & CS
          </span>
        </div>

        <div className="card-surface rounded-[20px] p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full max-w-[280px] flex flex-col items-center">
                <svg
                  viewBox="0 0 280 260"
                  className="w-full h-auto overflow-visible"
                  role="img"
                  aria-label="Technical skill proficiency radar visualization"
                >
                  <defs>
                    <linearGradient id="skillRadarFill" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0f766e" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#d97706" stopOpacity="0.24" />
                    </linearGradient>
                    <linearGradient id="skillRadarStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0f766e" />
                      <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                  </defs>

                  {RADAR_RINGS.map((ring) => {
                    const ringPoints = SKILLS.map((_, index) => {
                      const pt = getRadarPoint(index, (ring / 100) * RADAR_MAX_RADIUS);
                      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                    }).join(' ');
                    return (
                      <polygon
                        key={ring}
                        points={ringPoints}
                        fill="none"
                        className="stroke-slate-200 dark:stroke-[#333336]"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {SKILLS.map((skill, index) => {
                    const outer = getRadarPoint(index, RADAR_MAX_RADIUS);
                    return (
                      <line
                        key={skill.name}
                        x1={RADAR_CENTER.x}
                        y1={RADAR_CENTER.y}
                        x2={outer.x}
                        y2={outer.y}
                        className="stroke-slate-200 dark:stroke-[#333336]"
                        strokeWidth="1"
                      />
                    );
                  })}

                  <polygon
                    points={dataPolygonPoints}
                    fill="url(#skillRadarFill)"
                    stroke="url(#skillRadarStroke)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />

                  {SKILLS.map((skill, index) => {
                    const node = getRadarPoint(index, (skill.percentage / 100) * RADAR_MAX_RADIUS);
                    const labelPos = getRadarPoint(index, RADAR_LABEL_RADIUS);
                    const isActive = index === activeSkillIndex;
                    const shortLabel = RADAR_SHORT_LABELS[skill.name] || skill.name;

                    return (
                      <g
                        key={skill.name}
                        onMouseEnter={() => setActiveSkillIndex(index)}
                        onClick={() => setActiveSkillIndex(index)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isActive ? 5.5 : 3.5}
                          className={
                            isActive
                              ? 'fill-[#d97706] dark:fill-[#ffdb70] stroke-white dark:stroke-[#1e1e1f]'
                              : 'fill-[#0f766e] dark:fill-[#0fd6ab] stroke-white dark:stroke-[#1e1e1f]'
                          }
                          strokeWidth="1.5"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className={`text-[11px] font-mono transition-colors ${
                            isActive
                              ? 'fill-[#b45309] dark:fill-[#ffdb70] font-semibold'
                              : 'fill-slate-500 dark:fill-[#9e9e9e] font-medium'
                          }`}
                        >
                          {shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-1 text-center">
                  <p className="text-xs font-medium text-slate-900 dark:text-white">
                    {activeSkill.name}
                  </p>
                  <p className="text-[11px] font-mono text-[#0f766e] dark:text-[#0fd6ab] tabular-nums">
                    Proficiency · {activeSkill.percentage}%
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {SKILLS.map((skill, index) => {
                const isActive = index === activeSkillIndex;
                const dashOffset = GAUGE_CIRCUMFERENCE * (1 - skill.percentage / 100);

                return (
                  <button
                    key={skill.name}
                    type="button"
                    onMouseEnter={() => setActiveSkillIndex(index)}
                    onFocus={() => setActiveSkillIndex(index)}
                    onClick={() => setActiveSkillIndex(index)}
                    className={`group p-3.5 rounded-2xl border text-center flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1917] dark:focus-visible:ring-[#f5f5f4] ${
                      isActive
                        ? 'bg-slate-50 dark:bg-[#252528] border-[#1c1917]/60 dark:border-[#f5f5f4]/60 shadow-xs'
                        : 'bg-slate-50/50 dark:bg-[#19191b] border-slate-200 dark:border-[#2e2e32] hover:border-[#1c1917]/40 dark:hover:border-[#f5f5f4]/40'
                    }`}
                    aria-label={`${skill.name}: ${skill.percentage}%`}
                  >
                    <div className="relative w-14 h-14 flex items-center justify-center">
                      <svg
                        viewBox="0 0 52 52"
                        className="w-full h-full -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="26"
                          cy="26"
                          r={GAUGE_RADIUS}
                          fill="none"
                          strokeWidth="3.5"
                          className="stroke-slate-200 dark:stroke-[#2c2c30]"
                        />
                        <circle
                          cx="26"
                          cy="26"
                          r={GAUGE_RADIUS}
                          fill="none"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeDasharray={GAUGE_CIRCUMFERENCE}
                          strokeDashoffset={dashOffset}
                          className={
                            isActive
                              ? 'stroke-[#d97706] dark:stroke-[#ffdb70] transition-all duration-300'
                              : 'stroke-[#0f766e] dark:stroke-[#0fd6ab] transition-all duration-300'
                          }
                        />
                      </svg>
                      <span className="absolute text-xs font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                        {skill.percentage}%
                      </span>
                    </div>

                    <span className="text-[11px] sm:text-xs font-medium text-slate-800 dark:text-[#e0e0e0] leading-tight line-clamp-2">
                      {skill.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
