import { useState, useRef, useEffect, useCallback, memo } from 'react';
import { PROJECTS } from '../constants';
import { m, LazyMotion, domMax, useInView, useReducedMotion } from 'framer-motion';
import useTitle from '../hooks/useTitle';

const ACCENT = '#00ff41';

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

/* ─── Typed description (isolated so typing ticks don't re-render the card) ─── */
const TypedText = memo(function TypedText({ text, active, reduce }) {
  const [typedText, typeDone] = useTypewriter(text, active && !reduce, 12);
  return (
    <p className="text-sm text-gray-400 leading-relaxed font-mono">
      {reduce ? text : typedText}
      {!typeDone && !reduce && (
        <span className="inline-block w-[7px] h-[14px] ml-0.5 bg-neon-green animate-blink align-middle" />
      )}
    </p>
  );
});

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
  const accentHex = ACCENT;
  const delay = index * 0.18;

  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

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
    <m.div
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
          <div className="flex items-center gap-3 mb-4">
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
                color: '#00ff41',
                background: '#00ff4112',
                border: '1px solid #00ff4130',
              }}
            >
              ⬡ PROJECT
            </span>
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
              <m.div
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
            <TypedText text={project.description} active={isInView} reduce={shouldReduceMotion} />
          </div>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((tech, i) => (
              <m.span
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
              </m.span>
            ))}
          </div>

          {/* Link */}
          {project.url && (
            <m.a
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
              View project
              <m.span
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                →
              </m.span>
            </m.a>
          )}
        </div>
      </div>
    </m.div>
  );
};

/* ─── Main Projects Component ─── */
const Projects = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });
  useTitle('Sharath Sunil | Projects');

  return (
    <LazyMotion features={domMax}>
      <div className="max-w-4xl mx-auto" ref={sectionRef}>
        {/* Section header */}
        <m.div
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
            data-text="Projects"
          >
            Projects
          </h1>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent mx-auto mt-4" />
          <p className="font-mono text-xs text-gray-600 mt-3">
            $ ls -la ~/projects/ | sort
          </p>
        </m.div>

        {/* Project cards */}
        <div>
          {PROJECTS.map((project, index) => (
            <HoloCard
              key={project.title}
              project={project}
              index={index}
              isInView={isInView}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

        {/* Bottom status */}
        <m.div
          className="flex justify-center mt-6 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="font-mono text-xs text-gray-600 cyber-card rounded-full px-4 py-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse-neon" />
            {PROJECTS.length} projects loaded
          </div>
        </m.div>
      </div>
    </LazyMotion>
  );
};

export default Projects;
