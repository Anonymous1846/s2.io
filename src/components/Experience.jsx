import React, { useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion, useScroll, useTransform, useInView, useReducedMotion } from 'framer-motion';
import { EXPERIENCE } from '../constants';

/* ── Animated timeline node ── */
const TimelineNode = ({ index, isInView, shouldReduceMotion }) => {
  const colors = ['#00ff41', '#00d4ff', '#b967ff'];
  const color = colors[index % colors.length];

  return (
    <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-6 z-20">
      {/* Outer pulse ring */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute -inset-3 rounded-full"
          style={{ border: `1px solid ${color}` }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isInView ? {
            scale: [0.8, 1.8, 0.8],
            opacity: [0.6, 0, 0.6],
          } : {}}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      {/* Second pulse ring (offset timing) */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute -inset-2 rounded-full"
          style={{ border: `1px solid ${color}` }}
          initial={{ scale: 1, opacity: 0 }}
          animate={isInView ? {
            scale: [1, 1.5, 1],
            opacity: [0.4, 0, 0.4],
          } : {}}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        />
      )}
      {/* Core dot */}
      <motion.div
        className="w-4 h-4 rounded-full relative"
        style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}, 0 0 30px ${color}40` }}
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 }}
      >
        {/* Inner glow */}
        <div
          className="absolute inset-1 rounded-full"
          style={{ backgroundColor: '#fff', opacity: 0.4 }}
        />
      </motion.div>
    </div>
  );
};

/* ── Data stream particles along connector line ── */
const DataStream = ({ direction, isInView, shouldReduceMotion }) => {
  if (shouldReduceMotion) return null;
  const isRight = direction === 'right';

  return (
    <div className={`hidden md:block absolute top-[26px] h-[2px] overflow-hidden ${
      isRight ? 'left-[calc(50%+10px)]' : 'right-[calc(50%+10px)]'
    }`} style={{ width: '40px' }}>
      {/* Base line */}
      <div className="absolute inset-0 bg-gradient-to-r from-neon-green/20 to-neon-cyan/10" />
      {/* Travelling particle */}
      {isInView && (
        <motion.div
          className="absolute top-0 h-full w-3 rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent, #00ff41, transparent)',
            boxShadow: '0 0 6px #00ff41',
          }}
          initial={{ x: isRight ? -12 : 52 }}
          animate={{ x: isRight ? 52 : -12 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear', repeatDelay: 0.5 }}
        />
      )}
    </div>
  );
};

/* ── Single experience card with parallax ── */
const ExperienceCard = ({ exp, index, shouldReduceMotion }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });
  const isEven = index % 2 === 0;

  // Parallax: each card moves at a slightly different rate
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [30 + index * 10, -30 - index * 10]
  );

  const accentColors = ['neon-green', 'neon-cyan', 'neon-purple'];
  const accent = accentColors[index % accentColors.length];

  return (
    <div ref={ref} className={`relative flex ${isEven ? 'md:justify-end' : 'md:justify-start'} pl-14 md:pl-0`}>

      {/* Timeline node */}
      <TimelineNode index={index} isInView={isInView} shouldReduceMotion={shouldReduceMotion} />

      {/* Data stream connector */}
      <DataStream direction={isEven ? 'left' : 'right'} isInView={isInView} shouldReduceMotion={shouldReduceMotion} />

      {/* Card with parallax */}
      <motion.div
        style={{ y: parallaxY }}
        className="w-full md:w-[45%]"
      >
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: isEven ? 80 : -80, scale: 0.95 }}
          animate={isInView
            ? (shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 })
            : (shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: isEven ? 80 : -80, scale: 0.95 })
          }
          transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="group relative"
        >
          {/* Hover glow effect */}
          <div className={`absolute -inset-[1px] rounded-lg bg-gradient-to-r from-${accent}/0 via-${accent}/0 to-${accent}/0 group-hover:from-${accent}/20 group-hover:via-${accent}/5 group-hover:to-${accent}/20 transition-all duration-500 blur-sm`} />

          <div className="relative cyber-card rounded-lg p-6 overflow-hidden">
            {/* Corner accent */}
            <div className={`absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
              <div className={`absolute top-0 right-0 w-full h-[1px] bg-gradient-to-l from-${accent}/60 to-transparent`} />
              <div className={`absolute top-0 right-0 h-full w-[1px] bg-gradient-to-b from-${accent}/60 to-transparent`} />
            </div>

            {/* Terminal-style header */}
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-[10px] text-gray-600 tracking-widest uppercase">
                {isEven ? 'sys' : 'usr'}@career ~
              </span>
            </div>

            {/* Date badge */}
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 'auto' } : { width: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="inline-flex items-center gap-2 mb-2 overflow-hidden"
            >
              <span className={`font-mono text-xs px-3 py-1 rounded-full border border-${accent}/30 text-${accent} bg-${accent}/5 whitespace-nowrap`}>
                {exp.date}
              </span>
            </motion.div>

            {/* Title & Role */}
            <h2 className="text-xl font-bold font-mono text-gray-200 group-hover:text-white transition-colors duration-300 mb-1">
              {exp.title}
            </h2>
            <div className="flex items-center gap-2 mb-3">
              <span className={`font-mono text-sm text-${accent}`}>{exp.role}</span>
              <motion.span
                className={`h-[1px] bg-${accent}/40`}
                initial={{ width: 0 }}
                animate={isInView ? { width: 60 } : { width: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              />
            </div>

            {/* Divider with animated scan */}
            <div className="relative w-full h-[1px] my-3 overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-r from-${accent}/30 via-${accent}/10 to-transparent`} />
              {!shouldReduceMotion && isInView && (
                <motion.div
                  className="absolute top-0 h-full w-8"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${accent === 'neon-green' ? '#00ff41' : accent === 'neon-cyan' ? '#00d4ff' : '#b967ff'}, transparent)`,
                  }}
                  initial={{ x: '-100%' }}
                  animate={{ x: '500%' }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
                />
              )}
            </div>

            {/* Description */}
            <motion.p
              className="text-sm text-gray-400 leading-relaxed mb-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {exp.description}
            </motion.p>

            {/* Tech stack - staggered reveal */}
            <div className="flex flex-wrap gap-2 mb-2">
              {exp.tech.map((tech, i) => (
                <motion.span
                  key={i}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={isInView
                    ? (shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 })
                    : (shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 })
                  }
                  transition={{ duration: 0.3, delay: 0.6 + i * 0.07 }}
                  className={`font-mono text-xs px-2.5 py-1 rounded border border-${accent}/20 text-${accent}/80 bg-${accent}/5 hover:bg-${accent}/15 hover:border-${accent}/50 transition-all duration-200 cursor-default`}
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            {/* Read more link */}
            {exp.url && (
              <motion.a
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 mt-2 font-mono text-sm text-${accent} hover:text-white transition-colors group/link`}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.8 }}
              >
                <span className="opacity-50 group-hover/link:opacity-100">&gt;</span>
                Read more
                <motion.span
                  className="inline-block"
                  animate={isInView ? { x: [0, 4, 0] } : {}}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  &rarr;
                </motion.span>
              </motion.a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

/* ── Main Experience component ── */
const Experience = () => {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef(null);

  // Animate the timeline spine height based on scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const spineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div className="relative max-w-5xl mx-auto pb-16" ref={containerRef}>
      <Helmet>
        <title>Sharath Sunil | Experience</title>
      </Helmet>

      {/* Section header */}
      <motion.div
        className="mb-14 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-sm text-neon-green">// experience</span>
        <h1 className="text-3xl md:text-4xl font-mono font-bold mt-2 neon-text-cyan">Work History</h1>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent mx-auto mt-4"></div>
        <p className="font-mono text-xs text-gray-600 mt-3">
          $ cat /var/log/career.log
        </p>
      </motion.div>

      {/* Timeline spine */}
      <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-40 bottom-16 w-[1px]">
        {/* Background track */}
        <div className="absolute inset-0 bg-gray-800/30" />
        {/* Animated fill that grows with scroll */}
        <motion.div
          className="absolute top-0 left-0 w-full origin-top"
          style={{
            height: shouldReduceMotion ? '100%' : spineHeight,
            background: 'linear-gradient(to bottom, #00ff41, #00d4ff, #b967ff)',
            boxShadow: '0 0 8px rgba(0, 255, 65, 0.4), 0 0 20px rgba(0, 212, 255, 0.2)',
          }}
        />
        {/* Travelling energy pulse */}
        {!shouldReduceMotion && (
          <motion.div
            className="absolute left-[-2px] w-[5px] h-8 rounded-full"
            style={{
              background: 'linear-gradient(to bottom, transparent, #00ff41, #00d4ff, transparent)',
              boxShadow: '0 0 12px #00ff41, 0 0 25px #00d4ff',
            }}
            animate={{ top: ['-5%', '105%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
          />
        )}
      </div>

      {/* Experience cards */}
      <div className="flex flex-col gap-16 relative">
        {EXPERIENCE.map((exp, index) => (
          <ExperienceCard
            key={index}
            exp={exp}
            index={index}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>

      {/* Timeline end marker */}
      <motion.div
        className="flex justify-center mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="font-mono text-xs text-gray-600 cyber-card rounded-full px-4 py-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse-neon" />
          Currently active
        </div>
      </motion.div>
    </div>
  );
};

export default Experience;
