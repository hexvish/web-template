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
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // Scroll to top on page navigation
  useEffect(() => {
    if (!isTransitioning) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activePage, selectedProject, isTransitioning]);

  const handleNavigate = (pageId: string) => {
    if (pageId === activePage && !selectedProject) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActivePage(pageId);
    setSelectedProject(null);
  };

  // SIGNATURE MOMENT 05: "The Pause" Cinematic Transition
  const handleSelectProject = (project: ProjectPlaceholder) => {
    setIsTransitioning(true);
    // 250ms Cinematic Pause before transitioning
    setTimeout(() => {
      setSelectedProject(project);
      setActivePage('project-detail');
      setIsTransitioning(false);
    }, 250);
  };

  const handleBackToWork = () => {
    setSelectedProject(null);
    setActivePage('work');
  };

  // SIGNATURE MOMENT 04: Section Atmosphere Shift & Page-aware Intensities
  const pageIntensities: Record<string, number> = {
    home: 1.0,           // Open atmosphere
    work: 0.75,          // Richer depth
    'project-detail': 0.9, // Media integration
    capabilities: 0.35,  // Cleaner lighting
    about: 0.4,          // Warmer tone
    contact: 0.2,        // Calm quiet environment
  };

  const currentIntensity = selectedProject
    ? pageIntensities['project-detail']
    : pageIntensities[activePage] || 0.5;

  let currentMood: 'default' | 'violet' | 'cool-blue' | 'warm-architectural' | 'emerald' = 'default';
  if (selectedProject) {
    if (selectedProject.category.includes('Light')) currentMood = 'violet';
    else if (selectedProject.category.includes('Audio')) currentMood = 'cool-blue';
    else if (selectedProject.category.includes('Architecture')) currentMood = 'warm-architectural';
    else if (selectedProject.category.includes('Environments')) currentMood = 'emerald';
  } else if (activePage === 'about') {
    currentMood = 'warm-architectural';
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
      {/* Page-Aware Atmospheric Presence System */}
      <AtmosphericPresence intensity={currentIntensity} mood={currentMood} />

      {/* Global Navbar Header */}
      <Navbar
        activePage={selectedProject ? 'work' : activePage}
        onNavigate={handleNavigate}
      />

      {/* Choreographed Page Transition Container with "The Pause" Effect */}
      <main className="flex-grow z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageKey}
            initial={{ opacity: 0, y: 15, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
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
