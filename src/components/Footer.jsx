import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-10 border-t border-white/10 bg-bgMain">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-white mb-2">
            Mudit<span className="text-primaryYellow">.</span>
          </h2>
          <p className="text-sm text-textSecondary">
            © 2026 Mudit Raj Gajpal. All rights reserved.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="https://github.com/Mudit020" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-bgCard border border-white/5 flex items-center justify-center text-textSecondary hover:text-bgMain hover:bg-primaryYellow hover:border-primaryYellow transition-all duration-300 transform hover:-translate-y-1">
            <FaGithub size={18} />
          </a>
          <a href="https://www.linkedin.com/in/mudit-raj-gajpal-2b5b74290" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-bgCard border border-white/5 flex items-center justify-center text-textSecondary hover:text-bgMain hover:bg-primaryYellow hover:border-primaryYellow transition-all duration-300 transform hover:-translate-y-1">
            <FaLinkedin size={18} />
          </a>
          <a href="mailto:muditraj004@gmail.com" className="w-10 h-10 rounded-full bg-bgCard border border-white/5 flex items-center justify-center text-textSecondary hover:text-bgMain hover:bg-primaryYellow hover:border-primaryYellow transition-all duration-300 transform hover:-translate-y-1">
            <FaEnvelope size={18} />
          </a>
        </div>

        <div className="text-sm text-textSecondary text-center md:text-right">
          <p>Designed and Developed by <span className="text-primaryYellow font-semibold">Mudit</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
