import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { INTRO, PROJECTS, EXPERIENCE } from '../constants';
import profilePic from '../assets/sharath-profile.jpeg';

/* ─── Boot Sequence Lines ─── */
const BOOT_LINES = [
  { text: 'S2/IO KERNEL v4.2.1 — INITIALIZING...', color: '#00ff41', delay: 0 },
  { text: 'Loading modules ████████████████████ 100%', color: '#00d4ff', delay: 200 },
  { text: '[  OK  ] Mounted /dev/portfolio', color: '#00ff41', delay: 400 },
  { text: '[  OK  ] Started Network Security Daemon', color: '#00ff41', delay: 550 },
  { text: '[  OK  ] Loaded cybersecurity.service', color: '#00ff41', delay: 700 },
  { text: '[  OK  ] Reached target: Multi-User System', color: '#00ff41', delay: 850 },
  { text: '', color: '', delay: 1000 },
  { text: 'Welcome to S2/IO — Type "help" for available commands.', color: '#b967ff', delay: 1050 },
];

/* ─── Available Commands ─── */
const COMMANDS = [
  'help', 'whoami', 'neofetch', 'cat about.txt', 'cat learning.txt',
  'ls projects/', 'ls papers/', 'experience', 'skills', 'socials',
  'clear', 'cd projects', 'cd skills', 'cd contact', 'cd experience',
];

/* ─── ASCII Art for Neofetch ─── */
const ASCII_LOGO = [
  '  ██████  ██████    ██  ██  ██████ ',
  ' ██           ██   ██  ██  ██    ██',
  '  █████   █████   ██  ██  ██    ██ ',
  '      ██ ██      ██  ██  ██    ██  ',
  ' ██████  ██████  ██  ██   ██████   ',
];

/* ─── Scramble Text Hook ─── */
const GLYPHS = '█▓░╗╚╬▒◈▪▫●○◆◇■□▲△▼▽';

function useScrambleText(text, isActive, speed = 30) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isActive) { setDisplayed(''); setDone(false); return; }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) { setDisplayed(text); setDone(true); return; }

    let resolved = 0;
    let frame;
    const chars = text.split('');
    const iterations = 3; // scramble cycles per character

    const tick = () => {
      let out = '';
      for (let i = 0; i < chars.length; i++) {
        if (i < resolved) {
          out += chars[i];
        } else if (i < resolved + 2) {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        } else {
          out += ' ';
        }
      }
      setDisplayed(out);

      resolved += 1 / iterations;
      if (resolved >= chars.length) {
        setDisplayed(text);
        setDone(true);
        return;
      }
      frame = setTimeout(tick, speed);
    };

    frame = setTimeout(tick, 100);
    return () => clearTimeout(frame);
  }, [text, isActive, speed]);

  return [displayed, done];
}

/* ─── Command Output Renderers ─── */
function renderHelp() {
  return (
    <div className="ml-2">
      <p className="text-neon-purple mb-2">Available commands:</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
        {[
          ['whoami', 'Display identity info'],
          ['neofetch', 'System information'],
          ['cat about.txt', 'Read about me'],
          ['cat learning.txt', 'Continuous learning'],
          ['ls projects/', 'List projects'],
          ['ls papers/', 'List research papers'],
          ['experience', 'Work experience'],
          ['skills', 'Technical skills'],
          ['socials', 'Social links'],
          ['cd <page>', 'Navigate (projects/skills/contact/experience)'],
          ['clear', 'Clear terminal'],
          ['help', 'Show this message'],
        ].map(([cmd, desc]) => (
          <div key={cmd} className="flex gap-2">
            <span className="text-neon-cyan font-bold min-w-[160px]">{cmd}</span>
            <span className="text-gray-500">— {desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderWhoami() {
  return (
    <div className="ml-2 space-y-1">
      <p><span className="text-neon-green">user:</span> <span className="text-white font-bold">Sharath Sunil</span></p>
      <p><span className="text-neon-green">role:</span> <span className="text-gray-300">Cybersecurity Analyst | Software Engineer</span></p>
      <p><span className="text-neon-green">org:</span> <span className="text-gray-300">Innspark</span></p>
      <p><span className="text-neon-green">edu:</span> <span className="text-gray-300">M.Tech & B.Tech — Amrita Vishwa Vidyapeetham</span></p>
      <p><span className="text-neon-green">focus:</span> <span className="text-gray-300">OSINT, Penetration Testing, Full-Stack Development</span></p>
    </div>
  );
}

function renderNeofetch() {
  const info = [
    ['OS', 'S2/IO Linux x86_64'],
    ['Host', 'Sharath Sunil'],
    ['Kernel', 'CyberSec v4.2.1'],
    ['Uptime', 'Since Feb 2023'],
    ['Shell', 'bash 5.1.16'],
    ['Resolution', '∞ x ∞'],
    ['Terminal', 'S2/IO Interactive'],
    ['CPU', 'Curiosity-Driven @ 100%'],
    ['Memory', 'Boundless / ∞'],
  ];

  return (
    <div className="ml-2 flex flex-col sm:flex-row gap-4 sm:gap-8">
      {/* ASCII art */}
      <div className="shrink-0">
        {ASCII_LOGO.map((line, i) => (
          <div key={i} className="text-neon-green leading-tight text-[11px] sm:text-xs whitespace-pre" style={{ textShadow: '0 0 8px rgba(0,255,65,0.4)' }}>
            {line}
          </div>
        ))}
      </div>
      {/* Info */}
      <div className="space-y-0.5">
        <p className="text-white font-bold mb-1">sharath@s2io <span className="text-gray-600">~</span></p>
        <div className="w-48 h-[1px] bg-gradient-to-r from-neon-green via-neon-cyan to-neon-purple mb-1" />
        {info.map(([key, val]) => (
          <p key={key} className="text-sm">
            <span className="text-neon-cyan font-bold">{key}</span>
            <span className="text-gray-600">: </span>
            <span className="text-gray-300">{val}</span>
          </p>
        ))}
        {/* Color blocks */}
        <div className="flex gap-1 mt-2">
          {['#ff5555', '#ffb86c', '#f1fa8c', '#50fa7b', '#8be9fd', '#bd93f9', '#ff79c6', '#6272a4'].map((c) => (
            <div key={c} className="w-4 h-4 rounded-sm" style={{ background: c }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function renderProjects(type) {
  const filtered = PROJECTS.filter((p) => (type === 'papers' ? p.type === 'paper' : p.type === 'project'));
  const label = type === 'papers' ? 'papers' : 'projects';
  return (
    <div className="ml-2">
      <p className="text-gray-500 mb-2">total {filtered.length} {label}</p>
      {filtered.map((p, i) => (
        <div key={i} className="mb-3 pl-2 border-l border-neon-green/20">
          <div className="flex items-center gap-2">
            <span className="text-neon-green text-xs">{type === 'papers' ? '◈' : '⬡'}</span>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-cyan hover:text-white transition-colors text-sm font-bold"
            >
              {p.title}
            </a>
            {p.venue && <span className="text-[10px] text-neon-purple/60">[{p.venue}]</span>}
          </div>
          <p className="text-gray-500 text-xs mt-0.5 ml-5 line-clamp-2">{p.description.trim()}</p>
          <div className="flex gap-1.5 mt-1 ml-5 flex-wrap">
            {p.tech.map((t) => (
              <span key={t} className="text-[10px] px-1.5 py-0.5 rounded border border-neon-green/20 text-neon-green/60">{t}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function renderExperience() {
  return (
    <div className="ml-2">
      {EXPERIENCE.map((exp, i) => (
        <div key={i} className="mb-3 pl-2 border-l border-neon-purple/30">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-neon-purple text-xs">▸</span>
            <span className="text-white font-bold text-sm">{exp.role}</span>
            <span className="text-gray-600">@</span>
            <span className="text-neon-cyan text-sm">{exp.title}</span>
          </div>
          <p className="text-gray-500 text-xs mt-0.5 ml-5">{exp.date}</p>
          <div className="flex gap-1.5 mt-1 ml-5 flex-wrap">
            {exp.tech.map((t) => (
              <span key={t} className="text-[10px] px-1.5 py-0.5 rounded border border-neon-purple/20 text-neon-purple/60">{t}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function renderSkills() {
  const skills = {
    'Web Development': ['React', 'Spring Boot', 'Express', 'Node.js', 'MongoDB', 'MySQL'],
    'Cyber Security': ['Burp Suite', 'Kali Linux'],
    'Languages & Tools': ['Python', 'JavaScript', 'Bash', 'Git', 'VS Code', 'Linux'],
  };
  return (
    <div className="ml-2 space-y-3">
      {Object.entries(skills).map(([cat, items]) => (
        <div key={cat}>
          <p className="text-neon-purple text-xs mb-1">// {cat}</p>
          <div className="flex flex-wrap gap-2 ml-2">
            {items.map((s) => (
              <span key={s} className="text-xs px-2 py-0.5 rounded border border-neon-cyan/20 text-neon-cyan/80 bg-neon-cyan/5">
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function renderSocials() {
  return (
    <div className="ml-2 space-y-1">
      {[
        ['GitHub', 'https://github.com/sharathsunil'],
        ['LinkedIn', 'https://linkedin.com/in/sharathsunil'],
        ['IEEE', 'https://ieeexplore.ieee.org/document/10353278'],
      ].map(([name, url]) => (
        <p key={name}>
          <span className="text-neon-green">▸ </span>
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:text-white transition-colors">
            {name}
          </a>
          <span className="text-gray-600 text-xs ml-2">{url}</span>
        </p>
      ))}
    </div>
  );
}

function renderCatAbout() {
  return <p className="text-gray-300 ml-2 leading-relaxed text-sm">{INTRO.about_me}</p>;
}

function renderCatLearning() {
  return <p className="text-gray-300 ml-2 leading-relaxed text-sm">{INTRO.continuous_learning}</p>;
}

function renderNotFound(cmd) {
  return (
    <p className="text-red-400 ml-2">
      bash: {cmd}: command not found — type <span className="text-neon-cyan">help</span> for available commands
    </p>
  );
}

/* ─── Process Command ─── */
function processCommand(cmd, navigate) {
  const trimmed = cmd.trim().toLowerCase();

  if (!trimmed) return null;
  if (trimmed === 'help') return renderHelp();
  if (trimmed === 'whoami') return renderWhoami();
  if (trimmed === 'neofetch') return renderNeofetch();
  if (trimmed === 'cat about.txt') return renderCatAbout();
  if (trimmed === 'cat learning.txt') return renderCatLearning();
  if (trimmed === 'ls projects/' || trimmed === 'ls projects') return renderProjects('projects');
  if (trimmed === 'ls papers/' || trimmed === 'ls papers') return renderProjects('papers');
  if (trimmed === 'experience') return renderExperience();
  if (trimmed === 'skills') return renderSkills();
  if (trimmed === 'socials') return renderSocials();
  if (trimmed === 'clear') return '__CLEAR__';

  // cd navigation
  const cdMatch = trimmed.match(/^cd\s+(.+)$/);
  if (cdMatch) {
    const page = cdMatch[1].replace(/\//g, '');
    const valid = ['projects', 'skills', 'contact', 'experience'];
    if (valid.includes(page)) {
      setTimeout(() => navigate(`/${page}`), 600);
      return <p className="text-neon-green ml-2">Navigating to /{page}...</p>;
    }
    return <p className="text-red-400 ml-2">bash: cd: {cdMatch[1]}: No such directory</p>;
  }

  return renderNotFound(cmd.trim());
}

/* ─── Boot Line Component ─── */
const BootLine = ({ text, color, delay, onDone }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(true);
      if (onDone) onDone();
    }, delay);
    return () => clearTimeout(t);
  }, [delay, onDone]);

  if (!visible) return null;
  if (!text) return <div className="h-3" />;

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.15 }}
      className="font-mono text-xs sm:text-sm"
      style={{ color }}
    >
      {text}
    </motion.div>
  );
};

/* ─── Output Entry ─── */
const OutputEntry = ({ entry }) => {
  if (entry.type === 'boot') {
    return <div className="text-xs" style={{ color: entry.color }}>{entry.text}</div>;
  }

  if (entry.type === 'command') {
    return (
      <div className="flex items-center gap-2 mt-3">
        <span className="text-neon-green text-xs sm:text-sm shrink-0">sharath@s2io</span>
        <span className="text-gray-600 text-xs sm:text-sm">:</span>
        <span className="text-neon-cyan text-xs sm:text-sm shrink-0">~</span>
        <span className="text-gray-600 text-xs sm:text-sm">$</span>
        <span className="text-gray-200 text-xs sm:text-sm">{entry.text}</span>
      </div>
    );
  }

  if (entry.type === 'output') {
    return <div className="mt-1 mb-2 font-mono text-xs sm:text-sm">{entry.content}</div>;
  }

  return null;
};

/* ─── Main Interactive Terminal ─── */
const InteractiveTerminal = ({ title }) => {
  const [booting, setBooting] = useState(true);
  const [bootIndex, setBootIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [tabIndex, setTabIndex] = useState(-1);
  const [tabBase, setTabBase] = useState('');
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const [nameText] = useScrambleText('Sharath Sunil', true, 25);
  const [tagText, tagDone] = useScrambleText(
    'Cybersecurity | Software Engineer | Human Being',
    true,
    15
  );

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => { scrollToBottom(); }, [history, bootIndex, scrollToBottom]);

  // Boot sequence
  useEffect(() => {
    if (!booting) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setBooting(false);
      setHistory([{ type: 'output', content: renderHelp() }]);
      return;
    }

    if (bootIndex < BOOT_LINES.length) {
      const timer = setTimeout(() => {
        setBootIndex((prev) => prev + 1);
      }, BOOT_LINES[bootIndex].delay + 120);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setBooting(false), 300);
      return () => clearTimeout(timer);
    }
  }, [booting, bootIndex]);

  // Focus input after boot
  useEffect(() => {
    if (!booting && inputRef.current) {
      inputRef.current.focus();
    }
  }, [booting]);

  // Handle command submission
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const cmd = input.trim();

    // Reset tab completion state
    setTabIndex(-1);
    setTabBase('');

    if (!cmd) {
      setHistory((prev) => [...prev, { type: 'command', text: '' }]);
      setInput('');
      return;
    }

    const output = processCommand(cmd, navigate);

    if (output === '__CLEAR__') {
      setHistory([]);
      setInput('');
      setCmdHistory((prev) => [...prev, cmd]);
      setHistoryIndex(-1);
      return;
    }

    setHistory((prev) => [
      ...prev,
      { type: 'command', text: cmd },
      ...(output ? [{ type: 'output', content: output }] : []),
    ]);

    setCmdHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);
    setInput('');
  }, [input, navigate]);

  // Key handling: arrow keys for history, tab for completion
  const handleKeyDown = useCallback((e) => {
    // Arrow Up
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setTabIndex(-1);
      setTabBase('');
      if (cmdHistory.length === 0) return;
      const newIndex = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIndex);
      setInput(cmdHistory[newIndex]);
    }

    // Arrow Down
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setTabIndex(-1);
      setTabBase('');
      if (historyIndex === -1) return;
      const newIndex = historyIndex + 1;
      if (newIndex >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(newIndex);
        setInput(cmdHistory[newIndex]);
      }
    }

    // Tab completion
    if (e.key === 'Tab') {
      e.preventDefault();
      const base = tabIndex === -1 ? input.toLowerCase() : tabBase;
      if (tabIndex === -1) setTabBase(base);

      const matches = COMMANDS.filter((c) => c.startsWith(base));
      if (matches.length === 0) return;

      const nextIndex = (tabIndex + 1) % matches.length;
      setTabIndex(nextIndex);
      setInput(matches[nextIndex]);
    }

    // Reset tab state on other keys
    if (e.key !== 'Tab') {
      setTabIndex(-1);
      setTabBase('');
    }
  }, [cmdHistory, historyIndex, input, tabIndex, tabBase]);

  // Click terminal to focus input
  const focusInput = useCallback(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  return (
    <div className="border-b border-neon-green/20 pb-4 lg:mb-30">
      <Helmet>
        <title>Sharath Sunil | {title}</title>
      </Helmet>

      <div className="flex flex-wrap">
        {/* Left — Terminal */}
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start">

            {/* Name with scramble effect */}
            <motion.h1
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0 }}
              className="pb-4 text-4xl font-thin tracking-tight lg:mt-16 lg:text-6xl glitch font-mono"
              data-text={nameText}
            >
              {nameText}
              <span className="animate-blink text-neon-green">_</span>
            </motion.h1>

            {/* Tagline with scramble */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.3 }}
              className="pb-2 text-[18px] lg:text-[20px] text-center lg:text-left font-mono"
            >
              <span className="bg-gradient-to-r from-neon-green via-neon-cyan to-neon-purple bg-clip-text text-transparent font-bold">
                {tagText}
              </span>
              {!tagDone && <span className="animate-blink text-neon-cyan">|</span>}
            </motion.div>

            {/* Interactive Terminal Card */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.6 }}
              className="my-2 w-full max-w-xl cyber-card rounded-lg relative overflow-hidden"
              onClick={focusInput}
            >
              {/* Terminal title bar */}
              <div className="flex items-center px-3 py-2 bg-neon-dark/90 border-b border-neon-green/20">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-green" />
                </div>
                <span className="ml-3 text-xs font-mono text-gray-500">sharath@s2io:~</span>
                <div className="ml-auto flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse-neon" />
                  <span className="text-[10px] font-mono text-neon-green/50">CONNECTED</span>
                </div>
              </div>

              {/* Terminal body */}
              <div
                ref={scrollRef}
                className="p-4 font-mono text-xs sm:text-sm overflow-y-auto custom-scrollbar cursor-text"
                style={{ maxHeight: '450px', minHeight: '280px' }}
              >
                {/* Boot sequence */}
                {booting && (
                  <div className="space-y-1">
                    {BOOT_LINES.slice(0, bootIndex).map((line, i) => (
                      <BootLine key={i} text={line.text} color={line.color} delay={0} />
                    ))}
                    <span className="inline-block w-2 h-4 bg-neon-green animate-blink" />
                  </div>
                )}

                {/* Output history */}
                {!booting && (
                  <>
                    {/* Welcome header */}
                    <div className="text-gray-600 text-xs mb-2 border-b border-gray-800 pb-2">
                      Last login: {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })} on ttys002
                    </div>

                    {history.map((entry, i) => (
                      <OutputEntry key={i} entry={entry} />
                    ))}

                    {/* Input prompt */}
                    <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-3">
                      <span className="text-neon-green text-xs sm:text-sm shrink-0">sharath@s2io</span>
                      <span className="text-gray-600 text-xs sm:text-sm">:</span>
                      <span className="text-neon-cyan text-xs sm:text-sm shrink-0">~</span>
                      <span className="text-gray-600 text-xs sm:text-sm">$</span>
                      <div className="relative flex-1">
                        <input
                          ref={inputRef}
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyDown={handleKeyDown}
                          className="w-full bg-transparent text-gray-200 text-xs sm:text-sm outline-none caret-neon-green font-mono"
                          autoComplete="off"
                          spellCheck="false"
                          aria-label="Terminal command input"
                        />
                      </div>
                    </form>
                  </>
                )}
              </div>

              {/* Animated border glow — circuit trace effect */}
              <div className="absolute inset-0 rounded-lg pointer-events-none overflow-hidden">
                <motion.div
                  className="absolute w-20 h-[1px]"
                  style={{ background: 'linear-gradient(90deg, transparent, #00ff41, transparent)', top: 0, left: 0 }}
                  animate={{ left: ['-80px', 'calc(100% + 80px)'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
                />
                <motion.div
                  className="absolute w-[1px] h-20"
                  style={{ background: 'linear-gradient(180deg, transparent, #00d4ff, transparent)', top: 0, right: 0 }}
                  animate={{ top: ['-80px', 'calc(100% + 80px)'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2, delay: 1.5 }}
                />
                <motion.div
                  className="absolute w-20 h-[1px]"
                  style={{ background: 'linear-gradient(90deg, transparent, #b967ff, transparent)', bottom: 0, right: 0 }}
                  animate={{ right: ['-80px', 'calc(100% + 80px)'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2, delay: 3 }}
                />
                <motion.div
                  className="absolute w-[1px] h-20"
                  style={{ background: 'linear-gradient(180deg, transparent, #00ff41, transparent)', bottom: 0, left: 0 }}
                  animate={{ bottom: ['-80px', 'calc(100% + 80px)'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2, delay: 4.5 }}
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right — Profile Image */}
        <div className="w-full lg:w-1/2 lg:p-8 m-auto">
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.0 }}
            className="relative group mx-auto w-fit"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-green via-neon-cyan to-neon-purple rounded-lg opacity-30 group-hover:opacity-60 blur-sm transition-opacity duration-500" />
            <img
              src={profilePic}
              alt="Sharath Sunil, Cybersecurity Analyst and Full-Stack Developer"
              className="relative max-w-xs max-h-120 object-contain rounded-lg border border-neon-green/30"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveTerminal;
