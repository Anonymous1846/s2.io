import { PROJECTS } from '../constants';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

const Projects = () => {
  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto">
      <Helmet>
        <title>Sharath Sunil | Projects</title>
      </Helmet>

      <div className="mb-6 text-center">
        <span className="font-mono text-sm text-neon-green">// projects</span>
        <h1 className="text-3xl font-mono font-bold mt-1 neon-text-cyan">Research & Projects</h1>
        <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent mx-auto mt-3"></div>
      </div>

      {PROJECTS.map((project, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
          className="cyber-card rounded-lg p-6 group"
        >
          {/* Project header */}
          <div className="flex items-start gap-3 mb-3">
            <span className="font-mono text-neon-green text-sm mt-1 shrink-0">
              [{String(index + 1).padStart(2, '0')}]
            </span>
            <h2 className="text-xl font-bold font-mono text-gray-200 group-hover:text-neon-cyan transition-colors duration-300">
              {project.title}
            </h2>
          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-neon-green/30 via-neon-cyan/20 to-transparent mb-3"></div>

          <p className="text-sm text-gray-400 leading-relaxed mb-4 ml-10">{project.description}</p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 ml-10 mb-3">
            {project.tech.map((tech, i) => (
              <span
                key={i}
                className="font-mono text-xs px-3 py-1 rounded border border-neon-purple/30 text-neon-purple bg-neon-purple/5 hover:bg-neon-purple/15 hover:border-neon-purple/60 transition-all duration-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Link */}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 ml-10 font-mono text-sm text-neon-green hover:text-neon-cyan transition-colors group/link"
            >
              <span className="text-neon-green/50 group-hover/link:text-neon-cyan">&gt;</span>
              Read paper
              <span className="group-hover/link:translate-x-1 transition-transform">&rarr;</span>
            </a>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default Projects;
