import { PROJECTS } from '../constants';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

const Projects = () => {
  return (
    <div className="flex flex-col gap-2 w-70">
      <Helmet>
        <title>Sharath Sunil | Projects</title>
        </Helmet>
      {PROJECTS.map((project, index) => (
        <motion.div
          key={index}
          initial={{ x: index % 2 === 0 ? 200 : -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
          className="my-2 p-2 rounded-lg relative border border-gray-500"
        >
          <h2 className="text-2xl font-bold">{project.title}</h2>
          <hr className="my-2" />
          <p className="text-sm my-2">{project.description}</p>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech, index) => (
              <li key={index} className="bg-gradient-to-r from-indigo-500 via-purple-700 to-pink-500 rounded-full px-2 py-1 my-2 text-sm">
                {tech}
              </li>
            ))}
          </ul>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-900"
            >
              Read more
            </a>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default Projects;