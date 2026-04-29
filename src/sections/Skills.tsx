import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { SkillBar } from '../components/SkillBar';
import { skillsData } from '../data/portfolioData';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-400/10 dark:bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute right-10 top-1/4 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          subtitle="What I Am Good At" 
          title="Technical Skills" 
        />

        <div className="max-w-4xl mx-auto mb-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg">
            I've spent years learning and perfecting my craft. Here's a summary of my technical expertise and proficiency in various frontend tools and languages. I'm always looking to expand this list as I continue to grow as a developer.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skill, index) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              percentage={skill.percentage}
              icon={skill.icon}
              color={skill.color}
              barColor={skill.barColor}
              index={index}
            />
          ))}
        </div>

        {/* Decorative Note */}
        <div className="mt-12 text-center">
          <span className="inline-block px-4 py-2 bg-slate-100 dark:bg-slate-900/60 backdrop-blur-sm rounded-xl text-xs md:text-sm text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 font-medium">
            💡 Pro Tip: Hover over the skill cards to see them in action!
          </span>
        </div>

      </div>
    </section>
  );
};
