import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <Helmet>
        <title>404 | Not Found</title>
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          className="text-6xl lg:text-8xl font-mono font-bold glitch neon-text-green mb-4"
          data-text="404"
        >
          404
        </h1>

        <div className="cyber-card rounded-lg p-6 max-w-md mx-auto">
          <p className="font-mono text-sm text-gray-400 mb-2">
            <span className="text-red-400">[ERROR]</span> Page not found
          </p>
          <p className="font-mono text-xs text-gray-600 mb-6">
            The requested resource could not be located on this server.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-sm text-neon-green border border-neon-green/30 rounded-lg px-5 py-2 hover:bg-neon-green/10 hover:shadow-neon-green transition-all duration-300"
          >
            <span>&gt;</span> cd /home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
