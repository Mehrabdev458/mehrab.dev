import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';
import { contactData, navigationLinks } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 border-t border-slate-800/80 relative">
      {/* Small Glowing top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-slate-800/60 pb-10">
          
          {/* Brand/Logo */}
          <div className="text-center md:text-left">
            <motion.a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="text-xl md:text-2xl font-bold tracking-widest font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 cursor-pointer inline-block"
            >
              MEHRAB.DEV
            </motion.a>
            <p className="text-xs md:text-sm text-slate-500 mt-2 max-w-xs mx-auto md:mx-0">
              Crafting premium user interfaces and modern React applications with clean code.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
            {navigationLinks.slice(0, 5).map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-cyan-400 transition-colors cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-end gap-4">
            {contactData.socials.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, color: '#22d3ee', backgroundColor: 'rgba(255,255,255,0.05)' }}
                  className="p-3 bg-slate-800/50 text-slate-300 rounded-xl hover:shadow-md transition-all border border-slate-700/30 flex items-center justify-center cursor-pointer"
                  aria-label={`Visit my ${social.name}`}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              );
            })}
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-8 gap-4 text-xs md:text-sm text-slate-500 font-mono">
          <div>
            &copy; {currentYear} Mehrab Zafar. All rights reserved.
          </div>
          
          <div className="flex items-center gap-4">
            <span>Built with React & Tailwind CSS</span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors cursor-pointer flex items-center gap-1 font-sans font-semibold text-xs"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <FaArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
