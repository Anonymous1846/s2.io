import { INTRO } from '../constants';
import profilePic from "../assets/sharath-profile.jpeg";
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import useTypewriter from '../hooks/useTypewriter';

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 1.5, delay: delay },
  },
});

const Terminal = ({ title }) => {
  const { displayText: nameText } = useTypewriter('Sharath Sunil', 80, 300);
  const { displayText: taglineText, isComplete: taglineDone } = useTypewriter(
    'Cybersecurity Enthusiast | Developer | Human Being',
    40,
    1500
  );
  const { displayText: aboutText } = useTypewriter(INTRO.about_me, 15, 3500);
  const { displayText: learningText } = useTypewriter(INTRO.continuous_learning, 15, 6000);

  return (
    <div className="border-b border-neon-green/20 pb-4 lg:mb-30">
      <Helmet>
        <title>Sharath Sunil | {title}</title>
      </Helmet>
      <div className="flex flex-wrap">
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start">

            {/* Name with glitch */}
            <motion.h1
              variants={container(0)}
              initial="hidden"
              animate="visible"
              className="pb-4 text-4xl font-thin tracking-tight lg:mt-16 lg:text-6xl glitch font-mono"
              data-text={nameText}
            >
              {nameText}
              <span className="animate-blink text-neon-green">_</span>
            </motion.h1>

            {/* Tagline with typing */}
            <motion.div
              variants={container(0.3)}
              initial="hidden"
              animate="visible"
              className="pb-2 text-[18px] lg:text-[20px] text-center lg:text-left font-mono"
            >
              <span className="bg-gradient-to-r from-neon-green via-neon-cyan to-neon-purple bg-clip-text text-transparent font-bold">
                {taglineText}
              </span>
              {!taglineDone && <span className="animate-blink text-neon-cyan">|</span>}
            </motion.div>

            {/* Terminal window */}
            <motion.div
              variants={container(0.6)}
              initial="hidden"
              animate="visible"
              className="my-2 max-w-xl py-6 tracking-tight cyber-card rounded-lg relative p-4"
            >
              {/* Terminal title bar */}
              <div className="absolute top-0 left-0 right-0 flex items-center px-3 py-2 bg-neon-dark/90 rounded-t-lg border-b border-neon-green/20">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-green"></div>
                </div>
                <span className="ml-3 text-xs font-mono text-gray-500">~/sharath/about.sh</span>
              </div>

              <div className="mt-6 font-mono text-sm leading-relaxed">
                <div className="mb-3">
                  <span className="text-neon-green">$</span>
                  <span className="text-neon-cyan ml-2">cat</span>
                  <span className="text-gray-400 ml-2">about_me.txt</span>
                </div>
                <p className="text-gray-300 ml-4 mb-4">{aboutText}</p>

                <div className="mb-3">
                  <span className="text-neon-green">$</span>
                  <span className="text-neon-cyan ml-2">cat</span>
                  <span className="text-gray-400 ml-2">continuous_learning.txt</span>
                </div>
                <p className="text-gray-300 ml-4">{learningText}</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Profile image */}
        <div className="w-full lg:w-1/2 lg:p-8 m-auto">
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.0 }}
            className="relative group mx-auto w-fit"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-green via-neon-cyan to-neon-purple rounded-lg opacity-30 group-hover:opacity-60 blur-sm transition-opacity duration-500"></div>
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

export default Terminal;
