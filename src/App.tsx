import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DesignSystemInspector } from '@/components/DesignSystemInspector';

import { HomePage } from '@/pages/HomePage';
import { WorkListingPage } from '@/pages/WorkListingPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { CapabilitiesPage } from '@/pages/CapabilitiesPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

import { PLACEHOLDER_PROJECTS, ProjectPlaceholder } from '@/data/placeholderData';

export function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectPlaceholder | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(false);

  // Handle direct navigation to project detail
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
    <div className="min-h-screen bg-[#090A0F] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#00F0FF] selection:text-[#090A0F] grain-overlay">
      {/* Top Navbar */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onToggleInspector={() => setInspectorOpen(true)}
      />

      {/* Main Page View Switcher with Framer Motion Smooth Transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (selectedProject?.id || '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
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

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Design System Token Inspector Drawer */}
      <DesignSystemInspector
        isOpen={inspectorOpen}
        onClose={() => setInspectorOpen(false)}
      />
    </div>
  );
}

export default App;
