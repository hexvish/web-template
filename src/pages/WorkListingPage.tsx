import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, LayoutGrid, ListFilter, ArrowUpRight, Cpu, SlidersHorizontal } from 'lucide-react';
import { PLACEHOLDER_PROJECTS, ProjectPlaceholder } from '@/data/placeholderData';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { Tag } from '@/components/common/Tag';
import { Button } from '@/components/common/Button';

interface WorkListingPageProps {
  onSelectProject: (project: ProjectPlaceholder) => void;
}

export const WorkListingPage: React.FC<WorkListingPageProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const categories = [
    'All',
    'Spatial Architecture',
    'Real-Time Graphics',
    'Spatial Audio',
    'Hardware Systems',
    'Sensory Simulation',
  ];

  const filteredProjects = PLACEHOLDER_PROJECTS.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#090A0F] text-[#F3F4F6] pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header Title */}
        <SectionTitle
          index="01"
          title="WORK ARCHIVE & REPOSITORY"
          subtitle="[PLACEHOLDER_COPY / Comprehensive index of experimental installations, kinetic media architecture, and custom hardware platforms.]"
        />

        {/* Filter Controls Bar */}
        <div className="mb-12 bg-[#111319] border border-white/10 p-4 rounded-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-grow max-w-md">
            <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="[ SEARCH BY PROJECT CODE / KEYWORD ]"
              className="w-full bg-[#090A0F] border border-white/10 focus:border-[#00F0FF] text-xs font-mono-tech text-white pl-10 pr-4 py-2.5 rounded-sm outline-none transition-colors"
            />
          </div>

          {/* Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-mono-tech text-xs uppercase px-3 py-2 rounded-sm border whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#00F0FF] text-[#090A0F] border-[#00F0FF] font-bold'
                    : 'bg-[#090A0F] text-[#9CA3AF] border-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* View Switcher Toggle */}
          <div className="flex items-center gap-1 bg-[#090A0F] border border-white/10 p-1 rounded-sm shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-sm transition-colors ${
                viewMode === 'grid' ? 'bg-[#1D212A] text-[#00F0FF]' : 'text-[#6B7280] hover:text-white'
              }`}
              title="Asymmetrical Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-sm transition-colors ${
                viewMode === 'table' ? 'bg-[#1D212A] text-[#00F0FF]' : 'text-[#6B7280] hover:text-white'
              }`}
              title="Technical Matrix Table View"
            >
              <ListFilter className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* VIEW MODE 1: ASYMMETRICAL EDITORIAL GRID */}
        {/* ========================================================================= */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
                aspectRatio={index % 3 === 0 ? 'landscape' : index % 3 === 1 ? 'square' : 'portrait'}
              />
            ))}
          </div>
        ) : (
          /* ========================================================================= */
          /* VIEW MODE 2: TECHNICAL MATRIX TABLE VIEW */
          /* ========================================================================= */
          <div className="bg-[#111319] border border-white/10 rounded-sm overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#090A0F] font-mono-tech text-xs text-[#00F0FF]">
                  <th className="p-4">[ CODE ]</th>
                  <th className="p-4">[ TITLE & CATEGORY ]</th>
                  <th className="p-4">[ LOCATION ]</th>
                  <th className="p-4">[ SPATIAL METRIC ]</th>
                  <th className="p-4">[ HARDWARE TECH ]</th>
                  <th className="p-4 text-right">[ ACTION ]</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05] font-mono-tech text-xs">
                {filteredProjects.map((project) => (
                  <tr
                    key={project.id}
                    onClick={() => onSelectProject(project)}
                    className="hover:bg-[#1D212A] cursor-pointer transition-colors group"
                  >
                    <td className="p-4 text-[#00F0FF] font-bold">{project.code}</td>
                    <td className="p-4">
                      <div className="font-display text-sm font-bold text-white group-hover:text-[#00F0FF]">
                        {project.title}
                      </div>
                      <div className="text-[10px] text-[#9CA3AF] mt-0.5">{project.category}</div>
                    </td>
                    <td className="p-4 text-[#9CA3AF]">{project.location}</td>
                    <td className="p-4 text-[#F3F4F6]">
                      {project.metrics[0]?.label.replace('[METRIC / ', '').replace(']', '')}:{' '}
                      <strong className="text-[#00F0FF]">{project.metrics[0]?.value} {project.metrics[0]?.unit}</strong>
                    </td>
                    <td className="p-4 text-[#6B7280]">
                      {project.technicalStack.slice(0, 2).map((t) => t.replace('[TECH / ', '').replace(']', '')).join(', ')}
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-1 text-[#00F0FF] group-hover:translate-x-1 transition-transform">
                        <span>[ VIEW ]</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
