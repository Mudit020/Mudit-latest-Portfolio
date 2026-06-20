import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';

const navLinks = [
  { name: 'Projects', to: 'projects' },
  { name: 'Skills', to: 'skills' },
  { name: 'About', to: 'about' },
  { name: 'Contact', to: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="text-2xl font-bold text-white cursor-pointer">
          Mudit<span className="text-primaryYellow">.</span>
        </div>
        
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-primaryYellow"
              className="text-textSecondary hover:text-white cursor-pointer transition-colors duration-300 font-medium"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="/Resume.pdf"
            download="Mudit_Resume.pdf"
            className="px-5 py-2 rounded-full border border-primaryYellow text-primaryYellow hover:bg-primaryYellow hover:text-bgMain transition-colors duration-300 font-semibold text-sm"
          >
            Resume
          </a>
        </div>
        
        {/* Mobile menu could be implemented here */}
      </div>
    </nav>
  );
};

export default Navbar;
