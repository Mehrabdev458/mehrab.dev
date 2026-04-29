import React from 'react';
import { motion } from 'framer-motion';
import { IconType } from 'react-icons';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: IconType;
  gradient: string;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon: Icon,
  gradient,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white/50 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-2 overflow-hidden"
    >
      {/* Background Gradient Glow */}
      <div className={`absolute -right-10 -bottom-10 w-40 h-40 bg-gradient-to-br ${gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 dark:group-hover:opacity-10 transition-opacity duration-500`} />

      {/* Service Icon */}
      <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br ${gradient} p-3 text-white shadow-lg shadow-cyan-500/10 mb-5 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-full h-full" />
      </div>

      {/* Service Content */}
      <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
        {title}
      </h3>
      
      <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};
