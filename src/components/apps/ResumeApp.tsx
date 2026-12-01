import { useRef } from 'react';
import {
  FiDownload,
  FiMaximize2,
  FiMinimize2,
  FiPrinter,
} from 'react-icons/fi';
import { useAppStore } from '@/store';
import { portfolioData } from '@/data/portfolio';
import resumePdf from '../../assets/my_resume.pdf';

export function ResumeApp({ id: _id }: { id: string }) {
  const { theme } = useAppStore();
  const isDark = theme === 'dark';

  const resumeRef = useRef<HTMLDivElement>(null);

  const skills = portfolioData.skills;
  const experience = portfolioData.experience;
  const education = portfolioData.education;

  const handleDownload = () => {
    const link = document.createElement('a');

    link.href = resumePdf;
    link.download = 'Ankit-Vishwakarma-Resume.pdf';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleFullscreen = async () => {
    if (!resumeRef.current) return;

    try {
      if (!document.fullscreenElement) {
        await resumeRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error('Fullscreen failed:', error);
    }
  };

  return (
    <div
      className={`h-full flex flex-col overflow-hidden ${isDark ? 'bg-[#1e1e1e]' : 'bg-[#f5f5f5]'
        }`}
    >
      {/* macOS Toolbar */}
      <div
        className={`h-12 shrink-0 flex items-center justify-between px-4 border-b ${isDark
            ? 'bg-[#242424] border-white/10'
            : 'bg-[#f8f8f8] border-black/10'
          }`}
      >
        {/* Left side */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className={`h-8 px-3 flex items-center gap-2 rounded-lg text-xs transition-colors ${isDark
                ? 'text-white/75 hover:bg-white/10'
                : 'text-black/70 hover:bg-black/5'
              }`}
          >
            <FiDownload className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className={`h-8 px-3 flex items-center gap-2 rounded-lg text-xs transition-colors ${isDark
                ? 'text-white/75 hover:bg-white/10'
                : 'text-black/70 hover:bg-black/5'
              }`}
          >
            <FiPrinter className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
        </div>

        {/* Center title */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 text-xs font-medium ${isDark ? 'text-white/70' : 'text-black/60'
            }`}
        >
          Resume
        </div>

        {/* Right side */}
        <button
          type="button"
          onClick={handleFullscreen}
          className={`h-8 w-8 flex items-center justify-center rounded-lg transition-colors ${isDark
              ? 'text-white/60 hover:bg-white/10'
              : 'text-black/60 hover:bg-black/5'
            }`}
          title="Full Screen"
          aria-label="Toggle full screen"
        >
          {document.fullscreenElement ? (
            <FiMinimize2 className="w-4 h-4" />
          ) : (
            <FiMaximize2 className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Resume Viewer */}
      <div
        ref={resumeRef}
        className={`flex-1 overflow-y-auto ${isDark ? 'bg-[#181818]' : 'bg-[#e9e9e9]'
          }`}
      >
        {/* Resume Paper */}
        <div
          className={`
            resume-paper
            w-full max-w-[820px]
            min-h-[1100px]
            mx-auto
            my-8
            px-12 py-12
            shadow-[0_4px_25px_rgba(0,0,0,0.18)]
            ${isDark
              ? 'bg-[#202020] text-white'
              : 'bg-white text-[#1d1d1f]'
            }
          `}
        >
          {/* Header */}
          <header className="pb-7 border-b border-black/10 dark:border-white/10">
            <div className="flex items-start justify-between gap-8">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">
                  {portfolioData.name}
                </h1>

                <p
                  className={`mt-1.5 text-sm ${isDark ? 'text-white/55' : 'text-black/55'
                    }`}
                >
                  {portfolioData.title}
                </p>
              </div>

              <div
                className={`text-right text-[11px] leading-5 ${isDark ? 'text-white/50' : 'text-black/50'
                  }`}
              >
                <p>{portfolioData.location}</p>
                <p>{portfolioData.email}</p>
                <p>{portfolioData.website}</p>
              </div>
            </div>
          </header>

          {/* Main content */}
          <main className="pt-7 space-y-7">
            {/* Skills */}
            <ResumeSection title="Skills" isDark={isDark}>
              <div className="space-y-2">
                {skills.map((skill) => (
                  <div
                    key={skill.category}
                    className="grid grid-cols-[120px_1fr] gap-4 text-xs leading-5"
                  >
                    <span
                      className={`font-medium ${isDark ? 'text-white/65' : 'text-black/65'
                        }`}
                    >
                      {skill.category}
                    </span>

                    <span
                      className={
                        isDark ? 'text-white/80' : 'text-black/75'
                      }
                    >
                      {skill.items.join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </ResumeSection>

            {/* Experience */}
            <ResumeSection title="Experience" isDark={isDark}>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <article key={`${exp.company}-${index}`}>
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <h3 className="text-sm font-semibold">
                          {exp.title}
                        </h3>

                        <p
                          className={`mt-0.5 text-xs ${isDark
                              ? 'text-white/55'
                              : 'text-black/55'
                            }`}
                        >
                          {exp.company}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 text-[11px] ${isDark
                            ? 'text-white/40'
                            : 'text-black/40'
                          }`}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <ul className="mt-2.5 space-y-1">
                      {exp.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className={`relative pl-4 text-xs leading-5 ${isDark
                              ? 'text-white/65'
                              : 'text-black/65'
                            }`}
                        >
                          <span className="absolute left-0 top-0">
                            •
                          </span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </ResumeSection>

            {/* Education */}
            <ResumeSection title="Education" isDark={isDark}>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div
                    key={`${edu.school}-${index}`}
                    className="flex items-start justify-between gap-6"
                  >
                    <div>
                      <h3 className="text-sm font-semibold">
                        {edu.degree}
                      </h3>

                      <p
                        className={`mt-0.5 text-xs ${isDark
                            ? 'text-white/55'
                            : 'text-black/55'
                          }`}
                      >
                        {edu.school}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 text-[11px] ${isDark
                          ? 'text-white/40'
                          : 'text-black/40'
                        }`}
                    >
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </ResumeSection>
          </main>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- */
/* Resume Section */
/* -------------------------------- */

function ResumeSection({
  title,
  children,
  isDark,
}: {
  title: string;
  children: React.ReactNode;
  isDark: boolean;
}) {
  return (
    <section>
      <h2
        className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] ${isDark ? 'text-white/45' : 'text-black/45'
          }`}
      >
        {title}
      </h2>

      {children}
    </section>
  );
}