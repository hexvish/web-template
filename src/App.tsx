import React, { useState } from 'react';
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

export function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectPlaceholder | null>(null);

  const handleSelectProject = (project: ProjectPlaceholder) => {
    setSelectedProject(project);
    setActivePage('project-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (pageId: string) => {
    setActivePage(pageId);
    if (pageId !== 'project-detail') {
      setSelectedProject(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F7F6F4] flex flex-col font-sans selection:bg-[#E2DFD8] selection:text-[#070709] grain-overlay">
      {/* Top Gallery Navigation */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      {/* Main Exhibition Page Views */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (selectedProject?.id || '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <HomePage
                onSelectProject={handleSelectProject}
                onNavigate={handleNavigate}
              />
            )}

            {activePage === 'work' && (
              <WorkListingPage onSelectProject={handleSelectProject} />
            )}

            {activePage === 'project-detail' && selectedProject && (
              <ProjectDetailPage
                project={selectedProject}
                onBack={() => handleNavigate('work')}
                onSelectProject={handleSelectProject}
              />
            )}

            {activePage === 'capabilities' && (
              <CapabilitiesPage onNavigate={handleNavigate} />
            )}

            {activePage === 'about' && (
              <AboutPage onNavigate={handleNavigate} />
            )}

            {activePage === 'contact' && <ContactPage />}

            {activePage === '404' && <NotFoundPage onNavigate={handleNavigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Gallery Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
