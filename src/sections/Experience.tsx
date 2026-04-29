import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { experiencesData } from '../data/portfolioData';
import { FaGraduationCap } from 'react-icons/fa';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          subtitle="My Story" 
          title="Learning Journey" 
        />

        <div className="max-w-3xl mx-auto mb-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg">
            As a dedicated self-taught frontend developer, my journey has been driven by pure passion and continuous curiosity. Here's a look at my timeline, highlighting my growth, practical experience, and future goals.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 md:hidden" />

          {/* Timeline Cards */}
          <div className="space-y-12">
            {experiencesData.map((exp, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div key={exp.id} className="relative flex flex-col md:flex-row items-start md:items-center">
                  {/* Timeline Dot (Center) */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-slate-900 dark:bg-slate-100 border-4 border-cyan-400 shadow-md flex items-center justify-center -translate-x-1/2 z-10 text-xs font-bold text-cyan-400 dark:text-slate-900">
                    {exp.id}
                  </div>

                  {/* Date Badge for Mobile */}
                  <div className="ml-12 md:hidden mb-2 text-sm font-bold font-mono text-cyan-500 dark:text-cyan-400">
                    {exp.date}
                  </div>

                  {/* Card Container */}
                  <div className={`w-full md:w-[45%] ml-12 md:ml-0 ${
                    isEven ? 'md:mr-auto md:text-right md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="bg-white/50 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 relative group"
                    >
                      {/* Floating Date for Desktop */}
                      <div className={`hidden md:block absolute top-6 font-bold font-mono text-sm text-slate-400 dark:text-slate-500 w-32 ${
                        isEven ? 'left-full pl-8 text-left' : 'right-full pr-8 text-right'
                      }`}>
                        {exp.date}
                      </div>

                      {/* Header */}
                      <div className="mb-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-cyan-500 dark:text-cyan-400 font-mono">
                          {exp.subtitle}
                        </span>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white mt-1">
                          {exp.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Tags */}
                      <div className={`flex flex-wrap gap-2 mt-4 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/50 font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Big visual icon at bottom of timeline */}
        <div className="flex justify-center mt-12 relative">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-500 text-white rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-slate-950 z-20"
          >
            <FaGraduationCap className="w-5 h-5" />
          </motion.div>
        </div>

      </div>
    </section>
  );
};
