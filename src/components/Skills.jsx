import { SiExpress, SiGnubash, SiKalilinux, SiBurpsuite } from "react-icons/si";
import { RiReactjsFill, RiNextjsFill } from "react-icons/ri";
import { FaNode, FaLinux, FaPython } from "react-icons/fa";
import { DiDjango, DiMongodb } from "react-icons/di";
import { IoLogoJavascript } from "react-icons/io";
import { FaGitAlt } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { motion, useReducedMotion } from 'framer-motion';
import { Helmet } from "react-helmet";

const ANIMATION_DELAY_STEP = 0.08;

const SkillIcon = ({ Icon, label, index, shouldReduceMotion, accentColor = 'green' }) => {
  const colors = {
    green: { border: 'border-neon-green/30', hover: 'hover:border-neon-green hover:shadow-neon-green', text: 'group-hover:text-neon-green' },
    cyan: { border: 'border-neon-cyan/30', hover: 'hover:border-neon-cyan hover:shadow-neon-cyan', text: 'group-hover:text-neon-cyan' },
    purple: { border: 'border-neon-purple/30', hover: 'hover:border-neon-purple hover:shadow-neon-purple', text: 'group-hover:text-neon-purple' },
  };
  const c = colors[accentColor];

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { y: 30, opacity: 0 }}
      animate={shouldReduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: index * ANIMATION_DELAY_STEP }}
      className="group"
    >
      <div className={`rounded-xl border ${c.border} ${c.hover} bg-neon-dark/60 p-5 transition-all duration-300 flex flex-col items-center gap-2`}>
        <Icon className={`text-4xl text-gray-400 ${c.text} transition-colors duration-300`} aria-hidden="true" />
        {label && <span className="text-xs font-mono text-gray-500 group-hover:text-gray-300 transition-colors">{label}</span>}
      </div>
    </motion.div>
  );
};

const SectionHeader = ({ children, prefix }) => (
  <div className="my-10 text-center">
    <span className="font-mono text-sm text-neon-green">{prefix}</span>
    <h2 className="text-3xl font-mono font-bold mt-1 neon-text-cyan">{children}</h2>
    <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent mx-auto mt-3"></div>
  </div>
);

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  const webDevSkills = [
    { Icon: RiReactjsFill, label: 'React' },
    { Icon: DiDjango, label: 'Django' },
    { Icon: SiExpress, label: 'Express' },
    { Icon: FaNode, label: 'Node.js' },
    { Icon: DiMongodb, label: 'MongoDB' },
    { Icon: RiNextjsFill, label: 'Next.js' },
  ];

  const cyberSkills = [
    { Icon: SiBurpsuite, label: 'Burp Suite' },
    { Icon: SiKalilinux, label: 'Kali Linux' },
  ];

  const toolSkills = [
    { Icon: FaPython, label: 'Python' },
    { Icon: IoLogoJavascript, label: 'JavaScript' },
    { Icon: SiGnubash, label: 'Bash' },
    { Icon: FaGitAlt, label: 'Git' },
    { Icon: VscVscode, label: 'VS Code' },
    { Icon: FaLinux, label: 'Linux' },
  ];

  return (
    <div>
      <Helmet>
        <title>Sharath Sunil | Skills</title>
      </Helmet>

      <div className="cyber-card rounded-lg p-6 mb-6">
        <SectionHeader prefix="// 01">Web Development</SectionHeader>
        <div className="flex flex-wrap items-center justify-center gap-5">
          {webDevSkills.map((skill, i) => (
            <SkillIcon key={i} {...skill} index={i} shouldReduceMotion={shouldReduceMotion} accentColor="green" />
          ))}
        </div>
      </div>

      <div className="cyber-card rounded-lg p-6 mb-6">
        <SectionHeader prefix="// 02">Cyber Security</SectionHeader>
        <div className="flex flex-wrap items-center justify-center gap-5">
          {cyberSkills.map((skill, i) => (
            <SkillIcon key={i} {...skill} index={i} shouldReduceMotion={shouldReduceMotion} accentColor="purple" />
          ))}
        </div>
      </div>

      <div className="cyber-card rounded-lg p-6">
        <SectionHeader prefix="// 03">Languages & Tools</SectionHeader>
        <div className="flex flex-wrap items-center justify-center gap-5">
          {toolSkills.map((skill, i) => (
            <SkillIcon key={i} {...skill} index={i} shouldReduceMotion={shouldReduceMotion} accentColor="cyan" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
