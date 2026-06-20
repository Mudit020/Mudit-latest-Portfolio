import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaArrowDown } from 'react-icons/fa';

const roles = [
  "Android Developer",
  "Web Developer",
  "Problem Solver",
  "Software Engineer"
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 px-6 md:px-12 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primaryYellow/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Mudit Raj Gajpal
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-12 md:h-16 mb-6"
        >
          <AnimatePresence mode="wait">
            <motion.h2
              key={roleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-4xl font-bold text-primaryYellow"
            >
              {roles[roleIndex]}
            </motion.h2>
          </AnimatePresence>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-textSecondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Computer Science student passionate about building modern Android applications and web experiences that solve real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-16 w-full"
        >
          <Link
            to="projects"
            smooth={true}
            duration={500}
            offset={-80}
            className="w-full sm:w-auto px-8 py-3 bg-primaryYellow text-bgMain font-bold rounded-full hover:bg-accentYellow hover:shadow-[0_0_20px_rgba(255,195,0,0.4)] transition-all duration-300 cursor-pointer text-center"
          >
            View Projects
          </Link>
          <a
            href="/Resume.pdf"
            download="Mudit_Resume.pdf"
            className="w-full sm:w-auto px-8 py-3 bg-bgSecondary text-white font-bold rounded-full border border-gray-700 hover:border-primaryYellow transition-all duration-300 text-center"
          >
            Download Resume
          </a>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-3xl border-t border-white/10 pt-8"
        >
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white mb-1">5+</span>
            <span className="text-sm text-textSecondary uppercase tracking-wider">Projects</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white mb-1">Android</span>
            <span className="text-sm text-textSecondary uppercase tracking-wider">Development</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white mb-1">Web</span>
            <span className="text-sm text-textSecondary uppercase tracking-wider">Development</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white mb-1">CSE</span>
            <span className="text-sm text-textSecondary uppercase tracking-wider">Student</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-textSecondary uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <FaArrowDown className="text-primaryYellow" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
