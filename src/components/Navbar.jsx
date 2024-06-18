import { useState } from 'react';
import { motion } from 'framer-motion';

const Navbar = ({ onComponentChange }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  
  return (
    <div>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.0, ease: 'easeInOut' }}
        className="mb-20 flex items-center justify-between py-4 md:px-10 lg:px-20"
      >
        <div className="flex flex-shrink-0 items-center">
          <a href="/">
          <h1 className="text-2xl font-bold text-gray-400 hover:underline hover:text-gray-700">S2/IO</h1>
          </a>
        
        </div>
        <div className="hidden md:flex items-center justify-end">
          <ul className="flex flex-wrap justify-end">
            <li className="mr-6 relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-green-400 to-blue-600 group-hover:from-green-400 group-hover:to-blue-600 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800">
              <a href="/Sharath Sunil_Resume.pdf" className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
                Resume
              </a>
            </li>
            <li className="mr-6">
              <a href="#" onClick={() => onComponentChange('Contact')} className="text-lg font-medium text-gray-400 hover:text-gray-700 hover:underline">
                Contact
              </a>
            </li>
            <li className="mr-6">
              <a href="#" onClick={() => onComponentChange('Terminal')} className="text-lg font-medium text-gray-400 hover:text-gray-700 hover:underline">
                About
              </a>
            </li>
            <li className="mr-6">
              <a href="#" onClick={() => onComponentChange('Projects')} className="text-lg font-medium text-gray-400 hover:text-gray-700 hover:underline">
                Projects
              </a>
            </li>
            <li className="mr-6">
              <a href="#" onClick={() => onComponentChange('Skills')} className="text-lg font-medium text-gray-400 hover:text-gray-700 hover:underline">
                Skills
              </a>
            </li>
          </ul>
        </div>
        <div className="md:hidden flex items-center justify-end">
          <button
            className="text-lg font-medium text-gray-600 hover:text-gray-900"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          {showDropdown && (
            <motion.ul
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute top-12 right-0 w-40 bg-white shadow-md py-2"
            >
              <li className="px-4 py-2 hover:bg-gray-100">
                <a href="#" className="text-lg font-medium text-gray-600 hover:text-gray-900">
                  Resume
                </a>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <a href="#" className="text-lg font-medium text-gray-600 hover:text-gray-900" onClick={() => onComponentChange('Contact')}>
                  Contact
                </a>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <a href="#" className="text-lg font-medium text-gray-600 hover:text-gray-900" onClick={() => onComponentChange('Terminal')}>
                  About
                </a>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <a href="#" className="text-lg font-medium text-gray-600 hover:text-gray-900" onClick={() => onComponentChange('Projects')}>
                  Projects
                </a>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <a href="#" className="text-lg font-medium text-gray-600 hover:text-gray-900" onClick={() => onComponentChange('Skills')}>
                  Skills
                </a>
              </li>
            </motion.ul>
          )}
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;