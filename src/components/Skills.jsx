import { SiExpress, SiGnubash, SiKalilinux, SiBurpsuite } from "react-icons/si";
import { RiReactjsFill, RiNextjsFill } from "react-icons/ri";
import { FaNode, FaLinux, FaPython } from "react-icons/fa";
import { DiDjango, DiMongodb } from "react-icons/di";
import { IoLogoJavascript } from "react-icons/io";
import { FaGitAlt } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { motion } from 'framer-motion';
import { Helmet } from "react-helmet";

const Skills = () => {
  return (
    <div>
      <Helmet>
        <title>Sharath Sunil | Skills</title>
      </Helmet>
      <div
        className="border-b border-r border-gray-80 pb-4"
        style={{
          boxShadow: "0px 2px 10px rgba(31, 41, 55, 0.2), 0px 4px 4px rgba(0, 0, 0, 0.05)",
          borderImage: "linear-gradient(to top left,rgba(0, 0, 0, 0.1) , rgba(199, 199, 199, 0.3)) 1",
        }}
      >
        <h1 className="my-10 text-center text-4xl">Web Development</h1>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <RiReactjsFill className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.1 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <DiDjango className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.2 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <SiExpress className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.3 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <FaNode className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.4 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <DiMongodb className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.5 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <RiNextjsFill className="text-4xl text-white" />
            </div>
          </motion.div>
        </div>
      </div>
      <div
        className="border-b border-r border-gray-80 pb-4"
        style={{
          boxShadow: "0px 0px 10px rgba(31, 41, 55, 0.1), 0px 2px 1px rgba(0, 0, 0, 0.05)",
          borderImage: "linear-gradient(to top left,rgba(0, 0, 0, 0.1) , rgba(199, 199, 199, 0.3)) 1",
        }}
      >
        <h1 className="my-10 text-center text-4xl ">Cyber Security</h1>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.div
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <SiBurpsuite className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.1 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <SiKalilinux className="text-4xl text-white" />
            </div>
          </motion.div>
        </div>
      </div>
      <div
        className="border-b border-r border-gray-80 pb-4"
        style={{
          boxShadow: "0px 0px 10px rgba(31, 41, 55, 0.1), 0px 4px 4px rgba(0, 0, 0, 0.05)",
          borderImage: "linear-gradient(to top left,rgba(0, 0, 0, 0.1) , rgba(199, 199, 199, 0.3)) 1",
        }}
      >
        <h1 className="my-10 text-center text-4xl">Programming Languages and Tools</h1>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <FaPython className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.1 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <IoLogoJavascript className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.2 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <SiGnubash className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.3 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <FaGitAlt className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.4 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <VscVscode className="text-4xl text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.4 }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="rounded-2xl border-2 border-neutral-500 p-4">
              <FaLinux className="text-4xl text-white" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Skills;