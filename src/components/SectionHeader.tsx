import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  center?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, center = true }) => {
  return (
    <div className={`mb-12 md:mb-16 ${center ? 'text-center' : 'text-left'}`}>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-sm md:text-base font-semibold font-mono tracking-widest text-cyan-500 dark:text-cyan-400 uppercase"
      >
        {subtitle}
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative mt-2 inline-block"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h2>
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: '40%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`absolute bottom-[-8px] h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full ${
            center ? 'left-1/2 -translate-x-1/2' : 'left-0'
          }`}
        />
      </motion.div>
    </div>
  );
};
