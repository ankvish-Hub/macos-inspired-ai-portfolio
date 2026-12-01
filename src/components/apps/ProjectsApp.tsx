import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { portfolioData, Project } from '@/data/portfolio';
import { useAppStore } from '@/store';

export function ProjectsApp({ id: _id }: { id: string }) {
  const { theme, openWindow, updateWindowData } = useAppStore();
  const isDark = theme === 'dark';

  const handleProjectClick = (project: Project) => {
    updateWindowData('project-detail', { project });
    openWindow('project-detail', project.title);
  };

  return (
    <div className={`h-full overflow-y-auto ${isDark ? 'bg-gray-900/60' : 'bg-gray-100/60'}`}>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, type: 'spring', stiffness: 300, damping: 25 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl overflow-hidden border border-white/10 ${
                isDark ? 'bg-white/5' : 'bg-black/5'
              } cursor-pointer group`}
              onClick={() => handleProjectClick(project)}
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {project.featured && (
                  <span className="absolute top-3 right-3 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500 text-white">
                    Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {project.title}
                </h3>
                <p className={`text-xs mt-1 line-clamp-2 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        isDark
                          ? 'bg-white/10 text-white/60'
                          : 'bg-black/10 text-gray-600'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      isDark ? 'bg-white/10 text-white/40' : 'bg-black/10 text-gray-400'
                    }`}>
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
                      isDark
                        ? 'bg-white/10 text-white/70 hover:bg-white/15'
                        : 'bg-black/5 text-gray-700 hover:bg-black/10'
                    }`}
                  >
                    <FiGithub className="w-3 h-3" />
                    Code
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
                      isDark
                        ? 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30'
                        : 'bg-blue-500/10 text-blue-700 hover:bg-blue-500/20'
                    }`}
                  >
                    <FiExternalLink className="w-3 h-3" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
