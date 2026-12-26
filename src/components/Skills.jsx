import { useState, useEffect, useRef } from 'react';
import { SiGraphql, SiOwasp, SiBurpsuite, SiPostman, SiKalilinux, SiElasticsearch, SiApachekafka, SiSpring, SiReact, SiDocker, SiCplusplus } from 'react-icons/si';
import { RiShieldKeyholeLine, RiShieldCheckLine, RiBugLine, RiLockPasswordLine } from 'react-icons/ri';
import { FaLock, FaCode, FaJava, FaPython, FaJs, FaLinux, FaNetworkWired, FaProjectDiagram, FaShieldAlt } from 'react-icons/fa';
import { m, useReducedMotion, useInView } from 'framer-motion';
import useTitle from '../hooks/useTitle';

/* ─── Skill Data with Proficiency ─── */
const SKILL_CATEGORIES = [
  {
    id: 'appsec',
    label: 'Application Security',
    prefix: '// 01',
    accentHex: '#b967ff',
    accentName: 'neon-purple',
    skills: [
      { Icon: FaLock, label: 'Web App Security', level: 'Advanced' },
      { Icon: SiGraphql, label: 'GraphQL Security', level: 'Advanced' },
      { Icon: RiShieldKeyholeLine, label: 'API Security', level: 'Advanced' },
      { Icon: FaCode, label: 'Code Review', level: 'Advanced' },
      { Icon: RiLockPasswordLine, label: 'Authz / IDOR', level: 'Advanced' },
      { Icon: SiOwasp, label: 'OWASP / ASVS', level: 'Advanced' },
      { Icon: SiBurpsuite, label: 'Burp Suite', level: 'Advanced' },
      { Icon: SiPostman, label: 'Postman', level: 'Intermediate' },
    ],
  },
  {
    id: 'seceng',
    label: 'Security Engineering',
    prefix: '// 02',
    accentHex: '#00d4ff',
    accentName: 'neon-cyan',
    skills: [
      { Icon: RiShieldCheckLine, label: 'SIEM & SOAR', level: 'Advanced' },
      { Icon: FaShieldAlt, label: 'Threat Intel', level: 'Advanced' },
      { Icon: FaNetworkWired, label: 'Nmap', level: 'Advanced' },
      { Icon: RiBugLine, label: 'Nessus / VAPT', level: 'Advanced' },
      { Icon: SiKalilinux, label: 'Kali Linux', level: 'Advanced' },
      { Icon: FaProjectDiagram, label: 'Attack Paths', level: 'Intermediate' },
      { Icon: SiElasticsearch, label: 'Elasticsearch', level: 'Intermediate' },
      { Icon: SiApachekafka, label: 'Kafka', level: 'Intermediate' },
    ],
  },
  {
    id: 'swe',
    label: 'Software Engineering',
    prefix: '// 03',
    accentHex: '#00ff41',
    accentName: 'neon-green',
    skills: [
      { Icon: FaJava, label: 'Java', level: 'Advanced' },
      { Icon: FaPython, label: 'Python', level: 'Advanced' },
      { Icon: SiSpring, label: 'Spring Boot', level: 'Advanced' },
      { Icon: FaJs, label: 'JavaScript', level: 'Advanced' },
      { Icon: FaLinux, label: 'Linux', level: 'Advanced' },
      { Icon: SiReact, label: 'React', level: 'Intermediate' },
      { Icon: SiDocker, label: 'Docker', level: 'Intermediate' },
      { Icon: SiCplusplus, label: 'C++', level: 'Beginner' },
    ],
  },
];

const LEVEL_COLORS = {
  Expert: '#00ff41',
  Advanced: '#00d4ff',
  Intermediate: '#b967ff',
  Beginner: '#ff6b6b',
};

/* ─── Orbital Ring Component ─── */
const OrbitalRing = ({ category, isVisible, shouldReduceMotion }) => {
  const { skills, accentHex, label, prefix } = category;
  const [rotation, setRotation] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const ringRef = useRef(null);
  const inView = useInView(ringRef, { margin: '100px' });

  // Auto-rotation: runs only while this ring is on screen, not hovered, and motion is allowed
  useEffect(() => {
    if (!isVisible || !inView || isPaused || shouldReduceMotion) return;
    let raf;
    let last = null;
    const step = (time) => {
      if (last !== null) setRotation((r) => (r + (time - last) * 0.012) % 360);
      last = time;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isVisible, inView, isPaused, shouldReduceMotion]);

  const count = skills.length;
  // Responsive radius
  const radius = count <= 2 ? 130 : count <= 4 ? 160 : 190;

  const selected = selectedIdx !== null ? skills[selectedIdx] : null;

  return (
    <m.div
      ref={ringRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-16"
    >
      {/* Category header */}
      <div className="text-center mb-4">
        <span className="font-mono text-sm animate-flicker" style={{ color: accentHex }}>
          {prefix}
        </span>
        <h2
          className="text-2xl md:text-3xl font-mono font-bold mt-1"
          style={{ color: accentHex, textShadow: `0 0 7px ${accentHex}, 0 0 20px ${accentHex}50` }}
        >
          {label}
        </h2>
        <div
          className="w-20 h-[1px] mx-auto mt-3"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentHex}, transparent)`,
          }}
        />
      </div>

      {/* Orbital container */}
      <div
        className="relative mx-auto flex items-center justify-center"
        style={{ height: `${radius * 2 + 120}px`, maxWidth: '500px' }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          setSelectedIdx(null);
        }}
      >
        {/* Orbit path ring */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${radius * 2}px`,
            height: `${radius * 2}px`,
            border: `1px solid ${accentHex}18`,
            boxShadow: `0 0 20px ${accentHex}08, inset 0 0 20px ${accentHex}05`,
          }}
        />
        {/* Second orbit ring (decorative) */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${radius * 2 + 40}px`,
            height: `${radius * 2 + 40}px`,
            border: `1px dashed ${accentHex}10`,
          }}
        />

        {/* Center hub */}
        <div
          className="absolute z-10 flex flex-col items-center justify-center text-center"
          style={{ width: '120px', height: '120px' }}
        >
          {/* Glow backdrop */}
          <div
            className="absolute w-28 h-28 rounded-full"
            style={{
              background: `radial-gradient(circle, ${accentHex}15 0%, transparent 70%)`,
              filter: 'blur(10px)',
            }}
          />

          {selected ? (
            <m.div
              key={selected.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 flex flex-col items-center"
            >
              <selected.Icon
                className="text-5xl mb-2"
                style={{ color: accentHex, filter: `drop-shadow(0 0 8px ${accentHex})` }}
              />
              <span className="font-mono text-sm text-white font-bold">{selected.label}</span>
              <span
                className="font-mono text-[10px] mt-1 px-2 py-0.5 rounded-full uppercase tracking-wider"
                style={{
                  color: LEVEL_COLORS[selected.level],
                  background: `${LEVEL_COLORS[selected.level]}18`,
                  border: `1px solid ${LEVEL_COLORS[selected.level]}40`,
                }}
              >
                {selected.level}
              </span>
            </m.div>
          ) : (
            <div className="relative z-10 flex flex-col items-center">
              <div
                className="w-3 h-3 rounded-full mb-2 animate-pulse-neon"
                style={{
                  background: accentHex,
                  boxShadow: `0 0 8px ${accentHex}, 0 0 20px ${accentHex}60`,
                }}
              />
              <span className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">
                hover to
              </span>
              <span className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">
                explore
              </span>
            </div>
          )}
        </div>

        {/* Orbiting skill nodes */}
        {skills.map((skill, i) => {
          const angle = (360 / count) * i + rotation;
          const rad = (angle * Math.PI) / 180;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;
          const isSelected = selectedIdx === i;

          // Calculate z-position for depth effect (items in "front" are larger)
          const zFactor = (Math.sin(rad) + 1) / 2; // 0 = back, 1 = front
          const scale = 0.7 + zFactor * 0.4;
          const zIdx = Math.round(zFactor * 10);

          return (
            <m.div
              key={skill.label}
              className="absolute cursor-pointer"
              style={{
                left: `calc(50% + ${x}px - 28px)`,
                top: `calc(50% + ${y}px - 28px)`,
                zIndex: isSelected ? 30 : zIdx,
                transform: `scale(${isSelected ? 1.3 : scale})`,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={() => setSelectedIdx(i)}
              onClick={() => setSelectedIdx(i)}
            >
              <div
                className="w-14 h-14 rounded-xl flex flex-col items-center justify-center transition-all duration-300"
                style={{
                  background: isSelected
                    ? `${accentHex}20`
                    : 'rgba(10, 10, 15, 0.85)',
                  border: `1px solid ${isSelected ? accentHex : `${accentHex}30`}`,
                  boxShadow: isSelected
                    ? `0 0 15px ${accentHex}50, 0 0 30px ${accentHex}20`
                    : `0 0 5px ${accentHex}10`,
                  opacity: 0.4 + zFactor * 0.6,
                }}
              >
                <skill.Icon
                  className="text-xl transition-colors duration-300"
                  style={{ color: isSelected ? accentHex : '#9ca3af' }}
                />
              </div>
              {/* Label underneath */}
              <span
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[9px] whitespace-nowrap transition-all duration-300"
                style={{
                  color: isSelected ? accentHex : '#6b7280',
                  opacity: zFactor > 0.4 ? 1 : 0,
                  textShadow: isSelected ? `0 0 6px ${accentHex}` : 'none',
                }}
              >
                {skill.label}
              </span>
            </m.div>
          );
        })}

        {/* Connecting lines from center to nodes (subtle) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 0 }}
        >
          {skills.map((skill, i) => {
            const angle = (360 / count) * i + rotation;
            const rad = (angle * Math.PI) / 180;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;
            const zFactor = (Math.sin(rad) + 1) / 2;

            return (
              <line
                key={skill.label}
                x1="50%"
                y1="50%"
                x2={`calc(50% + ${x}px)`}
                y2={`calc(50% + ${y}px)`}
                stroke={selectedIdx === i ? accentHex : `${accentHex}`}
                strokeWidth="0.5"
                strokeOpacity={selectedIdx === i ? 0.4 : zFactor * 0.08}
                strokeDasharray={selectedIdx === i ? 'none' : '4 4'}
              />
            );
          })}
        </svg>
      </div>
    </m.div>
  );
};

/* ─── Main Skills Component ─── */
const Skills = () => {
  useTitle('Sharath Sunil | Skills');
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  return (
    <div ref={sectionRef}>
      {/* Page header */}
      <m.div
        className="mb-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-sm text-neon-green animate-flicker">
          {'// skills'}
        </span>
        <h1
          className="text-3xl md:text-4xl font-mono font-bold mt-2 neon-text-cyan glitch"
          data-text="Tech Arsenal"
        >
          Tech Arsenal
        </h1>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent mx-auto mt-4" />
        <p className="font-mono text-xs text-gray-600 mt-3">
          $ ls -la ~/skills/ | hover to explore orbital nodes
        </p>
      </m.div>

      {/* Orbital rings for each category */}
      {SKILL_CATEGORIES.map((cat) => (
        <OrbitalRing
          key={cat.id}
          category={cat}
          isVisible={isInView}
          shouldReduceMotion={shouldReduceMotion}
        />
      ))}

      {/* Bottom status */}
      <m.div
        className="flex justify-center mt-4 mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="font-mono text-xs text-gray-600 cyber-card rounded-full px-4 py-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse-neon" />
          Always learning
        </div>
      </m.div>
    </div>
  );
};

export default Skills;
