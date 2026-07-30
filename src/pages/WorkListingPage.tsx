import React, { useState } from 'react';
import { Search, LayoutGrid, ListFilter, ArrowUpRight, RotateCcw } from 'lucide-react';
import { PLACEHOLDER_PROJECTS, ProjectPlaceholder } from '@/data/placeholderData';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { Button } from '@/components/common/Button';

interface WorkListingPageProps {
  onSelectProject?: (project: ProjectPlaceholder) => void;
}

export const WorkListingPage: React.FC<WorkListingPageProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'masonry' | 'table'>('masonry');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const categories = [
    'All',
    'Spatial Architecture',
    'Real-Time Light',
    'Spatial Audio Architecture',
    'Sensory Materials',
    'Interactive Environments',
  ];

  const filteredProjects = PLACEHOLDER_PROJECTS.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const aspectRatios: Array<'landscape' | 'portrait' | 'tall' | 'classic' | 'square' | 'wide'> = [
    'landscape',
    'portrait',
    'classic',
    'tall',
    'wide',
    'square',
  ];

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F7F6F4] pt-36 pb-28">
      <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Editorial Title */}
        <SectionTitle
          title="Work Archive"
          subtitle="A curated exhibition of physical installations, kinetic light architecture, and spatial environments."
        />

        {/* Filter & Search Bar */}
        <div className="mb-14 bg-[#0E0E12] border border-white/10 p-5 rounded-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-5 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          {/* Search Box */}
          <div className="relative flex-grow max-w-md">
            <Search className="w-4 h-4 text-[#7E7C77] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or locations..."
              className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-xs font-sans text-white pl-11 pr-4 py-3 rounded-full outline-none transition-colors"
            />
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-sans text-xs uppercase tracking-wider px-4 py-2.5 rounded-full border whitespace-nowrap transition-colors font-medium ${
                  selectedCategory === cat
                    ? 'bg-[#F7F6F4] text-[#070709] border-[#F7F6F4]'
                    : 'bg-[#070709] text-[#C5C2BD] border-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-[#070709] border border-white/10 p-1.5 rounded-full shrink-0">
            <button
              onClick={() => setViewMode('masonry')}
              className={`p-2 rounded-full transition-colors ${
                viewMode === 'masonry' ? 'bg-[#181820] text-white' : 'text-[#7E7C77] hover:text-white'
              }`}
              title="Editorial Masonry Gallery"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-full transition-colors ${
                viewMode === 'table' ? 'bg-[#181820] text-white' : 'text-[#7E7C77] hover:text-white'
              }`}
              title="Index Table"
            >
              <ListFilter className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* EDITORIAL GALLERY OR EMPTY STATE */}
        {/* ========================================================================= */}
        {filteredProjects.length === 0 ? (
          <div className="bg-[#0E0E12] border border-white/10 p-16 rounded-sm text-center max-w-2xl mx-auto space-y-6 my-12 shadow-[0_30px_70px_rgba(0,0,0,0.8)]">
            <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest font-medium">
              NO MATCHES FOUND
            </div>
            <h3 className="font-sans text-3xl font-bold text-white">
              No Exhibitions Match Your Criteria
            </h3>
            <p className="font-sans text-sm text-[#C5C2BD] leading-relaxed font-light">
              We couldn&apos;t find any projects matching &quot;{searchQuery}&quot; under the &quot;{selectedCategory}&quot; category.
            </p>
            <Button
              variant="secondary"
              size="md"
              icon={RotateCcw}
              iconPosition="left"
              onClick={handleResetFilters}
              className="mx-auto"
            >
              Reset Archive Filters
            </Button>
          </div>
        ) : viewMode === 'masonry' ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {filteredProjects.map((project, index) => {
              const isDimmed = hoveredProjectId !== null && hoveredProjectId !== project.id;
              return (
                <div
                  key={project.id}
                  className="break-inside-avoid transition-all duration-500"
                  onMouseEnter={() => setHoveredProjectId(project.id)}
                  onMouseLeave={() => setHoveredProjectId(null)}
                >
                  <ProjectCard
                    project={project}
                    onSelect={onSelectProject}
                    aspectRatio={aspectRatios[index % aspectRatios.length]}
                    isDimmed={isDimmed}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          /* INDEX TABLE VIEW */
          <div className="bg-[#0E0E12] border border-white/10 rounded-sm overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#070709] font-sans text-xs text-[#E2DFD8] uppercase tracking-wider font-medium">
                  <th className="p-5">Installation</th>
                  <th className="p-5">Category</th>
                  <th className="p-5">Location</th>
                  <th className="p-5">Spatial Scale</th>
                  <th className="p-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] font-sans text-xs">
                {filteredProjects.map((project) => (
                  <tr
                    key={project.id}
                    onClick={() => onSelectProject?.(project)}
                    className="hover:bg-[#181820] cursor-pointer transition-colors group"
                  >
                    <td className="p-5 font-sans text-base font-bold text-white group-hover:text-[#E2DFD8]">
                      {project.title}
                    </td>
                    <td className="p-5 text-[#C5C2BD]">{project.category}</td>
                    <td className="p-5 text-[#C5C2BD]">{project.location}</td>
                    <td className="p-5 text-[#F7F6F4]">
                      {project.metrics[0]?.value} {project.metrics[0]?.unit}
                    </td>
                    <td className="p-5 text-right">
                      <div className="inline-flex items-center gap-1.5 text-[#E2DFD8] group-hover:translate-x-1 transition-transform uppercase tracking-wider font-medium">
                        <span>Explore</span>
                        <ArrowUpRight className="w-4 h-4" />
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
