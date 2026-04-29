import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { TestimonialCard } from '../components/TestimonialCard';
import { testimonialsData } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          subtitle="Success Stories" 
          title="Client Testimonials" 
        />

        <div className="max-w-3xl mx-auto mb-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg">
            Client satisfaction is my ultimate priority. Here is what some of my freelance clients and collaborators have said about working with me on web design and React projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              role={testimonial.role}
              text={testimonial.text}
              image={testimonial.image}
              index={index}
            />
          ))}
        </div>

        {/* Floating review stars decorative element */}
        <div className="mt-12 text-center">
          <div className="flex items-center justify-center text-amber-400 text-xl md:text-2xl gap-1">
            {'★★★★★'.split('').map((star, i) => (
              <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 0.15}s` }}>{star}</span>
            ))}
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-mono mt-2 uppercase tracking-widest">
            5.0 AVERAGE RATING ACROSS PLATFORMS
          </p>
        </div>

      </div>
    </section>
  );
};
