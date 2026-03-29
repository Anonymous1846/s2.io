import { useState, useRef, useEffect, useCallback } from 'react';
import { PROJECTS } from '../constants';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';

/* ─── Tab config ─── */
const TABS = [
  { id: 'paper', label: 'Research Papers', icon: '◈', command: 'cat ~/research/*.pdf' },
  { id: 'project', label: 'Projects', icon: '⬡', command: 'ls ~/projects/' },
];

/* ─── Typewriter Hook ─── */
function useTypewriter(text, isActive, speed = 18) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setDisplayed('');
      setDone(false);
      return;
    }
    let i = 0;
    setDisplayed('');
    setDone(false);
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, isActive, speed]);

  return [displayed, done];
}

/* ─── Matrix Rain Canvas ─── */
const MatrixRain = ({ active, onComplete, color = '#00ff41' }) => {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const w = canvas.width = canvas.parentElement.offsetWidth;
    const h = canvas.height = canvas.parentElement.offsetHeight;

    const fontSize = 13;
    const columns = Math.floor(w / fontSize);
    const drops = new Array(columns).fill(0);
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF';

    let frame = 0;
    const maxFrames = 45; // ~0.75s

    function draw() {
      ctx.fillStyle = 'rgba(5, 5, 8, 0.12)';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = color;
      ctx.font = `${fontSize}px "Fira Code", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.globalAlpha = 0.4 + Math.random() * 0.6;
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > h && Math.random() > 0.97) {
          drops[i] = 0;
        }
        drops[i] += 0.6 + Math.random() * 0.8;
      }

      frame++;
      if (frame < maxFrames) {
        rafRef.current = requestAnimationFrame(draw);
      } else {
        // Fade out
        ctx.fillStyle = 'rgba(5, 5, 8, 0.95)';
        ctx.fillRect(0, 0, w, h);
        if (onComplete) onComplete();
      }
    }

    // Initial black fill
    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, w, h);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [active, color, onComplete]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-30 pointer-events-none rounded-lg"
      style={{ opacity: 0.85 }}
    />
  );
};

/* ─── Holographic Shimmer Overlay ─── */
const HoloShimmer = ({ mouseX, mouseY, isHovered }) => {
  if (!isHovered) return null;

  return (
    <div
      className="absolute inset-0 pointer-events-none rounded-lg z-10 overflow-hidden"
      style={{ opacity: 0.35 }}
    >
      {/* Prismatic sweep */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(
              ${105 + mouseX * 0.3}deg,
              transparent 20%,
              rgba(0, 240, 255, 0.15) 30%,
              rgba(185, 103, 255, 0.15) 40%,
              rgba(0, 255, 65, 0.12) 50%,
              rgba(255, 45, 117, 0.1) 60%,
              transparent 75%
            )
          `,
          transition: 'background 0.1s ease',
        }}
      />
      {/* Radial spotlight following cursor */}
      <div
        className="absolute w-[300px] h-[300px] rounded-full"
        style={{
          left: `${mouseX}px`,
          top: `${mouseY}px`,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 60%)',
        }}
      />
    </div>
  );
};

/* ─── Holographic Project Card ─── */
const HoloCard = ({ project, index, isInView, shouldReduceMotion }) => {
  const isPaper = project.type === 'paper';
  const accentHex = isPaper ? '#00d4ff' : '#00ff41';
  const delay = index * 0.18;

  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  // Typing reveal for description
  const [typedText, typeDone] = useTypewriter(
    project.description,
    isInView && !shouldReduceMotion,
    12
  );

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setMousePos({ x, y });
    setTilt({
      rotateX: ((y - centerY) / centerY) * -6,
      rotateY: ((x - centerX) / centerX) * 6,
    });
  }, [shouldReduceMotion]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 50, scale: 0.95 }}
      animate={
        isInView
          ? shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, scale: 1 }
          : {}
      }
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '1000px' }}
      className="mb-8"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-lg overflow-hidden group cursor-default"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: isHovered
            ? 'transform 0.1s ease-out, box-shadow 0.4s ease'
            : 'transform 0.5s ease-out, box-shadow 0.4s ease',
          transformStyle: 'preserve-3d',
          background: 'rgba(10, 10, 15, 0.85)',
          backdropFilter: 'blur(12px)',
          border: `1px solid ${isHovered ? `${accentHex}55` : `${accentHex}20`}`,
          boxShadow: isHovered
            ? `0 0 30px ${accentHex}18, 0 20px 60px rgba(0,0,0,0.4), inset 0 0 40px ${accentHex}05`
            : `0 4px 20px rgba(0,0,0,0.3)`,
        }}
      >
        {/* Holographic shimmer */}
        <HoloShimmer mouseX={mousePos.x} mouseY={mousePos.y} isHovered={isHovered} />

        {/* Edge glow on hover */}
        {isHovered && (
          <div
            className="absolute inset-0 rounded-lg pointer-events-none z-0"
            style={{
              boxShadow: `inset 0 0 1px ${accentHex}60, inset 0 0 20px ${accentHex}08`,
            }}
          />
        )}

        {/* Content */}
        <div className="relative z-10 p-7">
          {/* Header row */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {/* Index */}
              <span
                className="font-mono text-xs px-2 py-0.5 rounded"
                style={{
                  color: accentHex,
                  background: `${accentHex}12`,
                  border: `1px solid ${accentHex}30`,
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              {/* Type badge */}
              <span
                className="font-mono text-[10px] px-2.5 py-0.5 rounded uppercase tracking-widest"
                style={{
                  color: isPaper ? '#b967ff' : '#00ff41',
                  background: isPaper ? '#b967ff12' : '#00ff4112',
                  border: `1px solid ${isPaper ? '#b967ff30' : '#00ff4130'}`,
                }}
              >
                {isPaper ? '◈ PAPER' : '⬡ PROJECT'}
              </span>
            </div>
            {project.venue && (
              <span className="font-mono text-[10px] tracking-wider" style={{ color: '#b967ff88' }}>
                {project.venue}
              </span>
            )}
          </div>

          {/* Title */}
          <h2
            className="text-lg font-bold font-mono text-gray-200 mb-3 leading-snug group-hover:text-white transition-colors duration-300"
            style={{
              textShadow: isHovered ? `0 0 20px ${accentHex}33` : 'none',
              transition: 'text-shadow 0.4s ease',
            }}
          >
            {project.title}
          </h2>

          {/* Holographic divider */}
          <div className="relative w-full h-[1px] mb-4 overflow-hidden">
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: isHovered
                  ? `linear-gradient(90deg, ${accentHex}50, #b967ff40, #00ff4130, transparent)`
                  : `linear-gradient(90deg, ${accentHex}30, transparent)`,
                transition: 'background 0.5s ease',
              }}
            />
            {/* Travelling dot */}
            {!shouldReduceMotion && isInView && (
              <motion.div
                className="absolute top-[-2px] w-[5px] h-[5px] rounded-full"
                style={{
                  background: accentHex,
                  boxShadow: `0 0 8px ${accentHex}`,
                }}
                animate={{ left: ['-2%', '102%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
              />
            )}
          </div>

          {/* Typed description */}
          <div className="min-h-[60px] mb-5">
            <p className="text-sm text-gray-400 leading-relaxed font-mono">
              {shouldReduceMotion ? project.description : typedText}
              {!typeDone && !shouldReduceMotion && (
                <span className="inline-block w-[7px] h-[14px] ml-0.5 bg-neon-green animate-blink align-middle" />
              )}
            </p>
          </div>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((tech, i) => (
              <motion.span
                key={i}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={
                  isInView
                    ? shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                    : {}
                }
                transition={{ duration: 0.3, delay: delay + 0.5 + i * 0.06 }}
                className="font-mono text-xs px-2.5 py-1 rounded transition-all duration-200 cursor-default"
                style={{
                  color: `${accentHex}cc`,
                  background: `${accentHex}08`,
                  border: `1px solid ${accentHex}20`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${accentHex}18`;
                  e.currentTarget.style.borderColor = `${accentHex}50`;
                  e.currentTarget.style.boxShadow = `0 0 10px ${accentHex}20`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `${accentHex}08`;
                  e.currentTarget.style.borderColor = `${accentHex}20`;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Link */}
          {project.url && (
            <motion.a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm transition-colors group/link"
              style={{ color: accentHex }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.3, delay: delay + 0.7 }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = accentHex; }}
            >
              <span style={{ opacity: 0.5 }}>{'>'}</span>
              {isPaper ? 'Read paper' : 'View project'}
              <motion.span
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                →
              </motion.span>
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Main Projects Component ─── */
const Projects = () => {
  const [activeTab, setActiveTab] = useState('paper');
  const [matrixActive, setMatrixActive] = useState(false);
  const [pendingTab, setPendingTab] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });
  const contentRef = useRef(null);

  const filteredProjects = PROJECTS.filter((p) => p.type === activeTab);

  const handleTabSwitch = (tabId) => {
    if (tabId === activeTab) return;
    if (shouldReduceMotion) {
      setActiveTab(tabId);
      return;
    }
    setPendingTab(tabId);
    setMatrixActive(true);
  };

  const handleMatrixComplete = useCallback(() => {
    setMatrixActive(false);
    if (pendingTab) {
      setActiveTab(pendingTab);
      setPendingTab(null);
    }
  }, [pendingTab]);

  return (
    <div className="max-w-4xl mx-auto" ref={sectionRef}>
      <Helmet>
        <title>Sharath Sunil | Projects</title>
      </Helmet>

      {/* Section header */}
      <motion.div
        className="mb-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-sm text-neon-green animate-flicker">
          {'// projects'}
        </span>
        <h1
          className="text-3xl md:text-4xl font-mono font-bold mt-2 neon-text-cyan glitch"
          data-text="Research & Projects"
        >
          Research & Projects
        </h1>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent mx-auto mt-4" />
        <p className="font-mono text-xs text-gray-600 mt-3">
          $ find ~/work -type f -name "*.spec" | sort
        </p>
      </motion.div>

      {/* Tab bar */}
      <div className="flex justify-center gap-3 mb-10">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const color = tab.id === 'paper' ? '#00d4ff' : '#00ff41';

          return (
            <button
              key={tab.id}
              onClick={() => handleTabSwitch(tab.id)}
              className="relative font-mono text-sm px-5 py-2.5 rounded-lg transition-all duration-300 cursor-pointer"
              style={{
                color: isActive ? color : '#6b7280',
                background: isActive ? `${color}12` : 'rgba(10, 10, 15, 0.6)',
                border: `1px solid ${isActive ? `${color}50` : 'rgba(255,255,255,0.06)'}`,
                boxShadow: isActive ? `0 0 15px ${color}15, inset 0 0 15px ${color}05` : 'none',
              }}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-2 right-2 h-[1px]"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                    boxShadow: `0 0 6px ${color}`,
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Terminal command for active tab */}
      <motion.div
        key={activeTab}
        className="text-center mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <span className="font-mono text-[11px] text-gray-600">
          {'>'} {TABS.find((t) => t.id === activeTab)?.command}
        </span>
      </motion.div>

      {/* Project cards with Matrix Rain overlay */}
      <div ref={contentRef} className="relative">
        {/* Matrix rain overlay */}
        <MatrixRain
          active={matrixActive}
          onComplete={handleMatrixComplete}
          color={pendingTab === 'project' ? '#00ff41' : '#00d4ff'}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {filteredProjects.map((project, index) => (
              <HoloCard
                key={`${activeTab}-${index}`}
                project={project}
                index={index}
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom status */}
      <motion.div
        className="flex justify-center mt-6 mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="font-mono text-xs text-gray-600 cyber-card rounded-full px-4 py-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse-neon" />
          {filteredProjects.length} {activeTab === 'paper' ? 'publications' : 'projects'} loaded
        </div>
      </motion.div>
    </div>
  );
};

export default Projects;
