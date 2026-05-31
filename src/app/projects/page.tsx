'use client';

import { useState, useMemo } from 'react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import SectionHeader from '@/components/ui/SectionHeader';
import ProjectCard from '@/components/projects/ProjectCard';
import ProjectFilter from '@/components/projects/ProjectFilter';
import projects from '@/data/projects';

const categories = ['All', 'AI/ML', 'Web', 'Freelance', 'Research'];

const categoryMap: Record<string, string> = {
  All: 'all',
  'AI/ML': 'ai-ml',
  Web: 'web',
  Freelance: 'freelance',
  Research: 'research',
};

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    const mappedCategory = categoryMap[activeCategory];
    return projects.filter((p) => p.category === mappedCategory);
  }, [activeCategory]);

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
      <Breadcrumbs />
      <SectionHeader
        cellNumber={1}
        title="Projects"
        comment="me.projects.all()"
      />

      <ProjectFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        categories={categories}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
          gap: '16px',
        }}
      >
        {filteredProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div
          style={{
            textAlign: 'center',
            padding: '48px 20px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13px',
            color: '#555',
          }}
        >
          {'# no projects found in this category'}
        </div>
      )}
    </div>
  );
}
