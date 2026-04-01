import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';

import { EXPERIENCE } from '../constants';

/* ── Accent color cycling ── */
const ACCENT_COLORS = [
  { name: 'neon-green', hex: '#00ff41' },
  { name: 'neon-cyan',  hex: '#00d4ff' },
  { name: 'neon-purple', hex: '#b967ff' },
];

/* ── Expanded Modal ── */
const ExpandedCard = ({ exp, index, onClose }) => {
  const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];
  const bullets = Array.isArray(exp.description) ? exp.description : [exp.description];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal content */}
      <motion.div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-lg"
        style={{
          background: `linear-gradient(160deg, ${accent.hex}08, rgba(10, 10, 15, 0.95))`,
          border: `1px solid ${accent.hex}55`,
          boxShadow: `0 0 30px ${accent.hex}33, 0 0 60px ${accent.hex}15, inset 0 0 40px ${accent.hex}05`,
        }}
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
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
          className="absolute top-0 left-0 w-12 h-12 pointer-events-none"
          style={{
            borderTop: `2px solid ${accent.hex}`,
            borderLeft: `2px solid ${accent.hex}`,
            borderRadius: '8px 0 0 0',
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-12 h-12 pointer-events-none"
          style={{
            borderBottom: `2px solid ${accent.hex}`,
            borderRight: `2px solid ${accent.hex}`,
            borderRadius: '0 0 8px 0',
          }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 font-mono text-xs px-3 py-1.5 rounded transition-all duration-200 hover:scale-105"
          style={{
            color: accent.hex,
            background: `${accent.hex}12`,
            border: `1px solid ${accent.hex}33`,
          }}
        >
          [ESC] CLOSE
        </button>

        <div className="relative z-10 p-8 md:p-10">
          {/* Terminal prefix */}
          <span className="font-mono text-[10px] text-gray-600 tracking-widest uppercase block mb-3">
            {index % 2 === 0 ? 'sys' : 'usr'}@career ~ cat details.log
          </span>

          {/* Date badge */}
          <div className="inline-flex items-center gap-2 mb-5">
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
            className="text-2xl md:text-3xl font-bold font-mono text-gray-200 mb-2 leading-tight"
            style={{ textShadow: `0 0 20px ${accent.hex}44` }}
          >
            {exp.title}
          </h3>

          {/* Role */}
          <p
            className="font-mono text-base mb-6 animate-flicker"
            style={{ color: accent.hex }}
          >
            {'// '}{exp.role}
          </p>

          {/* Divider */}
          <div
            className="w-full h-[1px] mb-6"
            style={{
              background: `linear-gradient(90deg, ${accent.hex}55, transparent)`,
            }}
          />

          {/* All bullet points */}
          <h4
            className="font-mono text-xs font-semibold uppercase tracking-[3px] mb-4"
            style={{ color: accent.hex }}
          >
            {'>'} KEY_CONTRIBUTIONS
          </h4>
          <ul className="space-y-3 mb-8 list-none">
            {bullets.map((item, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3 text-sm md:text-base text-gray-300 leading-relaxed"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
              >
                <span style={{ color: accent.hex }} className="mt-1.5 text-xs">▸</span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          {/* Tech stack */}
          <h4
            className="font-mono text-xs font-semibold uppercase tracking-[3px] mb-3"
            style={{ color: accent.hex }}
          >
            {'>'} TECH_STACK
          </h4>
          <div className="flex flex-wrap gap-2">
            {exp.tech.map((tech, i) => (
              <motion.span
                key={i}
                className="font-mono text-xs px-3 py-1.5 rounded cursor-default"
                style={{
                  color: `${accent.hex}cc`,
                  background: `${accent.hex}10`,
                  border: `1px solid ${accent.hex}30`,
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Link if available */}
          {exp.url && (
            <a
              href={exp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm mt-6 hover:text-white transition-colors"
              style={{ color: accent.hex }}
            >
              <span className="opacity-50">{'>'}</span>
              Read more →
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ── Summary Card ── */
const ExperienceCard = ({ exp, index, isVisible, shouldReduceMotion, onExpand }) => {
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
      className="cursor-pointer group h-[340px]"
      onClick={onExpand}
    >
      <div
        className="relative rounded-lg overflow-hidden transition-all duration-300 group-hover:scale-[1.02] h-full"
        style={{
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
            <div className="inline-flex items-center gap-2 mb-4">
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
              className="text-lg font-bold font-mono text-gray-200 mb-2 leading-tight"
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

            {/* Summary description */}
            <p className="text-sm text-gray-400 leading-relaxed">
              {exp.summary}
            </p>
          </div>

          {/* Click hint */}
          <div
            className="flex items-center gap-2 font-mono text-xs tracking-wider transition-opacity duration-300 group-hover:opacity-100"
            style={{ color: accent.hex, opacity: 0.5 }}
          >
            <span>{'>'} CLICK_TO_EXPAND</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              ▸
            </motion.span>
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
  const [expandedIndex, setExpandedIndex] = useState(null);

  // Close on Escape key
  React.useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setExpandedIndex(null);
    };
    if (expandedIndex !== null) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [expandedIndex]);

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
          $ cat /var/log/career.log | {'>'} click a card to expand
        </p>
      </motion.div>

      {/* Card grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {EXPERIENCE.map((exp, index) => (
          <ExperienceCard
            key={index}
            exp={exp}
            index={index}
            isVisible={isInView}
            shouldReduceMotion={shouldReduceMotion}
            onExpand={() => setExpandedIndex(index)}
          />
        ))}
      </div>

      {/* Expanded modal */}
      <AnimatePresence>
        {expandedIndex !== null && (
          <ExpandedCard
            exp={EXPERIENCE[expandedIndex]}
            index={expandedIndex}
            onClose={() => setExpandedIndex(null)}
          />
        )}
      </AnimatePresence>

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
