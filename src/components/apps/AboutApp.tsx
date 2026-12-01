import { motion } from 'framer-motion';
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';
import { useAppStore } from '@/store';

export function AboutApp({ id: _id }: { id: string }) {
  const { theme, openWindow } = useAppStore();
  const isDark = theme === 'dark';

  const skills = portfolioData.skills;

  return (
    <div className={`h-full overflow-y-auto ${isDark ? 'bg-gray-900/60' : 'bg-gray-100/60'}`}>
      <div className="max-w-3xl mx-auto p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start gap-6 mb-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
            className="w-24 h-24 rounded-3xl overflow-hidden flex-shrink-0 ring-2 ring-white/20 shadow-2xl"
          >
            <img
              src={portfolioData.avatar}
              alt={portfolioData.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}
            >
              {portfolioData.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className={`text-sm ${isDark ? 'text-blue-400' : 'text-blue-600'} font-medium`}
            >
              {portfolioData.title}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-1 mt-1.5"
            >
              <FiMapPin className={`w-3.5 h-3.5 ${isDark ? 'text-white/40' : 'text-gray-500'}`} />
              <span className={`text-xs ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                {portfolioData.location}
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* About */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>
            About
          </h3>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
            {portfolioData.about}
          </p>
        </motion.section>

        {/* Skills */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>
            Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.05 }}
                className={`p-4 rounded-xl ${isDark ? 'bg-white/5' : 'bg-black/5'} border border-white/5`}
              >
                <h4 className={`text-xs font-semibold mb-2 ${isDark ? 'text-white/70' : 'text-gray-700'}`}>
                  {skill.category}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        isDark
                          ? 'bg-blue-500/15 text-blue-300 border border-blue-500/20'
                          : 'bg-blue-500/10 text-blue-700 border border-blue-500/20'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>
            Experience
          </h3>
          <div className="space-y-4">
            {portfolioData.experience.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + i * 0.05 }}
                className={`p-4 rounded-xl ${isDark ? 'bg-white/5' : 'bg-black/5'} border border-white/5`}
              >
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h4 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {exp.title}
                    </h4>
                    <p className={`text-xs ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                      {exp.company}
                    </p>
                  </div>
                  <span className={`text-xs ${isDark ? 'text-white/40' : 'text-gray-500'} flex-shrink-0`}>
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-2 space-y-1">
                  {exp.highlights.map((h, j) => (
                    <li
                      key={j}
                      className={`text-xs flex items-start gap-2 ${isDark ? 'text-white/60' : 'text-gray-600'}`}
                    >
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>
            Education
          </h3>
          <div className="space-y-3">
            {portfolioData.education.map((edu) => (
              <div
                key={edu.school}
                className={`p-4 rounded-xl ${isDark ? 'bg-white/5' : 'bg-black/5'} border border-white/5`}
              >
                <h4 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {edu.degree}
                </h4>
                <p className={`text-xs ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                  {edu.school} · {edu.period}
                </p>
                <p className={`text-xs mt-1 ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap gap-3 pb-8"
        >
          <button
            onClick={() => openWindow('resume', 'Resume')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              isDark
                ? 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30'
                : 'bg-blue-500/10 text-blue-700 hover:bg-blue-500/20'
            }`}
          >
            <FiDownload className="w-3.5 h-3.5" />
            Download Resume
          </button>
          <a
            href="https://github.com/ankvish-Hub"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              isDark
                ? 'bg-white/10 text-white/80 hover:bg-white/15'
                : 'bg-black/5 text-gray-700 hover:bg-black/10'
            }`}
          >
            <FiGithub className="w-3.5 h-3.5" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ankit-vishwakarma-77ab89235"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              isDark
                ? 'bg-white/10 text-white/80 hover:bg-white/15'
                : 'bg-black/5 text-gray-700 hover:bg-black/10'
            }`}
          >
            <FiLinkedin className="w-3.5 h-3.5" />
            LinkedIn
          </a>
          <a
            href="mailto:ankvish1102@gmail.com"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              isDark
                ? 'bg-white/10 text-white/80 hover:bg-white/15'
                : 'bg-black/5 text-gray-700 hover:bg-black/10'
            }`}
          >
            <FiMail className="w-3.5 h-3.5" />
            Email
          </a>
        </motion.div>
      </div>
    </div>
  );
}
