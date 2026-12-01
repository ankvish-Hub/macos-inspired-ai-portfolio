import { AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store';

import { Window } from './Window';

import { FinderApp } from './apps/FinderApp';
import { AboutApp } from './apps/AboutApp';
import { ProjectsApp } from './apps/ProjectsApp';
import { AIAssistantApp } from './apps/AIAssistantApp';
import { ResumeApp } from './apps/ResumeApp';
import { VSCodeApp } from './apps/VSCodeApp';
import { TerminalApp } from './apps/TerminalApp';
import { ContactApp } from './apps/ContactApp';
import { SettingsApp } from './apps/SettingsApp';
import { ProjectDetailApp } from './apps/ProjectDetailApp';
import { SafariApp } from './apps/SafariApp';

const appComponents: Record<
  string,
  React.ComponentType<{ id: string }>
> = {
  finder: FinderApp,
  about: AboutApp,
  projects: ProjectsApp,
  'ai-assistant': AIAssistantApp,
  resume: ResumeApp,
  vscode: VSCodeApp,
  terminal: TerminalApp,
  contact: ContactApp,
  settings: SettingsApp,
  'project-detail': ProjectDetailApp,

  // Safari
  safari: SafariApp,
};

export function WindowManager() {
  const windows = useAppStore((s) => s.windows);

  return (
    <AnimatePresence>
      {windows.map(
        (win) =>
          win.isOpen && (
            <Window
              key={win.id}
              windowState={win}
            >
              {appComponents[win.id] ? (
                (() => {
                  const AppComponent =
                    appComponents[win.id];

                  return (
                    <AppComponent
                      id={win.id}
                    />
                  );
                })()
              ) : (
                <div className="flex h-full items-center justify-center text-white/50">
                  <p>Application not found</p>
                </div>
              )}
            </Window>
          )
      )}
    </AnimatePresence>
  );
}