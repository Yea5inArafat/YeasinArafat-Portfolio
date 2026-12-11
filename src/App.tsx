import {useRef, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {ProjectSection} from './components/ProjectSection';
import {SkillsSection} from './components/SkillsSection';
import {Sidebar} from './components/Sidebar';
import {ThemeProvider} from './context/ThemeContext';
import {TabId} from './data/portfolioData';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('about');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    scrollAreaRef.current?.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <ThemeProvider>
      <div className="h-[100dvh] overflow-hidden md:h-auto md:min-h-screen md:overflow-x-hidden bg-[#FAF9F6] text-[#0f172a] dark:bg-[#121212] dark:text-[#d6d6d6] selection:bg-[#0d9488]/25 dark:selection:bg-[#0fd6ab]/30 flex flex-col justify-between pb-0 md:pb-12 transition-colors duration-300">
        <main className="max-w-[1240px] w-full mx-auto px-[clamp(0.75rem,2.5vw,2rem)] pt-2.5 pb-2 md:py-[clamp(1rem,2.5vw,3rem)] flex-1 min-h-0 flex flex-col">
          <div className="flex flex-col flex-1 min-h-0 md:grid md:grid-cols-[clamp(235px,25vw,295px)_minmax(0,1fr)] md:items-stretch gap-2.5 md:gap-[clamp(1rem,2vw,1.75rem)] relative">
            <Sidebar />

            <Navbar
              activeTab={activeTab}
              onTabChange={handleTabChange}
              variant="mobile"
            />

            <div
              ref={scrollAreaRef}
              className="min-w-0 w-full flex-1 min-h-0 overflow-y-auto overscroll-contain md:overflow-visible md:h-full flex flex-col gap-4 pb-2 md:pb-0"
            >
              <div className="section-surface bg-white dark:bg-[#1e1e1f] border border-[#cbd5e1] dark:border-[#383838] rounded-[20px] p-[clamp(1.25rem,3vw,2.5rem)] shadow-lg dark:shadow-2xl relative h-auto shrink-0 md:shrink md:h-full md:flex-1 flex flex-col overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#1c1917] to-[#27272a]/60 dark:via-[#f5f5f4] dark:to-[#e7e5e4]/60 opacity-80 pointer-events-none"
                />
                <Navbar
                  activeTab={activeTab}
                  onTabChange={handleTabChange}
                  variant="desktop"
                />

                <div className="pt-2 md:pt-4 flex-1 md:h-full flex flex-col">
                  {activeTab === 'about' && <AboutSection />}
                  {activeTab === 'skills' && <SkillsSection />}
                  {activeTab === 'project' && <ProjectSection />}
                </div>
              </div>

              <Footer className="md:hidden shrink-0" />
            </div>
          </div>
        </main>

        <Footer className="hidden md:flex" />
      </div>
    </ThemeProvider>
  );
}
