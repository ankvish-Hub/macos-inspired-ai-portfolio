import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import { useAppStore } from '@/store';

interface Command {
  input: string;
  output: string[];
}

const getHelp = () => [
  'Available commands:',
  '',
  '  help    -   Show available commands',
  '  about   -   About me',
  '  skills  -   Technical skills',
  '  projects -  Portfolio projects',
  '  resume   -  Experience & education',
  '  contact  -  Contact information',
  '  github   -  Open GitHub',
  '  linkedin -  Open LinkedIn',
  '  history  -  Show command history',
  '  date    -   Current date and time',
  '  whoami  -   About this portfolio',
  '  clear   -   Clear the terminal',
];

export function TerminalApp({ id: _id }: { id: string }) {
  const { theme } = useAppStore();
  const isDark = theme === 'dark';

  const [history, setHistory] = useState<Command[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);

  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const prompt = `${portfolioData.name.toLowerCase().replace(/\s+/g, '-')}@portfolio`;

  /* -------------------------------- */
  /* Focus terminal                   */
  /* -------------------------------- */

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /* -------------------------------- */
  /* Auto scroll                      */
  /* -------------------------------- */

  useEffect(() => {
    terminalRef.current?.scrollTo({
      top: terminalRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [history]);

  /* -------------------------------- */
  /* Execute command                  */
  /* -------------------------------- */

  const executeCommand = useCallback((value: string) => {
    const input = value.trim();
    const [command, ...args] = input.split(/\s+/);
    const cmd = command.toLowerCase();

    if (!input) {
      setHistory((prev) => [
        ...prev,
        {
          input: '',
          output: [],
        },
      ]);

      setHistoryIndex(-1);
      return;
    }

    /* Clear */
    if (cmd === 'clear') {
      setHistory([]);
      setCommandHistory((prev) => [...prev, input]);
      setHistoryIndex(-1);
      return;
    }

    let output: string[];

    switch (cmd) {
      /* ------------------------------ */
      /* Help                            */
      /* ------------------------------ */

      case 'help':
        output = getHelp();
        break;

      /* ------------------------------ */
      /* About                           */
      /* ------------------------------ */

      case 'about':
        output = [
          portfolioData.name,
          portfolioData.title,
          portfolioData.location,
          '',
          portfolioData.about,
        ];
        break;

      /* ------------------------------ */
      /* Skills                          */
      /* ------------------------------ */

      case 'skills':
        output = [
          'Technical Skills',
          '',
          ...portfolioData.skills.flatMap((skill) => [
            `${skill.category}:`,
            `  ${skill.items.join(', ')}`,
            '',
          ]),
        ];
        break;

      /* ------------------------------ */
      /* Projects                        */
      /* ------------------------------ */

      case 'projects':
        output = [
          'Projects',
          '',
          ...portfolioData.projects.flatMap((project, index) => [
            `${index + 1}. ${project.title}`,
            `   ${project.description}`,
            `   Stack: ${project.techStack.slice(0, 4).join(', ')}`,
            '',
          ]),
        ];
        break;

      /* ------------------------------ */
      /* Resume                          */
      /* ------------------------------ */

      case 'resume':
        output = [
          'Resume',
          '',
          `Experience: ${portfolioData.experience.length}`,
          ...portfolioData.experience.map(
            (experience) =>
              `  ${experience.title} @ ${experience.company} (${experience.period})`
          ),
          '',
          `Education: ${portfolioData.education.length}`,
          ...portfolioData.education.map(
            (education) =>
              `  ${education.degree} — ${education.school}`
          ),
          '',
          'Open the Resume app for the complete version.',
        ];
        break;

      /* ------------------------------ */
      /* Contact                         */
      /* ------------------------------ */

      case 'contact':
        output = [
          'Contact',
          '',
          `Email:    ${portfolioData.email}`,
          `GitHub:   ${portfolioData.github}`,
          `LinkedIn: ${portfolioData.linkedin}`,
          `Website:  ${portfolioData.website}`,
        ];
        break;

      /* ------------------------------ */
      /* GitHub                          */
      /* ------------------------------ */

      case 'github':
        window.open(
          portfolioData.github,
          '_blank',
          'noopener,noreferrer'
        );

        output = ['Opening GitHub...'];
        break;

      /* ------------------------------ */
      /* LinkedIn                        */
      /* ------------------------------ */

      case 'linkedin':
        window.open(
          portfolioData.linkedin,
          '_blank',
          'noopener,noreferrer'
        );

        output = ['Opening LinkedIn...'];
        break;

      /* ------------------------------ */
      /* Date                            */
      /* ------------------------------ */

      case 'date':
        output = [new Date().toString()];
        break;

      /* ------------------------------ */
      /* Who am I                        */
      /* ------------------------------ */

      case 'whoami':
        output = [
          `You are viewing ${portfolioData.name}'s portfolio.`,
          portfolioData.title,
          '',
          'This terminal provides a quick way to explore the portfolio.',
        ];
        break;

      /* ------------------------------ */
      /* History                         */
      /* ------------------------------ */

      case 'history':
        output =
          commandHistory.length > 0
            ? commandHistory.map(
                (item, index) => `${index + 1}  ${item}`
              )
            : ['No commands in history.'];
        break;

      /* ------------------------------ */
      /* Unknown command                 */
      /* ------------------------------ */

      default:
        output = [
          `zsh: command not found: ${command}`,
          '',
          'Type "help" to see available commands.',
        ];
    }

    setHistory((prev) => [
      ...prev,
      {
        input,
        output,
      },
    ]);

    setCommandHistory((prev) => [...prev, input]);
    setHistoryIndex(-1);
  }, [commandHistory]);

  /* -------------------------------- */
  /* Keyboard                         */
  /* -------------------------------- */

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    switch (event.key) {
      case 'Enter':
        executeCommand(currentInput);
        setCurrentInput('');
        break;

      case 'ArrowUp': {
        event.preventDefault();

        if (!commandHistory.length) return;

        const nextIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);

        setHistoryIndex(nextIndex);
        setCurrentInput(commandHistory[nextIndex]);
        break;
      }

      case 'ArrowDown': {
        event.preventDefault();

        if (historyIndex === -1) return;

        const nextIndex = historyIndex + 1;

        if (nextIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCurrentInput('');
        } else {
          setHistoryIndex(nextIndex);
          setCurrentInput(commandHistory[nextIndex]);
        }

        break;
      }

      case 'Tab':
        event.preventDefault();
        break;

      default:
        break;
    }
  };

  /* -------------------------------- */
  /* Colors                           */
  /* -------------------------------- */

  const background = isDark
    ? 'bg-[#111111]'
    : 'bg-[#1c1c1e]';

  const outputColor = 'text-[#d4d4d4]';

  const promptColor = 'text-[#55d66b]';

  return (
    <div
      ref={terminalRef}
      onClick={() => inputRef.current?.focus()}
      className={`
        h-full
        w-full
        overflow-y-auto
        ${background}
        px-4
        py-3
        font-mono
        text-[13px]
        leading-6
        cursor-text
        selection:bg-white/20
      `}
    >
      {/* Terminal content */}

      {/* Initial prompt */}
      <div className="mb-3">
        <span className={promptColor}>
          {prompt}
        </span>

        <span className="text-white/40">
          {' '}~ %{' '}
        </span>

        <span className="text-white/60">
          Welcome.
        </span>

        <div className="text-white/35">
          Type "help" to see available commands.
        </div>
      </div>

      {/* Command history */}
      {history.map((command, index) => (
        <div key={`${command.input}-${index}`} className="mb-2">
          {/* Command */}
          <div>
            <span className={promptColor}>
              {prompt}
            </span>

            <span className="text-white/40">
              {' '}~ %{' '}
            </span>

            <span className="text-white">
              {command.input}
            </span>
          </div>

          {/* Output */}
          {command.output.map((line, lineIndex) => (
            <div
              key={`${index}-${lineIndex}`}
              className={outputColor}
            >
              {line || '\u00A0'}
            </div>
          ))}
        </div>
      ))}

      {/* Current command */}
      <div className="flex items-center">
        <span className={promptColor}>
          {prompt}
        </span>

        <span className="text-white/40">
          {' '}~ %{' '}
        </span>

        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={(event) => {
            setCurrentInput(event.target.value);
            setHistoryIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          className="
            min-w-0
            flex-1
            bg-transparent
            text-white
            outline-none
            caret-white
            font-mono
            text-[13px]
          "
          aria-label="Terminal command"
        />
      </div>
    </div>
  );
}