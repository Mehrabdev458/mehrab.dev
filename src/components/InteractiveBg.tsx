import React from 'react';
import { motion } from 'framer-motion';

export const InteractiveBg: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 right-0 h-[800px] bg-gradient-to-b from-cyan-500/10 via-purple-500/5 to-transparent dark:from-cyan-500/5 dark:via-purple-500/2 dark:to-transparent blur-3xl opacity-50" />
      
      {/* Floating Circles */}
      <motion.div
        className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-cyan-400/10 dark:bg-cyan-500/5 blur-2xl"
        animate={{
          x: [0, 50, -20, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute top-1/3 right-[15%] w-96 h-96 rounded-full bg-purple-500/10 dark:bg-purple-600/5 blur-3xl"
        animate={{
          x: [0, -40, 60, 0],
          y: [0, 50, -30, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      <motion.div
        className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-pink-500/10 dark:bg-pink-600/5 blur-2xl"
        animate={{
          x: [0, 30, -50, 0],
          y: [0, 40, 30, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
      />

      {/* Modern Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />
    </div>
  );
};
