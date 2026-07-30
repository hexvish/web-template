import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HomePage } from '@/pages/HomePage';
import { WorkListingPage } from '@/pages/WorkListingPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { CapabilitiesPage } from '@/pages/CapabilitiesPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProjectPlaceholder } from '@/data/placeholderData';
import { AtmosphericPresence } from '@/components/effects/AtmosphericPresence';

export function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectPlaceholder | null>(null);

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage, selectedProject]);

  const handleNavigate = (pageId: string) => {
    setActivePage(pageId);
    setSelectedProject(null);
  };

  const handleSelectProject = (project: ProjectPlaceholder) => {
    setSelectedProject(project);
    setActivePage('project-detail');
  };

  const handleBackToWork = () => {
    setSelectedProject(null);
    setActivePage('work');
  };

  // Page-aware Atmospheric Intensity Levels
  const pageIntensities: Record<string, number> = {
    home: 1.0,           // 100% Most immersive
    work: 0.75,          // 75% Content-first editorial atmosphere
    'project-detail': 0.9, // 90% Media environment
    capabilities: 0.35,  // 35% Minimal atmosphere for readability
    about: 0.4,          // 40% Quiet & editorial
    contact: 0.2,        // 20% Calm & distraction-free
  };

  const currentIntensity = selectedProject
    ? pageIntensities['project-detail']
    : pageIntensities[activePage] || 0.5;

  // Ambient mood tint based on project category
  let currentMood: 'default' | 'violet' | 'cool-blue' | 'warm-architectural' | 'emerald' = 'default';
  if (selectedProject) {
    if (selectedProject.category.includes('Light')) currentMood = 'violet';
    else if (selectedProject.category.includes('Audio')) currentMood = 'cool-blue';
    else if (selectedProject.category.includes('Architecture')) currentMood = 'warm-architectural';
    else if (selectedProject.category.includes('Environments')) currentMood = 'emerald';
  }

  const pageKey = selectedProject ? `project-${selectedProject.id}` : activePage;

  const renderCurrentPage = () => {
    if (selectedProject) {
      return (
        <ProjectDetailPage
          project={selectedProject}
          onBack={handleBackToWork}
          onSelectProject={handleSelectProject}
        />
      );
    }

    switch (activePage) {
      case 'home':
        return (
          <HomePage
            onSelectProject={handleSelectProject}
            onNavigate={handleNavigate}
          />
        );
      case 'work':
        return (
          <WorkListingPage
            onSelectProject={handleSelectProject}
          />
        );
      case 'capabilities':
        return <CapabilitiesPage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <NotFoundPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#F7F6F4] flex flex-col font-sans selection:bg-[#E2DFD8] selection:text-[#070709]">
      {/* Page-Aware Atmospheric Presence System (Remains Alive During Transitions) */}
      <AtmosphericPresence intensity={currentIntensity} mood={currentMood} />

      {/* Global Navbar Header */}
      <Navbar
        activePage={selectedProject ? 'work' : activePage}
        onNavigate={handleNavigate}
      />

      {/* V9 Choreographed Page Transition Container */}
      <main className="flex-grow z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageKey}
            initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderCurrentPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Exhibition Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
