import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  image: string;
  index: number;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  role,
  text,
  image,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative bg-white/50 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
    >
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 text-slate-200 dark:text-slate-800 text-3xl md:text-4xl">
        <FaQuoteLeft />
      </div>

      {/* Testimonial Text */}
      <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 italic mb-6 leading-relaxed flex-grow relative z-10">
        "{text}"
      </p>

      {/* Client Info */}
      <div className="flex items-center space-x-4 mt-auto border-t border-slate-100 dark:border-slate-800/60 pt-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full overflow-hidden border-2 border-cyan-400">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="text-base font-bold text-slate-800 dark:text-white">
            {name}
          </h4>
          <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400">
            {role}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
