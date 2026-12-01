import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiArrowLeft } from 'react-icons/fi';
import { useAppStore, WindowId } from '@/store';
import { Project } from '@/data/portfolio';

export function ProjectDetailApp({ id }: { id: string }) {
  const winId = id as WindowId;
  const { theme, openWindow, closeWindow, windows } = useAppStore();
  const isDark = theme === 'dark';

  const windowState = windows.find((w) => w.id === id);
  const project = windowState?.data?.project as Project | undefined;

  if (!project) {
    return (
      <div className={`h-full flex items-center justify-center ${isDark ? 'bg-gray-900/60' : 'bg-gray-100/60'}`}>
        <p className={isDark ? 'text-white/50' : 'text-gray-500'}>Project not found.</p>
      </div>
    );
  }

  const lines = project.longDescription.split('\n');

  return (
    <div className={`h-full flex flex-col ${isDark ? 'bg-gray-900/60' : 'bg-gray-100/60'}`}>
      {/* Back navigation */}
      <div className={`flex items-center gap-3 p-3 border-b ${isDark ? 'border-white/10' : 'border-black/10'}`}>
        <button
          onClick={() => {
            closeWindow(winId);
            openWindow('projects', 'Projects');
          }}
          className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
            isDark ? 'text-white/60 hover:text-white' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <FiArrowLeft className="w-3.5 h-3.5" />
          Back to Projects
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto p-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h1 className={`text-xl font-bold text-white`}>{project.title}</h1>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className={`text-xs px-2.5 py-1 rounded-full ${
                    isDark
                      ? 'bg-blue-500/15 text-blue-300 border border-blue-500/20'
                      : 'bg-blue-500/10 text-blue-700 border border-blue-500/20'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-colors ${
                  isDark
                    ? 'bg-white/10 text-white/80 hover:bg-white/15'
                    : 'bg-black/5 text-gray-700 hover:bg-black/10'
                }`}
              >
                <FiGithub className="w-3.5 h-3.5" />
                View Source
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-colors ${
                  isDark
                    ? 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30'
                    : 'bg-blue-500/10 text-blue-700 hover:bg-blue-500/20'
                }`}
              >
                <FiExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </a>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`text-sm leading-relaxed space-y-1 ${isDark ? 'text-white/70' : 'text-gray-600'}`}
          >
            {lines.map((line, i) => {
              const trimmed = line.trim();
              if (trimmed === '') return <div key={i} className="h-2" />;
              if (trimmed.startsWith('•')) {
                return (
                  <div key={i} className="flex gap-2 ml-2">
                    <span className="text-blue-400 flex-shrink-0">•</span>
                    <span>{trimmed.slice(1).trim()}</span>
                  </div>
                );
              }
              return <p key={i}>{trimmed}</p>;
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
