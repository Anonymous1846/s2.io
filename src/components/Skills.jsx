import { RiReactjsFill } from "react-icons/ri";
import { DiDjango } from "react-icons/di";
import { SiExpress } from "react-icons/si";
import { FaNode } from "react-icons/fa";
import { DiMongodb } from "react-icons/di";
import { RiNextjsFill } from "react-icons/ri";
import { SiBurpsuite } from "react-icons/si";
import { FaPython } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { SiKalilinux } from "react-icons/si";
import { SiGnubash } from "react-icons/si";
import { FaGitAlt } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { motion } from 'framer-motion';

const Skills = () => {
  return (
    <div>
      <div className="border-b border-neutral-800 pb-24">
        <h1 className="my-20 text-center text-4xl">Web Development</h1>        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <RiReactjsFill className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.1 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <DiDjango className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.2 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <SiExpress className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.3 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <FaNode className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.4 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <DiMongodb className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.5 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <RiNextjsFill className="text-7xl text-white"/>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="pt-24">
        <h1 className="my-20 text-center text-4xl">Cyber Security</h1>        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.div
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <SiBurpsuite className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity:1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.1 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <SiKalilinux className="text-7xl text-white"/>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="pt-24">
        <h1 className="my-20 text-center text-4xl">Progamming Languages and Tools</h1>        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <FaPython className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.1 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <IoLogoJavascript className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.2 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <SiGnubash className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.3 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <FaGitAlt className="text-7xl text-white"/>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.4 }}
          >
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
              <VscVscode className="text-7xl text-white"/>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Skills;