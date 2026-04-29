import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { ServiceCard } from '../components/ServiceCard';
import { servicesData } from '../data/portfolioData';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-50/30 dark:bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          subtitle="What I Offer" 
          title="My Services" 
        />

        <div className="max-w-3xl mx-auto mb-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg">
            I help clients build premium, responsive, and blazing fast web solutions. From standard landing pages to complex Single Page Applications, I provide top-tier frontend development services tailored to your specific needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
              gradient={service.gradient}
              index={index}
            />
          ))}
        </div>

        {/* CTA in Services */}
        <div className="mt-16 text-center">
          <p className="text-lg md:text-xl font-medium text-slate-800 dark:text-slate-200 mb-4">
            Have a project in mind or need custom solutions?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('contact');
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
            }}
            className="inline-flex items-center justify-center font-bold font-mono tracking-wider text-sm px-6 py-3 border border-cyan-400/50 text-cyan-500 dark:text-cyan-400 rounded-xl hover:bg-cyan-500 hover:text-white dark:hover:bg-cyan-500 dark:hover:text-slate-950 transition-all duration-300"
          >
            LET'S WORK TOGETHER
          </a>
        </div>

      </div>
    </section>
  );
};
