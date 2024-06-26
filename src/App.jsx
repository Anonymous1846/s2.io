import Footer from "./components/Footer";
import Terminal from "./components/Terminal";
import Projects from './components/Projects'
import Skills from "./components/Skills";
import Contact from './components/Contact'
import { motion } from 'framer-motion';
import { useState,useEffect,useRef } from "react";
import Cursor from "./components/Cursor";
import {Routes,Route,BrowserRouter, Link,Navigate } from 'react-router-dom'
import NotFound from "./components/Not Found"


const App = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);
    return (
    <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900">
      <div className="fixed top-0 -z-10 h-full w-full">
        <div className="relative size-full bg-slate-950">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
      </div>
      <div className="container mx-auto px-8">
        <BrowserRouter>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.0, ease: 'easeInOut' }}
        className="mb-20 flex items-center justify-between py-4 md:px-10 lg:px-20"
      >
        <div className="flex flex-shrink-0 items-center">
          <Link to="/">
          <h1 className="text-2xl font-bold text-gray-300  hover:text-gray-700 group">S2/IO
          <div className="bg-gray-500 h-[1.2px] w-0 group-hover:w-full transition-all duration-200"></div>
          </h1>
        
          </Link>
        
        </div>
        <div className="hidden md:flex items-center justify-end mt-3">
          <ul className="flex ml-auto flex-wrap justify-end">
            <li className="mr-4 relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-green-400 to-blue-600 group-hover:from-green-400 group-hover:to-blue-600 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800">
              <a target="_blank" rel="noopener noreferrer" href="Sharath Sunil_Resume.pdf" className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
                Resume
              </a>
            </li>
            <li className="mr-2">
            <Link to="/contact" className="group relative overflow-hidden  text-lg font-medium text-gray-300 hover:text-gray-700  px-4 py-3">
  <span className="ease absolute left-0 top-0 h-0 w-0 border-t-2 border-violet-600 rounded-tl-md transition-all duration-200 group-hover:w-full"></span>
  <span className="ease absolute right-0 top-0 h-0 w-0 border-r-2 border-violet-600 rounded-tr-md transition-all duration-200 group-hover:h-full"></span>
  <span className="ease absolute bottom-0 right-0 h-0 w-0 border-b-2 border-violet-600 rounded-br-md transition-all duration-200 group-hover:w-full"></span>
  <span className="ease absolute bottom-0 left-0 h-0 w-0 border-l-2 border-violet-600 rounded-bl-md transition-all duration-200 group-hover:h-full"></span>
  Contact
</Link>
</li>
<li className="mr-2">
  <Link to="/skills" className="group relative overflow-hidden text-lg font-medium text-gray-300 hover:text-gray-700  px-4 py-3">
    <span className="ease absolute left-0 top-0 h-0 w-0 border-t-2 border-violet-600 transition-all duration-200 group-hover:w-full"></span>
    <span className="ease absolute right-0 top-0 h-0 w-0 border-r-2 border-violet-600 transition-all duration-200 group-hover:h-full"></span>
    <span className="ease absolute bottom-0 right-0 h-0 w-0 border-b-2 border-violet-600 transition-all duration-200 group-hover:w-full"></span>
    <span className="ease absolute bottom-0 left-0 h-0 w-0 border-l-2 border-violet-600 transition-all duration-200 group-hover:h-full"></span>
    Skills
  </Link>
</li>
<li className="mr-2">
  <Link to="/about" className="group relative text-lg font-medium text-gray-300 hover:text-gray-700  px-4 py-3">
    <span className="ease absolute left-0 top-0 h-0 w-0 border-t-2 border-violet-600 transition-all duration-200 group-hover:w-full"></span>
    <span className="ease absolute right-0 top-0 h-0 w-0 border-r-2 border-violet-600 transition-all duration-200 group-hover:h-full"></span>
    <span className="ease absolute bottom-0 right-0 h-0 w-0 border-b-2 border-violet-600 transition-all duration-200 group-hover:w-full"></span>
    <span className="ease absolute bottom-0 left-0 h-0 w-0 border-l-2 border-violet-600 transition-all duration-200 group-hover:h-full"></span>
    About
  </Link>
</li>
<li className="mr-2">
  <Link to="/projects" className="group relative overflow-hidden  text-lg font-medium text-gray-300 hover:text-gray-700  px-4 py-3">
    <span className="ease absolute left-0 top-0 h-0 w-0 border-t-2 border-violet-600 transition-all duration-200 group-hover:w-full"></span>
    <span className="ease absolute right-0 top-0 h-0 w-0 border-r-2 border-violet-600 transition-all duration-200 group-hover:h-full"></span>
    <span className="ease absolute bottom-0 right-0 h-0 w-0 border-b-2 border-violet-600 transition-all duration-200 group-hover:w-full"></span>
    <span className="ease absolute bottom-0 left-0 h-0 w-0 border-l-2 border-violet-600 transition-all duration-200 group-hover:h-full"></span>
    Projects
  </Link>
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
              className="absolute top-12 right-0 w-40 bg-white shadow-md py-2 z-50"
            >
              <li className="px-4 py-2 hover:bg-gray-100">
                <a target="_blank" rel="noopener noreferrer" href="Sharath Sunil_Resume.pdf" className="text-lg font-medium text-gray-600 hover:text-gray-900">
                  Resume
                </a>
              </li>
             
              <li className="px-4 py-2 hover:bg-gray-100">
                <Link to="/contact" className="text-lg font-medium text-gray-600 hover:text-gray-900">
                  Contact
                </Link>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <Link to="/about" className="text-lg font-medium text-gray-600 hover:text-gray-900">
                  About
                </Link>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <Link to="/projects" className="text-lg font-medium text-gray-600 hover:text-gray-900">
                  Projects
                </Link>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <Link to="/skills" className="text-lg font-medium text-gray-600 hover:text-gray-900">
                  Skills
                </Link>
              </li>
            </motion.ul>
          )}
        </div>
      </motion.nav>
   
        <Cursor />
        <Routes>
        <Route path="/" element={<Terminal title ="Home"/>} />
        <Route path="/about" element={<Terminal title ="About"/>} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="*" element={<Navigate to="/404" />} />
        <Route path="/404" element={<NotFound />} />
      </Routes>
        </BrowserRouter>
        <Footer/>
      </div>
      
    </div>
    
  )
}

export default App;