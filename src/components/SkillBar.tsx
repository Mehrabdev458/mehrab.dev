import React from 'react';
import { motion } from 'framer-motion';
import { IconType } from 'react-icons';

interface SkillBarProps {
  name: string;
  percentage: number;
  icon: IconType;
  color: string;
  barColor: string;
  index: number;
}

export const SkillBar: React.FC<SkillBarProps> = ({
  name,
  percentage,
  icon: Icon,
  color,
  barColor,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-4 md:p-5 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-3">
          <div className={`${color} p-2 bg-slate-100 dark:bg-slate-800/80 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <h3 className="font-semibold text-sm md:text-base text-slate-800 dark:text-slate-100">
            {name}
          </h3>
        </div>
        <span className="text-xs md:text-sm font-mono font-bold text-slate-600 dark:text-slate-400">
          {percentage}%
        </span>
      </div>
      
      <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: index * 0.1 + 0.2 }}
          className={`h-full rounded-full ${barColor}`}
        />
      </div>
    </motion.div>
  );
};
