import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import Particles from './components/Particles';
import ErrorBoundary from './components/ErrorBoundary';

const Terminal = lazy(() => import('./components/InteractiveTerminal'));
const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const Contact = lazy(() => import('./components/Contact'));
const Experience = lazy(() => import('./components/Experience'));
const NotFound = lazy(() => import('./components/NotFound'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <p className="font-mono text-neon-green animate-pulse-neon text-lg tracking-wider">
      Loading<span className="animate-blink">_</span>
    </p>
  </div>
);

const App = () => {
  return (
    <LazyMotion features={domAnimation}>
    <div className="overflow-x-hidden antialiased scan-lines">
      {/* Particle background */}
      <Particles />

      {/* Subtle gradient overlay */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none bg-gradient-to-b from-transparent via-transparent to-neon-darker/80" />

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <Cursor />
        <Navbar />
        <main>
          <ErrorBoundary>
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Terminal title="Cybersecurity & Software Engineer" />} />
                <Route path="/about" element={<Terminal title="About" />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<Navigate to="/404" />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </div>
    </LazyMotion>
  );
};

export default App;
