import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiFileText,
  FiFolder,
  FiChevronDown,
} from 'react-icons/fi';
import { SiJavascript, SiReact, SiJson, SiMarkdown } from 'react-icons/si';
import { portfolioData } from '@/data/portfolio';
import { useAppStore } from '@/store';

type FileType = 'about' | 'projects' | 'skills' | 'readme' | 'resume';

interface SidebarFile {
  id: FileType;
  label: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export function VSCodeApp({ id: _id }: { id: string }) {
  const { theme } = useAppStore();
  const isDark = theme === 'dark';
  const [activeFile, setActiveFile] = useState<FileType>('readme');

  const files: SidebarFile[] = [
    {
      id: 'readme',
      label: 'README.md',
      icon: <SiMarkdown className="w-3.5 h-3.5 text-blue-400" />,
      content: <ReadmeContent isDark={isDark} />,
    },
    {
      id: 'about',
      label: 'About.js',
      icon: <SiJavascript className="w-3.5 h-3.5 text-yellow-400" />,
      content: <AboutFile isDark={isDark} />,
    },
    {
      id: 'projects',
      label: 'Projects.jsx',
      icon: <SiReact className="w-3.5 h-3.5 text-cyan-400" />,
      content: <ProjectsFile isDark={isDark} />,
    },
    {
      id: 'skills',
      label: 'Skills.json',
      icon: <SiJson className="w-3.5 h-3.5 text-orange-400" />,
      content: <SkillsFile isDark={isDark} />,
    },
    {
      id: 'resume',
      label: 'Resume.pdf',
      icon: <FiFileText className="w-3.5 h-3.5 text-red-400" />,
      content: <ResumeFile isDark={isDark} />,
    },
  ];

  return (
    <div className={`h-full flex ${isDark ? 'bg-[#1e1e1e]' : 'bg-gray-100'}`}>
      {/* Sidebar */}
      <div className={`w-56 flex-shrink-0 border-r ${isDark ? 'border-white/5 bg-[#252526]' : 'border-black/5 bg-gray-200/50'}`}>
        <div className="p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold mb-2">
            <FiChevronDown className="w-3 h-3" />
            <FiFolder className="w-3.5 h-3.5 text-blue-400" />
            <span className={isDark ? 'text-white/80' : 'text-gray-700'}>PORTFOLIO</span>
          </div>
          <div className="ml-4 space-y-0.5">
            {files.map((file) => (
              <motion.button
                key={file.id}
                onClick={() => setActiveFile(file.id)}
                whileHover={{ x: 2 }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded text-xs text-left transition-colors ${
                  activeFile === file.id
                    ? isDark
                      ? 'bg-white/10 text-white'
                      : 'bg-black/10 text-gray-900'
                    : isDark
                    ? 'text-white/60 hover:bg-white/5'
                    : 'text-gray-600 hover:bg-black/5'
                }`}
              >
                {file.icon}
                {file.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col">
        {/* Tabs */}
        <div className={`flex items-center border-b ${isDark ? 'border-white/5 bg-[#2d2d2d]' : 'border-black/5 bg-gray-200'}`}>
          {files.map((file) => (
            <div
              key={file.id}
              onClick={() => setActiveFile(file.id)}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs cursor-pointer border-r ${
                isDark ? 'border-white/5' : 'border-black/5'
              } ${
                activeFile === file.id
                  ? isDark
                    ? 'bg-[#1e1e1e] text-white'
                    : 'bg-gray-100 text-gray-900'
                  : isDark
                  ? 'text-white/40'
                  : 'text-gray-500'
              }`}
            >
              {file.icon}
              {file.label}
            </div>
          ))}
          <div className="flex-1" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 font-mono text-sm">
          {files.find((f) => f.id === activeFile)?.content}
        </div>
      </div>
    </div>
  );
}

function ReadmeContent({ isDark }: { isDark: boolean }) {
  return (
    <div className={`max-w-2xl ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
      <h1 className="text-2xl font-bold mb-4">👋 Hi, I'm Ankit Vishwakarma</h1>
      <p className="mb-4 leading-relaxed">
        Full-Stack Developer  based in Mumbai. I build beautiful,
        performant, and intelligent web experiences.
      </p>
      <h2 className="text-lg font-bold mt-6 mb-2">🚀 Quick Links</h2>
      <ul className="space-y-1 mb-4">
        <li>📁 <span className="text-blue-400">About.js</span> — Background & experience</li>
        <li>⚛️ <span className="text-cyan-400">Projects.jsx</span> — Portfolio projects</li>
        <li>📊 <span className="text-orange-400">Skills.json</span> — Technical skills</li>
        <li>📄 <span className="text-red-400">Resume.pdf</span> — Downloadable resume</li>
      </ul>
      <h2 className="text-lg font-bold mt-6 mb-2">💡 Philosophy</h2>
      <p className="leading-relaxed">
        I believe in writing clean, maintainable code and creating delightful user experiences.
        My approach combines deep technical expertise with a designer's eye for detail.
      </p>
      <h2 className="text-lg font-bold mt-6 mb-2">📬 Contact</h2>
      <p className="text-blue-400">ankvish1102@gmail.com</p>
      <p className="text-blue-400">github.com/ankvish-Hub</p>
    </div>
  );
}

function AboutFile({ isDark }: { isDark: boolean }) {
  return (
    <div className={`max-w-2xl ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
      <div className="text-yellow-400">export const about = {'{'}</div>
      <div className="ml-4">
        <div><span className="text-blue-400">name</span>: <span className="text-green-400">'{portfolioData.name}'</span>,</div>
        <div><span className="text-blue-400">title</span>: <span className="text-green-400">'{portfolioData.title}'</span>,</div>
        <div><span className="text-blue-400">location</span>: <span className="text-green-400">'{portfolioData.location}'</span>,</div>
        <div><span className="text-blue-400">experience</span>: <span className="text-orange-400">'{portfolioData.experience.length}+ years'</span>,</div>
        <div><span className="text-blue-400">bio</span>: <span className="text-green-400">`{portfolioData.about.substring(0, 120)}...`</span>,</div>
        <div className="mt-3"><span className="text-blue-400">strengths</span>: [</div>
        {portfolioData.strengths.slice(0, 4).map((s, i) => (
          <div key={i} className="ml-4">
            <span className="text-green-400">'{s}'</span>,
          </div>
        ))}
        <div className="ml-4 text-white/40">// ...and {portfolioData.strengths.length - 4} more</div>
        <div>],</div>
      </div>
      <div>{'}'};</div>
    </div>
  );
}

function ProjectsFile({ isDark }: { isDark: boolean }) {
  return (
    <div className={`max-w-2xl ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
      <div className="text-cyan-400">import {'{'} Card, Badge, Button {'}'} from '@/components';</div>
      <div className="mt-4 text-yellow-400">export default function Projects() {'{'}</div>
      <div className="ml-4">
        <div><span className="text-blue-400">const</span> projects = [</div>
        {portfolioData.projects.map((p, i) => (
          <div key={i} className="ml-4 mt-2">
            <div className="text-white/50">{'  {'}</div>
            <div className="ml-4">
              <span className="text-blue-400">title</span>: <span className="text-green-400">'{p.title}'</span>,
            </div>
            <div className="ml-4">
              <span className="text-blue-400">stack</span>: <span className="text-orange-400">[{p.techStack.slice(0, 3).join(', ')}...]</span>,
            </div>
            <div className="ml-4">
              <span className="text-blue-400">featured</span>: <span className="text-purple-400">{String(p.featured)}</span>,
            </div>
            <div className="text-white/50">{'  },'}</div>
          </div>
        ))}
        <div>];</div>
      </div>
      <div>{'}'};</div>
    </div>
  );
}

function SkillsFile({ isDark }: { isDark: boolean }) {
  return (
    <div className={`max-w-2xl ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
      <div className="text-orange-400">{'{'}</div>
      {portfolioData.skills.map((skill, i) => (
        <div key={i} className="ml-4">
          <span className="text-blue-400">"{skill.category}"</span>: {'['}
          <div className="ml-4">
            {skill.items.map((item, j) => (
              <span key={j}>
                <span className="text-green-400">"{item}"</span>
                {j < skill.items.length - 1 && <span className="text-white/40">, </span>}
              </span>
            ))}
          </div>
          {']'}{i < portfolioData.skills.length - 1 && ','}
        </div>
      ))}
      <div>{'}'}</div>
    </div>
  );
}

function ResumeFile({ isDark }: { isDark: boolean }) {
  return (
    <div className={`max-w-2xl text-center py-12 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
      <FiFileText className="w-16 h-16 mx-auto mb-4 text-red-400" />
      <h2 className="text-lg font-bold mb-2">Resume.pdf</h2>
      <p className="mb-4">Open the Resume app to view and download the full resume.</p>
      <div className={`inline-block px-4 py-2 rounded-lg ${isDark ? 'bg-white/10' : 'bg-black/5'}`}>
        📄 my_resume.pdf — 245KB
      </div>
    </div>
  );
}
