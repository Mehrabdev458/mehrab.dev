import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight } from 'react-icons/fa';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { InteractiveBg } from '../components/InteractiveBg';

export const Hero: React.FC = () => {
  const titles = [
    'Frontend Developer',
    'React Developer',
    'Future Full Stack Developer'
  ];
  
  const typedText = useTypingEffect(titles, 100, 50, 2000);

  const handleHireMeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      <InteractiveBg />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12 md:py-20">
          
          {/* Text Content */}
          <div className="col-span-1 lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold font-mono tracking-wider text-cyan-500 bg-cyan-500/10 border border-cyan-400/20 dark:text-cyan-400 dark:bg-cyan-500/5 mb-4 inline-block">
                WELCOME TO MY PORTFOLIO
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white"
            >
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
                Mehrab Zafar
              </span>
            </motion.h1>

            {/* Typing effect title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-8 sm:h-10 mt-3 flex items-center justify-center lg:justify-start"
            >
              <h2 className="text-xl sm:text-2xl font-bold font-mono text-slate-700 dark:text-slate-300">
                A <span className="text-cyan-500 dark:text-cyan-400">{typedText}</span>
                <span className="inline-block w-0.5 h-6 bg-cyan-400 ml-1 animate-pulse" />
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              I build premium, responsive, and high-performance user interfaces with clean code and smooth animations. Passionate about transforming concepts into stunning visual experiences.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(34, 211, 238, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                onClick={handleHireMeClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-white font-bold rounded-xl shadow-lg transition-all cursor-pointer"
              >
                Hire Me
                <FaArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, backgroundColor: 'rgba(243, 244, 246, 0.8)' }}
                whileTap={{ scale: 0.98 }}
                href="https://docs.google.com/document/d/1BJ1rPp57P_tk7iYIq32g0b5yuUFGdGYJ/edit?usp=drivesdk&ouid=100396018787854704670&rtpof=true&sd=true" // or a real path if available
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/60 dark:bg-slate-800/60 dark:hover:bg-slate-800/90 backdrop-blur-sm text-slate-800 dark:text-white font-bold rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                Download Resume
                <FaDownload className="w-4 h-4 text-cyan-500" />
              </motion.a>
            </motion.div>
          </div>

          {/* Visual Element / Profile Illustration */}
          <div className="col-span-1 lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96"
            >
              {/* Outer decorative ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/40 dark:border-cyan-400/20"
              />

              {/* Inner decorative ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-dotted border-purple-500/40 dark:border-purple-500/20"
              />

              {/* Glowing Background behind image */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 dark:from-cyan-500/10 dark:to-purple-500/10 blur-xl animate-pulse" />

              {/* Profile Wrapper with Glassmorphism */}
              <div className="absolute inset-8 rounded-full border border-white/20 dark:border-slate-800/50 bg-white/10 dark:bg-slate-900/40 backdrop-blur-md shadow-2xl overflow-hidden flex items-center justify-center">
                {/* Fallback initials if no image */}
                <span className="text-6xl md:text-8xl font-black font-mono tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 select-none">
                  MZ
                </span>
                
                {/* Profile Image (Optional - can be added later) */}
                {/* <img src="/images/profile.jpg" alt="Mehrab Zafar" className="w-full h-full object-cover" /> */}
              </div>
              
              {/* Floating tech badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-[15%] right-[0%] bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-3 rounded-2xl shadow-md border border-slate-200 dark:border-slate-700/50 flex items-center justify-center text-cyan-400 font-bold"
              >
                ⚛️ React
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="absolute bottom-[20%] left-[-5%] bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-3 rounded-2xl shadow-md border border-slate-200 dark:border-slate-700/50 flex items-center justify-center text-yellow-500 font-bold"
              >
                🟨 JS
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
                className="absolute bottom-4 right-[10%] bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-2.5 rounded-2xl shadow-md border border-slate-200 dark:border-slate-700/50 flex items-center justify-center text-sky-400 font-bold text-xs"
              >
                🎨 Tailwind
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
