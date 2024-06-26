import { INTRO } from '../constants';
import profilePic from "../assets/sharath-profile.jpeg";
import {motion} from 'framer-motion'
import { Helmet } from 'react-helmet';

const container = (delay) =>({
  hidden:{x:-100,opacity:0},
  visible:{
    x:0,
    opacity:1,
    transition:{duration:2,delay:delay},
  },
});

const Terminal = ({title}) => {
  return (
    <div className="border-b border-neutral-900 pb-4 lg:mb-30">
      <Helmet>
        <title>Sharath Sunil | {title}</title>
      </Helmet>
      <div className="flex flex-wrap">
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start ">
            <motion.h1 
            variants={container(0)}
            initial="hidden"
            animate="visible"
            className="pb-4 text-4xl font-thin tracking-tight lg:mt-16 lg:text-6xl glitch" data-text="Sharath Sunil">Sharath Sunil
            </motion.h1>
            
            <motion.span 
            variants={container(0.6)}
            initial="hidden"
            animate="visible"
            className="pb-2 text-[20px] text-center font-bold from-purple-600 via-pink-600 to-blue-600 bg-gradient-to-r bg-clip-text text-transparent">Cybersecurity Enthusiast | Developer | Human Being</motion.span>
           <motion.p 
  variants={container(1.2)}
  initial="hidden"
  animate="visible"
  className='my-2 max-w-xl py-6 tracking-tighter border-white border p-2 rounded-lg relative text-gray-400'>
  <div className="absolute top-2 right-2 flex justify-end">
    <div className="w-2 h-2 rounded-full bg-red-500 mr-1"></div>
    <div className="w-2 h-2 rounded-full bg-yellow-500 mr-1"></div>
    <div className="w-2 h-2 rounded-full bg-white mr-1"></div>
  </div>
  <hr className='pb-2'/>
  <h2 className='text-2xl pb-2 underline underline-offset-4'>About Me</h2>
  {INTRO.about_me}
  <h2 className='text-2xl pb-2 underline underline-offset-4'>Continous Learning</h2>
  {INTRO.continous_learning}
</motion.p>
          </div>
        </div>
        <div className="w-full lg:w-1/2 lg:p-8 m-auto">
          <motion.img 
          initial={{x:100, opacity:0}}
          animate={{x:0,opacity:1}}
          transition={{duration:1,delay:1.0}}
          src={profilePic} alt="Picture of Mr. Sharath Sunil" className="max-w-xs max-h-120 object-contain rounded-lg  m-auto border-3" />
        </div>
      </div>
    </div>
  );
};

export default Terminal;