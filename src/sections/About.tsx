import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { FaCode, FaLightbulb, FaRocket } from 'react-icons/fa';

export const About: React.FC = () => {
  const stats = [
    { label: 'Projects Completed', value: '15+', icon: FaRocket },
    { label: 'Hours Coding', value: '1,500+', icon: FaCode },
    { label: 'Happy Clients', value: '5+', icon: FaLightbulb }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50/30 dark:bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          subtitle="Get To Know Me" 
          title="About Me" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Illustration or Image Side */}
          <div className="col-span-1 lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative bg-white/40 dark:bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl max-w-md w-full overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-400 to-purple-500 blur-2xl rounded-full opacity-20" />
              
              <h3 className="text-xl font-bold font-mono mb-4 text-cyan-500 dark:text-cyan-400">
                &lt;WhoAmI&gt;
              </h3>
              
              <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 font-mono mb-4 leading-relaxed">
                <span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = {'{'}
                <br />
                &nbsp;&nbsp;<span className="text-amber-400">name</span>: <span className="text-emerald-400">'Mehrab Zafar'</span>,
                <br />
                &nbsp;&nbsp;<span className="text-amber-400">role</span>: <span className="text-emerald-400">'Frontend React Developer'</span>,
                <br />
                &nbsp;&nbsp;<span className="text-amber-400">country</span>: <span className="text-emerald-400">'Pakistan'</span>,
                <br />
                &nbsp;&nbsp;<span className="text-amber-400">passionate</span>: <span className="text-cyan-400">true</span>,
                <br />
                &nbsp;&nbsp;<span className="text-amber-400">loves</span>: [<span className="text-emerald-400">'React'</span>, <span className="text-emerald-400">'Tailwind'</span>, <span className="text-emerald-400">'Clean Code'</span>]
                <br />
                {'}'};
              </p>

              <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 font-mono">
                <span className="text-purple-400">function</span> <span className="text-blue-400">getVision</span>() {'{'}
                <br />
                &nbsp;&nbsp;<span className="text-purple-400">return</span> <span className="text-emerald-400">'To build seamless full-stack web experiences.'</span>;
                <br />
                {'}'}
              </p>
              
              <div className="mt-6 text-right">
                <span className="text-xl font-bold font-mono text-purple-500 dark:text-purple-400">
                  &lt;/WhoAmI&gt;
                </span>
              </div>
            </motion.div>
          </div>

          {/* Text/Content Side */}
          <div className="col-span-1 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Designing & Developing Interfaces that
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500"> Matter</span>
              </h3>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg">
                My journey into web development started from a genuine curiosity about how things work on the internet. As a self-taught developer, I have cultivated strong problem-solving skills and the ability to learn and adapt quickly.
              </p>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg">
                I specialize in crafting high-quality user interfaces using <strong>React.js</strong> and <strong>Tailwind CSS</strong>. I am deeply passionate about semantic HTML, CSS architecture, and modern JavaScript features. My goal is always to deliver pixel-perfect, highly responsive products that offer exceptional user experiences.
              </p>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg">
                Currently, I'm expanding my horizons into Full Stack development, adding server-side technologies and databases to my toolkit to build robust, complete applications from the ground up.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="bg-white/50 dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200/50 dark:border-slate-800/50 p-4 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow group"
                    >
                      <div className="text-cyan-500 dark:text-cyan-400 mb-1 flex justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h4 className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                        {stat.value}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1 uppercase tracking-wider">
                        {stat.label}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
