import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from "react";

const NavLink = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="group relative text-lg font-mono text-gray-400 hover:text-neon-green px-4 py-3 transition-colors duration-300"
  >
    <span className="relative z-10">{children}</span>
    <span className="absolute bottom-2 left-4 right-4 h-[1px] bg-neon-green scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left shadow-neon-green"></span>
  </Link>
);

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <nav aria-label="Main navigation">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.0, ease: 'easeInOut' }}
        className="mb-20 flex items-center justify-between py-4 md:px-10 lg:px-20 border-b border-neon-green/10"
      >
        {/* Logo */}
        <div className="flex flex-shrink-0 items-center">
          <Link to="/" aria-label="Home - S2/IO">
            <h1 className="text-2xl font-bold font-mono group">
              <span className="text-neon-green">&gt;</span>
              <span className="text-gray-300 group-hover:text-neon-cyan transition-colors duration-300"> S2</span>
              <span className="text-neon-purple">/</span>
              <span className="text-gray-300 group-hover:text-neon-cyan transition-colors duration-300">IO</span>
              <span className="animate-blink text-neon-green ml-0.5">_</span>
            </h1>
          </Link>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center justify-end mt-3">
          <ul className="flex ml-auto flex-wrap justify-end items-center" role="list">
            <li className="mr-2">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="Sharath Sunil_Resume.pdf"
                className="relative inline-flex items-center px-5 py-2 font-mono text-sm text-neon-green border border-neon-green/50 rounded hover:bg-neon-green/10 hover:shadow-neon-green transition-all duration-300"
              >
                <span className="mr-2">[</span>Resume<span className="ml-2">]</span>
              </a>
            </li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <li><NavLink to="/skills">Skills</NavLink></li>
            <li><NavLink to="/experience">Experience</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/projects">Projects</NavLink></li>
          </ul>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex items-center justify-end" ref={dropdownRef}>
          <button
            aria-label="Toggle navigation menu"
            aria-expanded={showDropdown}
            aria-controls="mobile-nav"
            className="text-neon-green hover:text-neon-cyan transition-colors p-2"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {showDropdown ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          {showDropdown && (
            <motion.ul
              id="mobile-nav"
              role="list"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute top-16 right-4 w-56 cyber-card rounded-lg py-2 z-50 border border-neon-green/30"
            >
              <li className="px-4 py-3 hover:bg-neon-green/5 border-b border-neon-green/10">
                <a target="_blank" rel="noopener noreferrer" href="Sharath Sunil_Resume.pdf" className="font-mono text-sm text-neon-green hover:text-neon-cyan">
                  [ Resume ]
                </a>
              </li>
              {[
                { to: '/contact', label: 'Contact' },
                { to: '/experience', label: 'Experience' },
                { to: '/about', label: 'About' },
                { to: '/projects', label: 'Projects' },
                { to: '/skills', label: 'Skills' },
              ].map(({ to, label }) => (
                <li key={to} className="px-4 py-3 hover:bg-neon-green/5">
                  <Link
                    to={to}
                    className="font-mono text-sm text-gray-400 hover:text-neon-green transition-colors"
                    onClick={() => setShowDropdown(false)}
                  >
                    <span className="text-neon-green mr-2">&gt;</span>{label}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
