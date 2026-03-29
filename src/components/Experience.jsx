import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EXPERIENCE } from '../constants';

/* ── Accent color cycling ── */
const ACCENT_COLORS = [
  { name: 'neon-green', hex: '#00ff41' },
  { name: 'neon-cyan',  hex: '#00d4ff' },
  { name: 'neon-purple', hex: '#b967ff' },
];

/* ── 3D Flip Card ── */
const FlipCard = ({ exp, index, isVisible, shouldReduceMotion }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];
  const delay = index * 0.15;

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 60, scale: 0.93 }}
      animate={
        isVisible
          ? shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, scale: 1 }
          : {}
      }
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: '1200px', height: '400px' }}
      className="cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped((f) => !f)}
    >
      <div
        className="relative w-full h-full"
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.7s cubic-bezier(0.4, 0.0, 0.2, 1)',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* ═══════ FRONT FACE ═══════ */}
        <div
          className="absolute inset-0 rounded-lg overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            background: 'rgba(10, 10, 15, 0.85)',
            backdropFilter: 'blur(12px)',
            border: `1px solid ${accent.hex}33`,
            boxShadow: `0 0 12px ${accent.hex}22, 0 0 24px ${accent.hex}11`,
          }}
        >
          {/* Scanline sweep */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-lg">
            <div
              className="absolute left-0 w-full h-[3px] animate-scan-line"
              style={{
                background: `linear-gradient(90deg, transparent, ${accent.hex}30, transparent)`,
              }}
            />
          </div>

          {/* Corner accents */}
          <div
            className="absolute top-0 left-0 w-10 h-10 pointer-events-none"
            style={{
              borderTop: `2px solid ${accent.hex}`,
              borderLeft: `2px solid ${accent.hex}`,
              borderRadius: '8px 0 0 0',
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-10 h-10 pointer-events-none"
            style={{
              borderBottom: `2px solid ${accent.hex}`,
              borderRight: `2px solid ${accent.hex}`,
              borderRadius: '0 0 8px 0',
            }}
          />

          {/* Neon glow blob */}
          <div
            className="absolute -top-12 -right-12 w-44 h-44 rounded-full pointer-events-none"
            style={{
              background: `${accent.hex}12`,
              filter: 'blur(50px)',
            }}
          />

          <div className="relative z-10 p-8 flex flex-col justify-between h-full">
            <div>
              {/* Terminal prefix */}
              <span className="font-mono text-[10px] text-gray-600 tracking-widest uppercase block mb-3">
                {index % 2 === 0 ? 'sys' : 'usr'}@career ~
              </span>

              {/* Date badge */}
              <div
                className="inline-flex items-center gap-2 mb-5"
              >
                <span
                  className="font-mono text-xs px-3 py-1 rounded uppercase tracking-wider"
                  style={{
                    color: accent.hex,
                    background: `${accent.hex}12`,
                    border: `1px solid ${accent.hex}33`,
                  }}
                >
                  {exp.date}
                </span>
              </div>

              {/* Title */}
              <h3
                className="text-xl font-bold font-mono text-gray-200 mb-2 leading-tight"
                style={{ textShadow: `0 0 20px ${accent.hex}44` }}
              >
                {exp.title}
              </h3>

              {/* Role */}
              <p
                className="font-mono text-sm mb-4 animate-flicker"
                style={{ color: accent.hex }}
              >
                {'// '}{exp.role}
              </p>

              {/* Summary */}
              <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">
                {exp.description}
              </p>
            </div>

            {/* Hover hint */}
            <div
              className="flex items-center gap-2 font-mono text-xs tracking-wider"
              style={{ color: accent.hex, opacity: 0.6 }}
            >
              <span>{'>'} HOVER_TO_REVEAL</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                ▸
              </motion.span>
            </div>
          </div>
        </div>

        {/* ═══════ BACK FACE ═══════ */}
        <div
          className="absolute inset-0 rounded-lg overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: `linear-gradient(160deg, ${accent.hex}10, rgba(10, 10, 15, 0.92))`,
            backdropFilter: 'blur(12px)',
            border: `1px solid ${accent.hex}55`,
            boxShadow: `0 0 20px ${accent.hex}33, inset 0 0 40px ${accent.hex}08`,
          }}
        >
          {/* Scanline */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-lg">
            <div
              className="absolute left-0 w-full h-[3px] animate-scan-line"
              style={{
                background: `linear-gradient(90deg, transparent, ${accent.hex}30, transparent)`,
              }}
            />
          </div>

          {/* Glow blob */}
          <div
            className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full pointer-events-none"
            style={{
              background: `${accent.hex}15`,
              filter: 'blur(60px)',
            }}
          />

          <div className="relative z-10 p-8 flex flex-col justify-center h-full">
            <h4
              className="font-mono text-xs font-semibold uppercase tracking-[3px] mb-2"
              style={{ color: accent.hex }}
            >
              {'>'} KEY_DETAILS
            </h4>
            <h3
              className="text-lg font-bold font-mono text-white mb-2"
              style={{ textShadow: `0 0 15px ${accent.hex}44` }}
            >
              {exp.role} @ {exp.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              {exp.description}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {exp.tech.map((tech, i) => (
                <span
                  key={i}
                  className="font-mono text-xs px-2.5 py-1 rounded transition-all duration-200 cursor-default"
                  style={{
                    color: `${accent.hex}cc`,
                    background: `${accent.hex}10`,
                    border: `1px solid ${accent.hex}30`,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Link if available */}
            {exp.url && (
              <a
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-sm hover:text-white transition-colors"
                style={{ color: accent.hex }}
              >
                <span className="opacity-50">{'>'}</span>
                Read more →
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ── Main Experience section ── */
const Experience = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <div className="relative max-w-6xl mx-auto pb-16" ref={sectionRef}>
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
        <span className="font-mono text-sm text-neon-green animate-flicker">
          {'// experience'}
        </span>
        <h1
          className="text-3xl md:text-4xl font-mono font-bold mt-2 neon-text-cyan glitch"
          data-text="Work History"
        >
          Work History
        </h1>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent mx-auto mt-4" />
        <p className="font-mono text-xs text-gray-600 mt-3">
          $ cat /var/log/career.log | {'>'} hover or tap a card to flip
        </p>
      </motion.div>

      {/* Card grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {EXPERIENCE.map((exp, index) => (
          <FlipCard
            key={index}
            exp={exp}
            index={index}
            isVisible={isInView}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>

      {/* Bottom status */}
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
