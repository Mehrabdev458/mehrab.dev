import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { projectsData } from '../data/portfolioData';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-slate-50/30 dark:bg-slate-950/20 relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-cyan-400/5 dark:bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute left-0 top-0 w-80 h-80 bg-purple-400/5 dark:bg-purple-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          subtitle="My Work" 
          title="Featured Projects" 
        />

        <div className="max-w-3xl mx-auto mb-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg">
            Here's a curated selection of my projects that demonstrate my technical skills, design aesthetics, and problem-solving abilities. Every project is built with responsiveness, optimal performance, and user experience in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              tags={project.tags}
              liveLink={project.liveLink}
              githubLink={project.githubLink}
              icon={project.icon}
              index={index}
            />
          ))}
        </div>

        {/* GitHub Contribution Note */}
        <div className="mt-16 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-slate-800/60 rounded-2xl p-6 md:p-8 text-center max-w-3xl mx-auto shadow-sm">
          <h4 className="text-lg md:text-xl font-bold text-slate-800 dark:text-white mb-2">
            Want to see more code?
          </h4>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mb-4">
            My journey doesn't stop here. I am pushing code daily and exploring new libraries, frameworks, and patterns. Check out my GitHub repositories to see my commit history, code structure, and ongoing projects.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 font-bold font-mono tracking-wider text-xs px-5 py-2.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 rounded-xl shadow-md transition-all duration-300"
          >
            ⭐ VIEW ALL REPOSITORIES
          </a>
        </div>

      </div>
    </section>
  );
};
